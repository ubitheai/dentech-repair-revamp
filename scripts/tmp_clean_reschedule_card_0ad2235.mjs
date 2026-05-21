#!/usr/bin/env node
import fs from 'node:fs';
const env='/home/node/.openclaw/workspace/trello_bridge/.env';
if(fs.existsSync(env)) for(const line of fs.readFileSync(env,'utf8').split(/\r?\n/)){const m=line.match(/^([A-Z0-9_]+)=(.*)$/); if(m&&!process.env[m[1]]) process.env[m[1]]=m[2];}
const key=process.env.TRELLO_API_KEY, token=process.env.TRELLO_API_TOKEN;
if(!key||!token) throw new Error('Missing Trello credentials');
async function trello(method,path,body){const sep=path.includes('?')?'&':'?'; const r=await fetch(`https://api.trello.com/1/${path}${sep}key=${encodeURIComponent(key)}&token=${encodeURIComponent(token)}`,{method,headers:{'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined}); const t=await r.text(); let j; try{j=JSON.parse(t)}catch{j=t} if(!r.ok) throw new Error(`${method} ${path} ${r.status} ${t}`); return j;}
const id='69fea96fd1e8700bf240f0ad';
const card=await trello('GET',`cards/${id}?fields=name,desc,idList,closed&list=true`,null);
if(card.closed) throw new Error('Card is closed/archived');
if(card.list?.name !== 'Reschedule') throw new Error(`Card not in Reschedule; current list=${card.list?.name}`);
const marker='PARENT: https://trello.com/c/pEpleahQ/205-p3-openclaw-101-marcos-report';
const idx=card.desc.indexOf(marker);
if(idx < 0) throw new Error('Expected parent marker not found');
const rest=card.desc.slice(idx);
let cleaned=rest
  .replace(/\n\nScheduled by proactive sweep 2026-05-09 03:44 UTC:[\s\S]*?Next action: use this current Google Calendar block; do not mark Done until the actual outcome is complete or Adriel explicitly confirms completion\./, '')
  .replace(/\n\nScheduled by proactive sweep 2026-05-09 03:44 UTC:[^\n]*(?:\nCalendar event:[^\n]*)?(?:\nCalendar event ID:[^\n]*)?(?:\nCalendar time:[^\n]*)?(?:\nNext action:[^\n]*)?(?:\nGuardrail:[^\n]*)?/, '')
  .trim();
const status=`Current scheduling status (verified 2026-05-12 00:41 UTC): Reschedule only. Cheryl deleted the Mon May 11 replacement event (s3u6l5qq14dht7akk8s8gorb3k) after Adriel asked for no more events that day, and confirmed no remaining Mon May 11 Trello-linked task event for this card. The older event g6l5tgjnmusfi60pemefi91itc is stale/cancelled. No replacement calendar event exists yet. Do not schedule this again on Mon May 11.\n\nNext scheduling action: wait for a new approved scheduling window, then move/update a single calendar event rather than creating duplicates.`;
const desc=`${status}\n\n${cleaned}`;
if(desc===card.desc){console.log(JSON.stringify({updated:false, reason:'already_clean'})); process.exit(0);}
await trello('PUT',`cards/${id}`,{desc});
console.log(JSON.stringify({updated:true, list:card.list?.name, oldLength:card.desc.length, newLength:desc.length},null,2));
