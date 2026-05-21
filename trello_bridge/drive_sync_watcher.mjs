#!/usr/bin/env node
// drive_sync_watcher.mjs
// Watches Docs/Reports/ for new/changed files, uploads to Drive, shares with
// adriellpz@gmail.com, and refreshes the master document sheet.
// Fully deterministic — no AI involvement. Runs alongside the bridge.

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = '/home/node/.openclaw/workspace';
const DOCS_DIR = path.join(ROOT, 'Docs');
const STATE_DIR = path.join(ROOT, 'trello_bridge', 'state');
const DRIVE_CURSOR = path.join(STATE_DIR, 'drive_sync_cursor.json');
const GOG = process.env.GOG_BIN || '/usr/local/bin/gog';
const GOG_ACCOUNT = process.env.GOG_ACCOUNT || 'ubitheai@gmail.com';
const ADRIEL_EMAIL = 'adriellpz@gmail.com';
const PID_FILE = path.join(STATE_DIR, 'drive_sync_watcher.pid');
const POLL_MS = 30_000;
const MASTER_SHEET_SCRIPT = path.join(ROOT, 'scripts/trello/active/update_master_document_list.mjs');

// Drive parent folder IDs
const DRIVE_FOLDER_MAP = {
  'Reports and Research': '1DJ62MEiWUdM3ml6dCX14svFYMWHwbA46',
  'Internal Docs': '1fm5ENXmiGT1bI1plK69Q957zUMH60Dif',
  'Job Applications': '14ncB9IcDYvV-R59UdCiCgK8MO-Ocg1qc',
  'Personal Admin': '14fgvEndHVp9cYZYeaAdAjbj6k44rvx7w',
  'Projects': '13EFBPFHxh5u0jEh9V9RAFJaF1DtpFaKD',
  'Exports and Backups': '14OOm_7cv0r3JyrxUAZiZd8JsvjOulXIK',
};

fs.mkdirSync(STATE_DIR, { recursive: true });

function readCursor() {
  try { return JSON.parse(fs.readFileSync(DRIVE_CURSOR, 'utf8')); } catch { return { lastSync: 0 }; }
}
function writeCursor(c) { fs.writeFileSync(DRIVE_CURSOR, JSON.stringify(c, null, 2)); }

