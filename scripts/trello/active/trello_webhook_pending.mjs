#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const file = '/home/node/.openclaw/workspace/trello_bridge/state/actionable.jsonl';
const stateFile = '/home/node/.openclaw/workspace/trello_bridge/state/actionable_cursor.json';
function readState() {
  try { return JSON.parse(fs.readFileSync(stateFile, 'utf8')); } catch { return { offset: 0 }; }
}
function writeState(s) {
  fs.mkdirSync(path.dirname(stateFile), { recursive: true });
  fs.writeFileSync(stateFile, JSON.stringify(s, null, 2));
}
if (!fs.existsSync(file)) {
  console.log('NO_TRELLO_ACTIONS');
  process.exit(0);
}
const st = readState();
const buf = fs.readFileSync(file, 'utf8');
const start = Math.min(st.offset || 0, buf.length);
const chunk = buf.slice(start);
const entries = chunk.split(/\n/).filter(Boolean).map(line => {
  try { return JSON.parse(line); } catch { return null; }
}).filter(Boolean);
writeState({ offset: buf.length, updatedAt: new Date().toISOString() });
if (!entries.length) {
  console.log('NO_TRELLO_ACTIONS');
  process.exit(0);
}
console.log(JSON.stringify({ count: entries.length, entries }, null, 2));
