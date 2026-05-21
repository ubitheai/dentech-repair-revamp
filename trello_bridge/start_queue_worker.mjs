#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import os from 'node:os';

const ROOT = '/home/node/.openclaw/workspace';
const STATE = path.join(ROOT, 'trello_bridge/state');
const PID_FILE = path.join(STATE, 'queue_worker.pid');
const MONITOR_PID_FILE = path.join(STATE, 'start_queue_worker.pid');
const LOG_FILE = path.join(STATE, 'queue_worker.log');
fs.mkdirSync(STATE, { recursive: true });


const LOCK_FILE = path.join(STATE, "queue_worker.monitor.lock");

function readLock() {
  try {
    const raw = fs.readFileSync(LOCK_FILE, "utf8").trim();
    const [host, pidStr] = raw.split(":");
    return { host, pid: Number(pidStr) };
  } catch {
    return null;
  }
}

function acquireMonitorLock() {
  const payload = `${os.hostname()}:${process.pid}`;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      fs.writeFileSync(LOCK_FILE, payload, { flag: "wx" });
      return;
    } catch (err) {
      if (err?.code !== "EEXIST") throw err;
    }
    const cur = readLock();
    if (cur && cur.host === os.hostname() && alive(cur.pid)) {
      console.log(`queue worker monitor already running pid=${cur.pid}`);
      process.exit(process.env.OPENCLAW_TRELLO_QUEUE_WORKER_SERVICE === "1" ? 1 : 0);
    }
    try { fs.unlinkSync(LOCK_FILE); } catch {}
  }
  console.log("queue worker monitor lock busy");
  process.exit(process.env.OPENCLAW_TRELLO_QUEUE_WORKER_SERVICE === "1" ? 1 : 0);
}

acquireMonitorLock();

function clearStalePidFile(pidFile) {
  try {
    const pid = Number(fs.readFileSync(pidFile, "utf8").trim());
    if (!alive(pid)) fs.unlinkSync(pidFile);
  } catch {}
}

const WORKER_SCRIPT = path.join(ROOT, 'scripts/trello/active/trello_queue_worker.mjs');

function alive(pid) {
  if (!pid || Number.isNaN(pid)) return false;
  try { process.kill(pid, 0); return true; } catch { return false; }
}

// Check if queue worker already running
function checkPid(pidFile) {
  try {
    const pid = Number(fs.readFileSync(pidFile, 'utf8').trim());
    if (alive(pid)) {
      console.log(`${path.basename(pidFile, '.pid')} already running pid=${pid}`);
      process.exit(0);
    }
  } catch {}
}

clearStalePidFile(PID_FILE);
clearStalePidFile(MONITOR_PID_FILE);

// Write monitor PID immediately — before any async work
fs.writeFileSync(MONITOR_PID_FILE, String(process.pid));
process.on('exit', () => { try { fs.unlinkSync(MONITOR_PID_FILE); } catch {} });
process.on('SIGINT', () => process.exit(0));
process.on('SIGTERM', () => process.exit(0));

const out = fs.openSync(LOG_FILE, 'a');
const append = (msg) => {
  const line = `${new Date().toISOString()} ${msg}\n`;
  fs.appendFileSync(LOG_FILE, line);
};

let restartCount = 0;
const MAX_RESTARTS = 50;
const RESTART_DELAY_MS = 2000;

async function run() {
  while (restartCount < MAX_RESTARTS) {
    const child = spawn(process.execPath, [WORKER_SCRIPT], {
      cwd: ROOT,
      detached: false,  // not detached — we monitor and respawn
      stdio: ['ignore', out, out],
      env: { ...process.env, OPENCLAW_TRELLO_QUEUE_WORKER_STARTED_BY: 'startup-hook' },
    });
    fs.writeFileSync(PID_FILE, String(child.pid));
    restartCount++;
    append(`queue worker started pid=${child.pid} restart=${restartCount}`);

    await new Promise(resolve => child.on('exit', (code) => {
      append(`queue worker exited pid=${child.pid} code=${code} restart=${restartCount}`);
      resolve();
    }));

    if (restartCount >= MAX_RESTARTS) {
      append('queue worker reached max restarts — giving up');
      break;
    }

    await new Promise(resolve => setTimeout(resolve, RESTART_DELAY_MS));
  }
}

run().catch(err => {
  append(`queue worker monitor fatal: ${err?.message || String(err)}`);
  process.exit(1);
});
