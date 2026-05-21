/**
 * calendar_lookup.mjs — Shared helper for Done, Missed, and Reschedule handlers
 *
 * Finds the GCal event linked to a Trello card by reading the Calendar Link
 * custom field. Falls back to searching event descriptions for the Trello URL
 * (legacy) for cards that haven't been through the backfill yet.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';

const CALENDAR_ID = 'adriellpz@gmail.com';
const GOG_ACCOUNT = 'ubitheai@gmail.com';
const LINK_FIELD_ID = '6a074a91f83e3a4abb0fbc8c';

/**
 * Extract the Calendar Link value from a card's customFieldItems.
 * Returns null if not set.
 */
export function getCalendarLink(card) {
  const items = card.customFieldItems || [];
  const linkItem = items.find(i => i.idCustomField === LINK_FIELD_ID && i.value?.text);
  return linkItem ? linkItem.value.text.trim() : null;
}

/**
 * Find the GCal event linked to this card.
 *
 * @param {object} card - Full card object (must include customFieldItems + shortUrl)
 * @param {object[]} [events] - Pre-fetched GCal events (optional). If omitted, fetches 90d window.
 * @returns {object|null} The matching GCal event, or null.
 */
export function findLinkedEvent(card, events) {
  // Strategy 1: Calendar Link custom field (new)
  const calLink = getCalendarLink(card);
  if (calLink) {
    const eid = extractEid(calLink);
    if (eid) {
      const evs = events || fetchEvents();
      const match = evs.find(e => String(e.htmlLink || '').includes(eid));
      if (match) return match;
    }
  }

  // Strategy 2: Legacy fallback — Trello URL in event description
  const cardUrl = card.shortUrl || '';
  if (!cardUrl) return null;
  const evs = events || fetchEvents();
  return evs.find(e => String(e.description || '').includes(cardUrl)) || null;
}

/**
 * Find ALL GCal events linked to this card (handles duplicates).
 */
export function findAllLinkedEvents(card, events) {
  const calLink = getCalendarLink(card);
  const cardUrl = card.shortUrl || '';
  const evs = events || fetchEvents();

  let matches = [];
  if (calLink) {
    const eid = extractEid(calLink);
    if (eid) {
      matches = evs.filter(e => String(e.htmlLink || '').includes(eid));
    }
  }
  if (!matches.length && cardUrl) {
    matches = evs.filter(e => String(e.description || '').includes(cardUrl));
  }
  return matches;
}

function extractEid(htmlLink) {
  try {
    const u = new URL(htmlLink);
    return u.searchParams.get('eid') || '';
  } catch {
    return '';
  }
}

/**
 * Fetch GCal events for the configured calendar (90d window).
 */
export function fetchEvents() {
  const env = gogEnv();
  const from = new Date(Date.now() - 90 * 86400000).toISOString();
  const to = new Date(Date.now() + 90 * 86400000).toISOString();
  const raw = execFileSync('gog', [
    'calendar', 'events', CALENDAR_ID,
    '--from', from, '--to', to,
    '--account', GOG_ACCOUNT,
    '--json', '--no-input', '--all-pages', '--max', '500',
  ], { encoding: 'utf8', env, stdio: ['ignore', 'pipe', 'pipe'] });
  return JSON.parse(raw).events || [];
}

function gogEnv() {
  const env = { ...process.env };
  env.PATH = `/home/node/.openclaw/tools/gogcli:/home/node/.local/bin:${env.PATH || ''}`;
  try {
    env.GOG_KEYRING_PASSWORD = fs.readFileSync('/home/node/.openclaw/credentials/gog-keyring-password', 'utf8').trim();
  } catch {}
  return env;
}
