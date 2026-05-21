import fs from 'node:fs';
import { chromium } from 'playwright-core';
const c=JSON.parse(fs.readFileSync('/home/node/.openclaw/openclaw.json','utf8'));
const cdpUrl=c?.browser?.profiles?.browserbase?.cdpUrl;
if (!cdpUrl) { console.log(JSON.stringify({ok:false,error:'no cdpUrl'})); process.exit(2); }
let browser;
try {
  browser=await chromium.connectOverCDP(cdpUrl);
  const ctx=browser.contexts()[0];
  const page=ctx.pages()[0] || await ctx.newPage();
  await page.goto('https://example.com', {waitUntil:'domcontentloaded', timeout:60000});
  const title=await page.title();
  const url=page.url();
  const version=browser.version();
  console.log(JSON.stringify({ok:true,title,url,version,contexts:browser.contexts().length,pages:ctx.pages().length}, null, 2));
} catch(e) {
  console.log(JSON.stringify({ok:false,error:String(e?.message||e)}, null, 2));
  process.exitCode=1;
} finally { try { if(browser) await browser.close(); } catch{} }
