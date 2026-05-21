#!/usr/bin/env node
/**
 * handle_reschedule.mjs — Deterministic Reschedule Handler
 *
 * Triggered by queue worker when a card moves to Reschedule.
 * Calculates new date, respects calendar conflicts, moves card.
 *
 * Usage:
 *   node handle_reschedule.mjs --card-id <id> --short-link <link> --from-list <listName>
 *
 * Scheduling rules:
 *   Event duration: from Trello "time needed" custom field (number, minutes); defaults to 30 min
 *   Clamped: 15-120 min range
 *   Overlap with Work (7am-4pm weekday block) is allowed; no other events overlap
 *   Conflict resolution: snap to next real free gap (no blind 30-min shifts)
 *     - Personal overlap → snap to conflicting event's end + 1 min
 *     - Address buffer → snap past buffered event end + 31 min
 *     - Work-hour gap < 60 min → snap past event + 61 min
 *     - Outside work hours: block > 2.5h → snap past block end + 31 min
 *   Workday caps: max 3 events before lunch (7am-12pm), max 1 after lunch (1pm-4pm)
 *   Workday gaps: 60 min between events during work hours (7am-4pm weekdays)
 *   Post-work: 30-min buffer after 4pm before any personal events
 *   Address buffer: 30 min free before/after any event with a location
 *   Event blocks: max 2.5h continuous events, then 30-min break (non-work hours only)
 *   Lunch: 12:00-13:00 Mountain = blocked
 *   Morning: nothing ends before 08:00 Mountain
 *   Evening: nothing ends after 20:00 Mountain
 */

import { execFileSync } from 'node:child_process';
import process from 'node:process';

const BOARD_ID = process.env.TRELLO_BOARD_ID || '69f96aafc342ad1c89f48e0c';
const CALENDAR_ID = process.env.GOOGLE_CALENDAR_ID || 'adriellpz@gmail.com';
const GOG_ACCOUNT = process.env.GOG_ACCOUNT || 'ubitheai@gmail.com';
const DEFAULT_BLOCK_MINUTES = 30;
const SEARCH_DEADLINE_DAYS = 14;
const EVENING_CUTOFF_HOUR = 20;
const MORNING_START_HOUR = 8;
const WORK_START_HOUR = 7;
const WORK_END_HOUR = 16;
const MOUNTAIN_OFFSET = -6;
const MIN_TASK_GAP_MINUTES = 60;
const LUNCH_START_HOUR = 12;
const LUNCH_END_HOUR = 13;

function argVal(flag) {
  const i = process.argv.indexOf(flag);
  return i >= 0 ? process.argv[i + 1] : null;
}

const cardId = argVal('--card-id');
const shortLink = argVal('--short-link');
const fromList = (argVal('--from-list') || '').toLowerCase();
const dryRun = process.argv.includes('--dry-run');

if (!cardId && !shortLink) {
  process.exit(2);
}

if (!process.env.TRELLO_GATEWAY_URL) throw new Error('TRELLO_GATEWAY_URL is required');
const GATEWAY_URL = process.env.TRELLO_GATEWAY_URL;
const GATEWAY_KEY = process.env.TRELLO_GATEWAY_KEY || process.env.GATEWAY_KEY;
if (!GATEWAY_KEY) {
  console.error(JSON.stringify({ error: 'Missing TRELLO_GATEWAY_KEY' }));
  process.exit(2);
}

function gog(cmd, args) {
  const env = { ...process.env };
  env.PATH = `/home/node/.openclaw/tools/gogcli:${env.PATH || ''}`;
  if (!env.GOG_KEYRING_PASSWORD) {
    try { env.GOG_KEYRING_PASSWORD = execFileSync('cat', ['/home/node/.openclaw/credentials/gog-keyring-password'], { encoding: 'utf8' }).trim(); } catch {}
  }
  try {
    return execFileSync('gog', [cmd, ...args], { encoding: 'utf8', env, stdio: ['ignore', 'pipe', 'pipe'] });
  } catch (e) {
    if (/invalid_grant|Token has been expired/.test(e.stderr || '')) {
      throw new Error('GOG OAuth token expired');
    }
    throw e;
  }
}

