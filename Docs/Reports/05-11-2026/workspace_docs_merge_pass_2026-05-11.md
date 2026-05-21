# Workspace Docs merge pass — 2026-05-11

Adriel asked for the next cleanup pass to merge lowercase `/docs` into `/Docs`, rename `Reports and Research` to `Reports`, and move everything from `docs/reports` there.

Changes made:

- Renamed `Docs/Reports and Research/` to `Docs/Reports/`.
- Moved all date folders from `docs/reports/` into `Docs/Reports/`.
- Removed empty lowercase `docs/` and `docs/reports/` directories.
- Did not move git-tracked files.
- Did not touch active scripts, cron payloads, hooks, credentials, or runtime config.

Verification:

- `git ls-files docs Docs` returned no tracked files before the move.
- Lowercase `docs/` no longer exists.
- Canonical reports now live under `Docs/Reports/MM-DD-YYYY/`.
