# Workspace root cleanup + remaining-item justification — 2026-05-12

Card: Trello `aoCIrvfh` — `P2 - Ubi workspace cleanup`

## Second pass completed after Adriel’s comment

Adriel asked for another pass because root still had visible clutter and specifically asked not to skip the justification report. I did a deeper but still safe cleanup: I moved additional loose root files into purpose-built folders and updated current documentation references so common commands do not point at dead paths.

### Additional files moved this pass

| Old root path | New path | Why this is safe/useful |
| --- | --- | --- |
| `Dockerfile.openclaw-browser-deps` | `infra/docker/Dockerfile.openclaw-browser-deps` | Docker image definition belongs with infra, not loose root. Build comment updated. |
| `Dockerfile.openclaw-ubi-tools` | `infra/docker/Dockerfile.openclaw-ubi-tools` | Docker image definition belongs with infra, not loose root. Build comment updated. |
| `get-docker-host-ip.ps1` | `infra/windows/get-docker-host-ip.ps1` | Windows host helper; no active cron/runtime dependency found. |
| `pack-openclaw-droplet-bundle.ps1` | `infra/windows/pack-openclaw-droplet-bundle.ps1` | Deployment packaging helper; grouped with infra Windows helpers. |
| `start-chrome-remote-debug.ps1` | `infra/windows/start-chrome-remote-debug.ps1` | Manual browser-debug helper; grouped with infra Windows helpers. |
| `fill_versapay_pre_submit.js` | `scripts/manual/fill_versapay_pre_submit.js` | Manual human-in-loop job application helper; no active cron dependency found. Current docs updated. |
| `update_cron_living_doc.py` | `scripts/manual/update_cron_living_doc.py` | Manual cron summary updater; no active cron dependency found. Drive metadata/current docs updated. |
| `update_hours_worked.py` | `scripts/manual/update_hours_worked.py` | Manual hours tracker updater; no active cron dependency found. Usage comment updated. |
| `ubi-profile-picture.png` | `assets/ubi-profile-picture.png` | Media asset, not root config. |
| `ubi-profile-picture.svg` | `assets/ubi-profile-picture.svg` | Media source asset, not root config. |

### First pass already completed

Moved 26 loose root files into `scripts/archive/2026-05/root-cleanup-20260512/` so stale one-off handlers, temporary Trello pollers, smoke tests, and dated artifacts are no longer in the workspace root.

Archived files:

- `action_outage_calendar_followup.mjs`
- `apply_existing_drive_time_buffers.py`
- `comment_profile_delivered.py`
- `comment_trello_intake_fix.py`
- `current-site-main.js`
- `fetch_reddit_openclaw101.js`
- `handle_digitize_notes_reschedule.py`
- `handle_drive_time_mention.py`
- `handle_missed_trello_moves.py`
- `handle_plex_mention.py`
- `handle_recent_trello_webhook_actions.py`
- `move_blocked_to_scheduled.py`
- `remove_drive_time_calendar_events.py`
- `reschedule_unblock_today.py`
- `schedule_blocked_unblock_events.py`
- `split_health_blocks.py`
- `sweep_repo_maintenance_backlog_2026_05_06.mjs`
- `test_trello_mention_e2e.py`
- `tmp_fetch_trello_card.mjs`
- `trello_mention_daemon.mjs`
- `triage_backlog_now.py`
- `update_api_event_drive_note.py`
- `pr6.diff`
- `pw-smoke-launch.js`
- `test.typescript`
- `repo_maintenance_research_reports.folder.json`

## Root items intentionally left, with justification

