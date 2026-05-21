#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
const stateDir = '/home/node/.openclaw/workspace/trello_bridge/state';
const pendingFile = path.join(stateDir, 'actionable_pending.jsonl');
const handledFile = path.join(stateDir, 'actionable_handled_ids.json');
const inFlightFile = path.join(stateDir, 'actionable_inflight.json');
const lockFile = path.join(stateDir, 'actionable_next.lock');
const inflightTtlMs = Number(process.env.TRELLO_ACTION_INFLIGHT_TTL_MS || 20 * 60 * 1000);
const lockTtlMs = Number(process.env.TRELLO_ACTION_LOCK_TTL_MS || 2 * 60 * 1000);
function readJson(file, fallback) { try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return fallback; } }
function writeJson(file, data) { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, JSON.stringify(data, null, 2)); }
class NoActions extends Error {}
function noActions() { console.log('NO_TRELLO_ACTIONS'); throw new NoActions(); }
function isFreshInflight(inflight, handled) {
  if (!inflight?.actionId || handled.has(inflight.actionId)) return false;
  const reservedAt = Date.parse(inflight.reservedAt || '');
  return Number.isFinite(reservedAt) && Date.now() - reservedAt < inflightTtlMs;
}
function removeStaleLockIfPresent() {
  try {
    const stat = fs.statSync(lockFile);
    if (Date.now() - stat.mtimeMs > lockTtlMs) fs.rmSync(lockFile, { force: true });
  } catch (err) {
    if (err?.code !== 'ENOENT') throw err;
  }
}
let lockFd;
try {
  fs.mkdirSync(stateDir, { recursive: true });
  removeStaleLockIfPresent();
  try {
    lockFd = fs.openSync(lockFile, 'wx');
    fs.writeFileSync(lockFd, JSON.stringify({ pid: process.pid, createdAt: new Date().toISOString() }));
  } catch (err) {
    if (err?.code === 'EEXIST') noActions();
    throw err;
  }

  if (!fs.existsSync(pendingFile)) noActions();
  const handled = new Set(readJson(handledFile, []));
  const inflight = readJson(inFlightFile, null);
  if (isFreshInflight(inflight, handled)) noActions();

  const entries = fs.readFileSync(pendingFile, 'utf8')
    .split(/\n/).filter(Boolean)
    .map(line => { try { return JSON.parse(line); } catch { return null; } })
    .filter(Boolean);
  const next = entries.find(e => e?.actionId && !handled.has(e.actionId));
  if (!next) noActions();
  writeJson(inFlightFile, { ...next, reservedAt: new Date().toISOString(), leaseMs: inflightTtlMs });
  console.log(JSON.stringify(next, null, 2));
} catch (err) {
  if (!(err instanceof NoActions)) throw err;
} finally {
  if (lockFd !== undefined) {
    fs.closeSync(lockFd);
    fs.rmSync(lockFile, { force: true });
  }
}
