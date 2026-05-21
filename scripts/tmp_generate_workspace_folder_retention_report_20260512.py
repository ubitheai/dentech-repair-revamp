from pathlib import Path
from datetime import datetime, timezone

root = Path('/home/node/.openclaw/workspace')
out = root/'Docs/Reports/05-12-2026/workspace_folder_retention_report_2026-05-12.md'
out.parent.mkdir(parents=True, exist_ok=True)

folder_rationale = {
    '.git': ('Tool-managed Git repository database.', 'Keep because moving/editing it would break version history, diffs, and branch state. Do not manually clean except through git commands.'),
    '.netlify': ('Netlify CLI link/cache metadata for the workspace.', 'Keep because Netlify commands may expect it. It currently has no regular files, only tool-managed directories.'),
    'assets': ('Workspace-level media assets.', 'Keep because persona/profile images should not live loose in root, and these files are canonical assets.'),
    'Docs': ('Human-facing reports, internal docs, project docs, admin docs, exports, and Drive mirrors.', 'Keep because Adriel-facing reports need a stable local mirror before/after Drive sharing.'),
    'hooks': ('OpenClaw startup/hook definitions.', 'Keep because these handlers start/link runtime integrations such as GitHub CLI config and Trello bridge startup.'),
    'human_in_middle': ('Human review/live-handoff workflow for Browserbase or sensitive assisted actions.', 'Keep because it preserves reviewed handoff scripts and state instead of automating final submits blindly.'),
    'infra': ('Deployment, Docker, and Windows host helper files.', 'Keep because these are operational helpers intentionally moved out of root during cleanup.'),
    'memory': ('Durable and dream/session memory corpus.', 'Keep because Ubi uses it for continuity and stable recall; not cleanup clutter.'),
    'node_modules': ('Installed Node dependencies generated from package-lock.json.', 'Keep for local scripts that require npm packages; regenerate with npm install if ever intentionally pruned.'),
    'out': ('Generated output artifacts: PDFs, screenshots, inspection JSON.', 'Keep for now as evidence/artifacts; needs a separate retention policy before archiving/deleting.'),
    'playwright-test': ('Empty test/workbench folder.', 'Keep temporarily as a known Playwright workbench placeholder; candidate for removal only after checking no docs/scripts reference it.'),
    'reference': ('Local mirror of OpenClaw documentation/reference material.', 'Keep because agents should consult local docs first; moving it would break established reference paths.'),
    'repo_maintenance_research_reports': ('Legacy repo-maintenance report output location.', 'Keep for now because maintenance scripts/history reference it; merge into Docs/Reports only after path-update pass.'),
    'scripts': ('Active, manual, and archived helper scripts.', 'Keep because Trello/calendar/Drive/workspace automation depends on active helpers; archived scripts preserve audit trail and recovery evidence.'),
    'skills': ('Ubi-specific AgentSkills/playbooks.', 'Keep because these are operational rules loaded on demand for Trello, calendar, jobs, Lora, and dev safety.'),
    'sptechrepair-overhaul': ('Separate website/client-project worktree.', 'Keep because it is an active project, not root clutter.'),
    'state': ('Runtime state directory.', 'Keep as a safe place for runtime state even when currently empty; do not delete without checking runtime expectations.'),
    'taskflow': ('Durable taskflow workflows and lane state.', 'Keep because detached multi-step jobs and summaries use this structure.'),
    'trello_bridge': ('Trello webhook bridge service/config/state.', 'Keep because Trello action handling depends on it; state/logs are the audit trail.'),
    'ubi-react-spa': ('Separate Ubi SPA project.', 'Keep because it is its own app/worktree with Netlify metadata.'),
    'UbiClawBot': ('Separate bot/deployment repo.', 'Keep because deployment docs, CI, and droplet config live here.'),
}

