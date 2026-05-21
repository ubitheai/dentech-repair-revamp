#!/usr/bin/env node
// Safe Trello list move helper.
// Usage: node trello_safe_move.mjs <cardIdOrShortLink> <targetListNameOrId> [--explicit-adriel-focus-ok]
// Purpose: fail closed for Adriel Focus. Ubi must not move cards into or out of
// Adriel Focus unless Adriel explicitly asked for that exact move.

import { getCard, getLists, moveCard } from './trello_gateway_module.mjs';

const [,, cardRef, targetArg, ...flags] = process.argv;
const board = process.env.TRELLO_BOARD_ID || '69f96aafc342ad1c89f48e0c';
const agentId = process.env.GW_AGENT_ID || process.env.AGENT_ID || 'marcos';
const explicitAdrielFocusOk = flags.includes('--explicit-adriel-focus-ok');

if (!cardRef || !targetArg) {
  console.error('Usage: node trello_safe_move.mjs <cardIdOrShortLink> <targetListNameOrId> [--explicit-adriel-focus-ok]');
  process.exit(2);
}

const card = await getCard(cardRef, agentId);
const lists = await getLists(agentId);
const listById = new Map(lists.map(l => [l.id, l]));
const target = lists.find(l => l.id === targetArg || l.name.toLowerCase() === targetArg.toLowerCase());
if (!target) throw new Error(`Target list not found on board: ${targetArg}`);

const current = listById.get(card.idList);
const movingAcrossAdrielFocus = current?.name === 'Adriel Focus' || target.name === 'Adriel Focus';
if (movingAcrossAdrielFocus && !explicitAdrielFocusOk) {
  console.error(JSON.stringify({
    blocked: true,
    reason: 'Adriel Focus is protected. Do not move cards into or out of it unless Adriel explicitly asked for that exact move.',
    card: card.name,
    from: current?.name,
    to: target.name,
    nextStep: 'Leave a status/evidence comment on the card instead, or rerun only if Adriel explicitly requested this exact Adriel Focus move using --explicit-adriel-focus-ok.',
  }, null, 2));
  process.exit(3);
}

if (card.closed) throw new Error('Card is archived/closed. Historical read-only unless Adriel explicitly asked to modify this specific archived card.');

await moveCard(card.id, target.name, undefined, agentId);
console.log(JSON.stringify({ moved: true, card: card.name, from: current?.name, to: target.name, url: card.shortUrl }, null, 2));
