import { spawn } from 'node:child_process';
import fs from 'node:fs';

export default async function trelloBridgeStart(event) {
  const isStartup = event?.type === 'gateway:startup' || (event?.type === 'gateway' && event?.action === 'startup');
  if (!isStartup) return;
  const stateDir = '/home/node/.openclaw/workspace/trello_bridge/state';
  const logPath = `${stateDir}/startup-hook.log`;
  try {
    fs.mkdirSync(stateDir, { recursive: true });
    const child = spawn(process.execPath, ['/home/node/.openclaw/workspace/trello_bridge/start_bridge.mjs'], {
      cwd: '/home/node/.openclaw/workspace',
      detached: true,
      stdio: 'ignore',
      env: { ...process.env, OPENCLAW_TRELLO_BRIDGE_HOOK: '1' },
    });
    child.unref();
    fs.appendFileSync(logPath, `${new Date().toISOString()} launched starter pid=${child.pid}\n`);
  } catch (err) {
    fs.appendFileSync(logPath, `${new Date().toISOString()} failed ${err?.message || String(err)}\n`);
  }
}
