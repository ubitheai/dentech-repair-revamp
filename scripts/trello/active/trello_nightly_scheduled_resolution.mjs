#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const bridgeEnv = '/home/node/.openclaw/workspace/trello_bridge/.env';
for (const line of fs.existsSync(bridgeEnv) ? fs.readFileSync(bridgeEnv, 'utf8').split(/\r?\n/) : []) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
}

const key = process.env.TRELLO_API_KEY;
const token = process.env.TRELLO_API_TOKEN;
const board = process.env.TRELLO_BOARD_ID || '69f96aafc342ad1c89f48e0c';
if (!key || !token) throw new Error('Missing TRELLO_API_KEY/TRELLO_API_TOKEN');

const args = new Set(process.argv.slice(2));
const argValue = (name) => {
  const prefix = `${name}=`;
  const hit = process.argv.slice(2).find(a => a.startsWith(prefix));
  if (hit) return hit.slice(prefix.length);
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : undefined;
};
const dryRun = args.has('--dry-run') || !args.has('--apply-safe');
if (!dryRun) throw new Error('--apply-safe is intentionally not implemented; this helper is dry-run/report-only.');

const lockPath = argValue('--lock') || '/home/node/.openclaw/workspace/trello_bridge/state/nightly_scheduled_resolution.lock';
const statePath = argValue('--cron-state') || '/home/node/.openclaw/cron/jobs-state.json';
const reportPath = argValue('--report');
const fixturePath = argValue('--fixture');
const now = new Date();
const lockTtlMs = 90 * 60 * 1000;
const protectedJobIds = new Set([
  '244ab68a-bb03-4bf1-8d19-22d5caaa3b5d', // Trello completion confirmation check
  '66f8c6b6-cd26-418b-9af8-039ade2fc958', // Cheryl nightly 3-day schedule review
  'e272d1c9-6d5c-4618-a30f-7b1ec6bdd8c6', // Trello proactive work sweep
]);

function readJson(file) { try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return null; } }
function calendarLinks(desc) { return [...String(desc || '').matchAll(/https:\/\/www\.google\.com\/calendar\/event\?eid=[^\s)\]]+/g)].map(m => m[0]); }
function calendarTime(desc) { return String(desc || '').match(/Calendar time:\s*([^\n]+)/i)?.[1]?.trim() || ''; }
function parseCalendarEnd(desc) {
  const iso = [...calendarTime(desc).matchAll(/\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}/g)].pop()?.[0];
  return iso ? new Date(iso) : null;
}
function stripPrefix(name) { return String(name || '').replace(/^P[123]\s*-\s*/i, '').trim(); }
function includesAny(text, patterns) { return patterns.some(re => re.test(text)); }
function classify(card) {
  const title = stripPrefix(card.name);
  const text = `${title}\n${card.desc || ''}`.toLowerCase();
  const links = calendarLinks(card.desc);
  const calEnd = parseCalendarEnd(card.desc);
  const needsHuman = includesAny(text, [/adriel/, /review/, /choose/, /approval/, /pay\b/, /order\b/, /upload/, /download/, /tax/, /therapy/, /xfinity/, /lodging/, /dog walk/, /sciatica/, /planet fitness/, /lora/, /wife/, /date/]);
  const gated = includesAny(text, [/credential/, /paid/, /production/, /deploy/, /oauth/, /account security/, /blocked until/, /permission/]);
  const ubiOwned = includesAny(text, [/ubi-only/, /no adriel calendar event needed/, /\btrello_[a-z0-9_]+\.mjs\b/, /\bhelper\b/, /local report/, /openclaw/, /marcos report/, /automation/]);
  if (gated) return ['blocked_or_approval_gated', 'contains paid/credential/approval/production-style gate'];
  if (links.length !== 1 || /reschedule|stale|missing calendar|multiple events/i.test(card.desc || '')) return ['needs_cheryl_reschedule_or_calendar_fix', `calendar links found: ${links.length}`];
  if (calEnd && calEnd <= now && needsHuman) return ['needs_adriel_confirmation', `scheduled block ended ${calEnd.toISOString()}`];
  if (needsHuman) return ['needs_adriel_confirmation', 'human-owned Scheduled card'];
  if (ubiOwned) return ['safe_ubi_actions_available', 'Ubi/system-owned work appears safe to inspect or advance without Calendar mutation'];
  if (calEnd && calEnd > now) return ['already_clean', `future calendar end ${calEnd.toISOString()}`];
  return ['already_clean', 'no safe dry-run action identified'];
}
async function api(pathname) {
  const sep = pathname.includes('?') ? '&' : '?';
  const res = await fetch(`https://api.trello.com/1/${pathname}${sep}key=${encodeURIComponent(key)}&token=${encodeURIComponent(token)}`);
  const text = await res.text();
  if (!res.ok) throw new Error(`${res.status} ${text}`);
  return JSON.parse(text);
}
function activeProtectedJobs() {
  if (args.has('--ignore-protected-active')) return [];
  const state = readJson(statePath);
  const jobs = state?.jobs || {};
  return Object.entries(jobs).filter(([id, entry]) => protectedJobIds.has(id) && entry?.state?.runningAtMs).map(([id, entry]) => ({ id, runningAtMs: entry.state.runningAtMs }));
}

