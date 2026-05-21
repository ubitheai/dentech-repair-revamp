# Shared Drive folder mapping — 2026-05-11

Adriel reminded Ubi to use existing Drive access instead of inventing a local-only folder structure.

## Source checked

Google Drive via `gog drive search "mimeType = 'application/vnd.google-apps.folder'"` using `ubitheai@gmail.com`.

## Current Ubi Master Folder structure

Root shared-drive parent contains:

- `Ubi Master Folder`
  - `Internal Docs`
  - `Job Applications`
  - `Reports and Research`
  - `Personal Admin`
  - `Projects`
  - `Exports and Backups`

Older/special-purpose folders also exist:

- `Ubi shared docs — 2026-05-06`
  - `Repo Maintenance Agent Daily Research Reports`
- `Application review docs 2026-05-06`
  - `Versapay — QA Engineer`
  - `Reveal Technology — Quality Assurance Engineer`
  - `Termgrid — Manual QA Engineer`
  - `Archive — superseded combined packets`

## Local mirror created

Created local `Docs/` folders mirroring the current `Ubi Master Folder` top-level Drive folders:

- `Docs/Internal Docs/`
- `Docs/Job Applications/`
- `Docs/Reports and Research/`
- `Docs/Personal Admin/`
- `Docs/Projects/`
- `Docs/Exports and Backups/`

## Rule correction

Going forward, non-report user-facing documents should be sorted under `Docs/<Drive folder name>/...` instead of lingering in workspace root or being parked under reports.

Reports/audits/research/status files continue under `docs/reports/MM-DD-YYYY/`.

Tracked git files and active runtime/config/script paths must not be moved without reference checks and a test gate.
