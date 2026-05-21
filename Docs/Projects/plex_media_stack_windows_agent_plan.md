# Plex Media Stack — Windows-Native Planning Agent Handoff

Created: 2026-05-05 UTC

## Goal

Create a safe, Windows-native plan for adding media-manager automation around Adriel's already-working Plex server without breaking Plex, the local RAID media library, or the qBittorrent/VPN setup.

This is a **planning/checklist handoff**, not an execution runbook for remote changes. No changes should be made on the Windows server until Adriel explicitly approves them.

## Known setup

- Plex runs on a Windows server in Adriel's room.
- Plex/media setup currently works.
- Apps are normal Windows installs, not Docker.
- Media lives on local RAID drives.
- qBittorrent is installed.
- qBittorrent is the only component behind the VPN.
- Desired direction: safer auto-download/media-manager automation.

## Guardrails

The agent must not:

- Change VPN topology or remove qBittorrent's VPN binding.
- Expose any service to the public internet.
- Delete, rename, move, or re-organize existing media files without explicit approval.
- Touch credentials/API tokens except to tell Adriel where to paste/store them.
- Add paid services, paid indexers, or subscriptions.
- Configure sources for infringing content. Keep all workflows limited to content Adriel has the right to access.

The agent may:

- Produce checklists, templates, config maps, and safety review steps.
- Help Adriel inventory current paths/settings.
- Recommend install order and rollback checkpoints.
- Prepare copy/paste-safe templates for Windows app settings.

## Recommended architecture

Keep the working Windows setup and add tools in this order:

1. **Inventory + backups first**
   - Current Plex library roots.
   - Current qBittorrent incomplete/completed paths.
   - Current qBittorrent VPN network interface binding.
   - RAID drive letters and folder layout.
   - Plex database/config backup location.
   - Export/back up settings for any existing Sonarr/Radarr/Prowlarr/qBit config.

2. **Prowlarr**
   - Central indexer/source manager.
   - Do not configure private credentials in shared notes.
   - Connect to Sonarr/Radarr only after those apps exist and are reachable.

3. **Sonarr**
   - TV management.
   - Root folder should point to the existing Plex TV library root, not a new random folder.
   - Use qBittorrent category `tv`.
   - Start with manual search/import tests before enabling broad automation.

4. **Radarr**
   - Movie management.
   - Root folder should point to the existing Plex Movies library root.
   - Use qBittorrent category `movies`.
   - Start with manual search/import tests before enabling broad automation.

5. **Tautulli**
   - Plex monitoring/stats.
   - Safe to add after Plex token/auth is handled locally by Adriel.

6. **Overseerr/Jellyseerr-style request UI**
   - Add only after Sonarr/Radarr/Prowlarr are stable.
   - Keep LAN-only unless Adriel separately approves a security/reverse-proxy plan.

7. **Kometa**
   - Collections/metadata polish later, after the acquisition/import flow is stable.

## Folder/path mapping template

Adriel or the Windows-side agent should fill this in before making changes:

```text
Plex TV library root:            <drive>:\<path>
Plex Movies library root:        <drive>:\<path>
qBittorrent incomplete path:     <drive>:\<path>
qBittorrent completed path:      <drive>:\<path>
Sonarr root folder:              <drive>:\<path>
Radarr root folder:              <drive>:\<path>
qBittorrent TV category path:    <drive>:\<path or blank if default>
qBittorrent Movies category path:<drive>:\<path or blank if default>
VPN adapter/interface name:      <name>
qBittorrent bound interface:     <name>
Plex backup location:            <drive>:\<path>
```

## qBittorrent category plan

Use separate categories so Sonarr/Radarr can identify and import completed downloads cleanly:

```text
tv     -> used by Sonarr
movies -> used by Radarr
```

Recommended qBittorrent safety checks:

- Confirm qBittorrent is bound to the VPN interface before adding automation.
- Confirm the Web UI is LAN-only or protected by a strong local password.
- Do not open qBittorrent Web UI to the internet.
- Keep incomplete downloads out of Plex library folders.
- Let Sonarr/Radarr import completed files into final Plex library folders.

## Pre-change safety checklist

Before installing/configuring anything:

- [ ] Confirm Plex is working and libraries scan correctly.
- [ ] Screenshot/write down current Plex library paths.
- [ ] Screenshot/write down qBittorrent VPN interface binding.
- [ ] Screenshot/write down qBittorrent download paths.
- [ ] Back up Plex data/config, or at least confirm a restore point exists.
- [ ] Create a simple rollback note: what was installed, where, and how to uninstall/disable it.

## First safe implementation milestone

Milestone 1 should be deliberately small:

- Install Prowlarr, Sonarr, and Radarr as Windows apps/services.
- Configure only local paths and app connections.
- Add qBittorrent as the download client using categories.
- Test one manual, legal/owned-content workflow for TV and one for movies.
- Verify Plex sees the imported result.
- Stop there and review before adding request UI or public access.

## Questions for Adriel before execution

1. What are the actual Plex TV and Movies library paths?
2. What are qBittorrent's incomplete and completed paths?
3. Is qBittorrent Web UI already enabled? If yes, is it LAN-only?
4. Is Sonarr/Radarr/Prowlarr already installed, or is this a fresh install?
5. Should the request UI be LAN-only, VPN-only, or eventually remote-accessible?
6. Does Adriel want subtitles automation too, or should Bazarr wait?

## Recommended delegation

Create a dedicated **Plex Media Stack Agent** only for planning/review until Adriel approves Windows access.

Suggested agent brief:

> Build a Windows-native Plex automation checklist for Adriel's existing Windows Plex server. Preserve the working Plex setup, local RAID paths, and qBittorrent-only VPN topology. Do not execute host changes. Produce inventory templates, install order, qBittorrent category plan, Sonarr/Radarr/Prowlarr connection checklist, rollback points, and questions for missing details. Avoid public exposure and avoid destructive media-file operations.