/** Gateway-aware Trello API — agents never see raw tokens */
async function gw(operation, card, params = {}) {
  const body = { agentId: 'system', operation, cardId: card, params };
  const res = await fetch(GATEWAY_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${GATEWAY_KEY}` },
    body: JSON.stringify(body),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Gateway ${operation}: ${res.status} ${text.slice(0, 300)}`);
  return text ? JSON.parse(text) : {};
}

async function getCard(ref) {
  const data = await gw('get', ref);
  return data.card || null;
}

async function getLists() {
  const data = await gw('board_lists', 'board');
  return data.lists || [];
}

async function getCustomFields() {
  try {
    const data = await gw('board_custom_fields', 'board');
    return data.fields || [];
  } catch { return []; }
}

function cardDuration(card, customFields) {
  // Look for a custom field named "time needed" (case-insensitive)
  const timeField = customFields.find(f => f.name?.toLowerCase() === 'time needed');
  if (!timeField || !card.customFieldItems) return DEFAULT_BLOCK_MINUTES;
  const item = card.customFieldItems.find(i => i.idCustomField === timeField.id);
  if (!item || !item.value) return DEFAULT_BLOCK_MINUTES;
  // Support number type fields
  if (item.value.number !== undefined) return Math.max(15, Math.min(120, Math.round(Number(item.value.number))));
  // Text type — try to parse as minutes
  if (item.value.text) {
    const parsed = parseInt(item.value.text, 10);
    if (!isNaN(parsed) && parsed > 0) return Math.max(15, Math.min(120, parsed));
  }
  return DEFAULT_BLOCK_MINUTES;
}

async function moveCard(cardId, targetListName, due) {
  const params = { targetList: targetListName };
  if (due) params.due = due;
  return gw('move', cardId, params);
}

async function addComment(cardId, text) {
  return gw('comment', cardId, { text });
}

async function writeCalendarLink(card, gogOutput, customFields) {
  const linkField = customFields.find(f => f.name?.toLowerCase() === 'calendar link');
  if (!linkField) return;
  try {
    const data = JSON.parse(gogOutput);
    const link = data.event?.htmlLink;
    if (link) await gw('set_custom_field', card.id, { fieldId: linkField.id, value: link });
  } catch {}
}

function priorityDays(labels) {
  const names = (labels || []).map(l => (l.name || '').toLowerCase());
  if (names.some(n => n.includes('p1') || n.includes('priority: high'))) return 1;
  if (names.some(n => n.includes('p3') || n.includes('priority: low'))) return 5;
  return 2;
}

// ─── Timezone ────────────────────────────────────────────────────────
function toMountain(date) { const d = new Date(date); d.setHours(d.getHours() + MOUNTAIN_OFFSET); return d; }

function isWorkHours(endTime) {
  const mt = toMountain(endTime);
  const day = mt.getDay();
  const hour = mt.getHours();
  return day >= 1 && day <= 5 && hour >= WORK_START_HOUR && hour < WORK_END_HOUR;
}

function countEventsInWindow(slotStart, existingEvents, excludeEventId, startHour, endHour) {
  // Mountain day of the proposed slot
  const mt = new Date(slotStart.getTime() + MOUNTAIN_OFFSET * 3600000);
  // Midnight Mountain time (as a Date in UTC terms)
  const midnightMT = new Date(mt.getFullYear(), mt.getMonth(), mt.getDate());
  // Convert midnight MT to UTC epoch
  const midnightUTC = midnightMT.getTime() - MOUNTAIN_OFFSET * 3600000;
  // Window bounds in UTC
  const winStart = midnightUTC + startHour * 3600000;
  const winEnd = midnightUTC + endHour * 3600000;

  return existingEvents.filter(ev => {
    if (excludeEventId && ev.id === excludeEventId) return false;
    if (isWorkEvent(ev)) return false; // Work block (7-4) doesn't count against personal caps
    const evS = evTime(ev, 'start');
    const evE = evTime(ev, 'end');
    return evS < winEnd && winStart < evE;
  }).length;
}

