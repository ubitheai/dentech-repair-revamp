import { spawn } from 'node:child_process';
import fs from 'node:fs';

export default async function trelloQueueWorkerStart(event) {
  const isStartup = event?.type === 'gateway:startup' || (event?.type === 'gateway' && event?.action === 'startup');
  if (!isStartup) return;
  const stateDir = '/home/node/.openclaw/workspace/trello_bridge/state';
  const logPath = `${stateDir}/queue-worker-hook.log`;
  try {
    fs.mkdirSync(stateDir, { recursive: true });
    const child = spawn(process.execPath, ['/home/node/.openclaw/workspace/trello_bridge/start_queue_worker.mjs'], {
      cwd: '/home/node/.openclaw/workspace',
      detached: true,
      stdio: 'ignore',
      env: { ...process.env, OPENCLAW_TRELLO_QUEUE_WORKER_HOOK: '1' },
    });
    child.unref();
    child.on(exit, (code) => {
      try {
        fs.appendFileSync(logPath, `${new Date().toISOString()} starter exited code=${code}\n`);
      } catch {}
    });
    fs.appendFileSync(logPath, `${new Date().toISOString()} launched queue worker starter pid=${child.pid}\n`);
  } catch (err) {
    fs.appendFileSync(logPath, `${new Date().toISOString()} failed ${err?.message || String(err)}\n`);
  }
}
