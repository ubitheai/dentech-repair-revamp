#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

const ROOT = '/home/node/.openclaw/workspace';
const BRIDGE = path.join(ROOT, 'trello_bridge');
const STATE = path.join(BRIDGE, 'state');
const PID_FILE = path.join(STATE, 'server.pid');
const LOG_FILE = path.join(STATE, 'server.log');
fs.mkdirSync(STATE, { recursive: true });

function alive(pid) {
  if (!pid || Number.isNaN(pid)) return false;
  try { process.kill(pid, 0); return true; } catch { return false; }
}
try {
  const pid = Number(fs.readFileSync(PID_FILE, 'utf8').trim());
  if (alive(pid)) {
    console.log(`trello bridge already running pid=${pid}`);
    process.exit(0);
  }
} catch {}

const out = fs.openSync(LOG_FILE, 'a');
const child = spawn(process.execPath, [path.join(BRIDGE, 'server.mjs')], {
  cwd: ROOT,
  detached: true,
  stdio: ['ignore', out, out],
  env: { ...process.env, OPENCLAW_TRELLO_BRIDGE_STARTED_BY: 'startup-hook' },
});
child.unref();
fs.writeFileSync(PID_FILE, String(child.pid));
console.log(`started trello bridge pid=${child.pid}`);
