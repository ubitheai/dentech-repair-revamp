import fs from 'node:fs';
import path from 'node:path';
const env='/home/node/.openclaw/workspace/trello_bridge/.env';
if(fs.existsSync(env)) for(const line of fs.readFileSync(env,'utf8').split(/\r?\n/)){const m=line.match(/^([A-Z0-9_]+)=(.*)$/); if(m&&!process.env[m[1]]) process.env[m[1]]=m[2];}
const key=process.env.TRELLO_API_KEY||process.env.TRELLO_KEY;
const token=process.env.TRELLO_API_TOKEN||process.env.TRELLO_TOKEN;
if(!key||!token) throw new Error('Missing Trello credentials');
const cardId='6a025d535d51e2b1c587bb59';
const report='/home/node/.openclaw/workspace/Docs/Reports/05-12-2026/workspace_folder_retention_report_2026-05-12.md';
const qs=(o={})=>new URLSearchParams({key,token,...o}).toString();
async function api(path, opts={}){
  const url=`https://api.trello.com/1${path}${path.includes('?')?'&':'?'}${qs(opts.qs)}`;
  const res=await fetch(url,{method:opts.method||'GET',headers:opts.headers,body:opts.body});
  const text=await res.text();
  if(!res.ok) throw new Error(`${opts.method||'GET'} ${path} ${res.status}: ${text}`);
  return text?JSON.parse(text):null;
}
const card=await api(`/cards/${cardId}`,{qs:{fields:'name,idList,closed,shortUrl',attachments:'true',attachment_fields:'name,url,bytes,date'}});
const list=await api(`/lists/${card.idList}`,{qs:{fields:'name'}});
if(card.closed) throw new Error('Refusing to edit archived/closed card');
const bytes=fs.readFileSync(report);
const form=new FormData();
form.append('name','Workspace folder retention report — 2026-05-12.md');
form.append('mimeType','text/markdown');
form.append('file', new Blob([bytes], {type:'text/markdown'}), path.basename(report));
const attachRes=await fetch(`https://api.trello.com/1/cards/${cardId}/attachments?${qs()}`,{method:'POST',body:form});
const attachText=await attachRes.text();
if(!attachRes.ok) throw new Error(`attach ${attachRes.status}: ${attachText}`);
const attachment=JSON.parse(attachText);
const comment=`@adriellopez1 Added the new folder-by-folder retention report you asked for. It covers every top-level workspace folder, why each folder should stay, and the files inside with keep rationale.\n\nReport attached here on Trello: ${attachment.url}\n\nNotes:\n- No deletes/moves were done in this pass.\n- \`.git/\` and \`node_modules/\` are summarized rather than expanded because they are tool-managed/generated.\n- Follow-up cleanup candidates called out: \`out/\` retention policy, possible \`repo_maintenance_research_reports/\` merge into \`Docs/Reports/\`, empty \`playwright-test/\`, and cache-only cleanup for \`__pycache__/\`.\n\nI left the card in ${list.name}; I did not archive, close, or mark it complete.`;
await api(`/cards/${cardId}/actions/comments`,{method:'POST',qs:{text:comment}});
console.log(JSON.stringify({ok:true,list:list.name,url:card.shortUrl,attachment:{id:attachment.id,name:attachment.name,url:attachment.url,bytes:attachment.bytes}},null,2));
