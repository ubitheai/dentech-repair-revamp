# Google Photos backup research - 2026-05-07

Parent Trello card: https://trello.com/c/XxroeaNE

## Goal
Reduce risk of losing access to Google Photos by creating an independent backup path outside Google Photos.

## Bottom line
Use Google Takeout as the reliable initial full export, then store at least one copy outside Google. For browsing and ongoing ownership, the best long-term target is likely a local photo library such as Immich on a home server/NAS or external drive workflow. Do not rely on the Google Photos API alone for a complete original-quality backup.

## Findings

### Google Takeout is the safest full-export source
Google's official path for exporting account data is Google Takeout. It can export Google Photos and sends a download link when the export is ready.

Pros:
- Official Google export path.
- Best chance of getting the full library.
- Does not require third-party app access to the photo account.

Cons:
- Manual export/download workflow.
- Large libraries may arrive as many zip files.
- Metadata and album structure can be messy and need cleanup.

### rclone and Google Photos API are limited
rclone's Google Photos docs warn that the current Google API does not allow photos to be downloaded at original resolution. This makes API-based sync a poor primary backup if original quality matters.

Implication:
- Do not treat rclone Google Photos API sync as the only backup.
- It may be useful for limited workflows, but not as the main archive.

### Immich is a strong self-hosted target
Immich is commonly used as a self-hosted Google Photos alternative. Tools such as `immich-go` are designed to import Google Takeout archives and preserve albums/metadata as well as possible.

Pros:
- Browsable self-hosted photo library.
- Can import Takeout archives.
- Gives Adriel ownership outside Google Photos.

Cons:
- Requires storage, backups, and maintenance.
- Needs a chosen host target such as NAS, mini PC, server, or external drive.
- Should not be exposed publicly without careful security review.

## Recommended staged plan

### Stage 1: Full archive export
1. Adriel starts Google Takeout for Google Photos only.
2. Export type: one-time export.
3. Delivery: download link by email.
4. File type: zip.
5. File size: choose a practical large split size if the library is huge, otherwise default is okay.
6. Download all zip parts to a local storage target.
7. Keep original zip files unchanged as the raw archive.

### Stage 2: Backup storage choice
Pick at least one non-Google destination:
- External drive stored at home.
- Second external drive stored separately.
- NAS or mini PC storage.
- Optional encrypted cloud backup later.

Recommended minimum: 3-2-1 pattern over time: 3 copies, 2 different media, 1 offsite.

### Stage 3: Browsable library
If Adriel wants Google Photos-like browsing, install Immich and import the Takeout export using Immich's supported import path or `immich-go`.

### Stage 4: Ongoing routine
Because Takeout is manual, schedule a repeat export reminder monthly or quarterly until a better automated ingest path is chosen.

## Sensitive boundaries
- Ubi should not access private photos unless Adriel explicitly approves the specific workflow.
- Ubi should not handle Google account password, recovery, 2FA, or Takeout download links in Trello/chat.
- If using a home server/NAS, do not expose it publicly without a security review.
- Any paid storage, hardware purchase, or cloud subscription requires Adriel approval.

## Next decisions needed from Adriel
1. Where should the raw Takeout archive live first: external drive, existing computer, NAS, or cloud storage?
2. Does Adriel want a browsable Google Photos replacement such as Immich, or just a cold archive first?
3. How large is the Google Photos library roughly?
4. Should this be one-time safety export, monthly, or quarterly?

## Suggested Trello children
- P1 - CHILD - Choose photo backup target
- P1 - CHILD - Export Google Photos Takeout
- P2 - CHILD - Import photos to backup library
- P2 - CHILD - Set recurring photo backup routine

## Sources
- Google Account Help: Download your Google data, https://support.google.com/accounts/answer/3024190
- rclone Google Photos docs, https://rclone.org/googlephotos/
- immich-go GitHub project, https://github.com/simulot/immich-go