function isAfterCutoff(endTime) {
  const mt = toMountain(endTime);
  return mt.getHours() >= EVENING_CUTOFF_HOUR || mt.getHours() < MORNING_START_HOUR;
}

function overlapsLunch(slotStart, slotEnd) {
  const day = new Date(slotStart); day.setHours(0, 0, 0, 0);
  const ls = new Date(day); ls.setHours(LUNCH_START_HOUR - MOUNTAIN_OFFSET, 0, 0, 0);
  const le = new Date(day); le.setHours(LUNCH_END_HOUR - MOUNTAIN_OFFSET, 0, 0, 0);
  return slotStart < le.getTime() && ls.getTime() < slotEnd;
}

function nextMorningAfter(date) {
  const mt = toMountain(date);
  mt.setDate(mt.getDate() + 1); mt.setHours(MORNING_START_HOUR, 0, 0, 0);
  const utc = new Date(mt); utc.setHours(utc.getHours() - MOUNTAIN_OFFSET);
  return utc;
}

function nextDayAt(preserveHour) {
  const d = new Date(); d.setDate(d.getDate() + 1); d.setHours(preserveHour, 0, 0, 0); return d;
}

function daysFromNowAt(days, preserveHour) {
  const d = new Date(); d.setDate(d.getDate() + days); d.setHours(preserveHour, 0, 0, 0); return d;
}

function startOfDay(date) { const d = new Date(date); d.setHours(0,0,0,0); return d; }

// ─── Conflict detection ─────────────────────────────────────────────
function isHardConflict(ev) {
  if (ev.location && ev.location.trim()) return true;
  const text = `${ev.summary || ''} ${ev.description || ''}`.toLowerCase();
  return ['address','drive','commute','on-site','onsite','in office','in-office','appointment']
    .some(h => text.includes(h));
}

function isWorkEvent(ev) {
  // Work is the recurring 7am-4pm weekday block. Check by time span.
  if (!ev.start?.dateTime || !ev.end?.dateTime) return false;
  const mtStart = toMountain(new Date(ev.start.dateTime));
  const mtEnd = toMountain(new Date(ev.end.dateTime));
  const day = mtStart.getDay();
  if (day < 1 || day > 5) return false;
  return mtStart.getHours() <= WORK_START_HOUR && mtEnd.getHours() >= WORK_END_HOUR;
}

function eventsOverlap(aS, aE, bS, bE) { return aS < bE && bS < aE; }

function gapMinutes(aS, aE, bS, bE) {
  if (eventsOverlap(aS, aE, bS, bE)) return -1;
  return aE <= bS ? (bS - aE) / 60000 : (aS - bE) / 60000;
}

function hasAddressBufferConflict(slotStart, slotEnd, existingEvents, excludeEventId) {
  const BUFFER_MS = 30 * 60000;
  return existingEvents.some(ev => {
    if (excludeEventId && ev.id === excludeEventId) return false;
    if (!isHardConflict(ev)) return false;
    const evS = evTime(ev, 'start');
    const evE = evTime(ev, 'end');
    return slotStart < evE + BUFFER_MS && evS - BUFFER_MS < slotEnd;
  });
}