function gog(args, opts = {}) {
  const fullArgs = [...args, '--account', GOG_ACCOUNT, '--no-input'];
  if (opts.json !== false) fullArgs.push('--json');
  const result = execFileSync(GOG, fullArgs, {
    env: {
      ...process.env,
      GOG_KEYRING_BACKEND: process.env.GOG_KEYRING_BACKEND || 'file',
      GOG_KEYRING_PASSWORD: process.env.GOG_KEYRING_PASSWORD || '',
    },
    encoding: 'utf8',
    maxBuffer: 10 * 1024 * 1024,
    timeout: 30_000,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  return opts.json !== false ? JSON.parse(result || '{}') : result;
}

function findDriveFolder(reportPath) {
  // Map local paths → Drive folders
  const rel = path.relative(ROOT, reportPath);
  if (rel.startsWith('Docs/Reports')) return DRIVE_FOLDER_MAP['Reports and Research'];
  if (rel.startsWith('Docs/Internal Docs')) return DRIVE_FOLDER_MAP['Internal Docs'];
  if (rel.startsWith('Docs/Job Applications')) return DRIVE_FOLDER_MAP['Job Applications'];
  if (rel.startsWith('Docs/Personal Admin')) return DRIVE_FOLDER_MAP['Personal Admin'];
  if (rel.startsWith('Docs/Projects')) return DRIVE_FOLDER_MAP['Projects'];
  if (rel.startsWith('Docs/Exports and Backups')) return DRIVE_FOLDER_MAP['Exports and Backups'];
  return DRIVE_FOLDER_MAP['Reports and Research']; // default
}

function hasDriveSidecar(filePath) {
  const sidecar = filePath + '.drive.json';
  try {
    const meta = JSON.parse(fs.readFileSync(sidecar, 'utf8'));
    return meta.id ? meta : null;
  } catch { return null; }
}

function writeDriveSidecar(filePath, meta) {
  fs.writeFileSync(filePath + '.drive.json', JSON.stringify(meta, null, 2));
}

async function syncFile(filePath) {
  const stat = fs.statSync(filePath);
  if (!stat.isFile()) return;

  const existing = hasDriveSidecar(filePath);

  // Upload or replace
  const parentId = findDriveFolder(filePath);
  const fileName = path.basename(filePath);
  let result;
  if (existing) {
    result = gog(['drive', 'replace', existing.id, filePath, '--name', fileName]);
  } else {
    result = gog(['drive', 'upload', filePath, '--name', fileName, '--parent', parentId]);
  }

  const fileId = result?.file?.id || result?.id || existing?.id;
  if (!fileId) {
    console.error(`sync: upload succeeded but no fileId for ${filePath}`);
    return;
  }

  // Share with Adriel as reader
  try {
    gog(['drive', 'share', fileId, '--to', 'user', '--email', ADRIEL_EMAIL, '--role', 'writer']);
  } catch (shareErr) {
    console.error(`sync: share failed for ${filePath}:`, shareErr?.message || String(shareErr));
  }

  // Write/update sidecar
  const link = result?.file?.webViewLink || result?.link || `https://drive.google.com/open?id=${fileId}`;
  writeDriveSidecar(filePath, {
    id: fileId,
    name: fileName,
    parent: parentId,
    webViewLink: link,
    uploadedAt: new Date().toISOString(),
    sourcePath: filePath,
  });

  console.log(`sync: uploaded + shared ${fileName} -> ${link}`);
}

let _syncing = false;
async function syncCycle() {
  if (_syncing) return; // prevent re-entry
  _syncing = true;
  try {
    const cursor = readCursor();
    const now = Date.now();
    const newFiles = [];
    const changedFiles = [];

    walkDir(DOCS_DIR, (filePath, stat) => {
      if (stat.mtimeMs > cursor.lastSync) {
        const ext = path.extname(filePath).toLowerCase();
        if (['.md', '.pdf', '.txt', '.png', '.jpg', '.jpeg', '.gif', '.svg', '.csv', '.json', '.html'].includes(ext)) {
          newFiles.push(filePath);
        }
      }
    });

    if (newFiles.length === 0) {
      writeCursor({ lastSync: now, lastCheck: new Date().toISOString() });
      return;
    }

    console.log(`sync: ${newFiles.length} new/changed files detected`);
    for (const fp of newFiles) {
      try { await syncFile(fp); } catch (e) {
        console.error(`sync: failed for ${fp}:`, e?.message || String(e));
      }
    }

    // Refresh master document sheet
    try {
      execFileSync(process.execPath, [MASTER_SHEET_SCRIPT], {
        env: {
          ...process.env,
          GOG_KEYRING_BACKEND: process.env.GOG_KEYRING_BACKEND || 'file',
          GOG_KEYRING_PASSWORD: process.env.GOG_KEYRING_PASSWORD || '',
        },
        encoding: 'utf8',
        timeout: 120_000,
        stdio: ['ignore', 'pipe', 'pipe'],
      });
      console.log('sync: master document sheet refreshed');
    } catch (e) {
      console.error('sync: master sheet refresh failed:', e?.message || String(e));
    }

    writeCursor({ lastSync: now, lastCheck: new Date().toISOString() });
  } finally {
    _syncing = false;
  }
}

function walkDir(dir, fn) {
  try {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walkDir(full, fn);
      else if (entry.isFile()) {
        try {
          const stat = fs.statSync(full);
          fn(full, stat);
        } catch { /* race: file may have disappeared */ }
      }
    }
  } catch { /* dir may not exist */ }
}

// Use fs.watch for low-latency detection, with poll as fallback
let _fsWatchDebounce = null;
function startFsWatch() {
  let ready = false;
  try {
    const watcher = fs.watch(DOCS_DIR, { recursive: true }, (eventType, filename) => {
      if (!filename || filename.startsWith('.')) return;
      // Debounce rapid writes
      if (_fsWatchDebounce) clearTimeout(_fsWatchDebounce);
      _fsWatchDebounce = setTimeout(() => {
        syncCycle().catch(e => console.error('sync: fsWatch cycle error:', e?.message || String(e)));
      }, 5000);
    });
    watcher.on('error', (err) => {
      console.error('sync: fs.watch error, falling back to poll only:', err?.message || String(err));
      watcher.close();
      ready = false;
    });
    ready = true;
  } catch (err) {
    console.error('sync: fs.watch unavailable, using poll only:', err?.message || String(err));
  }
  return ready;
}

// PID guard — avoid duplicates on bridge restart
function checkPid() {
  try {
    const oldPid = Number(fs.readFileSync(PID_FILE, 'utf8').trim());
    if (oldPid > 0 && oldPid !== process.pid) {
      try { process.kill(oldPid, 0); console.log(`sync: already running pid=${oldPid}, exiting`); process.exit(0); } catch {}
    }
  } catch {}
  fs.writeFileSync(PID_FILE, String(process.pid));
}
checkPid();

// Main
const watchReady = startFsWatch();
console.log(`sync: watcher started (fsWatch=${watchReady}, poll=${POLL_MS / 1000}s)`);

// Initial scan
syncCycle().catch(e => console.error('sync: initial cycle error:', e?.message || String(e)));

// Poll fallback
setInterval(() => syncCycle().catch(e => console.error('sync: poll cycle error:', e?.message || String(e))), POLL_MS).unref();
