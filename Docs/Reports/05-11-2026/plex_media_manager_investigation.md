# Plex Media Manager / Orchestrator Investigation

Updated: 2026-05-05 UTC

## Correction
Adriel meant **Plex media manager/orchestration**, not Plexe.ai ML orchestration.

## What “Plex media orchestrator” usually means
There is not one universal official “Plex orchestrator.” In homelab/media-server language, it usually means an automation stack around Plex:

- **Plex** — streaming/media server.
- **Sonarr** — TV show library/request/download management.
- **Radarr** — movie library/request/download management.
- **Prowlarr** — indexer/search provider manager that feeds Sonarr/Radarr.
- **Overseerr / Seerr / Jellyseerr** — user-facing request management; connects to Plex users and sends approved requests to Sonarr/Radarr.
- **Tautulli** — Plex monitoring, activity, stats, notifications.
- **Kometa** — formerly Plex Meta Manager; manages metadata, collections, playlists, overlays, and library polish.
- **Bazarr** — subtitles.
- **qBittorrent/SABnzbd/NZBGet** — download clients, depending on legal/source workflow.

## Is this passable to an agent?
Yes — but with guardrails.

Good agent-owned work:
- Inventory the existing Plex/media setup if Adriel provides host/container details.
- Draft a Docker Compose stack or review an existing one.
- Design the integration map: Overseerr -> Sonarr/Radarr -> Prowlarr -> download client -> Plex -> Tautulli/Kometa.
- Write setup checklists, config templates, folder-layout recommendations, backup plan, and migration plan.
- Monitor service health if safe endpoints/API keys are provided.

Needs Adriel/manual approval:
- Exposing services publicly.
- Adding indexers/download clients.
- Touching existing media library paths.
- Deleting/renaming/moving media files.
- Any network/firewall/router changes.
- Any credentials/API tokens.

## Recommended next step
Create a dedicated **Plex Media Stack Agent** only after Adriel provides the target host/setup details.

Minimum info needed:
1. Where Plex runs: Windows PC, NAS, Docker host, Unraid, Linux server, etc.
2. Existing services: Plex only? Sonarr/Radarr already? Any Docker Compose?
3. Media paths/folder layout.
4. Desired goal: requests, auto-organization, metadata/collections, monitoring, subtitles, all of it?
5. Whether external access is already configured and whether we should avoid changing it.

## Recommendation
Start with a planning/review agent, not an autonomous executor. Let it produce a stack design and checklist first. Then execute only after Adriel approves each infrastructure change.

## Adriel's actual setup details

Added 2026-05-05 UTC:

- Plex runs on a Windows server in Adriel's room.
- Normal Windows installs, not Docker.
- Drives are local RAID.
- qBittorrent is the only component behind VPN.
- Plex/remote/media setup is currently working.
- Desired direction: auto-downloads and full media-manager automation.

## Updated recommendation for this setup

Because everything is already working, do **not** rebuild into Docker or change the VPN topology first. Use the existing Windows-native setup and add automation carefully.

Recommended order:

1. **Document current working state**
   - Plex library paths
   - qBittorrent download/completed folders
   - VPN binding/interface setup
   - RAID/media folder layout
   - Backup/export current Plex/Sonarr/Radarr/qBit settings if already present

2. **Install Prowlarr**
   - Central indexer manager.
   - Connect it to Sonarr/Radarr later.
   - Keep credentials/API keys private.

3. **Install Sonarr and Radarr as Windows services/apps**
   - Sonarr for TV.
   - Radarr for movies.
   - Use existing local RAID media paths.
   - Connect qBittorrent as download client.
   - Ensure completed download handling imports into Plex media folders.

4. **Add Overseerr/Seerr only after Sonarr/Radarr are healthy**
   - This provides a request UI.
   - Do not expose it publicly until security/reverse proxy/auth is planned.

5. **Add Tautulli**
   - Monitoring/stats/notifications.

6. **Add Kometa later**
   - Metadata/collections/overlays after the acquisition/request pipeline is stable.

## Agent handoff shape

This can be passed to a dedicated Plex Media Stack planning agent now. The agent should prepare:

- Windows-native installation checklist
- Folder/path mapping template
- qBittorrent category plan (`tv`, `movies`, etc.)
- Sonarr/Radarr/Prowlarr connection checklist
- Safety checklist for not breaking the working Plex/VPN setup
- Questions for any missing details

The agent must **not** execute changes against the Windows server unless Adriel explicitly grants remote access and approval.
