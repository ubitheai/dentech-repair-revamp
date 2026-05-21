# Workspace folder retention report — 2026-05-12

Card: Trello `aoCIrvfh` — `P2 - Ubi workspace cleanup`

Purpose: Adriel asked for a new report for each folder outlining why we need to keep the folder and the files it contains. This is a retention/justification report, not a deletion approval. I did not move, delete, archive, or mark Trello complete in this pass.

Scope: top-level workspace folders under `/home/node/.openclaw/workspace`, plus root files that intentionally remain. `.git/` and `node_modules/` are summarized rather than recursively listed because they are tool-managed/generated directories.

## Root files intentionally kept

| File | Why keep |
| --- | --- |
| `.gitkeep` | Workspace placeholder; harmless and conventional. |
| `AGENTS.md` | Always-loaded coordination/delegation rules for Ubi and worker agents. |
| `docker-compose.droplet.yml` | Conventional deploy compose file; UbiClawBot deploy docs expect this root path. |
| `DREAMS.md` | Dreaming/memory orientation context; root location keeps it discoverable. |
| `HEARTBEAT.md` | Active heartbeat/backstop instructions loaded from root. |
| `HELLO.md` | Tiny onboarding/test artifact; too small/risk-free to churn without loader certainty. |
| `IDENTITY.md` | Assistant identity and channel metadata loaded by context. |
| `MEMORY.md` | Canonical stable long-term memory index. |
| `package-lock.json` | Pinned Node dependency lockfile; pairs with package.json/node_modules. |
| `package.json` | Workspace-level Node dependency manifest for local helper scripts. |
| `SOUL.md` | Persona/tone file loaded by context. |
| `tmp_fetch_card.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `trello_due_check_state.json` | Active due-check state file used by scripts/trello/active/trello_due_check.mjs. |
| `USER.md` | Stable user profile, goals, and operating habits. |

## `.git/`

- What it is: Tool-managed Git repository database.
- Why keep the folder: Keep because moving/editing it would break version history, diffs, and branch state. Do not manually clean except through git commands.
- Contains: 167 files and 132 subfolders, intentionally not expanded here because it is tool-managed/generated.
- File-retention rule: Git owns every internal object/ref/log file. Do not manually edit/move them; use git maintenance if needed.

## `.netlify/`

- What it is: Netlify CLI link/cache metadata for the workspace.
- Why keep the folder: Keep because Netlify commands may expect it. It currently has no regular files, only tool-managed directories.
- Inventory: 0 files, 3 subfolders.
- Files: none currently. Keep/delete decision is about the folder path itself.

## `assets/`

- What it is: Workspace-level media assets.
- Why keep the folder: Keep because persona/profile images should not live loose in root, and these files are canonical assets.
- Inventory: 2 files, 0 subfolders.

| File | Why keep |
| --- | --- |
| `assets/ubi-profile-picture.png` | Image/screenshot/export asset; keep as evidence or project asset until retention pass. |
| `assets/ubi-profile-picture.svg` | Vector image/logo/source asset; keep with owning project/assets folder. |

## `Docs/`

- What it is: Human-facing reports, internal docs, project docs, admin docs, exports, and Drive mirrors.
- Why keep the folder: Keep because Adriel-facing reports need a stable local mirror before/after Drive sharing.
- Inventory: 121 files, 15 subfolders.

| File | Why keep |
| --- | --- |
| `Docs/Exports and Backups/playwright_smoke.png` | Image/screenshot/export asset; keep as evidence or project asset until retention pass. |
| `Docs/Exports and Backups/trello_accept_final.png` | Image/screenshot/export asset; keep as evidence or project asset until retention pass. |
| `Docs/Exports and Backups/trello_accept_page.png` | Image/screenshot/export asset; keep as evidence or project asset until retention pass. |
| `Docs/Exports and Backups/trello_after_accept.png` | Image/screenshot/export asset; keep as evidence or project asset until retention pass. |
| `Docs/Exports and Backups/versapay_latest_pre_submit_bottom_20260509.png` | Image/screenshot/export asset; keep as evidence or project asset until retention pass. |
| `Docs/Exports and Backups/versapay_latest_pre_submit_top_20260509.png` | Image/screenshot/export asset; keep as evidence or project asset until retention pass. |
| `Docs/Exports and Backups/versapay_pre_submit_bottom.png` | Image/screenshot/export asset; keep as evidence or project asset until retention pass. |
| `Docs/Exports and Backups/versapay_pre_submit_top.png` | Image/screenshot/export asset; keep as evidence or project asset until retention pass. |
| `Docs/Exports and Backups/whatsapp_login_capture.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `Docs/Exports and Backups/whatsapp_login_live.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `Docs/Exports and Backups/whatsapp_qr.png` | Image/screenshot/export asset; keep as evidence or project asset until retention pass. |
| `Docs/Exports and Backups/whatsapp_qr.svg` | Vector image/logo/source asset; keep with owning project/assets folder. |
| `Docs/Exports and Backups/whatsapp_qr.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `Docs/Exports and Backups/whatsapp_qr_latest.png` | Image/screenshot/export asset; keep as evidence or project asset until retention pass. |
| `Docs/Exports and Backups/whatsapp_qr_latest.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `Docs/Internal Docs/agent_best_practices.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Internal Docs/openclaw_helper_registry.drive.json` | Drive metadata/link record; keep with the source doc so shared links remain traceable. |
| `Docs/Internal Docs/openclaw_helper_registry.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Internal Docs/repo_maintenance_agent_master_2026-05-06.drive.json` | Drive metadata/link record; keep with the source doc so shared links remain traceable. |
| `Docs/Internal Docs/repo_maintenance_agent_master_2026-05-06.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Internal Docs/repo_maintenance_agent_scope_rules_2026-05-06.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Internal Docs/repo_maintenance_nightly_agent_prompt.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Internal Docs/trello_calendar_workflow.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Internal Docs/trello_migration_manifest.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `Docs/Internal Docs/trello_migration_verification.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `Docs/Internal Docs/ubi_master_folder_readme_2026-05-10.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Internal Docs/ubi_shared_docs_2026-05-06.drive.json` | Drive metadata/link record; keep with the source doc so shared links remain traceable. |
| `Docs/Internal Docs/ubi_workspace_file_hygiene_skill_2026-05-12.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Internal Docs/ubi_workspace_file_hygiene_skill_2026-05-12.md.drive.json` | Drive metadata/link record; keep with the source doc so shared links remain traceable. |
| `Docs/Internal Docs/unblock_api_access_checklist.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Job Applications/adriel_qa_resume_draft.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Job Applications/adriel_qa_resume_draft_v2.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Job Applications/adriel_qa_resume_v3_versapay_2026-05-09.drive.json` | Drive metadata/link record; keep with the source doc so shared links remain traceable. |
| `Docs/Job Applications/adriel_qa_resume_v3_versapay_2026-05-09.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Job Applications/application_followup_2026-05-08.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Job Applications/application_review_packet_001.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Job Applications/job_application_autonomy_plan.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Job Applications/job_applications_tracker_2026-05-09.csv` | Spreadsheet-style data/export; keep as source/evidence for admin or tracker workflows. |
| `Docs/Job Applications/job_applications_tracker_2026-05-09.drive.json` | Drive metadata/link record; keep with the source doc so shared links remain traceable. |
| `Docs/Job Applications/reveal_technology_qa_engineer_application_draft.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Job Applications/termgrid_manual_qa_engineer_application_draft.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Job Applications/versapay_qa_engineer_application_draft.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Job Applications/vertafore_software_engineer_i_application_draft.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Personal Admin/adriel_routine_v1.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Personal Admin/cabin_links_email_2026-05-06.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `Docs/Personal Admin/drive_access_test_sheet_2026-05-06.csv` | Spreadsheet-style data/export; keep as source/evidence for admin or tracker workflows. |
| `Docs/Personal Admin/drive_time_expectation_test_2026-05-06.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Personal Admin/hours_worked.csv` | Spreadsheet-style data/export; keep as source/evidence for admin or tracker workflows. |
| `Docs/Personal Admin/hours_worked_sheet_export_verify.csv` | Spreadsheet-style data/export; keep as source/evidence for admin or tracker workflows. |
| `Docs/Personal Admin/next_week_routine_events.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `Docs/Personal Admin/tn_vacation_activity_plan_2026-07.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Personal Admin/toilet_repair_quick_checklist.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Projects/marcos_AGENTS_draft.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Projects/openclaw_101_marcos_drive_share_2026-05-09.jsonl` | Append-only/event or upload log; keep as machine-readable audit trail unless retention policy says otherwise. |
| `Docs/Projects/openclaw_101_marcos_drive_upload_2026-05-09.jsonl` | Append-only/event or upload log; keep as machine-readable audit trail unless retention policy says otherwise. |
| `Docs/Projects/openclaw_101_reddit_source_paste_2026-05-09.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Projects/plex_media_stack_windows_agent_plan.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Projects/radicale_android_setup_instructions_2026-05-08.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Projects/radicale_cursor_prompt_2026-05-08.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Projects/radicale_public_exposure_gate_2026-05-08.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-05-2026/calendar_trello_reconciliation_2026-05-05.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-06-2026/calendar_issues_investigation_2026-05-06.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-06-2026/calendar_priority_audit_2026-05-06.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-06-2026/google_oauth_invalid_grant_research_2026-05-06.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-06-2026/hours_worked_sheet_migration_2026-05-06.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `Docs/Reports/05-06-2026/may6_calendar_conflict_fix_2026-05-06.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-06-2026/repo_maintenance_best_practices_audit_2026-05-06.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-06-2026/repo_maintenance_check_output_2026-05-06.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `Docs/Reports/05-06-2026/repo_maintenance_implementation_progress_2026-05-06.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-06-2026/repo_maintenance_inventory_initial_2026-05-06.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-06-2026/repo_maintenance_security_audit_2026-05-06.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-06-2026/restart_authorization_audit_2026-05-06.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-06-2026/trello_completion_audit_2026-05-06.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `Docs/Reports/05-06-2026/trello_drive_doc_audit_2026-05-06.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-07-2026/gmail_account_alternatives_research_2026-05-07.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-07-2026/google_calendar_access_brittleness_rca_2026-05-07.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-07-2026/google_calendar_oauth_disabled_client_rca_2026-05-07.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-07-2026/google_photos_backup_research_2026-05-07.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-07-2026/ubi_backup_runbook_restore_checklist_2026-05-07.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-07-2026/ubi_backup_scope_inventory_2026-05-07.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-08-2026/calendar_alt_research_comment_20260508.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `Docs/Reports/05-08-2026/calendar_alternatives_cost_analysis_2026-05-08.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-08-2026/calendar_api_cost_analysis_2026-05-08.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-08-2026/calendar_service_alternatives_research_2026-05-08.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-08-2026/easy_calendar_api_shortlist_2026-05-08.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-08-2026/free_calendar_api_options_2026-05-08.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-08-2026/google_restore_followup_2026-05-08.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-08-2026/marcos_parent_comment_rca_2026-05-08.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-08-2026/marcos_playwright_reddit_report_prompt_2026-05-08.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-08-2026/marcos_playwright_reddit_report_spawn_2026-05-08.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `Docs/Reports/05-08-2026/radicale_calendar_investigation_2026-05-08.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-08-2026/radicale_poc_status_2026-05-08.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-08-2026/radicale_public_https_cal_sonofwolf_status_2026-05-08.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-08-2026/radicale_public_https_status_2026-05-08.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-08-2026/teamup_calendar_evaluation_2026-05-08.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-10-2026/jira_pivot_feasibility_2026-05-10.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-10-2026/trello_field_display_alternatives_2026-05-10.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-11-2026/digitalocean_backup_findings.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-11-2026/hours_worked_summary.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-11-2026/job_application_status.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-11-2026/job_search_shortlist.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-11-2026/morning_todo_status.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-11-2026/openclaw_cron_jobs_living_summary.drive.json` | Drive metadata/link record; keep with the source doc so shared links remain traceable. |
| `Docs/Reports/05-11-2026/openclaw_cron_jobs_living_summary.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-11-2026/playwright_capability_report.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-11-2026/plex_media_manager_investigation.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-11-2026/plex_orchestrator_investigation.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-11-2026/setup_status_ubi_tools.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-11-2026/shared_drive_folder_mapping_2026-05-11.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-11-2026/trello_bridge_scripts_inventory_2026-05-11.drive.json` | Drive metadata/link record; keep with the source doc so shared links remain traceable. |
| `Docs/Reports/05-11-2026/trello_bridge_scripts_inventory_2026-05-11.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-11-2026/trello_bridge_scripts_inventory_2026-05-11.share.json` | Drive/share audit metadata; keep for permission/link traceability. |
| `Docs/Reports/05-11-2026/workspace_docs_merge_pass_2026-05-11.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-11-2026/workspace_reports_pass_manifest_2026-05-11.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `Docs/Reports/05-11-2026/workspace_rewrite_audit_2026-05-11.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-11-2026/workspace_root_cleanup_manifest_2026-05-11.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-11-2026/workspace_shared_drive_mirror_pass_2026-05-11.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-12-2026/workspace_folder_retention_report_2026-05-12.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/05-12-2026/workspace_root_cleanup_justification_2026-05-12.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/07-23-2026/gatlinburg_cabin_shortlist_2026-07-23.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `Docs/Reports/07-23-2026/knoxville_cabin_shortlist_2026-07-23.md` | Markdown doc/report/source note; keep as editable human-readable source. |

