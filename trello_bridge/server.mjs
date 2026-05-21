#!/usr/bin/env node
import http from 'node:http';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { execFile, spawn } from 'node:child_process';

const ROOT = '/home/node/.openclaw/workspace';
const BRIDGE = path.join(ROOT, 'trello_bridge');
const STATE = path.join(BRIDGE, 'state');
fs.mkdirSync(STATE, { recursive: true });

function loadEnv(file) {
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
}
loadEnv(path.join(BRIDGE, '.env'));

const PORT = Number(process.env.PORT || 18790);
const TOKEN = process.env.TRELLO_BRIDGE_TOKEN;
const APP_SECRET = process.env.TRELLO_APP_SECRET || '';
const CALLBACK_URL = process.env.TRELLO_CALLBACK_URL || '';
const TRELLO_API_KEY = process.env.TRELLO_API_KEY || '';
const TRELLO_API_TOKEN = process.env.TRELLO_API_TOKEN || '';
const TRELLO_BOARD_ID = process.env.TRELLO_BOARD_ID || '69f96aafc342ad1c89f48e0c';
if (!TOKEN) throw new Error('TRELLO_BRIDGE_TOKEN missing');

const GATEWAY_URL = (process.env.TRELLO_GATEWAY_URL || 'http://trello-gateway:18792').replace(/\/$/, '');
const GATEWAY_KEY = process.env.TRELLO_GATEWAY_KEY || process.env.GATEWAY_KEY || '';

