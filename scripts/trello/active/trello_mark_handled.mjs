#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
const id = process.argv[2];
if (!id) { console.error('usage: trello_mark_handled.mjs <actionId>'); process.exit(2); }
const stateDir = '/home/node/.openclaw/workspace/trello_bridge/state';
const handledFile = path.join(stateDir, 'actionable_handled_ids.json');
const inFlightFile = path.join(stateDir, 'actionable_inflight.json');
function readJson(file, fallback) { try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return fallback; } }
function writeJson(file, data) { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, JSON.stringify(data, null, 2)); }
const handled = new Set(readJson(handledFile, []));
handled.add(id);
writeJson(handledFile, [...handled].slice(-1000));
const inflight = readJson(inFlightFile, {});
if (inflight.actionId === id) fs.rmSync(inFlightFile, { force: true });
console.log(JSON.stringify({ ok: true, handled: id }));
