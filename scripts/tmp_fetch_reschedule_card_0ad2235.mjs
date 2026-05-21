#!/usr/bin/env node
import fs from 'node:fs';
const env='/home/node/.openclaw/workspace/trello_bridge/.env';
if(fs.existsSync(env)) for(const line of fs.readFileSync(env,'utf8').split(/\r?\n/)){const m=line.match(/^([A-Z0-9_]+)=(.*)$/); if(m&&!process.env[m[1]]) process.env[m[1]]=m[2];}
const key=process.env.TRELLO_API_KEY, token=process.env.TRELLO_API_TOKEN;
async function trello(path){const sep=path.includes('?')?'&':'?'; const r=await fetch(`https://api.trello.com/1/${path}${sep}key=${key}&token=${token}`); const t=await r.text(); if(!r.ok) throw new Error(`${r.status} ${t}`); return JSON.parse(t);}
const id='69fea96fd1e8700bf240f0ad';
const card=await trello(`cards/${id}?fields=name,desc,idList,closed,due,dueComplete,start,dateLastActivity,shortLink,url,idBoard,labels,cover&list=true&members=true&attachments=true`);
const actions=await trello(`cards/${id}/actions?filter=all&limit=30`);
console.log(JSON.stringify({card, actions: actions.map(a=>({id:a.id,type:a.type,date:a.date,member:a.memberCreator?.username,data:a.data}))},null,2));
