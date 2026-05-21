import fs from 'node:fs';
import path from 'node:path';

const target = '/home/node/.openclaw/gh';
const link = '/home/node/.config/gh';
const logPath = '/home/node/.openclaw/workspace/hooks/github-cli-config-link/startup-hook.log';

function log(line) {
  fs.mkdirSync(path.dirname(logPath), { recursive: true });
  fs.appendFileSync(logPath, `${new Date().toISOString()} ${line}\n`);
}

export default async function githubCliConfigLink(event) {
  const isStartup = event?.type === 'gateway:startup' || (event?.type === 'gateway' && event?.action === 'startup');
  if (!isStartup) return;
  try {
    fs.mkdirSync(target, { recursive: true, mode: 0o700 });
    fs.mkdirSync(path.dirname(link), { recursive: true });

    let ok = false;
    try {
      const st = fs.lstatSync(link);
      if (st.isSymbolicLink() && fs.readlinkSync(link) === target) ok = true;
      else if (st.isDirectory() && fs.existsSync(path.join(link, 'hosts.yml'))) {
        // A real gh config dir already exists; do not overwrite it on startup.
        log(`left existing gh config directory in place at ${link}`);
        return;
      }
    } catch {}

    if (!ok) {
      try { fs.rmSync(link, { recursive: true, force: true }); } catch {}
      fs.symlinkSync(target, link, 'dir');
      log(`created ${link} -> ${target}`);
    } else {
      log(`verified ${link} -> ${target}`);
    }
  } catch (err) {
    log(`failed ${err?.message || String(err)}`);
  }
}