## `hooks/`

- What it is: OpenClaw startup/hook definitions.
- Why keep the folder: Keep because these handlers start/link runtime integrations such as GitHub CLI config and Trello bridge startup.
- Inventory: 7 files, 2 subfolders.

| File | Why keep |
| --- | --- |
| `hooks/github-cli-config-link/handler.js` | JavaScript app/helper source; keep with its owning app/workflow. |
| `hooks/github-cli-config-link/HOOK.md` | Owning-folder documentation/instructions; keep for humans and agents. |
| `hooks/github-cli-config-link/package.json` | Workspace-level Node dependency manifest for local helper scripts. |
| `hooks/github-cli-config-link/startup-hook.log` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `hooks/trello-bridge-start/handler.js` | JavaScript app/helper source; keep with its owning app/workflow. |
| `hooks/trello-bridge-start/HOOK.md` | Owning-folder documentation/instructions; keep for humans and agents. |
| `hooks/trello-bridge-start/package.json` | Workspace-level Node dependency manifest for local helper scripts. |

## `human_in_middle/`

- What it is: Human review/live-handoff workflow for Browserbase or sensitive assisted actions.
- Why keep the folder: Keep because it preserves reviewed handoff scripts and state instead of automating final submits blindly.
- Inventory: 15 files, 3 subfolders.

| File | Why keep |
| --- | --- |
| `human_in_middle/README.md` | Owning-folder documentation/instructions; keep for humans and agents. |
| `human_in_middle/research_summary.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `human_in_middle/scripts/browserbase_live_handoff.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `human_in_middle/scripts/complete_handoff.py` | Python helper/script; keep active helpers or archived one-off audit history. |
| `human_in_middle/scripts/create_handoff.py` | Python helper/script; keep active helpers or archived one-off audit history. |
| `human_in_middle/scripts/test_browserbase_profile.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `human_in_middle/state/20260505T014423Z-browserless-hybrid-research.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `human_in_middle/state/20260505T014423Z-browserless-hybrid-research.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `human_in_middle/state/20260505T023159Z-browserbase-free-live-test.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `human_in_middle/state/20260505T023159Z-browserbase-free-live-test.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `human_in_middle/state/20260505T023230Z-browserbase-free-live-test-active.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `human_in_middle/state/20260505T023230Z-browserbase-free-live-test-active.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `human_in_middle/state/20260509T024254Z-versapay-live-handoff.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `human_in_middle/state/20260509T024834Z-versapay-live-handoff.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `human_in_middle/state/20260509T025247Z-versapay-live-handoff.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |

## `infra/`

- What it is: Deployment, Docker, and Windows host helper files.
- Why keep the folder: Keep because these are operational helpers intentionally moved out of root during cleanup.
- Inventory: 5 files, 2 subfolders.

| File | Why keep |
| --- | --- |
| `infra/docker/Dockerfile.openclaw-browser-deps` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `infra/docker/Dockerfile.openclaw-ubi-tools` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `infra/windows/get-docker-host-ip.ps1` | Windows/PowerShell helper; keep for host/deploy workflows. |
| `infra/windows/pack-openclaw-droplet-bundle.ps1` | Windows/PowerShell helper; keep for host/deploy workflows. |
| `infra/windows/start-chrome-remote-debug.ps1` | Windows/PowerShell helper; keep for host/deploy workflows. |

## `memory/`

- What it is: Durable and dream/session memory corpus.
- Why keep the folder: Keep because Ubi uses it for continuity and stable recall; not cleanup clutter.
- Inventory: 34 files, 6 subfolders.

| File | Why keep |
| --- | --- |
| `memory/.dreams/daily-ingestion.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `memory/.dreams/events.jsonl` | Append-only/event or upload log; keep as machine-readable audit trail unless retention policy says otherwise. |
| `memory/.dreams/phase-signals.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `memory/.dreams/session-corpus/2026-05-04.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `memory/.dreams/session-corpus/2026-05-05.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `memory/.dreams/session-corpus/2026-05-06.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `memory/.dreams/session-corpus/2026-05-07.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `memory/.dreams/session-corpus/2026-05-08.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `memory/.dreams/session-corpus/2026-05-09.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `memory/.dreams/session-corpus/2026-05-10.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `memory/.dreams/session-corpus/2026-05-11.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `memory/.dreams/session-ingestion.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `memory/.dreams/short-term-recall.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `memory/2026-05-04.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `memory/2026-05-05.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `memory/2026-05-06.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `memory/2026-05-07.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `memory/2026-05-08.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `memory/2026-05-09.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `memory/2026-05-10.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `memory/2026-05-11.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `memory/dreaming/deep/2026-05-07.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `memory/dreaming/deep/2026-05-09.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `memory/dreaming/deep/2026-05-10.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `memory/dreaming/deep/2026-05-11.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `memory/dreaming/light/2026-05-07.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `memory/dreaming/light/2026-05-09.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `memory/dreaming/light/2026-05-10.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `memory/dreaming/light/2026-05-11.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `memory/dreaming/rem/2026-05-07.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `memory/dreaming/rem/2026-05-09.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `memory/dreaming/rem/2026-05-10.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `memory/dreaming/rem/2026-05-11.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `memory/heartbeat-state.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |

## `node_modules/`

- What it is: Installed Node dependencies generated from package-lock.json.
- Why keep the folder: Keep for local scripts that require npm packages; regenerate with npm install if ever intentionally pruned.
- Contains: 1451 files and 191 subfolders, intentionally not expanded here because it is tool-managed/generated.
- File-retention rule: the individual dependency files are kept only because `package.json`/`package-lock.json` currently require installed local dependencies. If disk cleanup is needed, delete/regenerate this folder via npm, not by hand-selecting files.

## `out/`

- What it is: Generated output artifacts: PDFs, screenshots, inspection JSON.
- Why keep the folder: Keep for now as evidence/artifacts; needs a separate retention policy before archiving/deleting.
- Inventory: 5 files, 0 subfolders.

| File | Why keep |
| --- | --- |
| `out/adriel_qa_engineer_resume_versapay_v3_2026-05-09.pdf` | Generated/exported document artifact; keep as evidence until retention pass. |
| `out/browserbase_openclaw101_https_old_reddit_com_r_clawdbot_comments_1qwx6ls_openclaw_101_a_detailed_guide_f_20260509.png` | Image/screenshot/export asset; keep as evidence or project asset until retention pass. |
| `out/browserbase_openclaw101_https_www_halmob_com_blog_openclaw_101_guide_for_new_users_20260509.png` | Image/screenshot/export asset; keep as evidence or project asset until retention pass. |
| `out/browserbase_openclaw101_https_www_reddit_com_r_clawdbot_comments_1qwx6ls_openclaw_101_a_detailed_guide_f_20260509.png` | Image/screenshot/export asset; keep as evidence or project asset until retention pass. |
| `out/browserbase_openclaw101_inspect_20260509.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |

## `playwright-test/`

- What it is: Empty test/workbench folder.
- Why keep the folder: Keep temporarily as a known Playwright workbench placeholder; candidate for removal only after checking no docs/scripts reference it.
- Inventory: 0 files, 0 subfolders.
- Files: none currently. Keep/delete decision is about the folder path itself.

## `reference/`

- What it is: Local mirror of OpenClaw documentation/reference material.
- Why keep the folder: Keep because agents should consult local docs first; moving it would break established reference paths.
- Inventory: 526 files, 32 subfolders.

