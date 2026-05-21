#!/usr/bin/env node
import { getCard, comment } from './trello_gateway_module.mjs';

const card = process.argv[2];
const raw = process.argv.slice(3).join(' ').trim();
const agentId = process.env.GW_AGENT_ID || process.env.AGENT_ID || 'marcos';
if (!card || !raw) throw new Error('Usage: trello_comment.mjs <cardShortLinkOrId> <comment text>');
const mention = '@adriellopez1';
const text = raw.includes(mention) ? raw : `${mention} ${raw}`;

const cardInfo = await getCard(card, agentId);
// Archived/closed cards are read-only. Do not comment on them.
if (cardInfo.closed) {
  console.log(JSON.stringify({ commented: false, skipped: 'card_is_closed_archived', cardId: cardInfo.id }, null, 2));
  process.exit(0);
}

const res = await comment(cardInfo.id, text, agentId);
console.log(JSON.stringify({ commented: true, actionId: res.id || null }, null, 2));