fs.mkdirSync(path.dirname(lockPath), { recursive: true });
let lockFd;
try {
  lockFd = fs.openSync(lockPath, 'wx');
  fs.writeFileSync(lockFd, JSON.stringify({ pid: process.pid, startedAt: now.toISOString() }));
} catch (err) {
  if (err.code !== 'EEXIST') throw err;
  const stat = fs.statSync(lockPath);
  const ageMs = Date.now() - stat.mtimeMs;
  const result = { checkedAt: now.toISOString(), dryRun: true, status: ageMs > lockTtlMs ? 'STALE_LOCK_PRESENT' : 'SKIPPED_ACTIVE_LOCK', lockPath, lockAgeMinutes: Math.round(ageMs / 60000) };
  console.log(JSON.stringify(result, null, 2));
  process.exit(0);
}

try {
  const active = activeProtectedJobs();
  if (active.length) {
    const result = { checkedAt: now.toISOString(), dryRun: true, status: 'SKIPPED_PROTECTED_JOB_ACTIVE', protectedJobs: active };
    console.log(JSON.stringify(result, null, 2));
  } else {
    const lists = fixturePath
      ? readJson(fixturePath)
      : await api(`boards/${board}/lists?fields=id,name,closed&cards=open&card_fields=id,name,desc,due,start,shortUrl,idList,closed,labels,idMembers`);
    if (!Array.isArray(lists)) throw new Error('--fixture must contain a Trello lists array');
    const scheduled = lists.find(l => !l.closed && l.name === 'Scheduled');
    const report = {
      checkedAt: now.toISOString(),
      dryRun: true,
      status: 'OK',
      counts: {},
      safe_ubi_actions_available: [],
      needs_adriel_confirmation: [],
      needs_cheryl_reschedule_or_calendar_fix: [],
      blocked_or_approval_gated: [],
      skip_protected: [],
      already_clean: [],
    };
    for (const card of scheduled?.cards || []) {
      const [bucket, reason] = classify(card);
      report[bucket].push({ name: card.name, url: card.shortUrl, reason });
    }
    for (const bucket of Object.keys(report).filter(k => Array.isArray(report[k]))) report.counts[bucket] = report[bucket].length;
    if (reportPath) {
      fs.mkdirSync(path.dirname(reportPath), { recursive: true });
      fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
    }
    console.log(JSON.stringify(report, null, 2));
  }
} finally {
  try { if (lockFd) fs.closeSync(lockFd); } catch {}
  try { fs.unlinkSync(lockPath); } catch {}
}
