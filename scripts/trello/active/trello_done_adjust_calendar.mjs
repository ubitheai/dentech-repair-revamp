#!/usr/bin/env node
/**
 * trello_done_adjust_calendar.mjs
 *
 * When a card reaches Done, trim the linked GCal event to the
 * completion time (next 5-min mark). If done before the event
 * started, delete the event entirely.
 *
 * Looks up the event via the card's Calendar Link custom field,
 * with legacy fallback to description-based search.
 *
 * Usage: trello_done_adjust_calendar.mjs <cardShortLinkOrId> [completedAtIso]
 */
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { findLinkedEvent, fetchEvents } from './calendar_lookup.mjs';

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
const completedAt = process.argv[3] ? new Date(process.argv[3]) : new Date();
if (!cardRef) throw new Error('Usage: trello_done_adjust_calendar.mjs <cardShortLinkOrId> [completedAtIso]');
if (Number.isNaN(completedAt.getTime())) throw new Error(`Invalid completedAt: ${process.argv[3]}`);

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

async function getCard(ref) {
  const data = await gw('get', ref);
  return data.card || null;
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

function withOffsetLike(local, date) {
  const m = String(local).match(/([+-]\d\d:\d\d|Z)$/);
  const offset = m ? m[1] : '-06:00';
  const pad = n => String(n).padStart(2, '0');
  const offMin = offset === 'Z' ? 0 : (Number(offset.slice(1,3))*60 + Number(offset.slice(4,6))) * (offset[0] === '-' ? -1 : 1);
  const shifted = new Date(date.getTime() + offMin * 60000);
  return `${shifted.getUTCFullYear()}-${pad(shifted.getUTCMonth()+1)}-${pad(shifted.getUTCDate())}T${pad(shifted.getUTCHours())}:${pad(shifted.getUTCMinutes())}:00${offset}`;
}

function ceilToNextFive(d) {
  const x = new Date(d);
  x.setSeconds(0, 0);
  const rem = x.getMinutes() % 5;
  if (rem) x.setMinutes(x.getMinutes() + (5 - rem));
  return x;
}

const card = await getCard(cardRef);
if (card.closed) {
  console.log(JSON.stringify({ adjusted: false, skipped: 'card_is_closed_archived', cardId: card.id, cardName: card.name }));
  process.exit(0);
}

// Set 24h review due date
const reviewDue = new Date(Date.now() + 24 * 3600_000).toISOString();
await gw('update', card.id, { fields: { due: reviewDue } });

// Find linked event via Calendar Link custom field (with legacy fallback)
const allEvents = fetchEvents();
const event = findLinkedEvent(card, allEvents);
if (!event) {
  console.log(JSON.stringify({
    adjusted: false, reason: 'no_matching_calendar_event',
    card: card.name, cardUrl: card.shortUrl,
    hasCalendarLink: !!(card.customFieldItems || []).find(i => i.idCustomField === '6a074a91f83e3a4abb0fbc8c' && i.value?.text),
  }));
  process.exit(0);
}

function eventDate(value, localFallback) {
  if (typeof value === 'string') return new Date(value);
  if (value?.dateTime) return new Date(value.dateTime);
  if (value?.date) return new Date(value.date);
  return new Date(localFallback);
}

const start = eventDate(event.start, event.startLocal);
const end = eventDate(event.end, event.endLocal);
const newEnd = ceilToNextFive(completedAt);

if (newEnd.getTime() >= end.getTime()) {
  console.log(JSON.stringify({
    adjusted: false, reason: 'completion_not_before_event_end',
    card: card.name, eventId: event.id,
    oldEnd: event.endLocal, completedAt: completedAt.toISOString(),
  }));
  process.exit(0);
}

if (newEnd.getTime() <= start.getTime()) {
  // Completed before the event started — delete it
  gog(['calendar', 'delete', 'adriellpz@gmail.com', event.id, '--account', 'ubitheai@gmail.com', '--no-input', '--force', '--send-updates', 'none']);
  await gw('comment', card.id, {
    text: `Done-time cleanup: deleted calendar event (completed at ${completedAt.toISOString()}, before scheduled start ${event.startLocal || event.start}). Work was done ahead of the block. @adriellopez1`,
  });
  console.log(JSON.stringify({
    adjusted: true, action: 'deleted', card: card.name, cardUrl: card.shortUrl,
    eventId: event.id, reason: 'completed_before_event_start',
    completedAt: completedAt.toISOString(), eventStart: event.startLocal || event.start,
  }));
  process.exit(0);
}

const newEndLocal = withOffsetLike(event.endLocal || event.end, newEnd);
gog(['calendar', 'update', 'adriellpz@gmail.com', event.id, '--account', 'ubitheai@gmail.com', '--no-input', '--force', '--to', newEndLocal, '--send-updates', 'none']);
await gw('comment', card.id, {
  text: `Done-time calendar trim: shortened the calendar event to end at ${newEndLocal}, the next 5-minute mark after completion, to free the remaining time for priority bump/gap-fill analysis. @adriellopez1`,
});
console.log(JSON.stringify({
  adjusted: true, card: card.name, cardUrl: card.shortUrl,
  eventId: event.id, oldEnd: event.endLocal || event.end, newEnd: newEndLocal,
}));