| File | Why keep |
| --- | --- |
| `reference/openclaw-docs/.i18n/ar-navigation.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `reference/openclaw-docs/.i18n/de-navigation.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `reference/openclaw-docs/.i18n/es-navigation.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `reference/openclaw-docs/.i18n/fr-navigation.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `reference/openclaw-docs/.i18n/glossary.ar.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `reference/openclaw-docs/.i18n/glossary.de.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `reference/openclaw-docs/.i18n/glossary.es.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `reference/openclaw-docs/.i18n/glossary.fr.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `reference/openclaw-docs/.i18n/glossary.id.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `reference/openclaw-docs/.i18n/glossary.it.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `reference/openclaw-docs/.i18n/glossary.ja-JP.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `reference/openclaw-docs/.i18n/glossary.ko.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `reference/openclaw-docs/.i18n/glossary.pl.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `reference/openclaw-docs/.i18n/glossary.pt-BR.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `reference/openclaw-docs/.i18n/glossary.th.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `reference/openclaw-docs/.i18n/glossary.tr.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `reference/openclaw-docs/.i18n/glossary.uk.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `reference/openclaw-docs/.i18n/glossary.zh-CN.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `reference/openclaw-docs/.i18n/id-navigation.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `reference/openclaw-docs/.i18n/it-navigation.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `reference/openclaw-docs/.i18n/ja-navigation.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `reference/openclaw-docs/.i18n/ko-navigation.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `reference/openclaw-docs/.i18n/pl-navigation.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `reference/openclaw-docs/.i18n/pt-BR-navigation.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `reference/openclaw-docs/.i18n/README.md` | Owning-folder documentation/instructions; keep for humans and agents. |
| `reference/openclaw-docs/.i18n/tr-navigation.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `reference/openclaw-docs/.i18n/zh-Hans-navigation.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `reference/openclaw-docs/AGENTS.md` | Always-loaded coordination/delegation rules for Ubi and worker agents. |
| `reference/openclaw-docs/assets/install-script.svg` | Vector image/logo/source asset; keep with owning project/assets folder. |
| `reference/openclaw-docs/assets/macos-onboarding/01-macos-warning.jpeg` | Image asset; keep with reference/project docs. |
| `reference/openclaw-docs/assets/macos-onboarding/02-local-networks.jpeg` | Image asset; keep with reference/project docs. |
| `reference/openclaw-docs/assets/macos-onboarding/03-security-notice.png` | Image/screenshot/export asset; keep as evidence or project asset until retention pass. |
| `reference/openclaw-docs/assets/macos-onboarding/04-choose-gateway.png` | Image/screenshot/export asset; keep as evidence or project asset until retention pass. |
| `reference/openclaw-docs/assets/macos-onboarding/05-permissions.png` | Image/screenshot/export asset; keep as evidence or project asset until retention pass. |
| `reference/openclaw-docs/assets/openclaw-logo-text-dark.png` | Image/screenshot/export asset; keep as evidence or project asset until retention pass. |
| `reference/openclaw-docs/assets/openclaw-logo-text-dark.svg` | Vector image/logo/source asset; keep with owning project/assets folder. |
| `reference/openclaw-docs/assets/openclaw-logo-text.png` | Image/screenshot/export asset; keep as evidence or project asset until retention pass. |
| `reference/openclaw-docs/assets/openclaw-logo-text.svg` | Vector image/logo/source asset; keep with owning project/assets folder. |
| `reference/openclaw-docs/assets/pixel-lobster.svg` | Vector image/logo/source asset; keep with owning project/assets folder. |
| `reference/openclaw-docs/assets/showcase/agents-ui.jpg` | Image asset; keep with reference/project docs. |
| `reference/openclaw-docs/assets/showcase/bambu-cli.png` | Image/screenshot/export asset; keep as evidence or project asset until retention pass. |
| `reference/openclaw-docs/assets/showcase/codexmonitor.png` | Image/screenshot/export asset; keep as evidence or project asset until retention pass. |
| `reference/openclaw-docs/assets/showcase/gohome-grafana.png` | Image/screenshot/export asset; keep as evidence or project asset until retention pass. |
| `reference/openclaw-docs/assets/showcase/ios-testflight.jpg` | Image asset; keep with reference/project docs. |
| `reference/openclaw-docs/assets/showcase/oura-health.png` | Image/screenshot/export asset; keep as evidence or project asset until retention pass. |
| `reference/openclaw-docs/assets/showcase/padel-cli.svg` | Vector image/logo/source asset; keep with owning project/assets folder. |
| `reference/openclaw-docs/assets/showcase/padel-screenshot.jpg` | Image asset; keep with reference/project docs. |
| `reference/openclaw-docs/assets/showcase/papla-tts.jpg` | Image asset; keep with reference/project docs. |
| `reference/openclaw-docs/assets/showcase/pr-review-telegram.jpg` | Image asset; keep with reference/project docs. |
| `reference/openclaw-docs/assets/showcase/roborock-screenshot.jpg` | Image asset; keep with reference/project docs. |
| `reference/openclaw-docs/assets/showcase/roborock-status.svg` | Vector image/logo/source asset; keep with owning project/assets folder. |
| `reference/openclaw-docs/assets/showcase/roof-camera-sky.jpg` | Image asset; keep with reference/project docs. |
| `reference/openclaw-docs/assets/showcase/snag.png` | Image/screenshot/export asset; keep as evidence or project asset until retention pass. |
| `reference/openclaw-docs/assets/showcase/tesco-shop.jpg` | Image asset; keep with reference/project docs. |
| `reference/openclaw-docs/assets/showcase/wienerlinien.png` | Image/screenshot/export asset; keep as evidence or project asset until retention pass. |
| `reference/openclaw-docs/assets/showcase/wine-cellar-skill.jpg` | Image asset; keep with reference/project docs. |
| `reference/openclaw-docs/assets/showcase/winix-air-purifier.jpg` | Image asset; keep with reference/project docs. |
| `reference/openclaw-docs/assets/showcase/xuezh-pronunciation.jpeg` | Image asset; keep with reference/project docs. |
| `reference/openclaw-docs/assets/sponsors/blacksmith-light.svg` | Vector image/logo/source asset; keep with owning project/assets folder. |
| `reference/openclaw-docs/assets/sponsors/blacksmith.svg` | Vector image/logo/source asset; keep with owning project/assets folder. |
| `reference/openclaw-docs/assets/sponsors/convex-light.svg` | Vector image/logo/source asset; keep with owning project/assets folder. |
| `reference/openclaw-docs/assets/sponsors/convex.svg` | Vector image/logo/source asset; keep with owning project/assets folder. |
| `reference/openclaw-docs/assets/sponsors/github-light.svg` | Vector image/logo/source asset; keep with owning project/assets folder. |
| `reference/openclaw-docs/assets/sponsors/github.svg` | Vector image/logo/source asset; keep with owning project/assets folder. |
| `reference/openclaw-docs/assets/sponsors/nvidia-dark.svg` | Vector image/logo/source asset; keep with owning project/assets folder. |
| `reference/openclaw-docs/assets/sponsors/nvidia.svg` | Vector image/logo/source asset; keep with owning project/assets folder. |
| `reference/openclaw-docs/assets/sponsors/openai-light.svg` | Vector image/logo/source asset; keep with owning project/assets folder. |
| `reference/openclaw-docs/assets/sponsors/openai.svg` | Vector image/logo/source asset; keep with owning project/assets folder. |
| `reference/openclaw-docs/assets/sponsors/vercel-light.svg` | Vector image/logo/source asset; keep with owning project/assets folder. |
| `reference/openclaw-docs/assets/sponsors/vercel.svg` | Vector image/logo/source asset; keep with owning project/assets folder. |
| `reference/openclaw-docs/auth-credential-semantics.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/automation/auth-monitoring.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/automation/clawflow.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/automation/cron-jobs.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/automation/cron-vs-heartbeat.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/automation/gmail-pubsub.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/automation/hooks.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/automation/index.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/automation/poll.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/automation/standing-orders.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/automation/taskflow.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/automation/tasks.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/automation/troubleshooting.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/automation/webhook.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/brave-search.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/channels/bluebubbles.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/channels/broadcast-groups.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/channels/channel-routing.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/channels/discord.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/channels/feishu.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/channels/googlechat.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/channels/group-messages.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/channels/groups.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/channels/imessage.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/channels/index.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/channels/irc.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/channels/line.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/channels/location.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/channels/matrix-push-rules.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/channels/matrix.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/channels/mattermost.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/channels/msteams.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/channels/nextcloud-talk.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/channels/nostr.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/channels/pairing.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/channels/qa-channel.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/channels/qqbot.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/channels/signal.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/channels/slack.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/channels/synology-chat.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/channels/telegram.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/channels/tlon.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/channels/troubleshooting.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/channels/twitch.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/channels/wechat.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/channels/whatsapp.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/channels/zalo.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/channels/zalouser.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/ci.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/CLAUDE.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/acp.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/agent.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/agents.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/approvals.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/backup.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/browser.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/channels.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/clawbot.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/completion.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/config.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/configure.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/cron.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/daemon.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/dashboard.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/devices.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/directory.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/dns.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/docs.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/doctor.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/flows.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/gateway.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/health.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/hooks.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/index.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/infer.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/logs.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/mcp.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/memory.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/message.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/models.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/node.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/nodes.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/onboard.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/pairing.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/plugins.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/proxy.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/qr.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/reset.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/sandbox.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/secrets.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/security.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/sessions.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/setup.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/skills.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/status.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/system.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/tasks.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/tui.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/uninstall.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/update.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/voicecall.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/webhooks.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/cli/wiki.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/active-memory.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/agent-loop.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/agent-workspace.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/agent.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/architecture.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/compaction.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/context-engine.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/context.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/delegate-architecture.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/dreaming.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/experimental-features.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/features.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/markdown-formatting.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/memory-builtin.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/memory-honcho.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/memory-qmd.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/memory-search.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/memory.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/messages.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/model-failover.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/model-providers.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/models.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/multi-agent.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/oauth.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/presence.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/qa-e2e-automation.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/queue.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/retry.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/session-pruning.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/session-tool.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/session.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/soul.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/streaming.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/system-prompt.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/timezone.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/typebox.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/typing-indicators.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/concepts/usage-tracking.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/date-time.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/debug/node-issue.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/diagnostics/flags.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/docs.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `reference/openclaw-docs/gateway/authentication.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/background-process.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/bonjour.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/bridge-protocol.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/cli-backends.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/configuration-examples.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/configuration-reference.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/configuration.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/diagnostics.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/discovery.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/doctor.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/gateway-lock.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/health.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/heartbeat.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/index.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/local-models.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/logging.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/multiple-gateways.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/network-model.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/openai-http-api.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/openresponses-http-api.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/openshell.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/pairing.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/protocol.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/remote-gateway-readme.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/remote.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/sandbox-vs-tool-policy-vs-elevated.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/sandboxing.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/secrets-plan-contract.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/secrets.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/security/audit-checks.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/security/index.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/tailscale.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/tools-invoke-http-api.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/troubleshooting.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/gateway/trusted-proxy-auth.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/help/debugging.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/help/environment.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/help/faq.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/help/gpt54-codex-agentic-parity-maintainers.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/help/gpt54-codex-agentic-parity.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/help/index.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/help/scripts.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/help/testing.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/help/troubleshooting.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/images/configure-model-picker-unsearchable.png` | Image/screenshot/export asset; keep as evidence or project asset until retention pass. |
| `reference/openclaw-docs/images/feishu-get-group-id.png` | Image/screenshot/export asset; keep as evidence or project asset until retention pass. |
| `reference/openclaw-docs/images/groups-flow.svg` | Vector image/logo/source asset; keep with owning project/assets folder. |
| `reference/openclaw-docs/images/mobile-ui-screenshot.png` | Image/screenshot/export asset; keep as evidence or project asset until retention pass. |
| `reference/openclaw-docs/index.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/install/ansible.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/install/azure.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/install/bun.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/install/clawdock.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/install/development-channels.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/install/digitalocean.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/install/docker-vm-runtime.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/install/docker.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/install/exe-dev.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/install/fly.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/install/gcp.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/install/hetzner.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/install/hostinger.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/install/index.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/install/installer.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/install/kubernetes.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/install/macos-vm.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/install/migrating-matrix.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/install/migrating.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/install/nix.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/install/node.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/install/northflank.mdx` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `reference/openclaw-docs/install/oracle.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/install/podman.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/install/railway.mdx` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `reference/openclaw-docs/install/raspberry-pi.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/install/render.mdx` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `reference/openclaw-docs/install/uninstall.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/install/updating.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/logging.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/nav-tabs-underline.js` | JavaScript app/helper source; keep with its owning app/workflow. |
| `reference/openclaw-docs/network.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/nodes/audio.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/nodes/camera.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/nodes/images.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/nodes/index.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/nodes/location-command.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/nodes/media-understanding.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/nodes/talk.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/nodes/troubleshooting.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/nodes/voicewake.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/perplexity.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/pi-dev.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/pi.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/plan/ui-channels.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/platforms/android.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/platforms/digitalocean.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/platforms/index.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/platforms/ios.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/platforms/linux.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/platforms/mac/bundled-gateway.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/platforms/mac/canvas.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/platforms/mac/child-process.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/platforms/mac/dev-setup.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/platforms/mac/health.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/platforms/mac/icon.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/platforms/mac/logging.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/platforms/mac/menu-bar.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/platforms/mac/peekaboo.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/platforms/mac/permissions.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/platforms/mac/remote.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/platforms/mac/signing.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/platforms/mac/skills.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/platforms/mac/voice-overlay.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/platforms/mac/voicewake.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/platforms/mac/webchat.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/platforms/mac/xpc.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/platforms/macos.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/platforms/oracle.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/platforms/raspberry-pi.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/platforms/windows.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/plugins/agent-tools.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/plugins/architecture.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/plugins/building-extensions.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/plugins/building-plugins.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/plugins/bundles.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/plugins/codex-harness.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/plugins/community.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/plugins/manifest.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/plugins/memory-wiki.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/plugins/message-presentation.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/plugins/sdk-agent-harness.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/plugins/sdk-channel-plugins.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/plugins/sdk-entrypoints.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/plugins/sdk-migration.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/plugins/sdk-overview.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/plugins/sdk-provider-plugins.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/plugins/sdk-runtime.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/plugins/sdk-setup.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/plugins/sdk-subpaths.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/plugins/sdk-testing.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/plugins/skill-workshop.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/plugins/voice-call.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/plugins/webhooks.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/plugins/zalouser.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/prose.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/alibaba.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/anthropic.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/arcee.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/bedrock-mantle.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/bedrock.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/chutes.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/claude-max-api-proxy.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/cloudflare-ai-gateway.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/comfy.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/deepgram.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/deepseek.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/elevenlabs.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/fal.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/fireworks.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/github-copilot.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/glm.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/google.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/groq.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/huggingface.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/index.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/inferrs.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/kilocode.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/litellm.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/lmstudio.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/minimax.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/mistral.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/models.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/moonshot.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/nvidia.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/ollama.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/openai.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/opencode-go.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/opencode.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/openrouter.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/perplexity-provider.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/qianfan.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/qwen.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/qwen_modelstudio.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/runway.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/sglang.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/stepfun.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/synthetic.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/tencent.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/together.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/venice.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/vercel-ai-gateway.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/vllm.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/volcengine.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/vydra.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/xai.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/xiaomi.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/providers/zai.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/refactor/async-exec-duplicate-completion-investigation.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/refactor/qa.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/reference/AGENTS.default.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/reference/api-usage-costs.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/reference/credits.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/reference/device-models.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/reference/memory-config.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/reference/prompt-caching.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/reference/RELEASING.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/reference/rich-output-protocol.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/reference/rpc.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/reference/secretref-credential-surface.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/reference/secretref-user-supplied-credentials-matrix.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `reference/openclaw-docs/reference/session-management-compaction.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/reference/templates/AGENTS.dev.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/reference/templates/AGENTS.md` | Always-loaded coordination/delegation rules for Ubi and worker agents. |
| `reference/openclaw-docs/reference/templates/BOOT.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/reference/templates/BOOTSTRAP.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/reference/templates/CLAUDE.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/reference/templates/HEARTBEAT.md` | Active heartbeat/backstop instructions loaded from root. |
| `reference/openclaw-docs/reference/templates/IDENTITY.dev.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/reference/templates/IDENTITY.md` | Assistant identity and channel metadata loaded by context. |
| `reference/openclaw-docs/reference/templates/SOUL.dev.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/reference/templates/SOUL.md` | Persona/tone file loaded by context. |
| `reference/openclaw-docs/reference/templates/TOOLS.dev.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/reference/templates/TOOLS.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/reference/templates/USER.dev.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/reference/templates/USER.md` | Stable user profile, goals, and operating habits. |
| `reference/openclaw-docs/reference/test.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/reference/token-use.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/reference/transcript-hygiene.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/reference/wizard.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/security/CONTRIBUTING-THREAT-MODEL.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/security/formal-verification.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/security/THREAT-MODEL-ATLAS.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/snippets/plugin-publish/minimal-openclaw.plugin.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `reference/openclaw-docs/snippets/plugin-publish/minimal-package.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `reference/openclaw-docs/start/bootstrapping.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/start/docs-directory.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/start/getting-started.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/start/hubs.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/start/lore.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/start/onboarding-overview.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/start/onboarding.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/start/openclaw.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/start/quickstart.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/start/setup.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/start/showcase.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/start/wizard-cli-automation.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/start/wizard-cli-reference.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/start/wizard.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/style.css` | Website/app stylesheet; keep with owning project. |
| `reference/openclaw-docs/tools/acp-agents.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/agent-send.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/apply-patch.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/brave-search.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/browser-linux-troubleshooting.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/browser-login.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/browser-wsl2-windows-remote-cdp-troubleshooting.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/browser.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/btw.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/capability-cookbook.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/clawhub.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/code-execution.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/creating-skills.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/diffs.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/duckduckgo-search.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/elevated.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/exa-search.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/exec-approvals-advanced.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/exec-approvals.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/exec.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/firecrawl.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/gemini-search.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/grok-search.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/image-generation.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/index.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/kimi-search.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/llm-task.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/lobster.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/loop-detection.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/media-overview.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/minimax-search.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/multi-agent-sandbox-tools.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/music-generation.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/ollama-search.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/pdf.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/perplexity-search.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/plugin.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/reactions.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/searxng-search.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/skills-config.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/skills.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/slash-commands.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/subagents.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/tavily.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/thinking.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/tokenjuice.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/trajectory.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/tts.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/video-generation.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/web-fetch.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tools/web.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/tts.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/vps.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/web/control-ui.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/web/dashboard.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/web/index.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/web/tui.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/web/webchat.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `reference/openclaw-docs/whatsapp-openclaw-ai-zh.jpg` | Image asset; keep with reference/project docs. |
| `reference/openclaw-docs/whatsapp-openclaw.jpg` | Image asset; keep with reference/project docs. |
| `reference/OPENCLAW_DOCS_README.md` | Markdown doc/report/source note; keep as editable human-readable source. |

## `repo_maintenance_research_reports/`

- What it is: Legacy repo-maintenance report output location.
- Why keep the folder: Keep for now because maintenance scripts/history reference it; merge into Docs/Reports only after path-update pass.
- Inventory: 29 files, 0 subfolders.

| File | Why keep |
| --- | --- |
| `repo_maintenance_research_reports/custom_calendar_feasibility_2026-05-07.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `repo_maintenance_research_reports/email_server_feasibility_2026-05-08.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `repo_maintenance_research_reports/gmail_account_alternatives_marcos_2026-05-07.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `repo_maintenance_research_reports/marcos_ubi_backup_handoff_2026-05-07.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `repo_maintenance_research_reports/openclaw_101_full_source_validation_2026-05-09.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `repo_maintenance_research_reports/openclaw_101_implementation_report_marcos_2026-05-08.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `repo_maintenance_research_reports/repo_maintenance_nightly_check_2026-05-06.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `repo_maintenance_research_reports/repo_maintenance_nightly_check_2026-05-07.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `repo_maintenance_research_reports/repo_maintenance_nightly_check_2026-05-08.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `repo_maintenance_research_reports/repo_maintenance_nightly_check_2026-05-09.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `repo_maintenance_research_reports/repo_maintenance_nightly_check_2026-05-10.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `repo_maintenance_research_reports/repo_maintenance_nightly_check_2026-05-11.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `repo_maintenance_research_reports/repo_maintenance_nightly_check_noise_reduction_patch_2026-05-08.diff` | Patch artifact; keep as implementation evidence/history. |
| `repo_maintenance_research_reports/repo_maintenance_research_index_2026-05-06.drive.json` | Drive metadata/link record; keep with the source doc so shared links remain traceable. |
| `repo_maintenance_research_reports/repo_maintenance_research_report_2026-05-06-2143.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `repo_maintenance_research_reports/repo_maintenance_research_report_2026-05-06.drive.json` | Drive metadata/link record; keep with the source doc so shared links remain traceable. |
| `repo_maintenance_research_reports/repo_maintenance_research_report_2026-05-06.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `repo_maintenance_research_reports/repo_maintenance_research_report_2026-05-07.drive.json` | Drive metadata/link record; keep with the source doc so shared links remain traceable. |
| `repo_maintenance_research_reports/repo_maintenance_research_report_2026-05-07.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `repo_maintenance_research_reports/repo_maintenance_research_report_2026-05-08.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `repo_maintenance_research_reports/repo_maintenance_research_report_2026-05-09.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `repo_maintenance_research_reports/repo_maintenance_research_report_2026-05-10.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `repo_maintenance_research_reports/repo_maintenance_research_report_2026-05-11.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `repo_maintenance_research_reports/trello_comment_inventory_child_2026-05-07.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `repo_maintenance_research_reports/trello_comment_parent_2026-05-06-2143.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `repo_maintenance_research_reports/trello_comment_parent_2026-05-07.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `repo_maintenance_research_reports/trello_comment_research_child_2026-05-06-2143.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `repo_maintenance_research_reports/trello_comment_research_child_2026-05-07.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `repo_maintenance_research_reports/ubi_backups_handoff_2026-05-07.md` | Markdown doc/report/source note; keep as editable human-readable source. |

## `scripts/`

- What it is: Active, manual, and archived helper scripts.
- Why keep the folder: Keep because Trello/calendar/Drive/workspace automation depends on active helpers; archived scripts preserve audit trail and recovery evidence.
- Inventory: 551 files, 9 subfolders.

| File | Why keep |
| --- | --- |
| `scripts/archive/2026-05/__pycache__/update_cron_living_doc.cpython-311.pyc` | Python bytecode cache. Safe cleanup candidate, but keep until a dedicated cache purge pass to avoid mixing cleanup types. |
| `scripts/archive/2026-05/accept_trello_dynamic.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/accept_trello_full.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/accept_trello_invite.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/accept_trello_invite_with_code.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/handle_trello_batch_2026_05_06_1822.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/handle_trello_email_2026_05_05_1548.py` | Python helper/script; keep active helpers or archived one-off audit history. |
| `scripts/archive/2026-05/handle_trello_email_2026_05_06_1845.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/inspect_trello_otp.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/root-cleanup-20260512/action_outage_calendar_followup.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/root-cleanup-20260512/apply_existing_drive_time_buffers.py` | Python helper/script; keep active helpers or archived one-off audit history. |
| `scripts/archive/2026-05/root-cleanup-20260512/comment_profile_delivered.py` | Python helper/script; keep active helpers or archived one-off audit history. |
| `scripts/archive/2026-05/root-cleanup-20260512/comment_trello_intake_fix.py` | Python helper/script; keep active helpers or archived one-off audit history. |
| `scripts/archive/2026-05/root-cleanup-20260512/current-site-main.js` | JavaScript app/helper source; keep with its owning app/workflow. |
| `scripts/archive/2026-05/root-cleanup-20260512/fetch_reddit_openclaw101.js` | JavaScript app/helper source; keep with its owning app/workflow. |
| `scripts/archive/2026-05/root-cleanup-20260512/handle_digitize_notes_reschedule.py` | Python helper/script; keep active helpers or archived one-off audit history. |
| `scripts/archive/2026-05/root-cleanup-20260512/handle_drive_time_mention.py` | Python helper/script; keep active helpers or archived one-off audit history. |
| `scripts/archive/2026-05/root-cleanup-20260512/handle_missed_trello_moves.py` | Python helper/script; keep active helpers or archived one-off audit history. |
| `scripts/archive/2026-05/root-cleanup-20260512/handle_plex_mention.py` | Python helper/script; keep active helpers or archived one-off audit history. |
| `scripts/archive/2026-05/root-cleanup-20260512/handle_recent_trello_webhook_actions.py` | Python helper/script; keep active helpers or archived one-off audit history. |
| `scripts/archive/2026-05/root-cleanup-20260512/move_blocked_to_scheduled.py` | Python helper/script; keep active helpers or archived one-off audit history. |
| `scripts/archive/2026-05/root-cleanup-20260512/pr6.diff` | Patch artifact; keep as implementation evidence/history. |
| `scripts/archive/2026-05/root-cleanup-20260512/pw-smoke-launch.js` | JavaScript app/helper source; keep with its owning app/workflow. |
| `scripts/archive/2026-05/root-cleanup-20260512/remove_drive_time_calendar_events.py` | Python helper/script; keep active helpers or archived one-off audit history. |
| `scripts/archive/2026-05/root-cleanup-20260512/repo_maintenance_research_reports.folder.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/root-cleanup-20260512/reschedule_unblock_today.py` | Python helper/script; keep active helpers or archived one-off audit history. |
| `scripts/archive/2026-05/root-cleanup-20260512/schedule_blocked_unblock_events.py` | Python helper/script; keep active helpers or archived one-off audit history. |
| `scripts/archive/2026-05/root-cleanup-20260512/split_health_blocks.py` | Python helper/script; keep active helpers or archived one-off audit history. |
| `scripts/archive/2026-05/root-cleanup-20260512/sweep_repo_maintenance_backlog_2026_05_06.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/root-cleanup-20260512/test.typescript` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/root-cleanup-20260512/test_trello_mention_e2e.py` | Python helper/script; keep active helpers or archived one-off audit history. |
| `scripts/archive/2026-05/root-cleanup-20260512/tmp_fetch_trello_card.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/root-cleanup-20260512/trello_mention_daemon.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/root-cleanup-20260512/triage_backlog_now.py` | Python helper/script; keep active helpers or archived one-off audit history. |
| `scripts/archive/2026-05/root-cleanup-20260512/update_api_event_drive_note.py` | Python helper/script; keep active helpers or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_add_master_doc_comments.sh` | Shell helper; keep as reproducible operational history. |
| `scripts/archive/2026-05/tmp_adriel_source_dates_doc_20260509.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `scripts/archive/2026-05/tmp_advance_drive_master_20260511_0549.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_amazing_card.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_assign_final_2341.log` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_audit_completion_flags.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_audit_done_moves.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_audit_drive_master_access_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_audit_lists_now.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_blocked_inspect_20260510.jsonl` | Append-only/event or upload log; keep as machine-readable audit trail unless retention policy says otherwise. |
| `scripts/archive/2026-05/tmp_board_sweep.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_browserbase_openclaw101_inspect_20260509.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_cal_20260511_1551.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_cal_20260511_week.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_cal_backlog_events.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_cal_events.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_cal_may9_10.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_cal_now_soon.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_cal_photo_verify.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_calendar_20260511.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_calendar_20260511.tsv` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_card_actions.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_card_details_selected.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `scripts/archive/2026-05/tmp_card_Nwf_1748.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_channels_ui.js` | JavaScript app/helper source; keep with its owning app/workflow. |
| `scripts/archive/2026-05/tmp_check_drive_perms_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_check_netlify_deploy_ubi_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_check_scheduled_calendar_full.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_check_scheduled_missing_0744.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_clean_ubi_backup_desc_google.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_clean_versapay_card_20260509.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_cleanup_highlands_duplicates_20260509.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_cleanup_highlands_duplicates_20260509.out.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_close_browserbase_sessions_marcos_20260509.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_close_browserbase_sessions_versapay_20260509.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_cloudflare_cal_dns_from_trello_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_amazing_fields_blocker_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_browserbase_active_sessions_20260509.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_calendar_alt_research_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_calendar_api_access_reply_20260507.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_calendar_oauth_blocker_20260507.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_double_commenting_fix_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_drive_access_audit_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_drive_exports_fixed_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_drive_master_login_issue_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_drive_master_needs_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_github_webhook_blocker_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_lodging_mancave_20260507.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_marcos_browserbase_report_20260509.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_marcos_test_gate_done.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_memory_event_1948.py` | Python helper/script; keep active helpers or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_memory_precheck_20260511.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_morning_conflict_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_node_pr_closed_bridge_fix_20260509.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_ot_tracker_status_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_pr9_styled_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_pr_intake_cursor_needs_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_radicale_focus_rca.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_repo_cron_agent_setup.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_repo_impl_progress.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_reschedule_rca_fix_20260511.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_restore_gog_fixed_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_review_pr3_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_skill_created_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_skill_usage_evidence_20260511.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_tasks_over_calendar_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_tasks_over_calendar_compare_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_test_netlify_api_access_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_test_sheet_created.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_title_rule_progress.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_trello_skill_compare_20260511.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_trello_skill_research_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_ubi_spa_deployed_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_comment_update_tracker_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_complete_archived_rule_card.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_complete_highlands_done_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_complete_trello_skill_card_1748.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_correct_Q0HJfTTG_comment.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_create_gog_failure_card.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_create_openclaw101_section5_cards.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_create_pr10_review_card_and_comment.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_create_pr9_review_card_and_comment.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_create_standard_card_template.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_create_test_gate_blocker.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_cron_sweep_20260509_0344.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_cron_sweep_20260510_0347.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_deadline_after_0347.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_deadline_morning_20260510_1230.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_deadline_out.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `scripts/archive/2026-05/tmp_deadline_sweep_0944.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_deadline_sweep_1556.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_deadline_sweep_1748.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_deadline_sweep_20260509_0543.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_deadline_sweep_20260511_0950.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_deadline_sweep_2144.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_deadline_sweep_2148.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_deadline_sweep_2348.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_delete_whatsapp_live_event_20260509.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_dogwalk_events.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_done_inspect_0944.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_drive_access_audit_20260510.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_drive_access_audit_latest.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_drive_master_root.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_drive_master_share.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_drive_master_trailcrumb_doc.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_drive_sub_Exports_and_Backups.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_drive_sub_Internal_Docs.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_drive_sub_Job_Applications.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_drive_sub_Personal_Admin.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_drive_sub_Projects.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_drive_sub_Reports_and_Research.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_due_morning_20260510_1230.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_edit_netlify_api_comment_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_event_student.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_export_trello_for_audit.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fetch_blocked_full.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fetch_blocked_full2.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fetch_card_1HX8g121.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fetch_card_69fbee.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fetch_card_7HaEZhh9.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fetch_card_actions_1OlQLAPP.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fetch_card_KqiLScwT.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fetch_card_mZOf.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fetch_card_pEpleahQ.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fetch_card_pZPPDWQh.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fetch_cards_by_refs.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fetch_cards_detail.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fetch_cards_full_20260509.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fetch_cards_full_20260509.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `scripts/archive/2026-05/tmp_fetch_dog_walk_actions.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fetch_lora_card.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fetch_marcos_gate.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fetch_marcos_report_card_20260509.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fetch_new_skill_card_20260511.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fetch_opqq_actions.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fetch_pr_intake_card.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fetch_qUTewzUq_20260511.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fetch_related_workspace_cleanup_20260511.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fetch_repo_parent.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fetch_reveal_card.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fetch_trello_lists.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fetch_versapay_card_20260509.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fill_versapay_latest_pre_submit_20260509.js` | JavaScript app/helper source; keep with its owning app/workflow. |
| `scripts/archive/2026-05/tmp_find_backup_cards.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_find_colorado_scheduled.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_find_memory_events_1956.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_find_pr9_cards.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_find_scheduled_gaps.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_find_termgrid_calendar_events_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_find_whatsapp_event_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_finish_calendar_issues_card.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_finish_duecomplete_audit_card.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_finish_skill_migration_20260511.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fix_backlog_event_links_2141.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fix_child_priority.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fix_colclays_purple_cover_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fix_lora_checkitems_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fix_naming_rules_audit_card.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fix_photo_desc_links.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fix_whatsapp_desc_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_fix_workspace_cleanup_cover_20260511.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_gateway_status_20260510_1948.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `scripts/archive/2026-05/tmp_gateway_status_20260511_1952.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `scripts/archive/2026-05/tmp_get_photo_child.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_get_trello_card_full_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_gmail_appeal_cleanup_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_gog_auth_morning_20260510_1230.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_handle_agentmail_note_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_amazing_fields_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_archived_rule_card.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_backlog_move_backup.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_backlog_title_rule_comment.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_backups_agent_comment.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_blocked_rule_correction.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_blocked_sweep_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_blockers_as_cards.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_colorado_clays_cover_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_completion_audit.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_cover_priority_Sey3AzqH.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_custom_calendar_marcos_20260507.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_custom_skill_followup_20260511.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_date_lora_approved_20260511.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_do_we_have_this_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_dog_walk_reschedule_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_dogwalk_trim_20260509.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_drive_access_check.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_drive_master_spam_resolved_20260511.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_drive_time_child.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_em_dash_rule.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_email_server_card_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_event_inspect.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_github_repo_link_Q0HJfTTG.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_gmail_alt_child_20260507.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_gmail_appeal_approved_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_gmail_disabled_card.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_handoff_marcos.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_highlands_pink_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_highlands_schedule_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_incomplete_archived_edits.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_job_app_tracker_20260509.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_job_apps_not_routine_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_latest_title_complaint.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_laura_onboarding_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_lodging_mancave_20260507.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_lodging_waiting_friends_20260509.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_lora_missing_event_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_lora_privacy_scope_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_marcos_report_failure.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_marked_incomplete_duecomplete.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_memory_persistence_card_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_memory_persistence_leave_blocked_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_missed_termgrid_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_missing_cover_priority_gog_20260509.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_naming_rules_audit_card.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_netlify_deploy_blocker_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_openclaw101_copy_paste_20260509.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_openclaw101_marcos_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_ot_conflict_comment.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_ot_trello_items_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_overtime_card.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_purple_card_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_recreate_template_custom_fields_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_repo_parent_wrap_done.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_restore_gog_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_restore_gog_walkthrough_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_resume_review_reschedule_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_reveal_reschedule_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_review_pr3_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_review_skill_test_20260511.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_scheduled_title_card.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_smoke_style_20260511.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_sptech_services_reschedule_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_student_loans_reschedule_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_test_netlify_api_access_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_title_wording_comment.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_trello_comments_20260508_2120.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_versapay_reschedule_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_whatsapp_live_event_20260509.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_handle_workspace_cleanup_20260511.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_backlog_now.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_blocked_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_blocker_Q0HJfTTG.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_card_69fe4f13.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_inspect_card_69fe4f13.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_card_69ffe534.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_inspect_card_69ffe534.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_card_ebGxZ4cD.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_card_F8q3Yp8H.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_card_juGYOjBy_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_card_Nwf_1748.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_colclays_color_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_colorado_clays_card_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_current_event_card.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_digest_cards.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_done_0944.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_drive_master_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_drive_time_card.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_highlands_context.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_highlands_related.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_hours_card.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_incomplete_card.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_marcos_card_for_drive.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_marcos_followups.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_missing_scheduled_0549.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_inspect_missing_scheduled_2348.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_missing_scheduled_2348.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_inspect_node_update_card.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_plugin_data_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_pr5_card.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_pr9_card.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_rel_cards_20260509.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_repo_parent_copies.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_sched_candidates_1948.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_sched_candidates_1948.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_inspect_sched_missing_2148.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_scheduled_candidates_1952.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_scheduled_candidates_1952.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_inspect_scheduled_missing_0948.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_inspect_scheduled_missing_0948.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_scheduled_missing_0950.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_scheduled_missing_2148.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_inspect_selected_0549.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_selected_0549.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_inspect_selected_1745.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_selected_1745.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_inspect_selected_1750.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_inspect_selected_1750.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_sheets_api_card.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_standardize_card.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_test_card_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inspect_trello_board.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inventory_drive_docs_20260510.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_inventory_drive_docs_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_inventory_drive_docs_after_migration_20260510.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_investigate_node_update_pr_comment.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_lora_all_cards_20260509.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_lora_routine_audit_20260509.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_marcos_card_for_drive.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_marcos_report_card_20260509.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_master_doc_refresh_after_drive_folder.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_master_doc_refresh_after_migration_20260510.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_memory_status_20260510_1948.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_memory_status_20260510_1948b.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_memory_status_20260511_1952.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_migrate_drive_master_docs_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_migrate_drive_master_docs_20260510.out.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_morning_sweep_1230.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_morning_sweep_20260509_1230.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_morning_sweep_20260510_1230.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_morning_sweep_20260510_1230.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_move_card_comment.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_moved_after.jsonl` | Append-only/event or upload log; keep as machine-readable audit trail unless retention policy says otherwise. |
| `scripts/archive/2026-05/tmp_netlify_create_and_deploy_ubi_spa_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_netlify_deploy_ubi_spa_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_no_time_details.py` | Python helper/script; keep active helpers or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_no_time_details_20260509.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `scripts/archive/2026-05/tmp_no_time_schedlines.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `scripts/archive/2026-05/tmp_node_update_card.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_openclaw_status_20260510_1948.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `scripts/archive/2026-05/tmp_openclaw_status_20260511_1952.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `scripts/archive/2026-05/tmp_openclaw_ui.js` | JavaScript app/helper source; keep with its owning app/workflow. |
| `scripts/archive/2026-05/tmp_ot_calendar_only_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_owner_after2_0347.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_owner_after_0347.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_owner_out.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `scripts/archive/2026-05/tmp_ownership_sweep_0944.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_ownership_sweep_1556.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_ownership_sweep_1748.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_ownership_sweep_1748_after.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_ownership_sweep_20260509_0543.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_ownership_sweep_20260511_0950.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_ownership_sweep_2144.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_ownership_sweep_2148.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_ownership_sweep_2348.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_parent_comments_30.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_rca_adriel_focus_radicale.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_rca_reschedule_20260511.latest.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_rca_reschedule_20260511.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_rca_reschedule_20260511.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_read_backup_card_safe.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_reattach_versapay_pdf_20260509.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_recent_board_2123_20260511.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_recent_board_actions.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_recreate_template_with_custom_fields_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_remove_drive_time_impl_complete.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_remove_ubi_focus_impl.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_reply_amazing_fields_access_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_reply_amazing_fields_readonly_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_reply_amazing_fields_token_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_reply_cover_guard_20260507.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_reply_custom_fields_20260510.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_reply_F8q3Yp8H.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_reply_highlands_schedule_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_reply_marcos_failure_20260507.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_reply_new_skill_scope_20260511.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_reply_ot_conflicts_fixed.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_reply_pr_email_notifications.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_reply_trello_style_source_20260511.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_repo_parent.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_reschedule_date_lora_approved_20260511.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_reschedule_highlands_colorado_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_reschedule_remaining_2341.log` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_reschedule_remaining_2341_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_reschedule_sweep_2341.log` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_reschedule_sweep_2341_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_reschedule_ubi_backups_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_revert_due_complete_and_comment.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_review_skill_migration_0149.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_review_skill_migration_0149.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_schedule_backup_blockers_20260507.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_schedule_missing_scheduled_20260509.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_schedule_missing_trello_events_20260509.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_schedule_photo_backup_children.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_schedule_student_loans.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_schedule_whatsapp_enable_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_scheduled_times.py` | Python helper/script; keep active helpers or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_scheduled_times_20260509.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `scripts/archive/2026-05/tmp_search_blockers.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_search_memory_event_1948.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_split_routine_correction_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_split_routine_inspect.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_split_scheduled_routine_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_start_versapay_live_handoff_20260509.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_style_scheduled_cards.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_summarize_backup_dryrun.py` | Python helper/script; keep active helpers or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_summarize_trello_json.py` | Python helper/script; keep active helpers or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_sweep_0149.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_sweep_0155_verify.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_sweep_0549.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_sweep_0950.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_sweep_1551.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_sweep_1745.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_sweep_1750.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_sweep_after_0347.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_sweep_after_whatsapp.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_sweep_cron_0344.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_sweep_cron_0344_after.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_sweep_cron_2341.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_sweep_cron_2341_after.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_sweep_cron_2341_final.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_sweep_current_0744.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_sweep_current_0744_final.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_sweep_current_0944.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_sweep_current_0944.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_sweep_current_1144.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_sweep_current_1148.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_sweep_current_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_sweep_current_20260508.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_sweep_current_2144.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_sweep_current_2148.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_sweep_current_2348.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_sweep_current_now.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_sweep_current_now.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_sweep_current_now_after.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_sweep_fetch_0944.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_sweep_fetch_1748.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_sweep_fetch_20260507.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_sweep_fetch_now.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_sweep_final.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_sweep_inspect.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_sweep_inspect.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_sweep_inspect_after_fail.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_sweep_inspect_current.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_sweep_inspect_final.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_sweep_inspect_latest.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_sweep_now.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_sweep_now_2141.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_sweep_unblock_blocked_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_sweep_verify2_2141.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_sweep_verify_1556.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_sweep_verify_2141.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_sync_scheduled_calendar_20260511.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_sync_scheduled_calendar_20260511.out` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_test_after.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_trello_comments.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_trello_cron_20260510_1548.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_trello_cron_verify_20260510_1548.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_trello_focus_20260511_1230.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `scripts/archive/2026-05/tmp_trello_get_card.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_trello_morning_20260511_1230.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_trello_patch_desc_line.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_trello_sweep_20260510_1348.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_trello_sweep_20260510_1748.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_trello_sweep_20260510_1948.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_trello_sweep_20260510_2148.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_trello_sweep_20260510_2348.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_trello_sweep_20260511_0752.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_trello_sweep_20260511_1952.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_trello_sweep_20260511_2152.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_trello_sweep_counts_20260509.txt` | Plain-text export, note, or captured evidence; keep with its owning workflow. |
| `scripts/archive/2026-05/tmp_trello_sweep_current_20260509_1545.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_trello_sweep_inspect_20260509.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_trello_sweep_inspect_20260509.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_trello_sweep_inspect_now.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_trello_sweep_now_20260509_1945.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_trello_sweep_now_20260510_0547.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_trello_sweep_verify_20260510_0547.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_trello_sweep_verify_20260510_1748.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_trello_sweep_verify_20260510_1948.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_trello_sweep_verify_20260511_1958.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_triage_backlog_20260510_0145.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_triage_backlog_2141_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_triage_workspace_cleanup_20260511.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_update_cron_paths_workspace_cleanup_20260511.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_update_highlands_desc_comment_20260509.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_update_hours_card_desc.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_update_memory_persistence_1948.py` | Python helper/script; keep active helpers or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_update_versapay_resume_link_20260509.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_verify_due_flags.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_verify_gmail_cleanup_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_verify_lists_abort.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_verify_ot_comment_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_verify_smoke_20260511.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_verify_split_routine_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_verify_template_comments.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_verify_tracker_comment_20260508.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_versapay_card_20260509.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_versapay_card_livehandoff_20260509.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_versapay_card_verify_20260509.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_versapay_live_handoff_rerun_20260509.log` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_versapay_live_handoff_run.log` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/archive/2026-05/tmp_versapay_tracker_fetch_20260509.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_whatsapp_live_inspect_20260509.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `scripts/archive/2026-05/tmp_whatsapp_login_start.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/tmp_ws_request.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/archive/2026-05/workspace_reports_pass_20260511.py` | Python helper/script; keep active helpers or archived one-off audit history. |
| `scripts/manual/__pycache__/update_cron_living_doc.cpython-311.pyc` | Python bytecode cache. Safe cleanup candidate, but keep until a dedicated cache purge pass to avoid mixing cleanup types. |
| `scripts/manual/__pycache__/update_hours_worked.cpython-311.pyc` | Python bytecode cache. Safe cleanup candidate, but keep until a dedicated cache purge pass to avoid mixing cleanup types. |
| `scripts/manual/fill_versapay_pre_submit.js` | JavaScript app/helper source; keep with its owning app/workflow. |
| `scripts/manual/update_cron_living_doc.py` | Python helper/script; keep active helpers or archived one-off audit history. |
| `scripts/manual/update_hours_worked.py` | Python helper/script; keep active helpers or archived one-off audit history. |
| `scripts/recycle-bin/marcos_playwright_reddit_report_spawn_2026-05-08.pid` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `scripts/tmp_clean_reschedule_card_0ad2235.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/tmp_comment_workspace_folder_report_20260512.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/tmp_fetch_reschedule_card_0ad2235.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/tmp_generate_workspace_folder_retention_report_20260512.py` | Python helper/script; keep active helpers or archived one-off audit history. |
| `scripts/trello/active/google_auth_health_canary.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/trello/active/REGISTRY.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `scripts/trello/active/repo_maintenance_nightly_check.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/trello/active/trello_assign_ownership.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/trello/active/trello_calendar_1to1_audit.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/trello/active/trello_comment.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/trello/active/trello_cover_audit.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/trello/active/trello_done_adjust_calendar.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/trello/active/trello_done_due_review.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/trello/active/trello_due_check.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/trello/active/trello_mark_handled.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/trello/active/trello_orphaned_calendar_cleanup.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/trello/active/trello_pending_next.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/trello/active/trello_queue_worker.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/trello/active/trello_recent_actions_poll.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/trello/active/trello_safe_move.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/trello/active/trello_style_card.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/trello/active/trello_two_week_deadline_check.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/trello/active/trello_webhook_pending.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `scripts/trello/active/update_master_document_list.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |

## `skills/`

- What it is: Ubi-specific AgentSkills/playbooks.
- Why keep the folder: Keep because these are operational rules loaded on demand for Trello, calendar, jobs, Lora, and dev safety.
- Inventory: 6 files, 6 subfolders.

| File | Why keep |
| --- | --- |
| `skills/ubi-calendar-scheduling/SKILL.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `skills/ubi-dev-safety/SKILL.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `skills/ubi-job-applications/SKILL.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `skills/ubi-lora-boundary/SKILL.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `skills/ubi-trello-ops/SKILL.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `skills/ubi-workspace-file-hygiene/SKILL.md` | Markdown doc/report/source note; keep as editable human-readable source. |

