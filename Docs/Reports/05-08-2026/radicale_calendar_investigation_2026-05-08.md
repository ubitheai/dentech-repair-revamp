# Radicale calendar investigation

Date: 2026-05-08 UTC
Source Trello card: https://trello.com/c/KqiLScwT

## What Radicale is
Radicale is a small free/open-source CalDAV/CardDAV server. It stores calendars, to-do lists, contacts, journal entries, and business cards, and exposes them through CalDAV/CardDAV/HTTP.

It is not a full Google Calendar replacement by itself. It is the calendar server backend. The user experience comes from clients connected to it, such as DAVx5 on Android, Thunderbird on PC, OneCalendar, GNOME/KDE calendar apps, or a separate CalDAV web client.

## Why it is interesting for Ubi
Radicale is attractive because:
- free/open-source, GPLv3;
- no vendor API key request form;
- direct standards-based CalDAV access;
- lightweight compared with Nextcloud;
- data stored in a simple filesystem layout;
- can use authentication and authorization;
- can run behind a reverse proxy with TLS;
- works with DAVx5 for Android sync;
- works with Thunderbird and other CalDAV clients on PC;
- Ubi can automate via CalDAV instead of a proprietary REST API.

## Why it may not fit Adriel by itself
Main weakness: no polished built-in daily calendar app experience.

Radicale gives us the backend and sync protocol, but Adriel still needs clients:
- Android: DAVx5 plus an Android calendar app.
- PC/web: Thunderbird, OneCalendar, GNOME/KDE apps, or a separate web client such as InfCloud/CalDavZAP style tooling.

If Adriel specifically wants a nice web calendar like Google/Outlook, Radicale alone is too bare. Nextcloud gives a better built-in web UI, but with more maintenance.

## API / automation access
Radicale's API story is CalDAV, not a modern JSON REST API.

For Ubi, that means:
- create events by writing iCalendar/ICS objects over CalDAV;
- update/delete by CalDAV resource URL/UID;
- recurring events use standard iCalendar recurrence rules;
- reminders use VALARM data and client support;
- Trello card IDs can be stored in event UID, description, URL, or custom metadata if supported by the client path.

This is easy in the sense that no vendor approval is needed, but harder than Microsoft Graph/Nylas because CalDAV and ICS are more finicky.

## Cost
Cash cost can be $0 extra if hosted on existing infrastructure.

Real cost is operational:
- domain/subdomain or internal-only route;
- TLS/reverse proxy;
- authentication/password storage;
- backups of calendar data;
- updates;
- monitoring;
- security hardening;
- Android/client setup.

Because calendar data is private and schedule-critical, I do not recommend exposing Radicale publicly without a hardening review and Adriel approval.

## Deployment shape if tested
Safest proof-of-concept path:

1. Local-only container or process, not public.
2. One test user, one test calendar.
3. Generate a strong password or app password, stored securely.
4. Use a CalDAV client/script to create, update, list, and delete one harmless event.
5. Only after local proof works, decide whether to expose through a reverse proxy/TLS path.
6. If exposed, require security review, backups, and monitoring before daily use.

Possible production-ish shape:
- Radicale container or systemd service.
- Data volume under a dedicated path.
- htpasswd/bcrypt or reverse-proxy-auth user model.
- Caddy/Nginx reverse proxy with HTTPS.
- DAVx5 configured on Android.
- Thunderbird/OneCalendar/web client on PC.
- Ubi CalDAV adapter using a dedicated automation user.

## Security concerns
Do not casually expose it on the public internet.

Risks:
- brute-force/login probing;
- password leakage;
- calendar data exposure;
- accidental open access from bad rights config;
- no native rich admin/security product layer;
- backup loss or corruption;
- reminder failures if client sync breaks.

Mitigations if we continue:
- dedicated subdomain, not root OpenClaw endpoint;
- TLS only;
- strong unique credentials/app password;
- least-privilege Ubi user/calendar;
- no anonymous auth;
- firewall/reverse proxy hardening;
- regular encrypted backups;
- uptime/health check;
- restore test;
- audit logging if practical.

## Comparison against alternatives

### Radicale vs Fastmail
Radicale is free and under our control. Fastmail costs money but includes polished account/product support and less maintenance.

### Radicale vs Microsoft Graph/Outlook
Radicale is free and open. Microsoft is easier for web/Android UX and API ergonomics, but paid if using business-grade setup.

### Radicale vs Nextcloud
Radicale is much lighter and simpler. Nextcloud has a better web UI and broader feature suite, but is heavier and riskier to maintain.

### Radicale vs Teamup
Radicale has no API-key request form. Teamup has better shared-calendar UX, but API access is gated.

## Recommendation
Radicale is worth a technical proof-of-concept, but I would not pick it as the final calendar layer yet.

Best use of Radicale now:
- prove that Ubi can manage events through CalDAV for free;
- learn whether Android reminders through DAVx5 are reliable enough;
- compare effort against Outlook Graph and Fastmail CalDAV.

My suggested next action: create a **local-only Radicale POC** card. Do not expose it publicly or migrate real schedule until the POC passes and Adriel approves the security/maintenance tradeoff.

## Pass/fail criteria for a Radicale POC
Pass only if Ubi can:
- create one test event through CalDAV;
- list/read it back;
- update it;
- delete it;
- create one recurring test event;
- store and retrieve the Trello card/event mapping reliably;
- sync to Android through DAVx5;
- trigger Android reminder reliably;
- back up and restore the calendar data.

Fail or pause if:
- Android reminders are flaky;
- CalDAV metadata cannot preserve Trello mapping cleanly;
- setup requires public exposure before local proof;
- security hardening becomes too heavy for the benefit;
- Adriel wants a polished native web calendar more than free/self-hosted control.
