# Repo maintenance best-practices audit

Date: 2026-05-06 UTC
Parent Trello card: https://trello.com/c/RTT0zQS0
Child Trello card: https://trello.com/c/CKkedBgl

## Scope

This is a safe, non-destructive implementation pass after Adriel approved staged implementation of the repo-maintenance master document. No repo behavior, credentials, deployments, or protected automation were changed.

## Checks run

- Checked 46 local JavaScript and MJS helper files with `node --check`.
- Ran `npm audit --audit-level=moderate --json`.
- Inspected `package.json` scripts.
- Checked whether the workspace root is a Git repository.

Full raw output: `repo_maintenance_check_output_2026-05-06.txt`.

## Results

- Syntax check: 46 passed, 0 failed.
- Dependency audit: 0 moderate, high, or critical vulnerabilities reported.
- Test gate: not meaningful yet. `npm test` is a placeholder that exits with an error.
- Git/branch gate: blocked. `/home/node/.openclaw/workspace` is not a Git repository, so branch and PR workflow cannot run from this root yet.

## Best-practice findings

1. Add a real validation command
   - Current issue: `npm test` is a placeholder.
   - Recommended next action: create a `npm run check` script that runs syntax checks for maintained helper files and any future lint/test gates.
   - Safety: safe local patch, but final automation activation should stay approval gated.

2. Separate temporary scripts from maintained helpers
   - Current issue: many `tmp_*.mjs` files are present in the workspace root and are being syntax checked alongside maintained helpers.
   - Recommended next action: move one-off scripts into a dated archive folder or explicitly mark them as temporary evidence, then keep maintained automation in named helper paths.
   - Safety: needs care because some temporary files may be evidence for Trello work. Do not delete without approval.

3. Establish a repo location for branch and PR work
   - Current issue: no Git repository was detected at the workspace root.
   - Recommended next action: identify the real repo path or clone/configure it before implementing the separate-branch PR workflow.
   - Safety: blocked on repo/GitHub access or path confirmation.

## Proposed Trello follow-ups

- Create or update a child/follow-up card for adding a real `npm run check` gate.
- Keep separate-branch PR workflow card blocked until repo location or GitHub access is known.

## Status

Best-practices checks are started and evidence-backed. Final implementation changes are not yet made.
