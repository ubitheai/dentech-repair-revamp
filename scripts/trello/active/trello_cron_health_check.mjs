#!/usr/bin/env node
/**
 * Cron Health Check Script
 * Reads ~/.openclaw/cron/jobs-state.json and outputs a one-line status summary.
 * Designed to be run as part of Marcos nightly maintenance.
 * Created 2026-05-13 per Trello card "P3 - Add cron health check to Marcos nightly run"
 */

import fs from 'node:fs';
import path from 'node:path';

const STATE_PATH = path.join(process.env.HOME || '/home/node', '.openclaw/cron/jobs-state.json');
const CONFIG_PATH = path.join(process.env.HOME || '/home/node', '.openclaw/cron/jobs.json');

let state, config;
try {
  state = JSON.parse(fs.readFileSync(STATE_PATH, 'utf8'));
} catch (e) {
  console.log(`CRON_HEALTH:ERROR Cannot read jobs-state.json: ${e.message}`);
  process.exit(1);
}
try {
  config = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
} catch (e) {
  console.log(`CRON_HEALTH:ERROR Cannot read jobs.json: ${e.message}`);
  process.exit(1);
}

const jobNames = {};
for (const j of config.jobs) {
  jobNames[j.id] = j.name;
}

const lines = [];
let errors = 0;
let warnings = 0;
let ok = 0;
let disabled = 0;

for (const [id, js] of Object.entries(state.jobs || {})) {
  const name = jobNames[id] || id.substring(0, 8);
  const s = js.state || {};
  const status = s.lastRunStatus || 'unknown';
  const delivered = s.lastDeliveryStatus || 'unknown';
  const errs = s.consecutiveErrors || 0;

  if (status === 'error' || status === 'failed') {
    errors++;
    const errMsg = (s.lastError || '').substring(0, 60);
    lines.push(`❌ ${name}: FAILED (${errs} consecutive) — ${errMsg}`);
  } else if (status === 'ok') {
    if (delivered === 'delivered' || delivered === 'not-requested' || delivered === true) {
      ok++;
    } else {
      warnings++;
      lines.push(`⚠️ ${name}: OK but not delivered (${delivered})`);
    }
  } else if (status === 'disabled' || status === 'inactive') {
    disabled++;
  } else {
    warnings++;
    lines.push(`⚠️ ${name}: status=${status} delivery=${delivered}`);
  }
}

// Check if any job is missing from state (not yet run)
const configuredIds = new Set(config.jobs.filter(j => j.enabled !== false).map(j => j.id));
const stateIds = new Set(Object.keys(state.jobs || {}));
for (const cid of configuredIds) {
  if (!stateIds.has(cid)) {
    warnings++;
    lines.push(`⚠️ ${jobNames[cid] || cid}: configured but never run`);
  }
}

const configCount = config.jobs ? config.jobs.length : 0;
const enabledCount = config.jobs ? config.jobs.filter(j => j.enabled !== false).length : 0;

const summary = `CRON_HEALTH: ${ok} ok, ${warnings} warnings, ${errors} errors, ${disabled} disabled (${enabledCount} enabled / ${configCount} total configured)`;
console.log(summary);
if (lines.length > 0) {
  console.log(lines.join('\n'));
}

process.exit(errors > 0 ? 1 : 0);
