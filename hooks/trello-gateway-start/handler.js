import fs from 'node:fs';

/**
 * On OpenClaw startup, verify the Docker trello-gateway service is reachable.
 * Does NOT start an in-container gateway (deprecated — see trello_production_architecture.md).
 */
export default async function trelloGatewayStart(event) {
  const isStartup = event?.type === 'gateway:startup' || (event?.type === 'gateway' && event?.action === 'startup');
  if (!isStartup) return;

  const stateDir = '/home/node/.openclaw/workspace/trello_bridge/state';
  const logPath = `${stateDir}/gateway-hook.log`;
  const baseUrl = (process.env.TRELLO_GATEWAY_URL || 'http://trello-gateway:18792').replace(/\/$/, '');

  try {
    fs.mkdirSync(stateDir, { recursive: true });
    const res = await fetch(`${baseUrl}/healthz`, { signal: AbortSignal.timeout(8000) });
    const body = await res.text();
    fs.appendFileSync(
      logPath,
      `${new Date().toISOString()} healthz url=${baseUrl} status=${res.status} ok=${res.ok} body=${body.slice(0, 120)}\n`,
    );
  } catch (err) {
    fs.appendFileSync(
      logPath,
      `${new Date().toISOString()} healthz FAILED url=${baseUrl} error=${err?.message || String(err)}\n`,
    );
  }
}