## `sptechrepair-overhaul/`

- What it is: Separate website/client-project worktree.
- Why keep the folder: Keep because it is an active project, not root clutter.
- Inventory: 23 files, 3 subfolders.

| File | Why keep |
| --- | --- |
| `sptechrepair-overhaul/.netlify.old.1777897351/netlify.toml` | Tool/deployment config; keep with owning app. |
| `sptechrepair-overhaul/.netlify.old.1777897351/state.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `sptechrepair-overhaul/.netlify/state.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `sptechrepair-overhaul/about.html` | Website/app source page; keep with owning project. |
| `sptechrepair-overhaul/assets/adriel-profile.png` | Image/screenshot/export asset; keep as evidence or project asset until retention pass. |
| `sptechrepair-overhaul/assets/headshot-placeholder.svg` | Vector image/logo/source asset; keep with owning project/assets folder. |
| `sptechrepair-overhaul/assets/logo-diagnostic-badge.svg` | Vector image/logo/source asset; keep with owning project/assets folder. |
| `sptechrepair-overhaul/assets/logo-shield-circuit.svg` | Vector image/logo/source asset; keep with owning project/assets folder. |
| `sptechrepair-overhaul/assets/logo-sp-minimal-mark.svg` | Vector image/logo/source asset; keep with owning project/assets folder. |
| `sptechrepair-overhaul/assets/logo-sp-minimal.svg` | Vector image/logo/source asset; keep with owning project/assets folder. |
| `sptechrepair-overhaul/assets/logo-st-pete-web-studio.svg` | Vector image/logo/source asset; keep with owning project/assets folder. |
| `sptechrepair-overhaul/assets/logo-wrench-bolt.svg` | Vector image/logo/source asset; keep with owning project/assets folder. |
| `sptechrepair-overhaul/assets/script.js` | JavaScript app/helper source; keep with its owning app/workflow. |
| `sptechrepair-overhaul/assets/spc-logo.png` | Image/screenshot/export asset; keep as evidence or project asset until retention pass. |
| `sptechrepair-overhaul/assets/styles.css` | Website/app stylesheet; keep with owning project. |
| `sptechrepair-overhaul/deploy_status.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `sptechrepair-overhaul/index.html` | Website/app source page; keep with owning project. |
| `sptechrepair-overhaul/live-home-check.png` | Image/screenshot/export asset; keep as evidence or project asset until retention pass. |
| `sptechrepair-overhaul/logo-options.html` | Website/app source page; keep with owning project. |
| `sptechrepair-overhaul/netlify.toml` | Tool/deployment config; keep with owning app. |
| `sptechrepair-overhaul/playwright_blocker.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `sptechrepair-overhaul/README.md` | Owning-folder documentation/instructions; keep for humans and agents. |
| `sptechrepair-overhaul/services.html` | Website/app source page; keep with owning project. |

