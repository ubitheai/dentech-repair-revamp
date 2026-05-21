#!/usr/bin/env node
/**
 * Trello Gateway Client
 * 
 * Thin wrapper that agents use to call the Trello Gateway.
 * Agents do NOT have Trello credentials — they only have the gateway key.
 * 
 * Usage:
 *   node trello_client.mjs move <cardId> <targetList>
 *   node trello_client.mjs comment <cardId> "text to post"
 *   node trello_client.mjs get <cardId>
 * 
 * Environment:
 *   TRELLO_GATEWAY_URL=http://trello-gateway:18792  (required)
 *   TRELLO_GATEWAY_KEY=<shared-secret>
 *   OPENCLAW_AGENT_ID=marcos  (or main, scheduler, etc.)
 */

import { env } from 'node:process';

const GATEWAY_URL = env.TRELLO_GATEWAY_URL;
if (!GATEWAY_URL) { console.error('TRELLO_GATEWAY_URL is required'); process.exit(1); }
const GATEWAY_KEY = env.TRELLO_GATEWAY_KEY;
const AGENT_ID = env.OPENCLAW_AGENT_ID;

if (!GATEWAY_KEY) {
  console.error('Error: TRELLO_GATEWAY_KEY not set');
  console.error('The Trello Gateway hides credentials from agents.');
  console.error('Ask your administrator to configure the gateway key.');
  process.exit(2);
}

if (!AGENT_ID) {
  console.error('Error: OPENCLAW_AGENT_ID not set');
  console.error('Set this to: marcos, main, or scheduler');
  process.exit(2);
}

const [,, operation, arg1, ...rest] = process.argv;

if (!operation) {
  console.error('Usage: node trello_client.mjs <move|comment|get|list|search|comments|board_lists> [args...]');
  console.error('  move <cardId> <targetList>');
  console.error('  comment <cardId> "text to post"');
  console.error('  get <cardId>');
  console.error('  list <listName>');
  console.error('  search <query>');
  console.error('  comments <cardId>');
  console.error('  board_lists');
  process.exit(2);
}

async function callGateway(payload) {
  const res = await fetch(GATEWAY_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${GATEWAY_KEY}`,
    },
    body: JSON.stringify({
      agentId: AGENT_ID,
      ...payload,
    }),
  });
  
  const text = await res.text();
  const data = text ? JSON.parse(text) : {};
  
  if (!res.ok) {
    console.error(JSON.stringify({
      error: true,
      status: res.status,
      ...data,
    }, null, 2));
    process.exit(1);
  }
  
  console.log(JSON.stringify(data, null, 2));
}

switch (operation) {
  case 'move': {
    const cardId = arg1;
    const targetList = rest[0];
    if (!cardId || !targetList) {
      console.error('Usage: node trello_client.mjs move <cardId> <targetList>');
      process.exit(2);
    }
    const explicitFlags = [];
    if (rest.includes('--explicit-adriel-focus-ok')) {
      explicitFlags.push('explicit-adriel-focus-ok');
    }
    await callGateway({
      operation: 'move',
      cardId,
      params: { targetList },
    });
    break;
  }
  
  case 'comment': {
    const cardId = arg1;
    const text = rest.join(' ');
    if (!cardId || !text) {
      console.error('Usage: node trello_client.mjs comment <cardId> "text to post"');
      process.exit(2);
    }
    await callGateway({
      operation: 'comment',
      cardId,
      params: { text },
    });
    break;
  }
  
  case 'get': {
    const cardId = arg1;
    if (!cardId) {
      console.error('Usage: node trello_client.mjs get <cardId>');
      process.exit(2);
    }
    await callGateway({
      operation: 'get',
      cardId,
    });
    break;
  }
  
  case 'list': {
    const listName = arg1;
    if (!listName) {
      console.error('Usage: node trello_client.mjs list <listName>');
      process.exit(2);
    }
    await callGateway({
      operation: 'list',
      cardId: 'board',  // Required by API but not used for list op
      params: { listName },
    });
    break;
  }
  
  case 'search': {
    const query = arg1;
    if (!query) {
      console.error('Usage: node trello_client.mjs search <query>');
      process.exit(2);
    }
    await callGateway({
      operation: 'search',
      cardId: 'board',
      params: { query },
    });
    break;
  }
  
  case 'comments': {
    const cardId = arg1;
    if (!cardId) {
      console.error('Usage: node trello_client.mjs comments <cardId>');
      process.exit(2);
    }
    await callGateway({
      operation: 'comments',
      cardId,
    });
    break;
  }
  
  case 'board_lists': {
    await callGateway({
      operation: 'board_lists',
      cardId: 'board',
    });
    break;
  }
  
  default:
    console.error(`Unknown operation: ${operation}`);
    console.error('Supported: move, comment, get, list, search, comments, board_lists');
    process.exit(2);
}
