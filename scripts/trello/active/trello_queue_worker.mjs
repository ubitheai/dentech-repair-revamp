#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const ROOT = '/home/node/.openclaw/workspace';
const STATE = path.join(ROOT, 'trello_bridge/state');
const ENV = path.join(ROOT, 'trello_bridge/.env');
const MAX_HANDLER_ATTEMPTS = 5;

for (const line of fs.readFileSync(ENV, 'utf8').split(/\r?\n/)) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
}
if (!process.env.TRELLO_GATEWAY_URL) throw new Error('TRELLO_GATEWAY_URL is required');
const GATEWAY_URL = process.env.TRELLO_GATEWAY_URL;
const GATEWAY_KEY = process.env.TRELLO_GATEWAY_KEY || process.env.GATEWAY_KEY;
// BOUNDARY RULE — DO NOT REMOVE:
// Reschedule events are handled deterministically by handle_reschedule.mjs
// (spawned by this worker). No AI needed — pure date math and calendar ops.
const board = process.env.TRELLO_BOARD_ID || '69f96aafc342ad1c89f48e0c';
if (!GATEWAY_KEY) throw new Error('Missing TRELLO_GATEWAY_KEY');

const pendingFile = path.join(STATE, 'actionable_pending.jsonl');
const handledFile = path.join(STATE, 'actionable_handled_ids.json');
const failuresFile = path.join(STATE, 'handler_failures.json');
const logFile = path.join(STATE, 'queue_worker.log');

function log(msg, obj) {
  fs.appendFileSync(logFile, `${new Date().toISOString()} ${msg}${obj ? ' ' + JSON.stringify(obj) : ''}\n`);
}
function readJson(file, fallback) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return fallback; }
}
function writeJson(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}
function entries() {
  if (!fs.existsSync(pendingFile)) return [];
  return fs.readFileSync(pendingFile, 'utf8').split(/\n/).filter(Boolean).map(l => {
    try { return JSON.parse(l); } catch { return null; }
  }).filter(Boolean);
}

function failureRecord(actionId) {
  const f = readJson(failuresFile, {});
  return f[actionId] || null;
}
function recordFailure(actionId, detail) {
  const f = readJson(failuresFile, {});
  const prev = f[actionId] || { count: 0 };
  f[actionId] = { count: prev.count + 1, lastAt: new Date().toISOString(), ...detail };
  const keys = Object.keys(f);
  if (keys.length > 500) {
    for (const k of keys.slice(0, keys.length - 500)) delete f[k];
  }
  writeJson(failuresFile, f);
}
function clearFailure(actionId) {
  const f = readJson(failuresFile, {});
  if (f[actionId]) {
    delete f[actionId];
    writeJson(failuresFile, f);
  }
}

/** Spawn handler, wait up to 120s, capture exit code + stderr */
async function runHandler(handler, args) {
  const { spawn } = await import('node:child_process');
  return new Promise((resolve) => {
    let stderr = '';
    const child = spawn(process.execPath, [handler, ...args], {
      stdio: ['ignore', 'pipe', 'pipe'],
      env: process.env,
    });
    child.stderr?.on('data', (d) => {
      stderr += d.toString();
      if (stderr.length > 4000) stderr = stderr.slice(-4000);
    });
    const timer = setTimeout(() => {
      try { child.kill('SIGTERM'); } catch {}
      resolve({ ok: false, code: null, signal: 'timeout', stderr: stderr.trim() });
    }, 120_000);
    child.on('exit', (code, signal) => {
      clearTimeout(timer);
      resolve({ ok: code === 0, code, signal: signal || null, stderr: stderr.trim() });
    });
    child.on('error', (err) => {
      clearTimeout(timer);
      resolve({ ok: false, code: null, signal: 'spawn_error', stderr: err.message });
    });
  });
}

/**
 * Run a deterministic handler with retry cap. Marks handled on success or after MAX_HANDLER_ATTEMPTS.
 * @returns {Promise<boolean>} always true (queue entry processed for this tick)
 */
async function runDeterministicHandler(entry, handlerPath, args, eventName) {
  const prev = failureRecord(entry.actionId);
  const attempt = (prev?.count || 0) + 1;

  if (prev && prev.count >= MAX_HANDLER_ATTEMPTS) {
    markHandled(entry.actionId);
    log(`${eventName}_gave_up`, {
      actionId: entry.actionId,
      attempts: prev.count,
      lastExitCode: prev.exitCode,
      lastStderr: (prev.stderr || '').slice(0, 200),
    });
    return true;
  }

  const result = await runHandler(handlerPath, args);
  if (result.ok) {
    clearFailure(entry.actionId);
    markHandled(entry.actionId);
    log(`handled_${eventName}`, { actionId: entry.actionId, card: entry.cardName || entry.cardId });
    return true;
  }

  recordFailure(entry.actionId, {
    exitCode: result.code,
    signal: result.signal,
    stderr: result.stderr,
    handler: path.basename(handlerPath),
  });
  log(`${eventName}_failed`, {
    actionId: entry.actionId,
    card: entry.cardName,
    attempt,
    maxAttempts: MAX_HANDLER_ATTEMPTS,
    exitCode: result.code,
    signal: result.signal,
    stderr: result.stderr.slice(0, 400),
  });
  return true;
}

