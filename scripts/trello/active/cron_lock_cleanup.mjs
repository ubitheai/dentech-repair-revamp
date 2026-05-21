#!/usr/bin/env node
/**
 * Clean stale cron lock files (>1 hour old).
 * Runs from cron every 2 hours.
 */
import fs from 'node:fs';
import path from 'node:path';

const CRON_RUNS_DIR = '/home/node/.openclaw/cron/runs';
const ONE_HOUR_MS = 60 * 60 * 1000;
const now = Date.now();
let cleaned = 0;

if (fs.existsSync(CRON_RUNS_DIR)) {
  for (const entry of fs.readdirSync(CRON_RUNS_DIR)) {
    if (!entry.endsWith('.jsonl.lock')) continue;
    const lockPath = path.join(CRON_RUNS_DIR, entry);
    try {
      const stat = fs.statSync(lockPath);
      if (now - stat.mtimeMs > ONE_HOUR_MS) {
        fs.unlinkSync(lockPath);
        cleaned++;
      }
    } catch {}
  }
}

console.log(JSON.stringify({ cleanedLockFiles: cleaned }));
