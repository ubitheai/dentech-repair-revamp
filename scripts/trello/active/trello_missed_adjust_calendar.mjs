#!/usr/bin/env node
/**
 * trello_missed_adjust_calendar.mjs
 *
 * When a card is moved to Missed, find all linked GCal events
 * and delete them. The block didn't happen — no reason to keep
 * the event on the calendar.
 *
 * Looks up events via the card's Calendar Link custom field,
 * with legacy fallback to description-based search.
 *
 * Usage: trello_missed_adjust_calendar.mjs <cardShortLinkOrId>
 */
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { findAllLinkedEvents, fetchEvents } from './calendar_lookup.mjs';

const bridgeEnv = '/home/node/.openclaw/workspace/trello_bridge/.env';
if (fs.existsSync(bridgeEnv)) {
  for (const line of fs.readFileSync(bridgeEnv, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
}
if (!process.env.TRELLO_GATEWAY_URL) throw new Error('TRELLO_GATEWAY_URL is required');
const GATEWAY_URL = process.env.TRELLO_GATEWAY_URL;
const GATEWAY_KEY = process.env.TRELLO_GATEWAY_KEY || process.env.GATEWAY_KEY;
if (!GATEWAY_KEY) throw new Error('Missing TRELLO_GATEWAY_KEY');

function normalizeCardRef(ref) {
  const m = String(ref || "").match(/trello\.com\/c\/([a-zA-Z0-9]+)/);
  return m ? m[1] : ref;
}

const cardRef = normalizeCardRef(process.argv[2]);
if (!cardRef) throw new Error('Usage: trello_missed_adjust_calendar.mjs <cardShortLinkOrId>');

async function gw(operation, cardId, params = {}) {
  const res = await fetch(GATEWAY_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${GATEWAY_KEY}` },
    body: JSON.stringify({ agentId: 'system', operation, cardId, params }),
  });
  const text = await res.text();
  let j; try { j = JSON.parse(text); } catch { j = { raw: text }; }
  if (!res.ok) throw new Error(`Gateway ${operation}: ${res.status} ${text.slice(0, 300)}`);
  return j;
}

function gogEnv() {
  return {
    ...process.env,
    PATH: `/home/node/.openclaw/tools/gogcli:/home/node/.local/bin:${process.env.PATH || ''}`,
    GOG_KEYRING_PASSWORD: fs.readFileSync('/home/node/.openclaw/credentials/gog-keyring-password', 'utf8').trim(),
  };
}

function gog(args) {
  return execFileSync('gog', args, { encoding: 'utf8', env: gogEnv(), stdio: ['ignore', 'pipe', 'pipe'] });
}

const card = await (await gw('get', cardRef)).card || null;
if (!card) {
  console.log(JSON.stringify({ deleted: false, reason: 'card_not_found' }));
  process.exit(0);
}
if (card.closed) {
  console.log(JSON.stringify({ deleted: false, skipped: 'card_is_closed_archived', cardId: card.id, cardName: card.name }));
  process.exit(0);
}

// Find linked events via Calendar Link custom field (with legacy fallback)
const allEvents = fetchEvents();
const matches = findAllLinkedEvents(card, allEvents);

if (!matches.length) {
  console.log(JSON.stringify({
    deleted: false, reason: 'no_matching_calendar_event',
    card: card.name, cardUrl: card.shortUrl,
    hasCalendarLink: !!(card.customFieldItems || []).find(i => i.idCustomField === '6a074a91f83e3a4abb0fbc8c' && i.value?.text),
  }));
  process.exit(0);
}

// Delete all matching events
let deleted = 0;
for (const ev of matches) {
  gog(['calendar', 'delete', 'adriellpz@gmail.com', ev.id, '--account', 'ubitheai@gmail.com',
    '--no-input', '--force', '--send-updates', 'none']);
  deleted++;
}

await gw('comment', card.id, {
  text: `Missed cleanup: deleted ${deleted} calendar event(s) for this card. @adriellopez1`,
});

console.log(JSON.stringify({ deleted: true, count: deleted, card: card.name, cardUrl: card.shortUrl }));