async function checkGatewayHealth() {
  const health = await fetch(`${GATEWAY_URL}/healthz`, { signal: AbortSignal.timeout(5000) });
  if (!health.ok) throw new Error(`gateway healthz HTTP ${health.status}`);
  if (!GATEWAY_KEY) {
    return { connected: true, via: 'gateway', reachable: true, boardId: null, agents: null };
  }
  const res = await fetch(GATEWAY_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${GATEWAY_KEY}` },
    body: JSON.stringify({ agentId: 'system', operation: 'status', cardId: 'board' }),
    signal: AbortSignal.timeout(8000),
  });
  const txt = await res.text();
  const data = txt ? JSON.parse(txt) : {};
  if (!res.ok || !data.success) {
    throw new Error(data.error || data.details || `gateway status HTTP ${res.status}`);
  }
  return {
    connected: true,
    via: 'gateway',
    boardId: data.boardId,
    agents: data.agents,
    transitions: data.transitions,
  };
}


const OPENCLAW_CONFIG = process.env.OPENCLAW_CONFIG || '/home/node/.openclaw/openclaw.json';
const OPENCLAW_HOOK_URL = process.env.OPENCLAW_HOOK_URL || 'http://127.0.0.1:18789/hooks/agent';
const pendingFile = path.join(STATE, 'actionable_pending.jsonl');
const queuedIdsFile = path.join(STATE, 'actionable_queued_ids.json');
const wakeIdsFile = path.join(STATE, 'actionable_wake_ids.json');
const pollCursorFile = path.join(STATE, 'bridge_poll_cursor.json');
const processedActionsFile = path.join(STATE, 'processed_actions.json');

const GOG_HEALTH_CHECK_MS = 300_000; // 5 min
const GOG_ACCOUNT = process.env.GOG_ACCOUNT || 'ubitheai@gmail.com';

const listToColumn = new Map([
  ['backlog', 'backlog'],
  ['scheduled', 'scheduled'],
  ['due today', 'due_today'],
  ['waiting for adriel', 'blocked'],
  ['blocked', 'blocked'],
  ['done', 'done'],
  ['skipped / reschedule', 'skipped'],
  ['skipped', 'skipped'],
  ['reschedule', 'skipped'],
]);

function safeJsonParse(s) { try { return JSON.parse(s); } catch { return null; } }
function readJson(file, fallback) { try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return fallback; } }
function writeJson(file, data) { fs.writeFileSync(file, JSON.stringify(data, null, 2)); }
function redactSecrets(value) {
  if (!value || typeof value !== 'object') {
    if (typeof value === 'string' && TOKEN) return value.split(TOKEN).join('[redacted]');
    return value;
  }
  if (Array.isArray(value)) return value.map(redactSecrets);
  const out = {};
  for (const [k, v] of Object.entries(value)) out[k] = redactSecrets(v);
  return out;
}
function appendJsonl(name, obj) { fs.appendFileSync(path.join(STATE, name), JSON.stringify(redactSecrets(obj)) + '\n'); }
function appendJsonlPath(file, obj) { fs.appendFileSync(file, JSON.stringify(redactSecrets(obj)) + '\n'); }
function send(res, code, body='') { res.writeHead(code, { 'content-type': 'text/plain; charset=utf-8' }); res.end(body); }
function isAgentMember(action) {
  // All automated Trello accounts — filter to avoid self-trigger loops
  const agentUsernames = ['ubitheai1', 'marcostheai', 'cheryltheai', 'systemworker'];
  return agentUsernames.includes(action?.memberCreator?.username);
}
function isAdrielMember(action) {
  return action?.memberCreator?.username === 'adriellopez1';
}
function isListMove(action) {
  const data = action?.data || {};
  return action?.type === 'updateCard'
    && data.old?.idList
    && data.listBefore?.name
    && data.listAfter?.name
    && data.listBefore.name !== data.listAfter.name;
}
function isMoveToReschedule(action) {
  return isListMove(action) && /\breschedule\b/i.test(action.data.listAfter.name);
}
/** Moves that run deterministic calendar scripts (no Ubi wake). */
function isDeterministicHandlerMove(action) {
  if (!isListMove(action)) return false;
  const after = action.data.listAfter.name;
  return /\breschedule\b/i.test(after) || after === 'Done' || after === 'Missed';
}
/** Marcos peer-review replies can wake Ubi when they @ubitheai1. */
function isMarcosMentioningUbi(action) {
  if (action?.type !== 'commentCard') return false;
  if (action?.memberCreator?.username !== 'marcostheai') return false;
  return /@ubitheai1\b/i.test(action?.data?.text || '');
}

/** Ubi peer-review requests can wake Marcos when they @marcostheai. */
function isUbiMentioningMarcos(action) {
  if (action?.type !== 'commentCard') return false;
  if (action?.memberCreator?.username !== 'ubitheai1') return false;
  return /@marcostheai\b/i.test(action?.data?.text || '');
}

function isBacklogIntake(actionable) {
  const k = actionable?.kind;
  if (k === 'trello_card_moved_to_backlog') return true;
  if (k === 'trello_card_created' && actionable?.listName === 'Backlog') return true;
  return false;
}
function actionableFromAction(action, source = 'trello-webhook') {
  const type = action.type;
  const data = action.data || {};
  const card = data.card || {};
  const creator = action.memberCreator || {};
  // Most agent-authored Trello actions are ignored to avoid self-trigger loops.
  // Allow moves to Reschedule/Done/Missed — queue worker runs deterministic calendar
  // handlers with no Ubi wake. Comments and other actions stay filtered.
  if (isAgentMember(action) && !isDeterministicHandlerMove(action) && !isMarcosMentioningUbi(action) && !isUbiMentioningMarcos(action)) return null;
  
  // Completion (dueComplete toggle) and archiving (deleteCard) are Adriel audit actions.
  if (type === 'updateCard' && Object.prototype.hasOwnProperty.call(data.old || {}, 'dueComplete')) return null;
  if (type === 'deleteCard') return null;

  if (type === 'createCard') {
    return {
      kind: 'trello_card_created',
      at: new Date().toISOString(),
      actionId: action.id,
      actor: creator.username || creator.fullName || 'unknown',
      cardId: card.id,
      cardName: card.name,
      cardShortLink: card.shortLink,
      listName: data.list?.name,
      url: card.shortLink ? `https://trello.com/c/${card.shortLink}` : undefined,
      text: data.text || '',
    };
  }

  if (type === 'commentCard') {
    const text = data.text || '';
    if (!/@/.test(text)) return null;
    return {
      kind: /@ubitheai1\b/i.test(text) ? 'trello_ubi_mention' : 'trello_card_comment',
      at: new Date().toISOString(),
      actionId: action.id,
      actor: creator.username || creator.fullName || 'unknown',
      cardId: card.id,
      cardName: card.name,
      cardShortLink: card.shortLink,
      listName: data.list?.name,
      url: card.shortLink ? `https://trello.com/c/${card.shortLink}` : undefined,
      text,
    };
  }

  if (type === 'updateCard' && data.old?.idList && data.listBefore?.name && data.listAfter?.name && data.listBefore?.name !== data.listAfter?.name) {
    return {
      kind: /\breschedule\b/i.test(data.listAfter?.name || '') ? 'trello_card_moved_to_reschedule' : (data.listAfter?.name === 'Backlog' ? 'trello_card_moved_to_backlog' : (data.listAfter?.name === 'Blocked' ? 'trello_card_moved_to_blocked' : (data.listAfter?.name === 'Done' ? 'trello_card_moved_to_done' : (data.listAfter?.name === 'Missed' ? 'trello_card_moved_to_missed' : 'trello_card_moved')))),
      at: new Date().toISOString(),
      actionId: action.id,
      actor: creator.username || creator.fullName || 'unknown',
      cardId: card.id,
      cardName: card.name,
      cardShortLink: card.shortLink,
      listName: data.listAfter?.name,
      fromListName: data.listBefore?.name,
      url: card.shortLink ? `https://trello.com/c/${card.shortLink}` : undefined,
      text: `Moved to ${data.listAfter?.name || 'unknown list'} from ${data.listBefore?.name || 'unknown list'}`,
    };
  }

  // Due date changes (calendar sync)
  if (type === 'updateCard' && Object.prototype.hasOwnProperty.call(data.old || {}, 'due') && card.id) {
    return {
      kind: 'trello_card_due_changed',
      at: new Date().toISOString(),
      actionId: action.id,
      actor: creator.username || creator.fullName || 'unknown',
      cardId: card.id,
      cardName: card.name,
      cardShortLink: card.shortLink,
      listName: data.list?.name,
      url: card.shortLink ? `https://trello.com/c/${card.shortLink}` : undefined,
      oldDue: data.old.due,
      newDue: data.card?.due,
      text: `Due date changed from ${data.old.due || 'none'} to ${data.card?.due || 'none'}`,
    };
  }

  // Card renamed (priority re-evaluation)
  if (type === 'updateCard' && Object.prototype.hasOwnProperty.call(data.old || {}, 'name') && card.id) {
    return {
      kind: 'trello_card_renamed',
      at: new Date().toISOString(),
      actionId: action.id,
      actor: creator.username || creator.fullName || 'unknown',
      cardId: card.id,
      cardName: card.name,
      cardShortLink: card.shortLink,
      listName: data.list?.name,
      url: card.shortLink ? `https://trello.com/c/${card.shortLink}` : undefined,
      oldName: data.old.name,
      text: `Renamed from "${data.old.name}" to "${card.name}"`,
    };
  }

  // Description changes (scheduling status updates)
  if (type === 'updateCard' && Object.prototype.hasOwnProperty.call(data.old || {}, 'desc') && card.id) {
    return {
      kind: 'trello_card_description_changed',
      at: new Date().toISOString(),
      actionId: action.id,
      actor: creator.username || creator.fullName || 'unknown',
      cardId: card.id,
      cardName: card.name,
      cardShortLink: card.shortLink,
      listName: data.list?.name,
      url: card.shortLink ? `https://trello.com/c/${card.shortLink}` : undefined,
      text: 'Description updated',
    };
  }

  // Attachment added
  if (type === 'addAttachmentToCard') {
    return {
      kind: 'trello_card_attachment_added',
      at: new Date().toISOString(),
      actionId: action.id,
      actor: creator.username || creator.fullName || 'unknown',
      cardId: card.id,
      cardName: card.name,
      cardShortLink: card.shortLink,
      listName: data.list?.name,
      url: card.shortLink ? `https://trello.com/c/${card.shortLink}` : undefined,
      attachmentUrl: data.attachment?.url,
      attachmentName: data.attachment?.name,
      text: `Attachment added: ${data.attachment?.name || 'unknown'}`,
    };
  }

  // Checklist added
  if (type === 'addChecklistToCard') {
    return {
      kind: 'trello_card_checklist_added',
      at: new Date().toISOString(),
      actionId: action.id,
      actor: creator.username || creator.fullName || 'unknown',
      cardId: card.id,
      cardName: card.name,
      cardShortLink: card.shortLink,
      listName: data.list?.name,
      url: card.shortLink ? `https://trello.com/c/${card.shortLink}` : undefined,
      checklistName: data.checklist?.name,
      text: `Checklist added: ${data.checklist?.name || 'unknown'}`,
    };
  }

  // Checklist item completed
  if (type === 'updateCheckItemStateOnCard' && data.checkItem?.state === 'complete') {
    return {
      kind: 'trello_checklist_item_completed',
      at: new Date().toISOString(),
      actionId: action.id,
      actor: creator.username || creator.fullName || 'unknown',
      cardId: card.id,
      cardName: card.name,
      cardShortLink: card.shortLink,
      listName: data.list?.name,
      url: card.shortLink ? `https://trello.com/c/${card.shortLink}` : undefined,
      checkItemName: data.checkItem?.name,
      checklistName: data.checklist?.name,
      text: `Checklist item completed: ${data.checkItem?.name || 'unknown'}`,
    };
  }

  return null;
}
function actionableFromTrelloAction(payload) {
  return actionableFromAction(payload?.action || {}, 'trello-webhook');
}
function hookToken() {
  if (process.env.OPENCLAW_HOOK_TOKEN) return process.env.OPENCLAW_HOOK_TOKEN;
  const cfg = safeJsonParse(fs.readFileSync(OPENCLAW_CONFIG, 'utf8')) || {};
  return cfg?.hooks?.token || '';
}
function queueActionable(actionable) {
  if (!actionable?.actionId) return { queued: false, reason: 'missing-action-id' };
  // Deduplication: reject already-processed action IDs (webhook retries)
  const processed = new Set(readJson(processedActionsFile, []));
  if (processed.has(actionable.actionId)) return { queued: false, reason: 'already_processed' };
  processed.add(actionable.actionId);
  writeJson(processedActionsFile, [...processed].slice(-5000));
  const queued = new Set(readJson(queuedIdsFile, []));
  if (queued.has(actionable.actionId)) return { queued: false, reason: 'duplicate' };
  appendJsonlPath(pendingFile, { ...actionable, queuedAt: new Date().toISOString(), status: 'pending', source: 'trello-webhook-bridge' });
  queued.add(actionable.actionId);
  writeJson(queuedIdsFile, [...queued].slice(-2000));
  return { queued: true };
}
async function trelloApi(pathname, params = {}) {
  if (!TRELLO_API_KEY || !TRELLO_API_TOKEN) throw new Error('missing Trello API credentials');
  const url = new URL(`https://api.trello.com/1${pathname}`);
  url.searchParams.set('key', TRELLO_API_KEY);
  url.searchParams.set('token', TRELLO_API_TOKEN);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const res = await fetch(url);
  const txt = await res.text();
  if (!res.ok) throw new Error(`Trello API HTTP ${res.status}: ${txt.slice(0, 300)}`);
  return txt ? JSON.parse(txt) : null;
}
async function pollTrelloFallback() {
  const actions = await trelloApi(`/boards/${TRELLO_BOARD_ID}/actions`, { limit: '50', filter: 'commentCard,createCard,updateCard,deleteCard,addAttachmentToCard,addChecklistToCard,updateCheckItemStateOnCard' });
  const cursor = readJson(pollCursorFile, {});
  let unseen = [];
  if (cursor.latestSeenActionId) {
    for (const action of actions) {
      if (action.id === cursor.latestSeenActionId) break;
      unseen.push(action);
    }
  } else {
    const cutoff = Date.now() - 15 * 60 * 1000;
    unseen = actions.filter(action => Date.parse(action.date || 0) >= cutoff);
  }
  for (const action of unseen.reverse()) {
    const actionable = actionableFromAction(action, 'trello-poll-fallback');
    if (!actionable) continue;
    actionable.source = 'trello-poll-fallback';
    appendJsonl('actionable.jsonl', actionable);
    const queued = queueActionable(actionable);
    const target = wakeTarget(actionable);
    const wake = target
      ? await wakeOpenClaw(actionable, target).catch(err => ({ woke: false, reason: err?.message || String(err) }))
      : { woke: false, reason: actionable.kind === 'trello_card_moved_to_reschedule' ? 'handled_by_queue_worker' : 'silent_move' };
    appendJsonl('wakes.jsonl', { at: new Date().toISOString(), actionId: actionable.actionId, queued, wake, source: 'trello-poll-fallback' });
  }
  if (actions[0]) writeJson(pollCursorFile, { latestSeenActionId: actions[0].id, latestSeenDate: actions[0].date, updatedAt: new Date().toISOString() });
  return unseen.length;
}
function wakeTarget(actionable) {
  const k = actionable?.kind;
  // Reschedule + Done + Missed: queue worker handles deterministically - no wake
  if (k === 'trello_card_moved_to_reschedule' || k === 'trello_card_moved_to_done' || k === 'trello_card_moved_to_missed') return null;
  // Blocked: Marcos investigates and resolves blockers
  if (k === 'trello_card_moved_to_blocked') return 'marcos';
  // Generic list moves (Scheduled, Routine, Done, Missed): silent - normal flow
  if (k === 'trello_card_moved') return null;
  // Audit-only events: silent - no agent action needed
  if (['trello_card_due_changed','trello_card_renamed','trello_card_description_changed',
       'trello_card_attachment_added','trello_card_checklist_added','trello_checklist_item_completed'].includes(k)) return null;
  // Route agent-specific @mentions directly - skip Ubi middleman
  if (k === 'trello_card_comment' || k === 'trello_ubi_mention') {
    const text = actionable.text || '';
    if (/@marcostheai\b/i.test(text)) return 'marcos';
    if (/@ubitheai1\b/i.test(text)) return 'main';
    if (/@cheryltheai\b/i.test(text)) return 'scheduler';
    return null; // e.g. @adriellopez1-only — Trello notifies human, no agent wake
  }
  // Everything else (created, comment, mention, backlog) → Ubi
  return 'main';
}
async function wakeOpenClaw(actionable, targetAgent) {
  if (!actionable?.actionId) return { woke: false, reason: 'missing-action-id' };
  const wokeIds = new Set(readJson(wakeIdsFile, []));
  if (wokeIds.has(actionable.actionId)) return { woke: false, reason: 'duplicate' };
  const token = hookToken();
  if (!token) return { woke: false, reason: 'missing-hook-token' };
  const marcosHookRules = [
    '- Do not merely acknowledge/queue; work to complete the task or raise a comment to @adriellopez1',
    '- For calendar event creation or reschedule, move the card directly to the Reschedule list and scheduling will happen automatically.',
    '- Prefer Trello-only delivery for routine Trello housekeeping updates.',
  ];
  const backlogIntakeRules = [
    '- Do not merely acknowledge or queue. Work to complete the task, or move the card to the Blocked list with a comment that explains exactly why you are blocked. Order is mandatory: comment first, then move.',
    '- Do not move to Blocked while waiting for @marcostheai peer review. Keep the card in Backlog until Marcos replies; read his comment via gateway comments and update the Peer Review section.',
    '- Calendar events are only required when something specific is needed from @adriellopez1.',
    '- For calendar event creation or reschedule: Comment on the card why the time is needed on Adriel\'s calendar, set the Time Needed custom field (minutes), then move the card directly to the Reschedule list; scheduling will happen automatically.',
    '- Prefer Trello-only delivery for routine Trello housekeeping updates. Refer to the ubi_trello_ops skill as needed.',
  ];
  const defaultUbiHookRules = [
    '- Do not merely acknowledge/queue; either handle safely or make a visible follow-up state.',
    '- For calendar reschedules, move existing events rather than creating duplicates.',
    '- If Adriel says Trello/Ubi-only, do not create calendar events.',
    '- Prefer Trello-only delivery for routine Trello housekeeping updates.',
  ];
  const backlogIntakeProcedure = [
    '0. Style the card (cover, priority tag).',
    '1. Copy the original title to the description as the first line: "Original Request:\\n{original title}"',
    '2. Add priority as a prefix to the title and update the title to a short descriptive name.',
    '3. Update the description with these headers after the Original Request section:',
    '   Research: {search the web if relevant; also search existing board cards via gateway search (operation search, query string) and note related cards/links; otherwise "Not relevant"}',
    '   Next steps: {implementation plan or concrete steps after research}',
    '   Peer Review: {when Next steps is ready, comment @marcostheai from this card asking for plan approval/feedback; leave the card in Backlog; record Marcos findings here after he replies}',
    '   Work completed: {after Marcos approves (or gives actionable feedback), complete the Next steps and update this section until done or blocked}',
    '4. Only move to Blocked for a concrete external blocker (comment first, then move). Never use Blocked to mean "waiting on Marcos."',
    '5. Only move the card to Done if all the steps have been completed.',
  ];
  const hookRules = targetAgent === 'marcos'
    ? marcosHookRules
    : targetAgent === 'main' && isBacklogIntake(actionable)
      ? backlogIntakeRules
      : defaultUbiHookRules;
  const procedureLines = targetAgent === 'main' && isBacklogIntake(actionable)
    ? backlogIntakeProcedure
    : null;
  const textParts = [
    'Trello actionable event received. Handle this now using Trello as source of truth.',
    '',
    'REMINDER: If this Trello update came in via webhook, your response/update should be posted on Trello (card comment/move) unless Adriel specifically asked for Telegram/chat response. Review ubi_trello_ops skill rules for Trello response expectations.',
    '',
    'Rules:',
    ...hookRules,
  ];
  if (procedureLines) {
    textParts.push('', 'Procedure (follow in order):', ...procedureLines);
  }
  textParts.push('', 'Event JSON:', JSON.stringify(actionable, null, 2));
  const text = textParts.join('\n');
  const res = await fetch(OPENCLAW_HOOK_URL, {
    method: 'POST',
    headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
    // /hooks/wake expects `text`; /hooks/agent expects `message`. Include both so
    // this bridge stays compatible if OPENCLAW_HOOK_URL is pointed at either
    // endpoint or a mapped hook that validates one of the two shapes.
    body: JSON.stringify({ text, message: text, mode: 'now', agentId: targetAgent || 'main' }),
  });
  const body = await res.text().catch(() => '');
  if (!res.ok) return { woke: false, reason: `HTTP ${res.status}`, body: body.slice(0, 200) };
  wokeIds.add(actionable.actionId);
  writeJson(wakeIdsFile, [...wokeIds].slice(-2000));
  return { woke: true };
}

