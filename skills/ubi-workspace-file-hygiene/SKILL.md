---
name: ubi_workspace_file_hygiene
description: >
  Enforce workspace file hygiene before sharing, sending, or delivering any
  file, document, report, image, or attachment to Adriel. Use whenever:
  (1) creating, moving, renaming, or updating files in the workspace,
  (2) preparing to share or send a file via chat, email, or any channel,
  (3) generating a report, evidence doc, or user-facing deliverable,
  (4) mirroring a local file to Google Drive, or (5) attaching a file to a
  Trello card or message. Covers: correct folder placement, Drive mirroring
  with .drive.json sidecars, master document list refresh, root-clutter
  prevention, and pre-send hygiene verification.
---

# Ubi workspace file hygiene

Use this whenever creating, moving, renaming, or materially updating files in `/home/node/.openclaw/workspace`, especially reports, user-facing docs, reusable scripts, skills, memory notes, exports, or Trello evidence.

## Default rule

Do **not** create loose files in the workspace root unless OpenClaw needs them there. Pick the durable home first, then create the file there.

Allowed root files are only bootstrap/runtime files such as `AGENTS.md`, `SOUL.md`, `IDENTITY.md`, `USER.md`, `MEMORY.md`, `HEARTBEAT.md`, package files, and active top-level app/config folders.

## Local placement map

- Skills: `skills/<skill-name>/SKILL.md` plus only essential resources under that skill folder.
- Durable Trello helpers: `scripts/trello/active/`.
- One-off or temporary scripts after use: `scripts/archive/YYYY-MM/` or `scripts/recycle-bin/` if retention is uncertain.
- Internal operating docs: `Docs/Internal Docs/`.
- Reports/research/evidence: `Docs/Reports/MM-DD-YYYY/`.
- Job search artifacts: `Docs/Job Applications/`.
- Personal/admin docs: `Docs/Personal Admin/`.
- Project docs and prompts: `Docs/Projects/`.
- Screenshots, exports, backups, QR captures: `Docs/Exports and Backups/`.
- Binary/static assets used by apps/skills: `assets/` or the owning app/skill folder.
- Short-lived scratch that must not persist: `/tmp` when possible; otherwise delete or archive before finishing.

If a file does not clearly fit, create a dated note under `Docs/Reports/MM-DD-YYYY/` explaining why, rather than dropping it in root.

## Google Drive mirror

When the file is user-facing or should be visible outside the container, mirror it to the Ubi shared Drive folder that matches its local folder:

- `Docs/Internal Docs/` -> Drive `Ubi Master Folder / Internal Docs` (`1fm5ENXmiGT1bI1plK69Q957zUMH60Dif`)
- `Docs/Job Applications/` -> Drive `Ubi Master Folder / Job Applications` (`14ncB9IcDYvV-R59UdCiCgK8MO-Ocg1qc`)
- `Docs/Reports/...` -> Drive `Ubi Master Folder / Reports and Research` (`1DJ62MEiWUdM3ml6dCX14svFYMWHwbA46`)
- `Docs/Personal Admin/` -> Drive `Ubi Master Folder / Personal Admin` (`14fgvEndHVp9cYZYeaAdAjbj6k44rvx7w`)
- `Docs/Projects/` -> Drive `Ubi Master Folder / Projects` (`13EFBPFHxh5u0jEh9V9RAFJaF1DtpFaKD`)
- `Docs/Exports and Backups/` -> Drive `Ubi Master Folder / Exports and Backups` (`14OOm_7cv0r3JyrxUAZiZd8JsvjOulXIK`)

Use the Ubi account `ubitheai@gmail.com`. For Markdown intended as a readable doc, upload with conversion to Google Doc. Preserve existing Drive IDs by replacing instead of creating duplicates.

Recommended pattern:

1. If `<file>.drive.json` exists and has an `id`, replace that Drive file.
2. Otherwise upload to the mapped parent folder and create `<file>.drive.json` with at least `id`, `name`, `webViewLink`, `parent`, `uploadedAt`, and `sourcePath`.
3. If upload/auth fails, leave a Trello or work note naming the exact blocker; do not pretend the mirror happened.

## Master document list

After successful Drive creation/replacement for a document/report, refresh the master list:

```bash
node scripts/trello/active/update_master_document_list.mjs
```

Evidence to record: local path, Drive link or blocker, and master-list refresh status.

## Trello evidence

For Trello-triggered work, comment on the card with the concrete outcome. If the card is in **Adriel Focus**, do not move it unless Adriel explicitly asked for that exact move; leave evidence and let Adriel review.

## Final hygiene check

Before finishing file work:

- No new accidental root files.
- User-facing docs have Drive sidecars or a named Drive blocker.
- Master document list refreshed when Drive changed.
- Temporary scripts are deleted or archived.
- Trello/user-facing evidence includes links and any blockers.
