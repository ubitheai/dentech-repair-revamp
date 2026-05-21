#!/usr/bin/env node
import { execFileSync } from 'node:child_process';

const ACCOUNT = process.env.GOG_ACCOUNT || 'ubitheai@gmail.com';
const SHEET_ID = process.env.MASTER_DOCUMENT_LIST_SHEET_ID || '1fwn7aK_TdsvnIszN_1yzbqRrpbyhWrpaLl_ROtgRWe8';
const GOG = process.env.GOG_BIN || 'gog';
const MAX_PAGES = Number(process.env.MASTER_DOCUMENT_LIST_MAX_PAGES || 20);
const MAX_DOC_SUMMARY_CHARS = Number(process.env.MASTER_DOCUMENT_LIST_SUMMARY_CHARS || 220);
const FOLDER_PATHS = new Map(Object.entries({
  '1HisJFtKKbDL0HMSGbcY-1fw-iKda2j0p': 'Ubi Master Folder',
  '1fm5ENXmiGT1bI1plK69Q957zUMH60Dif': 'Ubi Master Folder / Internal Docs',
  '14ncB9IcDYvV-R59UdCiCgK8MO-Ocg1qc': 'Ubi Master Folder / Job Applications',
  '1DJ62MEiWUdM3ml6dCX14svFYMWHwbA46': 'Ubi Master Folder / Reports and Research',
  '14fgvEndHVp9cYZYeaAdAjbj6k44rvx7w': 'Ubi Master Folder / Personal Admin',
  '13EFBPFHxh5u0jEh9V9RAFJaF1DtpFaKD': 'Ubi Master Folder / Projects',
  '14OOm_7cv0r3JyrxUAZiZd8JsvjOulXIK': 'Ubi Master Folder / Exports and Backups',
}));

const env = {
  ...process.env,
  PATH: `/home/node/.openclaw/tools/gogcli:${process.env.PATH || ''}`,
};
try {
  env.GOG_KEYRING_PASSWORD ||= execFileSync('cat', ['/home/node/.openclaw/credentials/gog-keyring-password'], { encoding: 'utf8' }).trim();
} catch {}

function gog(args, { json = true, maxBuffer = 20 * 1024 * 1024 } = {}) {
  const fullArgs = [...args, '--account', ACCOUNT, '--no-input'];
  if (json) fullArgs.push('--json');
  const out = execFileSync(GOG, fullArgs, { env, encoding: 'utf8', maxBuffer, stdio: ['ignore', 'pipe', 'pipe'] });
  return json ? JSON.parse(out || '{}') : out;
}

function cleanSummary(text) {
  return String(text || '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_DOC_SUMMARY_CHARS);
}

function drivePath(file) {
  const parents = file.parents || [];
  const parentPath = parents.map(id => FOLDER_PATHS.get(id)).find(Boolean);
  return parentPath ? `${parentPath} / ${file.name || ''}` : `Unfiled or external parent / ${file.name || ''}`;
}

function docSummary(file) {
  if (file.mimeType === 'application/vnd.google-apps.document') {
    try {
      const text = gog(['docs', 'export', file.id, '--format', 'txt', '--out', '-'], { json: false, maxBuffer: 5 * 1024 * 1024 });
      const summary = cleanSummary(text);
      return summary || 'Google Doc, no body text detected.';
    } catch (err) {
      return 'Google Doc. Summary export was unavailable during refresh.';
    }
  }
  if (file.mimeType === 'application/vnd.google-apps.spreadsheet') {
    try {
      const meta = gog(['sheets', 'metadata', file.id]);
      const tabs = (meta?.sheets || meta?.spreadsheet?.sheets || [])
        .map(s => s?.properties?.title)
        .filter(Boolean);
      return tabs.length ? `Google Sheet with tabs: ${tabs.join(', ')}` : 'Google Sheet.';
    } catch {
      return 'Google Sheet.';
    }
  }
  if (file.mimeType === 'application/vnd.google-apps.presentation') return 'Google Slides presentation.';
  if (file.mimeType === 'application/vnd.google-apps.form') return 'Google Form.';
  if (file.mimeType === 'application/pdf') return 'PDF document.';
  return file.mimeType || 'Drive file.';
}

async function main() {
  const query = [
    "trashed=false",
    'and',
    "'me' in owners",
    'and',
    '(',
    "mimeType='application/vnd.google-apps.document'",
    "or mimeType='application/vnd.google-apps.spreadsheet'",
    "or mimeType='application/vnd.google-apps.presentation'",
    "or mimeType='application/vnd.google-apps.form'",
    "or mimeType='application/pdf'",
    ')',
  ].join(' ');

  const files = [];
  let page;
  for (let i = 0; i < MAX_PAGES; i++) {
    const args = ['drive', 'search', query, '--raw-query', '--max', '100'];
    if (page) args.push('--page', page);
    const result = gog(args);
    files.push(...(result.files || []));
    page = result.nextPageToken;
    if (!page) break;
  }

  const unique = [...new Map(files.map(f => [f.id, f])).values()];
  const rows = [['Date Created', 'Title', 'Path', 'Summary', 'Link']];
  for (const file of unique) {
    let details = file;
    try { details = gog(['drive', 'get', file.id]).file || file; } catch {}
    rows.push([
      details.createdTime ? details.createdTime.slice(0, 10) : '',
      details.name || '',
      drivePath(details),
      docSummary(details),
      details.webViewLink || `https://drive.google.com/open?id=${details.id}`,
    ]);
  }

  rows.splice(1, rows.length - 1, ...rows.slice(1).sort((a, b) => String(b[0]).localeCompare(String(a[0])) || String(a[1]).localeCompare(String(b[1]))));
  gog(['sheets', 'clear', SHEET_ID, 'Sheet1!A:E']);
  gog(['sheets', 'update', SHEET_ID, `Sheet1!A1:E${rows.length}`, '--values-json', JSON.stringify(rows), '--input', 'USER_ENTERED']);
  try { gog(['sheets', 'freeze', SHEET_ID, '--rows', '1']); } catch {}
  try { gog(['sheets', 'resize-columns', SHEET_ID, 'A:E']); } catch {}

  console.log(JSON.stringify({ ok: true, sheetId: SHEET_ID, count: rows.length - 1, refreshedAt: new Date().toISOString(), url: `https://docs.google.com/spreadsheets/d/${SHEET_ID}/edit` }, null, 2));
}

main().catch(err => {
  console.error(err?.stack || err);
  process.exit(1);
});