// ── gog auth health canary ──────────────────────────────────────────────
// Runs gog auth list every 5 min. On first failure, stops further checks
// and wakes Ubi (main) to create a Trello card tracking the issue.
// Deterministic — no AI involvement.
let _gogHealthOk = true;
let _gogHealthInterval = null;
function gogAuthHealthCheck() {
  if (!_gogHealthOk) return; // already failed; stopped by parent
  execFile('/usr/local/bin/gog', ['auth', 'list', '--no-input'], {
    env: {
      ...process.env,
      GOG_KEYRING_BACKEND: process.env.GOG_KEYRING_BACKEND || 'file',
      GOG_KEYRING_PASSWORD: process.env.GOG_KEYRING_PASSWORD || '',
      GOG_ACCOUNT: GOG_ACCOUNT,
    },
    timeout: 15_000,
  }, (err, stdout, stderr) => {
    if (!err) {
      appendJsonl('gog-health.jsonl', { at: new Date().toISOString(), ok: true });
      return;
    }
    // First failure: stop, alert
    _gogHealthOk = false;
    if (_gogHealthInterval) clearInterval(_gogHealthInterval);
    const detail = (stderr || err?.message || 'unknown').slice(0, 500);
    appendJsonl('gog-health.jsonl', { at: new Date().toISOString(), ok: false, error: detail });

    // Fire hook to Ubi — no dedup tracking; first failure is sufficient
    const token = hookToken();
    if (!token) {
      console.error('gog-health: missing hook token, cannot alert');
      return;
    }
    const text = [
      'GOG Auth Health Canary — FAILED',
      '',
      'The periodic gog auth health check detected an authentication failure.',
      'Create a Trello card on the Ubi Command Board to track re-auth.',
      'Tag @adriellopez1 on the card so it gets eyes.',
      '',
      `Account: ${GOG_ACCOUNT}`,
      `Error: ${detail}`,
      `Timestamp: ${new Date().toISOString()}`,
    ].join('\n');
    fetch(OPENCLAW_HOOK_URL, {
      method: 'POST',
      headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
      body: JSON.stringify({ text, message: text, mode: 'now', agentId: 'main' }),
    }).catch(e => {
      console.error('gog-health: hook delivery failed', e?.message || String(e));
    });
  });
}

