#!/usr/bin/env node
/**
 * Shared Gateway Module — drop-in Trello API replacement
 *
 * Every script that previously called api.trello.com directly imports this
 * module instead. Agents never see raw Trello tokens.
 *
 * Usage:
 *   import { api, getCard, getLists, moveCard, updateCard, comment, styleCard } from './trello_gateway_module.mjs';
 *
 * Environment:
 *   TRELLO_GATEWAY_URL=http://trello-gateway:18792  (required)
 *   TRELLO_GATEWAY_KEY=<shared-secret>
 *
 * IMPORTANT: All functions require an `agentId` parameter — no default.
 * Each caller must explicitly specify which agent is acting
 * (e.g. 'marcos', 'main', 'scheduler', 'system').
 */

const GATEWAY_URL = process.env.TRELLO_GATEWAY_URL;
const GATEWAY_KEY = process.env.TRELLO_GATEWAY_KEY || process.env.GATEWAY_KEY;
if (!GATEWAY_URL) throw new Error('TRELLO_GATEWAY_URL is required (see trello_bridge/.env)');
if (!GATEWAY_KEY) throw new Error('TRELLO_GATEWAY_KEY is required');

/**
 * Low-level gateway call. Returns the full response JSON.
 * agentId is REQUIRED — no default!
 */