root_file_rationale = {
    '.gitkeep': 'Workspace placeholder; harmless and conventional.',
    'AGENTS.md': 'Always-loaded coordination/delegation rules for Ubi and worker agents.',
    'DREAMS.md': 'Dreaming/memory orientation context; root location keeps it discoverable.',
    'HEARTBEAT.md': 'Active heartbeat/backstop instructions loaded from root.',
    'HELLO.md': 'Tiny onboarding/test artifact; too small/risk-free to churn without loader certainty.',
    'IDENTITY.md': 'Assistant identity and channel metadata loaded by context.',
    'MEMORY.md': 'Canonical stable long-term memory index.',
    'SOUL.md': 'Persona/tone file loaded by context.',
    'USER.md': 'Stable user profile, goals, and operating habits.',
    'docker-compose.droplet.yml': 'Conventional deploy compose file; UbiClawBot deploy docs expect this root path.',
    'package.json': 'Workspace-level Node dependency manifest for local helper scripts.',
    'package-lock.json': 'Pinned Node dependency lockfile; pairs with package.json/node_modules.',
    'trello_due_check_state.json': 'Active due-check state file used by scripts/trello/active/trello_due_check.mjs.',
}

file_reason_patterns = [
    ('.drive.json', 'Drive metadata/link record; keep with the source doc so shared links remain traceable.'),
    ('.share.json', 'Drive/share audit metadata; keep for permission/link traceability.'),
    ('.jsonl', 'Append-only/event or upload log; keep as machine-readable audit trail unless retention policy says otherwise.'),
    ('.json', 'Machine-readable state, manifest, config, or evidence file; keep with its owning folder.'),
    ('.md', 'Markdown doc/report/source note; keep as editable human-readable source.'),
    ('.txt', 'Plain-text export, note, or captured evidence; keep with its owning workflow.'),
    ('.csv', 'Spreadsheet-style data/export; keep as source/evidence for admin or tracker workflows.'),
    ('.mjs', 'Node helper/script; keep active scripts or archived one-off audit history.'),
    ('.js', 'JavaScript app/helper source; keep with its owning app/workflow.'),
    ('.jsx', 'React component source; keep with its owning SPA.'),
    ('.py', 'Python helper/script; keep active helpers or archived one-off audit history.'),
    ('.sh', 'Shell helper; keep as reproducible operational history.'),
    ('.ps1', 'Windows/PowerShell helper; keep for host/deploy workflows.'),
    ('.yml', 'YAML deployment/workflow/config file; keep where tooling expects it.'),
    ('.yaml', 'YAML config file; keep where tooling expects it.'),
    ('.toml', 'Tool/deployment config; keep with owning app.'),
    ('.html', 'Website/app source page; keep with owning project.'),
    ('.css', 'Website/app stylesheet; keep with owning project.'),
    ('.png', 'Image/screenshot/export asset; keep as evidence or project asset until retention pass.'),
    ('.svg', 'Vector image/logo/source asset; keep with owning project/assets folder.'),
    ('.jpeg', 'Image asset; keep with reference/project docs.'),
    ('.jpg', 'Image asset; keep with reference/project docs.'),
    ('.pdf', 'Generated/exported document artifact; keep as evidence until retention pass.'),
    ('.diff', 'Patch artifact; keep as implementation evidence/history.'),
    ('.lobster', 'Taskflow workflow definition; keep for durable workflow automation.'),
]

def file_reason(path: Path) -> str:
    name = path.name
    suffix = path.suffix.lower()
    if name in root_file_rationale:
        return root_file_rationale[name]
    if name in {'.env', '.env.example'}:
        return 'Environment/config template or local config; keep with owning service and do not expose secrets.'
    if name in {'README.md', 'AGENTS.md', 'HOOK.md', 'DEPLOY.md', 'SECRETS-OPERATIONS.md', 'GITHUB-PR-WEBHOOK.md'}:
        return 'Owning-folder documentation/instructions; keep for humans and agents.'
    if '__pycache__' in path.parts or suffix == '.pyc':
        return 'Python bytecode cache. Safe cleanup candidate, but keep until a dedicated cache purge pass to avoid mixing cleanup types.'
    for ending, reason in file_reason_patterns:
        if str(path).lower().endswith(ending):
            return reason
    return 'Owned by this folder; keep until a targeted owner/reference check proves it is disposable.'

