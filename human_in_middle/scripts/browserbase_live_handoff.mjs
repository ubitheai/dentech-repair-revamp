#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { URL } from 'node:url';
import { chromium } from 'playwright-core';
import Browserbase from '@browserbasehq/sdk';

function arg(name, def=null) {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 && i + 1 < process.argv.length ? process.argv[i+1] : def;
}
function has(name) { return process.argv.includes(`--${name}`); }

let apiKey = process.env.BROWSERBASE_API_KEY;
let projectId = process.env.BROWSERBASE_PROJECT_ID || undefined;
try {
  if (!apiKey) {
    const cfg = JSON.parse(fs.readFileSync('/home/node/.openclaw/openclaw.json', 'utf8'));
    const cdpUrl = cfg?.browser?.profiles?.browserbase?.cdpUrl;
    if (cdpUrl) {
      const parsed = new URL(cdpUrl);
      apiKey = parsed.searchParams.get('apiKey') || apiKey;
      projectId = parsed.searchParams.get('projectId') || projectId;
    }
  }
} catch {}
const targetUrl = arg('url', 'https://example.com');
const label = arg('label', 'browserbase-live-handoff');
const reviewFile = arg('review-file', '');
const notes = arg('notes', '');
const waitSeconds = Number(arg('wait-seconds', '900'));
const timeoutSeconds = Number(arg('session-timeout', '900'));
const solveCaptchas = has('solve-captchas'); // default false: human solves.

if (!apiKey) {
  console.error(JSON.stringify({
    ok: false,
    error: 'missing_env',
    missing: ['BROWSERBASE_API_KEY'],
    optional: ['BROWSERBASE_PROJECT_ID'],
    message: 'Set BROWSERBASE_API_KEY from Browserbase free account or configure browser.profiles.browserbase.cdpUrl. Do not paste keys in chat; add to .env/secrets.'
  }, null, 2));
  process.exit(2);
}

const root = '/home/node/.openclaw/workspace';
const stateDir = path.join(root, 'human_in_middle', 'state');
fs.mkdirSync(stateDir, { recursive: true });
const now = new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z$/,'Z');
const packetId = `${now}-${label}`;
const packetJson = path.join(stateDir, `${packetId}.json`);
const packetMd = path.join(stateDir, `${packetId}.md`);

const bb = new Browserbase({ apiKey });
let browser;
let session;
let debugUrls;
let pageTitle = '';
let pageUrl = '';
let status = 'waiting_for_human';
let error = null;

async function writePacket(extra={}) {
  const packet = {
    id: packetId,
    provider: 'browserbase',
    status,
    createdAt: new Date().toISOString(),
    url: targetUrl,
    label,
    reviewFile,
    notes,
    session: session ? {
      id: session.id,
      sessionUrl: `https://www.browserbase.com/sessions/${session.id}`,
      debuggerUrl: debugUrls?.debuggerUrl || null,
      connectUrlPresent: Boolean(session.connectUrl),
    } : null,
    browserSettings: { solveCaptchas, timeoutSeconds },
    page: { title: pageTitle, url: pageUrl },
    humanInstructions: [
      'Open the Browserbase session/debugger URL.',
      'Review the application/form exactly as loaded.',
      'Complete CAPTCHA/hCaptcha/2FA manually if present. Do not use bypass services.',
      'Only submit if you approve final submission.',
      'Reply to Ubi with submitted, not submitted, needs edits, or blocked, plus notes.'
    ],
    error,
    ...extra,
  };
  fs.writeFileSync(packetJson, JSON.stringify(packet, null, 2));
  fs.writeFileSync(packetMd, `# Browserbase live handoff: ${label}\n\nStatus: **${status}**\n\nURL: ${targetUrl}\n\n## Live session\n- Session inspector: ${packet.session?.sessionUrl || '(not created)'}\n- Debugger/live URL: ${packet.session?.debuggerUrl || '(not available)'}\n\n## Instructions for Adriel\n1. Open the live/debugger URL above.\n2. Review the form/application.\n3. Complete CAPTCHA/hCaptcha/2FA manually if present.\n4. Only final-submit if you approve.\n5. Reply to Ubi with outcome + notes.\n\n## Review file\n${reviewFile || '(none)'}\n\n## Notes\n${notes || '(none)'}\n\n## Page\n- Title: ${pageTitle || '(unknown)'}\n- URL: ${pageUrl || '(unknown)'}\n\n## Packet JSON\n${packetJson}\n`);
  return packet;
}

try {
  session = await bb.sessions.create({
    ...(projectId ? { projectId } : {}),
    timeout: timeoutSeconds,
    browserSettings: {
      solveCaptchas,
      recordSession: true,
      logSession: true,
    },
  });
  browser = await chromium.connectOverCDP(session.connectUrl);
  const context = browser.contexts()[0];
  const page = context.pages()[0] || await context.newPage();
  await page.goto(targetUrl, { waitUntil: 'domcontentloaded', timeout: 60000 });
  pageTitle = await page.title().catch(() => '');
  pageUrl = page.url();
  try { debugUrls = await bb.sessions.debug(session.id); } catch (e) { debugUrls = { error: String(e) }; }
  const packet = await writePacket({ waitSeconds });
  console.log(JSON.stringify({ ok: true, packetJson, packetMd, sessionId: session.id, sessionUrl: packet.session.sessionUrl, debuggerUrl: packet.session.debuggerUrl, waitSeconds }, null, 2));

  if (waitSeconds > 0) {
    await new Promise(resolve => setTimeout(resolve, waitSeconds * 1000));
    status = 'expired_waiting_for_human';
    await writePacket({ expiredAt: new Date().toISOString() });
  }
} catch (e) {
  status = 'error';
  error = String(e?.stack || e);
  await writePacket();
  console.error(JSON.stringify({ ok: false, packetJson, packetMd, error }, null, 2));
  process.exitCode = 1;
} finally {
  try { if (browser) await browser.close(); } catch {}
}
