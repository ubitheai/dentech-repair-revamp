# Alternative calendar services for Ubi/OpenClaw

Date: 2026-05-08 UTC
Trello: https://trello.com/c/KqiLScwT

## Goal
Find calendar services that can work on PC, preferably web, and Android, while remaining practical for Ubi/OpenClaw automation after Google Calendar instability.

## Short recommendation
Best near-term path: **Fastmail Calendar + DAVx5 on Android**, or **Microsoft 365/Outlook** if Adriel wants a broader business suite. If maximum control/privacy matters more than convenience, evaluate **Nextcloud Calendar**, but it has higher maintenance.

Do not pick a calendar only by UI. For Ubi, the important criteria are:
- reliable web app on PC;
- Android reminders/sync;
- API or CalDAV access for automation;
- recurring events/timezone reliability;
- import/export/ICS support;
- account durability and custom-domain fit;
- low operational burden.

## Best candidates

### 1. Fastmail Calendar + DAVx5

Fit: strong.

Why it works:
- Fastmail has web calendar and custom-domain email/account ecosystem.
- Supports standards-based CalDAV/CardDAV/WebDAV/JMAP/IMAP/SMTP patterns.
- Android can sync via DAVx5 into Android's system calendar provider, then use a normal Android calendar app for reminders/UI.
- Good if Ubi moves toward custom-domain email but does not want to stay tied to Google.

Tradeoffs:
- Not as universal as Google Calendar for shared calendars/invites.
- Android requires DAVx5 or a compatible app setup.
- Ubi integration needs CalDAV/JMAP/OpenClaw adapter work rather than existing gog Google tooling.

Recommendation: **top non-Google practical choice**.

### 2. Microsoft 365 / Outlook Calendar

Fit: strong if willing to use Microsoft ecosystem.

Why it works:
- Web app, Android app, desktop app ecosystem.
- Microsoft Graph API is broad and automation-friendly.
- Custom-domain business identity possible.
- More enterprise-style account/admin controls than consumer Gmail.

Tradeoffs:
- Bigger ecosystem shift.
- Graph permissions/admin consent need careful least-privilege design.
- OpenClaw tooling would need Microsoft Graph integration work.

Recommendation: **best full-suite Google alternative** if Adriel wants business-grade platform.

### 3. Zoho Calendar / Zoho Workplace

Fit: medium-strong.

Why it works:
- Web calendar, Android apps through Zoho ecosystem.
- Zoho Mail/Calendar/WorkDrive can cover more than just calendar.
- CalDAV support exists for calendar sync.
- Often cost-effective.

Tradeoffs:
- API/integration quality may require more testing.
- Less familiar/polished than Google/Microsoft.
- Ubi adapter work required.

Recommendation: **worth testing if cost matters**.

### 4. Nextcloud Calendar

Fit: strong for control, medium for maintenance.

Why it works:
- Web calendar plus CalDAV.
- Android sync via DAVx5.
- Can self-host or use managed Nextcloud.
- Good privacy/data-control story.
- Integrates with files/tasks/contacts if desired.

Tradeoffs:
- Self-hosting adds maintenance, backups, updates, uptime, security.
- Managed hosting reduces maintenance but still needs provider choice.
- Native Android UX depends on DAVx5 plus chosen calendar app.

Recommendation: **best control/privacy route**, but not the lowest-friction route.

### 5. Proton Calendar

Fit: medium.

Why it works:
- Web and Android app.
- Privacy-focused.
- Good if Proton account ecosystem is chosen.

Tradeoffs:
- Automation/API story is weaker than Google/Microsoft/Fastmail/CalDAV options.
- May be less practical for Ubi programmatic scheduling.

Recommendation: good human privacy calendar, not ideal as Ubi's automation backbone.

### 6. Morgen / OneCalendar-style aggregator apps

Fit: good UI layer, not ideal source of truth.

Why it works:
- Apps like Morgen can connect to Google, Outlook, iCloud, Fastmail, and CalDAV calendars and provide nice cross-platform UX.
- OneCalendar-style Android apps can connect to many providers.

Tradeoffs:
- Usually not the authoritative calendar service itself.
- Adds another layer rather than solving account/provider durability.
- Automation still needs underlying provider API/CalDAV.

Recommendation: consider as UI, not as source of truth.

## Android note
For CalDAV providers like Fastmail, Nextcloud, Zoho, or Baikal, the likely Android bridge is **DAVx5**. DAVx5 syncs CalDAV calendars into Android's calendar provider so common Android calendar apps can display and notify. This is a practical pattern, but it adds setup and another moving part.

## Not recommended right now

### Fully custom calendar
Already researched separately. Feasible but high maintenance. Not the best immediate fix.

### Bare self-hosted CalDAV only, such as Baikal/Radicale
Potentially simple and lightweight, but it gives less polished web/Android experience unless paired with other clients. Better for technical users than daily life-critical scheduling.

## Practical ranking for Adriel/Ubi
1. **Fastmail Calendar + DAVx5**: best non-Google custom-domain-friendly calendar path.
2. **Microsoft 365 / Outlook**: best full-suite replacement with strong APIs.
3. **Zoho Workplace/Calendar**: cost-effective suite to test.
4. **Managed Nextcloud Calendar**: best control/privacy if maintenance is acceptable.
5. **Proton Calendar**: privacy-first, weaker automation.
6. **Morgen/OneCalendar**: good UI layer, not source of truth.

## Suggested next step
Run a small technical spike before committing:
- Pick Fastmail and/or Microsoft 365 as finalists.
- Create test calendar only, not production schedule.
- Validate: web UI, Android reminder reliability, recurring events, shared calendars, ICS import/export, and automation access from OpenClaw.
- Do not migrate the real schedule until the spike passes.

## Action items
1. Decide whether priority is non-Google custom-domain simplicity (Fastmail), full-suite platform (Microsoft 365), or privacy/control (Nextcloud/Proton).
2. If Fastmail is acceptable, create a test-only Fastmail calendar and test DAVx5 on Android.
3. If Microsoft is acceptable, test Graph Calendar API access and Android Outlook app workflow.
4. Build an OpenClaw calendar adapter spike around the chosen provider before migrating real schedule.
5. Keep Google/service-account recovery path alive until a replacement passes real-world reminder tests.