function nextAfterBlockLimit(slotStart, durationMin, existingEvents, excludeEventId) {
  const GAP_30 = 30 * 60000;
  const MAX_BLOCK = 2.5 * 3600000;

  // Mountain day boundaries
  const mt = new Date(slotStart.getTime() + MOUNTAIN_OFFSET * 3600000);
  const dayStart = new Date(mt.getFullYear(), mt.getMonth(), mt.getDate());
  const midnightUTC = dayStart.getTime() - MOUNTAIN_OFFSET * 3600000;
  const dayEndUTC = midnightUTC + 86400000;

  // All events on this Mountain day
  const dayEvents = existingEvents
    .filter(ev => {
      if (excludeEventId && ev.id === excludeEventId) return false;
      const evS = evTime(ev, 'start');
      const evE = evTime(ev, 'end');
      return evS < dayEndUTC && midnightUTC < evE;
    })
    .map(ev => ({ start: evTime(ev, 'start'), end: evTime(ev, 'end') }))
    .sort((a, b) => a.start - b.start);

  // Add proposed event
  const proposedStart = slotStart.getTime();
  const proposedEnd = proposedStart + durationMin * 60000;

  // Merge all events into blocks (gaps < 30 min = same block)
  const blocks = [];
  const merged = [...dayEvents, { start: proposedStart, end: proposedEnd }].sort((a, b) => a.start - b.start);
  let bStart = merged[0].start;
  let bEnd = merged[0].end;

  for (let i = 1; i < merged.length; i++) {
    const ev = merged[i];
    if (ev.start - bEnd <= GAP_30) {
      bEnd = Math.max(bEnd, ev.end);
    } else {
      blocks.push({ start: bStart, end: bEnd });
      bStart = ev.start;
      bEnd = ev.end;
    }
  }
  blocks.push({ start: bStart, end: bEnd });

  // Find the first block that contains the proposed slot and exceeds the limit
  for (const block of blocks) {
    if (proposedStart < block.end && block.start < proposedEnd) {
      if (block.end - block.start > MAX_BLOCK) {
        return block.end + 31 * 60000; // block end + 30 min break + 1 min
      }
      break; // Proposed is in this block and it's fine, no more searching
    }
  }

  return null;
}

function evTime(ev, field) {
  return new Date(ev[field]?.dateTime || ev[field]?.date || 0).getTime();
}

