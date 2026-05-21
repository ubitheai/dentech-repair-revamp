#!/usr/bin/env node
import fs from 'node:fs';

const calPath = process.argv[2] || '/tmp/trello_calendar_1to1_calendar.json';
const trelloPath = process.argv[3] || '/tmp/trello_calendar_1to1_trello.json';
const cal = JSON.parse(fs.readFileSync(calPath, 'utf8')).events || [];
const lists = JSON.parse(fs.readFileSync(trelloPath, 'utf8'));
const scheduled = lists.find(l => l.name === 'Scheduled');
const cards = scheduled?.cards || [];
function urls(s) { return [...new Set(String(s || '').match(/https:\/\/trello\.com\/c\/[A-Za-z0-9]+/g) || [])]; }
function googleUrls(s) { return [...new Set(String(s || '').match(/https:\/\/www\.google\.com\/calendar\/event\?eid[^\s)]+/g) || [])]; }
function healthRoutineKind(s) {
  const x = String(s || '').toLowerCase();
  if (/planet fitness|\bworkout\b|gym/.test(x)) return 'workout';
  if (/sciatica/.test(x)) return 'sciatica';
  if (/dog walk/.test(x)) return 'dog_walk';
  return null;
}
const calendarByTrello = new Map();
for (const e of cal) {
  for (const u of urls(e.description)) {
    if (!calendarByTrello.has(u)) calendarByTrello.set(u, []);
    calendarByTrello.get(u).push({ id: e.id, summary: e.summary, start: e.startLocal, end: e.endLocal });
  }
}
const issues = [];
for (const c of cards) {
  const cUrl = c.shortUrl;
  const events = calendarByTrello.get(cUrl) || [];
  const hasCalendarLinkInTrello = googleUrls(c.desc).length > 0 || /Ubi-only\/no-calendar/i.test(c.desc || '');
  if (!events.length && !/Ubi-only\/no-calendar/i.test(c.desc || '')) issues.push({ type: 'scheduled_card_missing_calendar_event', card: c.name, url: cUrl });
  if (events.length > 1) issues.push({ type: 'scheduled_card_multiple_calendar_events', card: c.name, url: cUrl, events });
  if (events.length === 1 && !hasCalendarLinkInTrello) issues.push({ type: 'scheduled_card_missing_google_calendar_link', card: c.name, url: cUrl, event: events[0] });
  if (events.length === 1) {
    const cardKind = healthRoutineKind(c.name);
    const eventKind = healthRoutineKind(events[0].summary);
    if (cardKind && eventKind && cardKind !== eventKind) issues.push({ type: 'calendar_card_health_routine_title_mismatch', card: c.name, url: cUrl, event: events[0], cardKind, eventKind });
  }
}
for (const e of cal) {
  const us = urls(e.description);
  if (us.length > 1) issues.push({ type: 'calendar_event_multiple_trello_cards', event: e.summary, start: e.startLocal, urls: us });
  const desc = String(e.description || '').trim();
  if (us.length && desc !== us.join('\n')) issues.push({ type: 'calendar_description_not_url_only', event: e.summary, start: e.startLocal, desc });
}
console.log(JSON.stringify({ issues, issueCount: issues.length }, null, 2));
process.exit(issues.length ? 2 : 0);
