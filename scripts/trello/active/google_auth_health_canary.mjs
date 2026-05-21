#!/usr/bin/env node
import { execFileSync } from 'node:child_process';

const account = process.env.GOG_ACCOUNT || 'ubitheai@gmail.com';
const calendarId = process.env.GOOGLE_CALENDAR_ID || 'adriellpz@gmail.com';
const env = { ...process.env, PATH: `/home/node/.openclaw/tools/gogcli:${process.env.PATH || ''}` };
try { env.GOG_KEYRING_PASSWORD ||= execFileSync('cat', ['/home/node/.openclaw/credentials/gog-keyring-password'], { encoding: 'utf8' }).trim(); } catch {}
function run(name, args) {
  try {
    execFileSync('gog', [...args, '--account', account, '--json', '--no-input'], { env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    return { name, ok: true };
  } catch (e) {
    const msg = `${e.stderr || e.stdout || e.message || e}`;
    const authFailure = /disabled_client|invalid_grant|access_denied|unauthorized_client|admin_policy_enforced|No tokens stored|not enabled/i.test(msg);
    return { name, ok: false, authFailure, error: msg.slice(0, 500) };
  }
}
const checks = [
  run('calendar_read', ['calendar', 'events', calendarId, '--from', new Date().toISOString(), '--to', new Date(Date.now() + 3600000).toISOString(), '--max', '1']),
  run('drive_read', ['drive', 'ls']),
  run('gmail_labels', ['gmail', 'labels', 'list']),
  run('sheets_read', ['sheets', 'get', '1d6EwbIplxVDbk3uE_nTW068eLqzpZUrLjrXDSpIDIAs', 'A1:A1']),
];
const ok = checks.every(c => c.ok);
console.log(JSON.stringify({ ok, account, calendarId, checkedAt: new Date().toISOString(), checks }, null, 2));
process.exit(ok ? 0 : 2);