async function findFreeSlot(startTime, durationMin, existingEvents, excludeEventId) {
  const deadline = Date.now() + SEARCH_DEADLINE_DAYS * 86400000;
  let c = new Date(startTime);
  let attempt = 0;
  for (;; attempt++) {
    const cStart = c.getTime();
    if (cStart > deadline) {
      return { start: null, end: null, reason: 'no_slot_within_two_weeks', attempts: attempt, overlaps: 0 };
    }
    const cEnd = cStart + durationMin * 60000;

    // ── Time window checks ──────────────────────────────────────
    if (isAfterCutoff(new Date(cEnd))) { c = nextMorningAfter(c); continue; }

    // ── Skip Sundays — no automated events on Sunday ──────────
    if (toMountain(c).getDay() === 0) { c = nextMorningAfter(c); continue; }

    if (isWorkHours(cEnd)) {
      const mtHour = toMountain(new Date(cEnd)).getHours();
      let advanceHour = null;

      if (mtHour < LUNCH_START_HOUR) {
        // Pre-lunch window (7am-12pm): max 3
        const preCount = countEventsInWindow(c, existingEvents, excludeEventId, WORK_START_HOUR, LUNCH_START_HOUR);
        if (preCount >= 3) advanceHour = LUNCH_END_HOUR;
      } else if (mtHour >= LUNCH_END_HOUR) {
        // Post-lunch window (1pm-4pm): max 1
        const postCount = countEventsInWindow(c, existingEvents, excludeEventId, LUNCH_END_HOUR, WORK_END_HOUR);
        if (postCount >= 1) advanceHour = WORK_END_HOUR;
      }

      if (advanceHour !== null) {
        const day = new Date(c); day.setHours(0,0,0,0);
        c = new Date(day); c.setHours(advanceHour - MOUNTAIN_OFFSET, 1, 0, 0);
        if (isAfterCutoff(new Date(c.getTime() + durationMin * 60000))) { c = nextMorningAfter(c); continue; }
        continue;
      }
    }

    if (overlapsLunch(cStart, cEnd)) {
      const day = new Date(c); day.setHours(0,0,0,0);
      c = new Date(day); c.setHours(LUNCH_END_HOUR - MOUNTAIN_OFFSET, 1, 0, 0); continue;
    }

    // ── Post-work buffer: 4:00-4:31 blocked ─────────────────────
    const mtStart = toMountain(c);
    if (mtStart.getHours() === WORK_END_HOUR && mtStart.getMinutes() < 31) {
      const day = new Date(c); day.setHours(0,0,0,0);
      c = new Date(day); c.setHours(WORK_END_HOUR - MOUNTAIN_OFFSET, 31, 0, 0);
      if (isAfterCutoff(new Date(c.getTime() + durationMin * 60000))) { c = nextMorningAfter(c); continue; }
      continue;
    }

    // ── Build overlap list (exclude Work events) ────────────────
    const overlapping = existingEvents.filter(ev => {
      if (excludeEventId && ev.id === excludeEventId) return false;
      return eventsOverlap(cStart, cEnd, evTime(ev, 'start'), evTime(ev, 'end'));
    });
    const onlyPersonalOverlap = overlapping.filter(ev => !isWorkEvent(ev));

    // ── Work-hours gap check (60 min) ───────────────────────────
    if (isWorkHours(cEnd)) {
      const tooClose = onlyPersonalOverlap.filter(ev => {
        const g = gapMinutes(cStart, cEnd, evTime(ev, 'start'), evTime(ev, 'end'));
        return g >= 0 && g < MIN_TASK_GAP_MINUTES;
      });
      if (tooClose.length > 0) {
        // Snap past nearest event + 60 min gap + 1 min buffer
        const latestEnd = Math.max(...tooClose.map(ev => evTime(ev, 'end')));
        c = new Date(latestEnd + (MIN_TASK_GAP_MINUTES + 1) * 60000);
        if (isAfterCutoff(new Date(c.getTime() + durationMin * 60000))) { c = nextMorningAfter(c); continue; }
        continue;
      }
    }

    // ── Personal overlap: snap to conflicting event's end + 1 ───
    if (onlyPersonalOverlap.length > 0) {
      const latestEnd = Math.max(...onlyPersonalOverlap.map(ev => evTime(ev, 'end')));
      c = new Date(latestEnd + 60000); continue;
    }

    // ── Address buffer: snap past buffered event ────────────────
    if (hasAddressBufferConflict(cStart, cEnd, existingEvents, excludeEventId)) {
      const BUFFER_MS = 30 * 60000;
      const bufferedEes = existingEvents.filter(ev => {
        if (excludeEventId && ev.id === excludeEventId) return false;
        if (!isHardConflict(ev)) return false;
        const evS = evTime(ev, 'start');
        const evE = evTime(ev, 'end');
        return cStart < evE + BUFFER_MS && evS - BUFFER_MS < cEnd;
      });
      const latestEnd = bufferedEes.length > 0 ? Math.max(...bufferedEes.map(ev => evTime(ev, 'end') + BUFFER_MS)) : 0;
      c = new Date(latestEnd + 60000); continue;
    }

    // ── Block limit: only applies outside work hours ────────────
    if (existingEvents.length > 0 && !isWorkHours(cEnd)) {
      const afterBlock = nextAfterBlockLimit(c, durationMin, existingEvents, excludeEventId);
      if (afterBlock !== null) {
        c = new Date(afterBlock);
        if (isAfterCutoff(new Date(c.getTime() + durationMin * 60000))) { c = nextMorningAfter(c); continue; }
        continue;
      }
    }

    return { start: c, end: new Date(cEnd), shifted: attempt > 0, attempts: attempt, overlaps: overlapping.length };
  }
}