function verifySignature(rawBody, req) {
  if (!APP_SECRET) return { ok: true, skipped: true };
  const header = req.headers['x-trello-webhook'];
  if (!header) return { ok: false, reason: 'missing x-trello-webhook' };
  const callback = CALLBACK_URL || `http://${req.headers.host}${req.url}`;
  const digest = crypto.createHmac('sha1', APP_SECRET).update(rawBody + callback).digest('base64');
  return { ok: crypto.timingSafeEqual(Buffer.from(digest), Buffer.from(String(header))), skipped: false };
}
function applyTrelloAction(payload) {
  const action = payload?.action || {};
  const type = action.type;
  // Trello is the source of truth. We intentionally do not mirror events into
  // the deleted local Kanban board anymore; this function only records that the
  // event was accepted and logged.
  return { changed: false, summary: 'Trello source-of-truth event logged.', type };
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  // Health check — bridge alive + Docker trello-gateway reachable (no raw Trello creds here)
  if (url.pathname === '/health' && req.method === 'GET') {
    checkGatewayHealth()
      .then(trello => send(res, 200, JSON.stringify({ status: 'ok', uptime: process.uptime(), port: PORT, trello })))
      .catch(err => send(res, 503, JSON.stringify({ status: 'degraded', uptime: process.uptime(), port: PORT, trello: { connected: false, via: 'gateway', error: err.message } })));
    return;
  }

  if (url.pathname !== '/trello') return send(res, 404, 'not found');
  if (url.searchParams.get('token') !== TOKEN) return send(res, 401, 'bad token');
  // Trello validates callbackURL with HEAD and requires 200.
  if (req.method === 'HEAD') return send(res, 200);
  if (req.method === 'GET') return send(res, 200, 'trello bridge ok');
  if (req.method !== 'POST') return send(res, 405, 'method not allowed');

  let raw = '';
  req.setEncoding('utf8');
  req.on('data', chunk => { raw += chunk; if (raw.length > 1024 * 512) req.destroy(); });
  req.on('end', () => {
    const sig = verifySignature(raw, req);
    if (!sig.ok) return send(res, 401, 'bad signature');
    const payload = safeJsonParse(raw);
    if (!payload) return send(res, 400, 'bad json');
    const record = { at: new Date().toISOString(), headers: { 'x-trello-webhook': Boolean(req.headers['x-trello-webhook']) }, payload };
    appendJsonl('events.jsonl', record);
    const result = applyTrelloAction(payload);
    appendJsonl('applied.jsonl', { at: new Date().toISOString(), result });
    const actionable = actionableFromTrelloAction(payload);
    if (actionable) {
      appendJsonl('actionable.jsonl', actionable);
      const queued = queueActionable(actionable);
      const target = wakeTarget(actionable);
      if (target) {
        wakeOpenClaw(actionable, target)
          .then(wake => appendJsonl('wakes.jsonl', { at: new Date().toISOString(), actionId: actionable.actionId, queued, wake, target }))
          .catch(err => appendJsonl('wakes.jsonl', { at: new Date().toISOString(), actionId: actionable.actionId, queued, wake: { woke: false, reason: err?.message || String(err) }, target }));
      } else {
        appendJsonl('wakes.jsonl', { at: new Date().toISOString(), actionId: actionable.actionId, queued, wake: { woke: false, reason: actionable.kind === 'trello_card_moved_to_reschedule' ? 'handled_by_queue_worker' : 'silent_move' }, target: null });
      }
    }
    send(res, 200, 'ok');
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`trello bridge listening on 0.0.0.0:${PORT}`);
  console.log(`local callback path: /trello?token=[redacted]`);
  if (TRELLO_API_KEY && TRELLO_API_TOKEN) {
    pollTrelloFallback()
      .then(count => console.log(`trello fallback poll complete unseen=${count}`))
      .catch(err => appendJsonl('errors.jsonl', { at: new Date().toISOString(), source: 'trello-poll-fallback', error: err?.message || String(err) }));
    setInterval(() => {
      pollTrelloFallback()
        .catch(err => appendJsonl('errors.jsonl', { at: new Date().toISOString(), source: 'trello-poll-fallback', error: err?.message || String(err) }));
    }, 60_000).unref();
  } else {
    console.log('trello fallback poll disabled: missing Trello API credentials');
  }
  // Gog auth health canary — deterministic check every 5 min
  gogAuthHealthCheck();
  _gogHealthInterval = setInterval(gogAuthHealthCheck, GOG_HEALTH_CHECK_MS).unref();
  // Drive sync watcher — uploads new Reports/ files to Drive + shares
  const watcherPath = path.join(BRIDGE, 'drive_sync_watcher.mjs');
  if (fs.existsSync(watcherPath)) {
    const watcher = spawn(process.execPath, [watcherPath], {
      cwd: ROOT, detached: true, stdio: ['ignore', 'pipe', 'pipe'],
    });
    watcher.stdout.on('data', d => process.stdout.write(`[drive-sync] ${d}`));
    watcher.stderr.on('data', d => process.stderr.write(`[drive-sync] ${d}`));
    watcher.on('error', e => console.error('drive-sync: spawn failed', e?.message || String(e)));
    watcher.unref();
  } else {
    console.log('drive-sync: watcher script not found, skipping');
  }
});