skip_deep = {'.git', 'node_modules'}
lines = []
lines.append('# Workspace folder retention report — 2026-05-12')
lines.append('')
lines.append('Card: Trello `aoCIrvfh` — `P2 - Ubi workspace cleanup`')
lines.append('')
lines.append('Purpose: Adriel asked for a new report for each folder outlining why we need to keep the folder and the files it contains. This is a retention/justification report, not a deletion approval. I did not move, delete, archive, or mark Trello complete in this pass.')
lines.append('')
lines.append('Scope: top-level workspace folders under `/home/node/.openclaw/workspace`, plus root files that intentionally remain. `.git/` and `node_modules/` are summarized rather than recursively listed because they are tool-managed/generated directories.')
lines.append('')
lines.append('## Root files intentionally kept')
lines.append('')
lines.append('| File | Why keep |')
lines.append('| --- | --- |')
for p in sorted([x for x in root.iterdir() if x.is_file()], key=lambda x:x.name.lower()):
    lines.append(f'| `{p.name}` | {file_reason(p)} |')
lines.append('')

for d in sorted([x for x in root.iterdir() if x.is_dir()], key=lambda x:x.name.lower()):
    name = d.name
    desc, why = folder_rationale.get(name, ('Workspace folder with owned project/runtime content.', 'Keep until a targeted reference and owner check proves it is obsolete.'))
    if name in skip_deep:
        file_count = sum(1 for x in d.rglob('*') if x.is_file())
        dir_count = sum(1 for x in d.rglob('*') if x.is_dir())
        lines.append(f'## `{name}/`')
        lines.append('')
        lines.append(f'- What it is: {desc}')
        lines.append(f'- Why keep the folder: {why}')
        lines.append(f'- Contains: {file_count} files and {dir_count} subfolders, intentionally not expanded here because it is tool-managed/generated.')
        if name == 'node_modules':
            lines.append('- File-retention rule: the individual dependency files are kept only because `package.json`/`package-lock.json` currently require installed local dependencies. If disk cleanup is needed, delete/regenerate this folder via npm, not by hand-selecting files.')
        if name == '.git':
            lines.append('- File-retention rule: Git owns every internal object/ref/log file. Do not manually edit/move them; use git maintenance if needed.')
        lines.append('')
        continue
    files = sorted([x for x in d.rglob('*') if x.is_file()], key=lambda x: str(x.relative_to(root)).lower())
    dirs = sorted([x for x in d.rglob('*') if x.is_dir()], key=lambda x: str(x.relative_to(root)).lower())
    lines.append(f'## `{name}/`')
    lines.append('')
    lines.append(f'- What it is: {desc}')
    lines.append(f'- Why keep the folder: {why}')
    lines.append(f'- Inventory: {len(files)} files, {len(dirs)} subfolders.')
    if not files:
        lines.append('- Files: none currently. Keep/delete decision is about the folder path itself.')
        lines.append('')
        continue
    lines.append('')
    lines.append('| File | Why keep |')
    lines.append('| --- | --- |')
    for f in files:
        rel = f.relative_to(root)
        reason = file_reason(f)
        lines.append(f'| `{rel}` | {reason} |')
    lines.append('')

lines.append('## Follow-up cleanup candidates')
lines.append('')
lines.append('These are candidates only; none should be deleted blindly:')
lines.append('')
lines.append('1. `out/` needs an artifact retention/archive policy for screenshots and generated PDFs.')
lines.append('2. `repo_maintenance_research_reports/` can probably merge into `Docs/Reports/`, but only after updating scripts/history references.')
lines.append('3. `playwright-test/` is empty and can be removed if a reference check confirms nothing expects it.')
lines.append('4. Python `__pycache__/` files under archives are safe cache-cleanup candidates, but should be purged in a cache-only pass.')
lines.append('')
lines.append('## Verification')
lines.append('')
lines.append('- Generated from the live workspace tree on 2026-05-12 UTC.')
lines.append('- No destructive changes were made.')
lines.append('- `.git/` and `node_modules/` were counted but not expanded because they are tool-managed/generated.')

out.write_text('\n'.join(lines)+'\n')
print(out)