// ─── Main ────────────────────────────────────────────────────────────
async function main() {
  let card;
  if (cardId) card = await getCard(cardId);
  else card = await getCard(shortLink);

  if (card.closed) { console.log(JSON.stringify({ status: 'skipped', reason: 'card_closed', card: card.name })); return; }

  const lists = await getLists();
  const byName = {};
  for (const l of lists) byName[l.name.toLowerCase()] = l;
  const scheduledList = byName['scheduled'];
  const missedList = byName['missed'];
  const routineList = byName['routine'];
  if (!scheduledList) throw new Error('Scheduled list not found');

  const customFields = card.customFieldDefs || await getCustomFields();
  const durationMin = cardDuration(card, customFields);  const shortUrl = card.shortUrl || `https://trello.com/c/${card.shortLink}`;
  const preserveHour = card.due ? new Date(card.due).getHours() : 9;

  const searchDays = 90;
  const from = new Date(Date.now() - searchDays * 86400000).toISOString();
  const to = new Date(Date.now() + searchDays * 86400000).toISOString();

  let allEvents = [];
  try {
    allEvents = JSON.parse(gog('calendar', ['events', CALENDAR_ID, '--from', from, '--to', to,
      '--account', GOG_ACCOUNT, '--json', '--no-input', '--all-pages', '--max', '500'])).events || [];
  } catch (e) {
    console.log(JSON.stringify({ status: 'warning', message: 'calendar_search_failed', error: e.message, card: card.name }));
  }

  // Find linked event: Calendar Link custom field first, then legacy description search
  const LINK_FIELD_ID = '6a074a91f83e3a4abb0fbc8c';
  const calLinkItem = (card.customFieldItems || []).find(i => i.idCustomField === LINK_FIELD_ID && i.value?.text);
  const calLink = calLinkItem?.value?.text?.trim() || '';
  const calEid = calLink.match(/eid=([^&]+)/)?.[1];

  let linkedEvents;
  if (calLink && calEid) {
    // Calendar Link set and has a valid eid → use it
    linkedEvents = allEvents.filter(ev => {
      const link = String(ev.htmlLink || '');
      return link.includes(calEid);
    });
  } else {
    // Fallback: Trello URL in event description
    linkedEvents = allEvents.filter(ev => {
      const d = ev.description || '';
      return d.includes(shortUrl) || d.includes(card.shortLink);
    });
  }

  let currentEvent = null;
  if (linkedEvents.length > 0) {
    const now = Date.now();
    currentEvent = linkedEvents.reduce((best, ev) =>
      Math.abs(evTime(ev, 'start') - now) < Math.abs(evTime(best, 'start') - now) ? ev : best);
  }

  // Activity keyword for broader duplicate detection (strips P1-/P2-/P3- prefix and date suffix)
  const activityName = card.name.replace(/^p[123]\s*[-—]\s*/i, '').replace(/\s*[-—]\s*\d{4}-\d{2}-\d{2}\s*$/, '').trim().toLowerCase();
  // Events matching by activity name (not just linked by Trello card URL)
  const activityEvents = activityName ? allEvents.filter(ev => (ev.summary || '').toLowerCase().includes(activityName)) : [];

  const tomorrowStart = startOfDay(new Date(Date.now() + 86400000));
  const tomorrowEnd = new Date(tomorrowStart.getTime() + 86400000);

  let targetList, action, priority, slot;
  const resultBase = { fromList: fromList || 'unknown', card: card.name };

  // ── Routine path ─────────────────────────────────────────────────
  if (fromList === 'routine') {
    // Check for duplicate: linked events (same card) OR activity-name matches (e.g., another Dog walk card)
    const tomorrowEvent = [...linkedEvents, ...activityEvents].find(ev => {
      if (currentEvent && ev.id === currentEvent.id) return false;
      const s = evTime(ev, 'start');
      return s >= tomorrowStart.getTime() && s < tomorrowEnd.getTime();
    });

    if (tomorrowEvent) {
      if (!missedList) throw new Error('Missed list not found — routine card needs Missed list for duplicate handling');
      targetList = missedList;
      action = 'missed_duplicate'; priority = 'routine';
      if (!dryRun) {
        if (currentEvent) gog('calendar', ['delete', CALENDAR_ID, currentEvent.id, '--account', GOG_ACCOUNT, '--no-input', '--force', '--send-updates', 'none']);
        await moveCard(card.id, targetList.name, new Date().toISOString());
      }
      console.log(JSON.stringify({ ...resultBase, status: dryRun ? 'dry_run' : 'ok', action, targetList: targetList.name,
        due: new Date().toISOString(), deletedEventId: currentEvent?.id || null, tomorrowEventId: tomorrowEvent.id, priority }));
      return;
    }

    targetList = routineList || scheduledList;
    action = currentEvent ? 'rescheduled_routine' : 'created_routine'; priority = 'routine';
    slot = await findFreeSlot(nextDayAt(preserveHour), durationMin, allEvents, currentEvent?.id);

    if (!slot.start) {
      if (!dryRun) await addComment(card.id, `@ubitheai1 @adriellopez1 Unable to find a slot for "${card.name}" in the next two weeks. Can you find a spot? If not, coordinate with each other to place this manually.`);
      console.log(JSON.stringify({ ...resultBase, status: dryRun ? 'dry_run' : 'ok', action: 'escalated_no_slot', targetList: 'Reschedule', reason: slot.reason, attempts: slot.attempts }));
      return;
    }

    if (!dryRun) {
      let gogResult;
      if (currentEvent) {
        gogResult = gog('calendar', ['update', CALENDAR_ID, currentEvent.id, '--from', slot.start.toISOString(), '--to', slot.end.toISOString(),
          '--account', GOG_ACCOUNT, '--no-input', '--send-updates', 'none', '--json']);
      } else {
        gogResult = gog('calendar', ['create', CALENDAR_ID, '--summary', card.name, '--from', slot.start.toISOString(), '--to', slot.end.toISOString(),
          '--description', `${card.name}\nTrello: ${shortUrl}`, '--account', GOG_ACCOUNT, '--no-input', '--send-updates', 'none', '--json']);
      }
      await moveCard(card.id, targetList.name, slot.end.toISOString());
      if (gogResult) await writeCalendarLink(card, gogResult, customFields);
    }
    console.log(JSON.stringify({ ...resultBase, status: dryRun ? 'dry_run' : 'ok', action, targetList: targetList.name,
      due: slot.end.toISOString(), calendarEventId: currentEvent?.id || null, priority,
      conflictShifted: slot.shifted, conflictAttempts: slot.attempts, softOverlaps: slot.overlaps }));
    return;
  }

  // ── Priority-based path (Scheduled/Backlog/Blocked) ──────────────
  const days = priorityDays(card.labels);
  targetList = scheduledList;
  priority = days === 1 ? 'P1' : days === 5 ? 'P3' : 'P2';
  slot = await findFreeSlot(daysFromNowAt(days, preserveHour), durationMin, allEvents, currentEvent?.id);
  action = currentEvent ? 'moved_event' : 'created_event';

  if (!slot.start) {
    if (!dryRun) await addComment(card.id, `@ubitheai1 @adriellopez1 Unable to find a slot for "${card.name}" in the next two weeks. Can you find a spot? If not, coordinate with each other to place this manually.`);
    console.log(JSON.stringify({ ...resultBase, status: dryRun ? 'dry_run' : 'ok', action: 'escalated_no_slot', targetList: 'Reschedule', reason: slot.reason, attempts: slot.attempts }));
    return;
  }

  if (!dryRun) {
    let gogResult;
    if (currentEvent) {
      gogResult = gog('calendar', ['update', CALENDAR_ID, currentEvent.id, '--from', slot.start.toISOString(), '--to', slot.end.toISOString(),
        '--account', GOG_ACCOUNT, '--no-input', '--send-updates', 'none', '--json']);
    } else {
      gogResult = gog('calendar', ['create', CALENDAR_ID, '--summary', card.name, '--from', slot.start.toISOString(), '--to', slot.end.toISOString(),
        '--description', `${card.name}\nTrello: ${shortUrl}`, '--account', GOG_ACCOUNT, '--no-input', '--send-updates', 'none', '--json']);
    }
    await moveCard(card.id, targetList.name, slot.end.toISOString());
    if (gogResult) await writeCalendarLink(card, gogResult, customFields);
  }
  console.log(JSON.stringify({ ...resultBase, status: dryRun ? 'dry_run' : 'ok', action, targetList: targetList.name,
    due: slot.end.toISOString(), calendarEventId: currentEvent?.id || null, priority,
    conflictShifted: slot.shifted, conflictAttempts: slot.attempts, softOverlaps: slot.overlaps }));
}

main().catch(err => { console.error(JSON.stringify({ status: 'error', error: err.message })); process.exit(1); });