| Path | Keep at root? | Justification |
| --- | --- | --- |
| `.gitkeep` | Yes | Harmless workspace placeholder. |
| `.git/`, `.netlify/` | Yes | Tool-managed project metadata; moving would break tooling expectations. |
| `AGENTS.md` | Yes | OpenClaw/workspace coordination instructions loaded from root. |
| `DREAMS.md` | Yes | Memory/dreaming orientation document; root visibility is useful. |
| `HEARTBEAT.md` | Yes | Active heartbeat behavior file loaded from root. |
| `HELLO.md` | Yes | Tiny onboarding/context artifact; not worth moving without loader certainty. |
| `IDENTITY.md` | Yes | Identity file referenced by persona/context. |
| `MEMORY.md` | Yes | Canonical long-term memory orientation file. |
| `SOUL.md` | Yes | Persona/tone file loaded from root. |
| `TRELLO_SOURCE_OF_TRUTH.md` | Yes | Operational rule doc; keeping visible is intentional. |
| `USER.md` | Yes | Stable user profile/priorities loaded from root. |
| `package.json` / `package-lock.json` / `node_modules/` | Yes | Workspace-level JS dependency root; moving would break Node resolution. |
| `docker-compose.droplet.yml` | Yes | Conventional root compose/deploy file; UbiClawBot deploy docs/CI expect `workspace/docker-compose.droplet.yml`. |
| `trello_due_check_state.json` | Yes | Active state file used by `scripts/trello/active/trello_due_check.mjs`. |
| `Docs/` | Yes | Human-facing documentation/report tree. |
| `scripts/` | Yes | Canonical helper home; active helpers remain under `scripts/trello/active/`. |
| `skills/` | Yes | Active OpenClaw operating context. |
| `memory/` | Yes | Active memory/dreaming corpus. |
| `hooks/` | Yes | Active hook definitions/config. |
| `trello_bridge/` | Yes | Active Trello webhook bridge config/state/logs. |
| `reference/` | Yes | Reference docs used by agents. |
| `taskflow/` | Yes | Durable taskflow state/docs. |
| `state/` | Yes | Runtime state directory; not moved blindly. |
| `human_in_middle/` | Yes | Explicit user-review workflow folder. |
| `out/` | Yes for now | Generated artifacts; should get a separate retention/archive pass instead of blind move/delete. |
| `repo_maintenance_research_reports/` | Yes for now | Established report location referenced by maintenance scripts/history; moving needs a separate path-update pass. |
| `UbiClawBot/` | Yes | Separate bot/app worktree, not loose clutter. |
| `ubi-react-spa/` | Yes | Separate SPA project, not loose clutter. |
| `sptechrepair-overhaul/` | Yes | Separate website project, not loose clutter. |
| `playwright-test/` | Yes for now | Test/workbench folder; not a loose root file, but could be reviewed in a later artifact pass. |
| `assets/` | Yes | New home for media assets that were previously loose root files. |
| `infra/` | Yes | New home for Docker/Windows deployment helpers that were previously loose root files. |

## Verification performed

- Confirmed the workspace root no longer contains the Dockerfiles, PowerShell helpers, manual helper scripts, or Ubi avatar files as loose files.
- Confirmed the root loose-file set is now limited to bootstrap/persona docs, package/deploy/state files, and top-level project/context folders.
- Updated current docs/registry references for moved helpers.
- Syntax checks passed:
  - `python3 -m py_compile scripts/manual/update_cron_living_doc.py scripts/manual/update_hours_worked.py`
  - `node --check scripts/manual/fill_versapay_pre_submit.js`
- Did **not** move active Trello helpers from `scripts/trello/active/`.
- Did **not** move `docker-compose.droplet.yml` because deploy docs/CI expect that root workspace path.
- Did **not** move `trello_due_check_state.json` because active code uses it as root state.
- Did **not** move or mark the Trello card Done because it is in Adriel Focus; per rule, evidence is commented and Adriel decides movement.

## Follow-up candidates not done in this pass

1. Artifact retention pass for `out/` screenshots/PDFs.
2. Decide whether `repo_maintenance_research_reports/` should merge into `Docs/Reports/` and update scripts/history if so.
3. Review `playwright-test/` for whether it is still useful as a root workbench.
4. Add a lightweight root `README.md` describing the root layout now that `infra/`, `assets/`, and `scripts/manual/` exist.