/** Gateway-aware API — routes all Trello calls through the gateway daemon */
async function gateway(operation, cardId, params = {}) {
  const res = await fetch(GATEWAY_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${GATEWAY_KEY}` },
    body: JSON.stringify({ agentId: 'system', operation, cardId, params }),
  });
  const txt = await res.text();
  const data = txt ? JSON.parse(txt) : {};
  if (!res.ok) throw new Error(`Gateway ${operation} HTTP ${res.status}: ${txt.slice(0, 300)}`);
  return data;
}

async function getCard(cardId) {
  const data = await gateway('get', cardId);
  return data.card || null;
}

function markHandled(id) {
  const handled = new Set(readJson(handledFile, []));
  handled.add(id);
  writeJson(handledFile, [...handled].slice(-3000));
}

async function handle(entry) {
  const card = entry.cardId ? await getCard(entry.cardId).catch(() => null) : null;
  if (card?.closed) {
    log('skipped_closed_card', { actionId: entry.actionId, cardId: card.id, cardName: card.name });
    markHandled(entry.actionId);
    return true;
  }
  if (entry.kind === 'trello_ubi_mention') {
    markHandled(entry.actionId);
    log('delegated_ubi_mention', { actionId: entry.actionId, card: entry.cardName, text: (entry.text || '').slice(0, 80) });
    return true;
  }
  if ((entry.kind === 'trello_card_moved' || entry.kind === 'trello_card_moved_to_backlog') && entry.listName === 'Backlog' && card) {
    markHandled(entry.actionId);
    log('handled_backlog_arrival', { actionId: entry.actionId, card: card.name, fromList: entry.fromListName });
    return true;
  }
  if (entry.kind === 'trello_card_created' && entry.listName === 'Backlog' && card) {
    markHandled(entry.actionId);
    log('handled_backlog_create', { actionId: entry.actionId, card: card.name });
    return true;
  }
  if (entry.kind === 'trello_card_comment') {
    markHandled(entry.actionId);
    log('delegated_comment', { actionId: entry.actionId, card: entry.cardName });
    return true;
  }
  if (entry.kind === 'trello_card_moved_to_reschedule' && card) {
    return runDeterministicHandler(
      entry,
      '/home/node/.openclaw/workspace/scripts/trello/active/handle_reschedule.mjs',
      ['--card-id', card.id, '--short-link', card.shortUrl || card.shortLink, '--from-list', entry.fromListName || 'unknown'],
      'reschedule',
    );
  }
  if (entry.kind === 'trello_card_moved_to_missed' && card) {
    return runDeterministicHandler(
      entry,
      '/home/node/.openclaw/workspace/scripts/trello/active/trello_missed_adjust_calendar.mjs',
      [card.shortLink || card.id],
      'missed',
    );
  }
  if (entry.kind === 'trello_card_moved_to_done' && card) {
    return runDeterministicHandler(
      entry,
      '/home/node/.openclaw/workspace/scripts/trello/active/trello_done_adjust_calendar.mjs',
      [card.shortLink || card.id],
      'done',
    );
  }
  if (entry.kind === 'trello_card_due_changed') {
    log('needs_calendar_sync_due_change', { actionId: entry.actionId, card: entry.cardName, cardId: entry.cardId });
    markHandled(entry.actionId);
    return true;
  }
  if (['trello_card_renamed', 'trello_card_description_changed', 'trello_card_attachment_added', 'trello_card_checklist_added', 'trello_checklist_item_completed'].includes(entry.kind)) {
    markHandled(entry.actionId);
    log('handled_audit_event', { actionId: entry.actionId, kind: entry.kind, card: entry.cardName });
    return true;
  }
  if (['trello_card_created', 'trello_card_moved', 'trello_card_moved_to_blocked'].includes(entry.kind)) {
    markHandled(entry.actionId);
    log('delegated_to_ubi', { actionId: entry.actionId, kind: entry.kind, card: entry.cardName });
    return true;
  }
  markHandled(entry.actionId);
  log('delegated_unknown_kind', { actionId: entry.actionId, kind: entry.kind, card: entry.cardName });
  return true;
}

async function tick() {
  const handled = new Set(readJson(handledFile, []));
  for (const e of entries()) {
    if (!e?.actionId || handled.has(e.actionId)) continue;
    try {
      await handle(e);
    } catch (err) {
      log('handle_error', { actionId: e.actionId, message: err.message });
    }
    return;
  }
}

async function main() {
  log('started');
  while (true) {
    await tick();
    await new Promise(r => setTimeout(r, 30000));
  }
}

main().catch(e => { log('fatal', { message: e.message }); process.exit(1); });