export async function gw(operation, cardId, params = {}, agentId) {
  if (!agentId) throw new Error('gw() requires agentId parameter');
  const res = await fetch(GATEWAY_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${GATEWAY_KEY}` },
    body: JSON.stringify({ agentId, operation, cardId, params }),
  });
  const text = await res.text();
  if (!res.ok) {
    let detail = text;
    try { detail = JSON.parse(text); } catch {}
    throw new Error(`Gateway ${operation}: ${res.status} ${typeof detail === 'string' ? detail.slice(0, 300) : JSON.stringify(detail)}`);
  }
  return text ? JSON.parse(text) : {};
}

/**
 * Drop-in replacement for raw Trello API calls.
 * All internal gw() calls pass agentId through.
 */
export async function api(method, path, body, agentId) {
  if (!agentId) throw new Error('api() requires agentId parameter');

  // GET card
  if (method === 'GET' && /^cards\/[^/]+/.test(path)) {
    const parts = path.split('/')[1].split('?');
    const cardId = parts[0];
    const params = {};
    if (parts[1]) {
      const qs = new URLSearchParams(parts[1]);
      if (qs.get('fields')) params.fields = qs.get('fields');
    }
    const data = await gw('get', cardId, params, agentId);
    return data.card || null;
  }

  // GET board lists
  if (method === 'GET' && /^boards\/[^/]+\/lists/.test(path)) {
    const data = await gw('board_lists', 'board', {}, agentId);
    return data.lists || [];
  }

  // PUT card (move or update)
  if (method === 'PUT' && /^cards\/[^/]+$/.test(path)) {
    const cardId = path.split('/')[1].split('?')[0];
    if (body && body.idList) {
      const data = await gw('move', cardId, { targetList: body.idList, due: body.due }, agentId);
      return { ...data, idList: body.idList };
    }
    if (body && Object.keys(body).length > 0) {
      const data = await gw('update', cardId, { fields: body }, agentId);
      return data;
    }
    throw new Error('PUT card requires body with idList or fields');
  }

  // POST comment
  if (method === 'POST' && /cards\/[^/]+\/actions\/comments/.test(path)) {
    const cardId = path.split('/')[1];
    const data = await gw('comment', cardId, { text: body?.text || body || '' }, agentId);
    return data;
  }

  // Label operations
  if (method === 'GET' && /^boards\/[^/]+\/labels/.test(path)) {
    const data = await gw('get_labels', 'board', {}, agentId);
    return data.labels || [];
  }

  if (method === 'POST' && path === 'labels') {
    const data = await gw('create_label', 'board', { color: body?.color, name: body?.name }, agentId);
    return data.label || null;
  }

  if (method === 'PUT' && /^labels\/[^/]+/.test(path)) {
    const labelId = path.split('/')[1];
    const data = await gw('update_label', labelId, { name: body?.name, color: body?.color }, agentId);
    return data.label || null;
  }

  // GET members (read-only passthrough)
  if (method === 'GET' && /^boards\/[^/]+\/members/.test(path)) {
    const data = await gw('board_lists', 'board', {}, agentId);
    return data.lists || [];
  }

  // PUT cover
  if (method === 'PUT' && /cards\/[^/]+\/cover/.test(path)) {
    const cardId = path.split('/')[1];
    const color = body?.value?.color || body?.color;
    const data = await gw('set_cover', cardId, { color }, agentId);
    return data;
  }

  // POST idLabels (add label to card)
  if (method === 'POST' && /cards\/[^/]+\/idLabels/.test(path)) {
    const cardId = path.split('/')[1];
    const labelId = body?.value;
    const data = await gw('add_label', cardId, { labelId }, agentId);
    return data;
  }

  // DELETE idLabels (remove label from card)
  if (method === 'DELETE' && /cards\/[^/]+\/idLabels\/[^/]+/.test(path)) {
    const parts = path.split('/');
    const cardId = parts[1];
    const labelId = parts[3];
    const data = await gw('remove_label', cardId, { labelId }, agentId);
    return data;
  }

  // POST idMembers (add member to card)
  if (method === 'POST' && /cards\/[^/]+\/idMembers/.test(path)) {
    const cardId = path.split('/')[1];
    const memberId = body?.value;
    const data = await gw('add_member', cardId, { memberId }, agentId);
    return data;
  }

  // DELETE idMembers (remove member from card)
  if (method === 'DELETE' && /cards\/[^/]+\/idMembers\/[^/]+/.test(path)) {
    const parts = path.split('/');
    const cardId = parts[1];
    const memberId = parts[3];
    const data = await gw('remove_member', cardId, { memberId }, agentId);
    return data;
  }

  // GET board actions
  if (method === 'GET' && /^boards\/[^/]+\/actions/.test(path)) {
    throw new Error('board actions poll not yet supported via gateway — use trello_recent_actions_poll for backfill');
  }

  throw new Error(`Unsupported API call: ${method} ${path}`);
}

// ─── Convenience wrappers (all require agentId) ──────────────────────

export async function getCard(ref, agentId) {
  return gw('get', ref, {}, agentId).then(d => d.card || null);
}

export async function getLists(agentId) {
  return gw('board_lists', 'board', {}, agentId).then(d => d.lists || []);
}

export async function moveCard(cardId, targetListName, due, agentId) {
  const params = { targetList: targetListName };
  if (due) params.due = due;
  return gw('move', cardId, params, agentId);
}

export async function updateCard(cardId, fields, agentId) {
  return gw('update', cardId, { fields }, agentId);
}

export async function comment(cardId, text, agentId) {
  return gw('comment', cardId, { text }, agentId);
}

export async function createCard(name, opts = {}, agentId) {
  return gw('create_card', null, { name, listName: opts.listName || 'Backlog', desc: opts.desc, due: opts.due }, agentId);
}

export async function search(query, agentId) {
  return gw('search', 'board', { query }, agentId);
}

// ─── Styling primitives ──────────────────────────────────────────────

const ADRIEL_MEMBER_ID = process.env.TRELLO_ADRIEL_MEMBER_ID || '69f96a7eeee0ace76d8f7639';
const UBI_MEMBER_ID = process.env.TRELLO_UBI_MEMBER_ID || '69f9d4b24b7f58666dad1680';

function norm(s) { return String(s || '').toLowerCase(); }
function stripPriorityPrefix(name) { return String(name || '').replace(/^P[123]\s*-\s*/i, '').trim(); }

function coverColor(card) {
  const title = norm(stripPriorityPrefix(card.name));
  const desc = norm(card.desc || '');
  if (/not needed|cancelled|canceled/.test(title)) return 'purple';
  if (/\b(date|wife|therapy)\b|fire on the mountain|highlands market|farmers market|colorado clays|shooting park/.test(title)) return 'pink';
  if (/dog walk|sciatica|planet fitness|workout|swim|swimming/.test(title)) return 'green';
  if (/qa|job|application|reveal|termgrid|versapay|browserbase|resume/.test(title)) return 'yellow';
  if (/sp tech|client|web client|github repo|services\/pricing/.test(title)) return 'sky';
  if (/ot|hours|credit|xfinity|admin|timesheet|money|backup|meal prep|ollo|activate.*card|card activation/.test(title)) return 'orange';
  if (/toilet|drive time|room|clean|home|arlo|kali|sand|litter|paperwork|desk/.test(title)) return 'blue';
  if (/token|api|access|approval|configure|blocked/.test(title)) return 'red';
  if (/research|rule|webhook|trello|agent|openclaw|ubi|plex/.test(title)) return 'purple';
  if (/needs adriel|requires adriel|blocked by|api access|token/.test(desc)) return 'red';
  return 'purple';
}

/** Ownership heuristics — merged from old trello_assign_ownership.mjs */
function isUbiOwned(card) {
  const s = `${stripPriorityPrefix(card.name)}\n${card.desc || ''}`.toLowerCase();
  return /ubi-only|no adriel calendar event needed|no calendar event needed|research summary|workflow doc|workflow\/cheryl|audit script|implemented\/persisted|restart readiness|evaluate hello epics|explain evening gap|nightly scheduled resolver|scheduled nightly resolution|reciprocal lock|cron isolated finalization|trello intake agent cron|cron skip-if-active|cron skip if active/.test(s);
}
function needsAdriel(card, listName) {
  if (listName === 'Scheduled') return true;
  const s = `${stripPriorityPrefix(card.name)}\n${card.desc || ''}`.toLowerCase();
  return /adriel|needs .*approval|ticket|pay |upload|review|clean|toilet|charge|dog walk|sciatica|planet fitness|xfinity|tax deductions|timesheet|hours|therapy|transcripts/.test(s);
}

/** Determine desired assignee(s) for a card given its list context. */
function desiredMembers(card, listName) {
  const forbidden = ['Missed'];
  if (forbidden.includes(listName)) return null; // null = don't touch

  if (listName === 'Done') {
    return isUbiOwned(card) ? [UBI_MEMBER_ID] : null;
  }
  if (listName === 'Scheduled') {
    return isUbiOwned(card) ? [UBI_MEMBER_ID] : [ADRIEL_MEMBER_ID];
  }
  if (isUbiOwned(card)) return [UBI_MEMBER_ID];
  if (needsAdriel(card, listName)) return [ADRIEL_MEMBER_ID];
  return []; // unassign both
}

function priorityColor(name) {
  if (name === 'Priority: High') return 'red';
  if (name === 'Priority: Medium') return 'yellow';
  return 'green';
}

/**
 * Style a card through the gateway (cover, labels, assignee).
 * Replaces the old standalone trello_style_card.mjs script.
 * agentId is REQUIRED.
 */
export async function styleCard(cardIdOrShortLink, agentId) {
  if (!agentId) throw new Error('styleCard() requires agentId parameter');
  const card = await getCard(cardIdOrShortLink, agentId);
  if (!card) throw new Error(`Card not found: ${cardIdOrShortLink}`);
  if (card.closed) return { id: card.id, name: card.name, skipped: true, reason: 'card_is_closed_archived' };

  const color = coverColor(card);

  // Set cover
  await gw('set_cover', card.id, { color }, agentId);

  // Ensure correct priority label exists
  const labelsData = await gw('get_labels', 'board', {}, agentId);
  const labels = labelsData.labels || [];

  // Find current priority label on card
  const currentPriLabel = (card.labels || []).find(l => /^Priority: /.test(l.name || ''));
  // Pick priority name based on keywords
  let priName = 'Priority: Low';
  const s = norm(`${card.name}\n${card.desc || ''}`);
  if (/not needed|cancelled|canceled/.test(s)) priName = 'Priority: Low';
  else if (card.listName === 'Due Today' || /priority: high|high priority|urgent|today|tonight|as soon as possible|asap|ticket|fine|court|deadline|needs adriel|access|token|api|blocked/.test(s)) priName = 'Priority: High';
  else if (/\b(ot block|ot makeup|overtime|dog walk|sciatica|swim|planet fitness|workout|sunday reset)\b/.test(s)) priName = 'Priority: High';
  else if (/priority: medium|review|follow-up|research|next step|draft|setup|configure|ollo|activate.*card|card activation/.test(s)) priName = 'Priority: Medium';

  const priLabel = labels.find(l => l.name === priName);
  if (priLabel && (!currentPriLabel || currentPriLabel.id !== priLabel.id)) {
    // Remove old priority label if present
    if (currentPriLabel) await gw('remove_label', card.id, { labelId: currentPriLabel.id }, agentId);
    // Add new one
    await gw('add_label', card.id, { labelId: priLabel.id }, agentId);
  }

  // Assignee based on ownership heuristics
  const listName = card.list?.name || '';
  const wanted = desiredMembers(card, listName);
  if (wanted !== null) {
    const current = new Set(card.idMembers || []);
    const desired = new Set(wanted);
    for (const id of desired) {
      if (!current.has(id)) await gw('add_member', card.id, { memberId: id }, agentId);
    }
    for (const id of current) {
      if ((id === ADRIEL_MEMBER_ID || id === UBI_MEMBER_ID) && !desired.has(id)) {
        await gw('remove_member', card.id, { memberId: id }, agentId);
      }
    }
  }

  return { id: card.id, name: card.name, coverColor: color, priority: priName, listName };
}
