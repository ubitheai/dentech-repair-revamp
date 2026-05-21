#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const workspace = '/home/node/.openclaw/workspace';
const date = new Date().toISOString().slice(0, 10);
const outDir = path.join(workspace, 'repo_maintenance_research_reports');
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, `repo_maintenance_nightly_check_${date}.md`);

function run(cmd, args, opts = {}) {
  const res = spawnSync(cmd, args, { cwd: workspace, encoding: 'utf8', maxBuffer: 1024 * 1024 * 8, ...opts });
  return {
    cmd: [cmd, ...args].join(' '),
    status: res.status,
    signal: res.signal,
    stdout: (res.stdout || '').trim(),
    stderr: (res.stderr || '').trim(),
    ok: res.status === 0,
  };
}

function walk(dir, acc = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', '.git', '.netlify', '__pycache__'].includes(ent.name)) continue;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, acc);
    else acc.push(p);
  }
  return acc;
}

function sanitizeRemote(url) {
  return String(url || '')
    .replace(/(https?:\/\/)([^/@\s]+):([^/@\s]+)@/gi, '$1[redacted]@')
    .replace(/(ghp_|github_pat_|glpat-|xox[baprs]-)[A-Za-z0-9_\-]+/g, '[redacted-token]');
}

function findGitRepos(root, maxDepth = 4) {
  const repos = [];
  function scan(dir, depth) {
    if (depth > maxDepth) return;
    let ents;
    try { ents = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
    if (ents.some(ent => ent.name === '.git')) {
      repos.push(dir);
      return;
    }
    for (const ent of ents) {
      if (!ent.isDirectory()) continue;
      if (['node_modules', '.git', '.netlify', '__pycache__'].includes(ent.name)) continue;
      scan(path.join(dir, ent.name), depth + 1);
    }
  }
  scan(root, 0);
  return repos;
}

const files = walk(workspace);
const jsFiles = files.filter(p => /\.(mjs|js|cjs)$/.test(p));
const syntax = [];
for (const file of jsFiles) {
  const r = run('node', ['--check', file]);
  syntax.push({ file: path.relative(workspace, file), ok: r.ok, stderr: r.stderr });
}
const audit = fs.existsSync(path.join(workspace, 'package-lock.json')) ? run('npm', ['audit', '--audit-level=moderate', '--json']) : null;
const packageJson = fs.existsSync(path.join(workspace, 'package.json')) ? JSON.parse(fs.readFileSync(path.join(workspace, 'package.json'), 'utf8')) : null;
const git = run('git', ['-C', workspace, 'status', '--short', '--branch']);
const gitRepos = findGitRepos(workspace).map(repo => {
  const status = run('git', ['-C', repo, 'status', '--short', '--branch']);
  const remote = run('git', ['-C', repo, 'remote', 'get-url', 'origin']);
  return {
    path: path.relative(workspace, repo) || '.',
    status: (status.stdout || status.stderr || 'No output').slice(0, 1000),
    remote: remote.ok ? sanitizeRemote(remote.stdout).slice(0, 1000) : 'origin remote unavailable',
  };
});
const sensitiveNamePatterns = [/\.env$/i, /token/i, /secret/i, /credential/i, /oauth/i, /key/i];
const sensitiveFilenamesOnly = files
  .map(p => path.relative(workspace, p))
  .filter(rel => sensitiveNamePatterns.some(rx => rx.test(path.basename(rel))))
  .sort();

let auditSummary = 'not run';
if (audit) {
  try {
    const parsed = JSON.parse(audit.stdout || '{}');
    auditSummary = JSON.stringify(parsed.metadata?.vulnerabilities ?? parsed.vulnerabilities ?? parsed, null, 2);
  } catch {
    auditSummary = audit.ok ? 'completed, JSON parse unavailable' : `failed: ${audit.stderr || audit.stdout}`;
  }
}

const failedSyntax = syntax.filter(x => !x.ok);
const lines = [];
lines.push(`# Repo Maintenance Agent nightly check - ${date}`);
lines.push('');
lines.push(`Run timestamp UTC: ${new Date().toISOString()}`);
lines.push(`Workspace: ${workspace}`);
lines.push('');
lines.push('## Summary');
lines.push(`- JavaScript/MJS/CJS syntax checks: ${syntax.length - failedSyntax.length}/${syntax.length} passed.`);
lines.push(`- npm audit moderate+: ${audit ? (audit.ok ? 'passed' : 'failed or reported issues') : 'not run, package-lock missing'}.`);
lines.push(`- Git workspace check: ${git.ok ? 'git repo detected' : 'not a git repo or git unavailable'}.`);
lines.push(`- Nested Git repositories found (shallow, sanitized): ${gitRepos.length}.`);
lines.push(`- Potentially sensitive filenames identified without reading values: ${sensitiveFilenamesOnly.length}.`);
lines.push('');
lines.push('## Package scripts');
lines.push('```json');
lines.push(JSON.stringify(packageJson?.scripts ?? {}, null, 2));
lines.push('```');
lines.push('');
lines.push('## npm audit moderate+');
lines.push('```');
lines.push(auditSummary.slice(0, 6000));
lines.push('```');
lines.push('');
lines.push('## Git status');
lines.push('```');
lines.push((git.stdout || git.stderr || 'No output').slice(0, 4000));
lines.push('```');
lines.push('');
lines.push('## Nested Git repositories');
if (gitRepos.length) {
  for (const repo of gitRepos) {
    lines.push(`### ${repo.path}`);
    lines.push(`Remote: ${repo.remote}`);
    lines.push('```');
    lines.push(repo.status);
    lines.push('```');
  }
} else {
  lines.push('- None found by shallow scan.');
}
lines.push('');
lines.push('## Syntax check failures');
if (failedSyntax.length) {
  for (const f of failedSyntax) lines.push(`- ${f.file}: ${f.stderr || 'node --check failed'}`);
} else {
  lines.push('- None.');
}
lines.push('');
lines.push('## Potentially sensitive filenames only');
if (sensitiveFilenamesOnly.length) {
  for (const rel of sensitiveFilenamesOnly) lines.push(`- ${rel}`);
} else {
  lines.push('- None found by filename pattern.');
}
lines.push('');
lines.push('## Notes for agent');
lines.push('- Do not expose secret values. This check only records sensitive-looking filenames.');
lines.push('- If branch/PR work is needed, verify the actual repo path and GitHub access first.');
lines.push('- Add research findings to the companion dated research report before commenting to Trello.');
lines.push('');

fs.writeFileSync(outPath, lines.join('\n'));
console.log(outPath);