## `state/`

- What it is: Runtime state directory.
- Why keep the folder: Keep as a safe place for runtime state even when currently empty; do not delete without checking runtime expectations.
- Inventory: 0 files, 0 subfolders.
- Files: none currently. Keep/delete decision is about the folder path itself.

## `taskflow/`

- What it is: Durable taskflow workflows and lane state.
- Why keep the folder: Keep because detached multi-step jobs and summaries use this structure.
- Inventory: 11 files, 2 subfolders.

| File | Why keep |
| --- | --- |
| `taskflow/lane-client-acquisition.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `taskflow/lane-job-applications.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `taskflow/lane-scheduling.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `taskflow/README.md` | Owning-folder documentation/instructions; keep for humans and agents. |
| `taskflow/scripts/client_pipeline_snapshot.py` | Python helper/script; keep active helpers or archived one-off audit history. |
| `taskflow/scripts/job_status_summary.py` | Python helper/script; keep active helpers or archived one-off audit history. |
| `taskflow/scripts/schedule_constraints_snapshot.py` | Python helper/script; keep active helpers or archived one-off audit history. |
| `taskflow/workflows/client-acquisition-snapshot.lobster` | Taskflow workflow definition; keep for durable workflow automation. |
| `taskflow/workflows/job-application-review.lobster` | Taskflow workflow definition; keep for durable workflow automation. |
| `taskflow/workflows/README.md` | Owning-folder documentation/instructions; keep for humans and agents. |
| `taskflow/workflows/schedule-review-snapshot.lobster` | Taskflow workflow definition; keep for durable workflow automation. |

## `trello_bridge/`

- What it is: Trello webhook bridge service/config/state.
- Why keep the folder: Keep because Trello action handling depends on it; state/logs are the audit trail.
- Inventory: 29 files, 1 subfolders.

| File | Why keep |
| --- | --- |
| `trello_bridge/.env` | Environment/config template or local config; keep with owning service and do not expose secrets. |
| `trello_bridge/README.md` | Owning-folder documentation/instructions; keep for humans and agents. |
| `trello_bridge/server.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `trello_bridge/start_bridge.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `trello_bridge/state/actionable.jsonl` | Append-only/event or upload log; keep as machine-readable audit trail unless retention policy says otherwise. |
| `trello_bridge/state/actionable_cursor.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `trello_bridge/state/actionable_handled_ids.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `trello_bridge/state/actionable_inflight.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `trello_bridge/state/actionable_pending.jsonl` | Append-only/event or upload log; keep as machine-readable audit trail unless retention policy says otherwise. |
| `trello_bridge/state/actionable_queued_ids.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `trello_bridge/state/actionable_wake_ids.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `trello_bridge/state/applied.jsonl` | Append-only/event or upload log; keep as machine-readable audit trail unless retention policy says otherwise. |
| `trello_bridge/state/bridge.err.log` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `trello_bridge/state/bridge.out.log` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `trello_bridge/state/bridge_poll_cursor.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `trello_bridge/state/cover_guard_cursor.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `trello_bridge/state/errors.jsonl` | Append-only/event or upload log; keep as machine-readable audit trail unless retention policy says otherwise. |
| `trello_bridge/state/events.jsonl` | Append-only/event or upload log; keep as machine-readable audit trail unless retention policy says otherwise. |
| `trello_bridge/state/mention_daemon.log` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `trello_bridge/state/mention_daemon.stdout.log` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `trello_bridge/state/mention_daemon_cursor.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `trello_bridge/state/mention_daemon_handled.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `trello_bridge/state/queue_worker.log` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `trello_bridge/state/queue_worker.stdout.log` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `trello_bridge/state/recent_actions_cursor.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `trello_bridge/state/server.log` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `trello_bridge/state/server.pid` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `trello_bridge/state/startup-hook.log` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `trello_bridge/state/wakes.jsonl` | Append-only/event or upload log; keep as machine-readable audit trail unless retention policy says otherwise. |

## `ubi-react-spa/`

- What it is: Separate Ubi SPA project.
- Why keep the folder: Keep because it is its own app/worktree with Netlify metadata.
- Inventory: 8 files, 3 subfolders.

| File | Why keep |
| --- | --- |
| `ubi-react-spa/.netlify.linked.1778201793/netlify.toml` | Tool/deployment config; keep with owning app. |
| `ubi-react-spa/.netlify.linked.1778201793/state.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `ubi-react-spa/.netlify/netlify.toml` | Tool/deployment config; keep with owning app. |
| `ubi-react-spa/.netlify/state.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `ubi-react-spa/index.html` | Website/app source page; keep with owning project. |
| `ubi-react-spa/README.md` | Owning-folder documentation/instructions; keep for humans and agents. |
| `ubi-react-spa/src/App.js` | JavaScript app/helper source; keep with its owning app/workflow. |
| `ubi-react-spa/src/App.jsx` | React component source; keep with its owning SPA. |

## `UbiClawBot/`

- What it is: Separate bot/deployment repo.
- Why keep the folder: Keep because deployment docs, CI, and droplet config live here.
- Inventory: 303 files, 187 subfolders.

| File | Why keep |
| --- | --- |
| `UbiClawBot/.env.example` | Environment/config template or local config; keep with owning service and do not expose secrets. |
| `UbiClawBot/.git/COMMIT_EDITMSG` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/config` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/description` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/FETCH_HEAD` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/HEAD` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/hooks/applypatch-msg.sample` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/hooks/commit-msg.sample` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/hooks/fsmonitor-watchman.sample` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/hooks/post-update.sample` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/hooks/pre-applypatch.sample` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/hooks/pre-commit.sample` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/hooks/pre-merge-commit.sample` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/hooks/pre-push.sample` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/hooks/pre-rebase.sample` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/hooks/pre-receive.sample` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/hooks/prepare-commit-msg.sample` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/hooks/push-to-checkout.sample` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/hooks/update.sample` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/index` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/info/exclude` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/logs/HEAD` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/logs/refs/heads/docs/openclaw-a2a-local-patch` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/logs/refs/heads/feat/radicale-public-https` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/logs/refs/heads/fix/github-pr-bridge-closed-action` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/logs/refs/heads/fix/github-pr-bridge-exact-pr-dedupe` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/logs/refs/heads/main` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/logs/refs/heads/marcos/real-test-gate` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/logs/refs/heads/marcos/real-test-gate-20260508` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/logs/refs/heads/pr-10-review` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/logs/refs/heads/pr-3-review` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/logs/refs/heads/pr-6-review` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/logs/refs/heads/pr-7-review` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/logs/refs/heads/pr-8-main-merge` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/logs/refs/heads/pr-8-review` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/logs/refs/heads/ubi/node-update-plan-20260509` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/logs/refs/remotes/origin/chore/deploy-apply-caddy-on-run` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/logs/refs/remotes/origin/chore/nightly-main-deploy` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/logs/refs/remotes/origin/cursor/setup-dev-env-0e9d` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/logs/refs/remotes/origin/fix/github-pr-bridge-exact-pr-dedupe` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/logs/refs/remotes/origin/HEAD` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/logs/refs/remotes/origin/main` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/logs/refs/remotes/origin/marcos/real-test-gate` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/logs/refs/remotes/origin/ubi/node-update-plan-20260509` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/03/0d98ccf45aff6d6cfcfc26386cb94423535714` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/03/92b6755f607727795fba6457961e7b55d0d338` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/04/57e7d450f3ef07cac9371a3e81f425c7d4e873` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/05/9e66914d45dcc293dc140d4700bc4c3beea70a` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/06/45766017d50853c0a31e10cc2eaaa466490f16` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/0b/f2473f7148213d9b923839ed64e97dd3cabbbf` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/0d/ea119ceb790e7eeb9205dbcc75a7f1fac2e9d4` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/0f/7735c51fad0bd464d777f8642ff03fc8eaf985` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/10/b39485f0172aeb7fb976fb78233ff445a80f07` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/10/dc3986da912f895bf19d2837d1b04dc62b3778` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/11/f86365e8ff8d6495c372461a307c9378bb05d0` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/12/fe918e1a97a1fda11aac4bf0f716688d8fe965` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/14/50f2c0236d32a27dcca811083d43dc4c28c8fd` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/14/fc154da298490945581ad5447cb2041b5c62d2` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/15/a2a04ab97702b40179f79741b9b1f441a599ea` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/16/1aa33140c9b7e1c40bdd3a08fd72d719e7dacc` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/18/e9e0f91880128512d41e711eda2c2530142890` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/19/2c4880ffbaf4a60242f9fc62795cdf1693994b` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/1a/1b96fa22b16816631f3cc17f34bb70495034e6` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/1a/36f091ddbadc9625847e77e65ab656bb94ad12` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/1a/f6a337054ce46b24b06a61b070d8cf9b291296` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/1b/531adef00a0c5c2a63e15c06c9d9557ec6817e` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/1b/877d929383f675839f1241238f40210ff7fec6` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/1c/86d9a6929ff2e6d65ae1f2b82e8a6597acd280` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/1f/889f86883e017e7b3818f4b1013fdf6268f290` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/1f/a35c3cb9ad65957de5e0671af1fdae8540349a` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/21/64321e97d597b83238f3cb58ee56ada8cae95f` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/21/69a66722e64ed3ddb2c7bd2c9ffad4753891e6` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/22/1fe205c0ba2a41ed75abfbe0db30adde81252c` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/22/d33e1a4904d23b9068ed70eb5c8e2813231ae2` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/25/6641f61a451b5b8367f8cf46750df9b8354436` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/29/69aab038bf201e35fad0c630ae1c038265100a` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/2a/6b0308a2f0a259b223a1db09eb37cebc72d08a` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/2b/85f292295725653c1d8ee8a27ad06987024b7f` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/2d/c3ed5c6cb257e980ca5ab20a31fcd4f2b6b733` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/2d/cc684672915bb80010ef16a71c5a8078a85526` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/2e/7cd0a2c60b2845db295e02b8d31e1411ddd8f5` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/2e/c92d92e3338fa760999757b51138d5131299a8` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/30/2f7d1a099d318bfafd7030bc27ef0644f2f925` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/32/0e13538623920466b675446105f4f76ca83b1b` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/32/e9b7beccc6f028d5e8217b2d0e59dae4d1df47` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/33/259c1a6e62e3dd76ad3605cb7df4718d59605c` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/33/704b1b2625b02d9fa3fd92e96351d0cebbab2d` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/34/3aa504fdd40747035308deff5447328925c490` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/37/9f1fd74b5611410db7f51f6ca1940e2579f86b` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/37/c41101d6ba9e515a6c21ac7da093afade40674` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/38/7808507276a784a8b139ff81e7a37ea7b33ba3` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/38/b34234bca7feba7a30ebec5bac436222f3096c` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/3c/48f2e202c9865d8c5b006a18af20441e97f651` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/3c/4a0c288478a199e408f84f6bd42d73bb366ed7` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/3c/db5b11d430535bb703ad967b9a3d3c3cbbcb70` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/3d/587f8081c90d6a1666d06f5f24f04f5df4bab7` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/3f/90fe59456a3a1811a945e63adacc4bb39bde5e` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/40/5fd92684ae78dffc70a050176358b8bb2be346` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/40/84bb6d9ead37bfb3a873791d4a81227c687c10` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/42/9a41ba8df74e6e406dc74661c85301e88625b3` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/44/1b676aeb23f821eb806ed10617faa1d93ec127` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/47/1a856dfca9341b422f37f488e88e207e503113` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/48/48966ff1974f346016492d6cf078ae648415d6` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/48/9308504a1bd0c67e269ed1eb17f02122de2120` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/48/a73bc6c826915e11da0bbc810f3382285b39ef` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/48/f1fb0045cb65252acf57ded881d1c9d65f5f16` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/4a/8d358e1104dd44560be1af5d8cc69bbace6b4e` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/4a/df0086458a6ba78a54ea1189d60382d47e918d` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/4b/8428c287de756021db2d3bdd38fce10cbe9a9d` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/4b/b46038d98d94f6f07baf44216ff53d45f3bb08` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/4c/dfa1ae0a6be97b589716d717987eba9321612d` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/4f/df5a9daeed70984aa6c35ac5d5f7b44da797e2` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/50/5d7435373584b80fd5e3b0803528bf1ef58c9c` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/52/46f68b5a1ce7e5458b49f2e5dbac57266a25e6` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/54/22199c9847d597b26a673b02bad93874397ef4` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/54/33d8e66945ea40c6c0311b73d6fca902f0a187` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/55/d594ff83a3cee3aac3102db75fe00ca01ac958` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/55/f03e6e131f67c32e8cea015efcb6922fd384ca` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/56/7ced59c181cbc793bc799f55169320df1ae500` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/57/a6b79e39745c90836a73c485bee8eeb7b11eb4` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/5a/acb6dd2420f2c0acebcba9d4361794a34025b9` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/5d/a2e82502fca63b664b0f85c1a241ceb1133f0f` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/5e/4bfb5cc90d61040f460a8f93798873aa4b8e5b` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/5f/718884759617e4909b8e0213dcaada63d3c5c3` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/60/5f9fc61d1c7327dae93a9e5276d512c00cca84` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/62/56589b1d9b38c8625a1161735e0acff1c8dc1d` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/63/4a9ef69502a8b7e672d8abd35098da532fadc8` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/64/47ca0400634005280376a9f63bdc0ee4bf5892` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/64/8cb0f27ccde6a89016f299f0cfd24fee8cdf44` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/65/5fe926c2da17b94879de5ae0db898573caeef4` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/66/9dcdf8ae6a3bc5247ceac270d6c6c74295009f` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/69/a2fe0b500e1162cb176e340e62057360dd7740` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/6a/2f22efa5ba2b9b7f84adb4abe7175297b0e38d` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/6f/8b05a895335a19d8408b479c418d82a820093e` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/6f/fe60320241bdf686fe9a664fb77f11eab36bfd` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/70/639d3ce63f2ceba3d8f15adf5b446c9bc5247c` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/70/82d8038fd71a5bcb89afa4292ccb599759835b` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/76/e3f3ba7ce11421b14dd373fa0795d1bb028a0a` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/78/5416846d08ac2d9d6c28ee0a2863e5942a612c` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/7a/aefb1127f994d9cfd6ba1dabf6e39f4d9ce59b` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/7b/fc864050b9091abaf11938ede51eb2a54fa78d` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/7d/2d9c415226edfebf9c6040cb1bdff1a87e1182` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/7e/1b200d92152bca7ea052a0ef675198bba9efb8` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/7e/2a3645c67bdc99c8d80c554976b662a4a1cb11` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/7f/186c1b8b79349c48539aaab0fb22daef496ba4` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/7f/546214f176596c306e3e8238bfc8c3c3082e9f` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/80/a613ff867011c3468a438ccec45461176fcaf3` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/80/ceef49a8837ffa0b0f5b448a612a48c7328ee3` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/80/e0b86223a0203eeb97a0e129b5cf7859206022` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/82/d15026d96b99d7d4be679f4c29ea11fd32fe50` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/83/2ceef6e948ab3b1e33b490e4f6d98db67c2fea` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/83/c5680992bcca1f49e3f461ac5eaa2241b7f722` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/85/237b519dac32bb830d0bdb9a68c83348d93387` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/85/d754b64f6d211745d0d6455be83b7fe29defeb` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/87/16687e507c3a34987863cdd012ebf344768543` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/88/6e44a1dee53d887853bc5ef6eb3f804395c3dd` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/88/8850eb808685b728f0c56f4e9d631b43849bf7` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/88/9ff965257adceb04c73d25e217df36654beea6` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/8a/e60464ba03a4ff48ca6da1ed7f40009e88ced1` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/8d/bf1cb34ac7b3ba6f38f5959a0aa33784376f9a` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/90/db9ba6f8c18db67f11bb5058c65b7424353616` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/91/a9c43fd8af2599941fa1a1d59a922035270ad5` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/91/be6419bb40e3822b3b5e6374b2fc8e26af2ac2` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/95/3b054839436bed62225f0fc5cd5201a16ff177` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/95/a2480bb07043cb128142df4c4d92d00fe737a2` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/97/8306d44a3e9c5a7437568f23046205fd262288` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/99/2fd8d58defcbefcd97f50dcf441ccc0e67835f` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/9a/6deec2ccdaba92e4801836957f6d092050cc55` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/9a/91fc42e91411f2ba1335dc27a867871b5e6f4a` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/9c/7f1d3122b4aee6fdec9db61fcb6811eb7e7ae1` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/9e/8842fa201724b806199e6a6529b97550cc3357` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/9f/85ac7015ec6121b7ca1629ecdf87f9e20b00ff` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/a2/0b7cca314e50b93cf84997e5486ba8ec8bbff6` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/a3/f9a67ba36255261727257fd037cd19e0d397ae` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/a4/2bc507ec610f5503a1ec0669b24866539c845a` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/a8/f28bd2ad73ff872ab1b3b95d20914983b04897` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/a9/4720841c0b584fdd989f82531a97055f950120` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/aa/4a3a25e60e8645497abcc8892a752052d488d4` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/ad/8e9425c3f3cbab0ac96b63c6d6c1564337c6af` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/ae/1a897cd7f720ffffe6abeed760253901b3bb86` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/b0/d4fbe620baf150e6467e662c0d46190365e3be` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/b1/0ef81228fffa0eb636a0417ae004f1860c48eb` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/b2/3a884e4cbb7c3ad5cc78b3b90001207817f4ef` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/b5/ce334cf7d86f02f5719a9a01834f9136c10b19` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/b6/87a5a686ef72d820fe656337972d93b4569ec6` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/b7/5c0672b4c70d5016b9ba376be1c44f4030603e` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/ba/60a5667664946a15091501062aec16d8f61792` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/be/14ba9cbb0077f35be9482633eedce81156f1cf` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/bf/013f3ad249a0e269266fa326788426f9560f2c` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/bf/07a69c12cd50791fec15feb7f20a00873c3c64` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/bf/81fe0082a34a3ca75b9756cc9de8cc2e47e8c5` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/c1/b17ebb999912521aebac693251c8db1b9982bd` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/c4/374f4729a0aee48def51a18cf0750536aec9aa` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/c4/5544c05f4956fcbaf3d88db6ed76de7d86357e` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/c6/c9a348461ad6d8b4b52b0783978849c73a44c2` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/c8/2333ca310ebe54dcc8f17ab4718365b93621a2` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/c9/7edbc6c443d4d2d0ceabbcc8d7a6de1fcbfd1a` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/cb/891cb0da9b9bc40aaeed7e012ccf7832077ccb` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/cb/bb43dbdfae9f952e29bab321789f7f2cdd2330` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/cc/f6b5e6febbfdaa767abf0f4bde0f479e749a42` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/cd/50d2908e2e602153dffefbd115678c196bbe82` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/cd/d844638eae11455312b43a78dbdf03601c3191` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/ce/0ab2dd2494076227d5fc91a4bd3418637116e2` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/ce/ffa031e4ad0ff1eb8e00b6d33df268d0c6c9b1` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/d0/7ed1a499a5ad1f30f864982c8b8ddf3a05704b` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/d1/73c5b683e8c78c86910e6273b57b7c47c0b4e2` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/d1/b34f12a48f7e0393ebf8476b6fd5a89eb386bc` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/d1/dd48cfdd0e336e78ccc9dc2b8095c6d3823fb2` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/d4/1beccba7cbc2ed256b36bc28c97b5a90760ad8` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/d5/93002d7a7715c8cb419740d736b782b83f141d` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/d7/6e9d0257d67436ad9d607586d989dac849b2b4` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/d9/74369c627b5d590128f038bfa3851b307144fb` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/d9/820e4859e6f97fa7b8c3d19f205ac6ebd9a162` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/d9/d38f481ad0e03af81f5813344fccb0c134e1e4` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/d9/ee28d4e5449b44eb00dc47a6d614c39af8711e` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/da/0fd4c803344227500212462dc32c5c64723b91` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/da/4fad5f9b0407d36d17762b76d0c522524034cf` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/da/8d17606b90c4891696a1a4c132c62fd7034cfe` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/da/a1482eba0bea7cbdbd77e1293fb0310f51cd84` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/db/13fd06745482b26b0b0b650c3ed931d9e1dc70` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/de/1a49893f89b4bca4334dbcc383f71f9731991f` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/e1/65b118e8adf4ba28ec7a91697cae94841e3170` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/e1/8e20976963b5669417028a60e53ff4a31a4732` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/e1/cb2b61e8c68084adee73e30fdbc7a4db454922` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/e2/1843f7a285216d8fbf71bacf97544f26018a65` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/e2/b6e176d96b77d761202bc9b8498db5ecbf0dfa` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/e2/be7f839765a60cac77857f183846a7f71ce75a` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/e3/918505ba3de4f223f8545ac850396021667204` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/e4/b3b91030dae933145103f358fb5633880c2b33` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/e6/3450e76a36adf117aadb29f487bcead6323c75` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/e6/84688987fae8e1e063847f5159ca7448160b9d` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/e7/61351bb749e8b127a2fb24dc782775bc96b0ae` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/e7/6b35cb1e89e0ee943474a0752a5a2e47d0c607` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/e9/d05d9da4f6271efc7d49532e0cbd7b39fa10ce` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/ea/522fc7016e94892c39bcaffd055c8333aebec0` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/ea/faa3f447a879efdd53a72d086f2795ff3aa106` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/eb/b75fdbc77038cf122158e40b5ad75b8f12f25f` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/eb/d694f6bf402b32cdbeeb3222836dca3d3dc4cb` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/ed/0797aa8e26cd0422fd94e5cd3ac50a2c402dd7` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/ed/0ad74dee82ea4e34c2dedbfe4d143dbeb1e933` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/ef/4806e0928d1661ce2a66750a2876ad43675ec4` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/f1/024ded00e751fc39220a62c1b68bc1b4586705` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/f1/7ad2415aeed8fcd8ee9b15e0ef52f90755924d` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/f1/f60ed5db1b82c88d9c9b2951f9b52376566508` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/f2/6ce3de690ae5b17f11ea5bc9d5ca47c2540a8e` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/f7/daf4983b35c39550afadfcb93c5aa5e1bffeae` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/f9/6a6ec0aa05f5cc46c2c80da8bdaf8fff7706a7` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/fc/e78f0620fe9b21e8cbb209d3e2d1a36fdf0847` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/pack/pack-ad3bcfa27e9289e74b9c40c08731c2fe1c6d0c93.idx` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/objects/pack/pack-ad3bcfa27e9289e74b9c40c08731c2fe1c6d0c93.pack` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/ORIG_HEAD` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/packed-refs` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/refs/heads/docs/openclaw-a2a-local-patch` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/refs/heads/feat/radicale-public-https` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/refs/heads/fix/github-pr-bridge-closed-action` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/refs/heads/fix/github-pr-bridge-exact-pr-dedupe` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/refs/heads/main` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/refs/heads/marcos/real-test-gate` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/refs/heads/marcos/real-test-gate-20260508` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/refs/heads/pr-10-review` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/refs/heads/pr-3-review` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/refs/heads/pr-6-review` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/refs/heads/pr-7-review` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/refs/heads/pr-8-main-merge` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/refs/heads/pr-8-review` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/refs/heads/ubi/node-update-plan-20260509` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/refs/remotes/origin/chore/deploy-apply-caddy-on-run` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/refs/remotes/origin/chore/nightly-main-deploy` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/refs/remotes/origin/cursor/setup-dev-env-0e9d` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/refs/remotes/origin/fix/github-pr-bridge-exact-pr-dedupe` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/refs/remotes/origin/HEAD` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/refs/remotes/origin/main` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/refs/remotes/origin/marcos/real-test-gate` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/refs/remotes/origin/ubi/node-update-plan-20260509` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/shallow` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/worktrees/ubibot-main-check/commondir` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/worktrees/ubibot-main-check/gitdir` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/worktrees/ubibot-main-check/HEAD` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/worktrees/ubibot-main-check/index` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/worktrees/ubibot-main-check/logs/HEAD` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.git/worktrees/ubibot-main-check/ORIG_HEAD` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/.github/workflows/deploy-droplet.yml` | YAML deployment/workflow/config file; keep where tooling expects it. |
| `UbiClawBot/.gitignore` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/AGENTS.md` | Always-loaded coordination/delegation rules for Ubi and worker agents. |
| `UbiClawBot/Caddyfile.droplet` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/cloudflare-upsert-dns.ps1` | Windows/PowerShell helper; keep for host/deploy workflows. |
| `UbiClawBot/config/.gitkeep` | Workspace placeholder; harmless and conventional. |
| `UbiClawBot/config/openclaw.example.json` | Machine-readable state, manifest, config, or evidence file; keep with its owning folder. |
| `UbiClawBot/DEPLOY.md` | Owning-folder documentation/instructions; keep for humans and agents. |
| `UbiClawBot/docs/openclaw-a2a-local-patch.md` | Markdown doc/report/source note; keep as editable human-readable source. |
| `UbiClawBot/github-pr-bridge/server.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `UbiClawBot/GITHUB-PR-WEBHOOK.md` | Owning-folder documentation/instructions; keep for humans and agents. |
| `UbiClawBot/package-lock.json` | Pinned Node dependency lockfile; pairs with package.json/node_modules. |
| `UbiClawBot/package.json` | Workspace-level Node dependency manifest for local helper scripts. |
| `UbiClawBot/README.md` | Owning-folder documentation/instructions; keep for humans and agents. |
| `UbiClawBot/Run-PlaywrightShell.ps1` | Windows/PowerShell helper; keep for host/deploy workflows. |
| `UbiClawBot/scripts/test-gate.mjs` | Node helper/script; keep active scripts or archived one-off audit history. |
| `UbiClawBot/SECRETS-OPERATIONS.md` | Owning-folder documentation/instructions; keep for humans and agents. |
| `UbiClawBot/Setup.ps1` | Windows/PowerShell helper; keep for host/deploy workflows. |
| `UbiClawBot/Stop-Gateway.ps1` | Windows/PowerShell helper; keep for host/deploy workflows. |
| `UbiClawBot/workspace/docker-compose.droplet.yml` | Conventional deploy compose file; UbiClawBot deploy docs expect this root path. |
| `UbiClawBot/workspace/Dockerfile.gog` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |
| `UbiClawBot/wsl.conf.example` | Owned by this folder; keep until a targeted owner/reference check proves it is disposable. |

## Follow-up cleanup candidates

These are candidates only; none should be deleted blindly:

1. `out/` needs an artifact retention/archive policy for screenshots and generated PDFs.
2. `repo_maintenance_research_reports/` can probably merge into `Docs/Reports/`, but only after updating scripts/history references.
3. `playwright-test/` is empty and can be removed if a reference check confirms nothing expects it.
4. Python `__pycache__/` files under archives are safe cache-cleanup candidates, but should be purged in a cache-only pass.

## Verification

- Generated from the live workspace tree on 2026-05-12 UTC.
- No destructive changes were made.
- `.git/` and `node_modules/` were counted but not expanded because they are tool-managed/generated.
