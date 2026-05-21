# Free calendar/API options

Date: 2026-05-08 UTC
Source Trello card: https://trello.com/c/KqiLScwT

## Answer to Adriel's question
There are free options, but none are perfect if the requirement is all of these at once:

- free cash cost;
- easy API access;
- good PC web UI;
- good Android app/reminders;
- reliable enough to replace Google Calendar;
- low maintenance.

The free options each trade money for either setup complexity, maintenance, missing UI, or weaker mobile experience.

## Best free-ish candidates

### 1. Outlook.com free account + Microsoft Graph
Cash cost: $0 for a personal Outlook.com account.

Why it may work:
- Outlook Calendar has web and Android apps.
- Microsoft Graph can access Outlook calendars.
- No per-call API charge for ordinary Graph calendar usage found in public research.
- Better UI/mobile story than raw CalDAV self-hosting.

Catches:
- Background automation with personal Microsoft accounts may need delegated OAuth/refresh-token handling rather than clean service-account style auth.
- Some Graph/admin features are work/school or Microsoft 365 only.
- Need test whether Ubi can reliably create/update/delete events in a free Outlook calendar without a paid Microsoft 365 tenant.

Verdict: **best truly free thing to test first** if Adriel wants no monthly cost.

### 2. Self-hosted Baikal or Radicale on existing OpenClaw/DigitalOcean host
Cash cost: $0 extra if hosted on existing infrastructure.

Why it may work:
- Baikal and Radicale are free/open-source CalDAV/CardDAV servers.
- CalDAV gives Ubi direct standards-based automation access.
- Android can sync through DAVx5, which is free through F-Droid or paid through Google Play.
- Thunderbird or other clients can work on PC.

Catches:
- Not a polished web+Android calendar product by itself.
- We would own uptime, backups, TLS, auth, updates, security, and monitoring.
- Running public calendar infrastructure on the OpenClaw droplet increases exposure/risk and should not be done without approval.
- Reminder reliability depends on Android sync/client setup.

Verdict: **free cash cost, not free operationally**. Good technical fallback, not my first recommendation for daily life-critical reminders.

### 3. Nextcloud self-hosted on existing infrastructure
Cash cost: $0 extra if hosted on existing infrastructure.

Why it may work:
- Free/open-source software.
- Web calendar UI plus CalDAV.
- Android sync via DAVx5.
- More user-friendly than Baikal/Radicale.

Catches:
- Heavier to host and maintain.
- Needs backups, updates, security, storage, reverse proxy/TLS, and monitoring.
- More moving parts than a simple CalDAV server.

Verdict: **best free self-hosted user experience**, but higher maintenance.

### 4. Teamup free plan
Cash cost: $0 for free Teamup plan.

Why it may work:
- Web and Android apps.
- Shared/team calendar design.
- Free tier supports small/simple use.

Catches:
- API key requires request form/login, which is exactly the friction Adriel disliked.
- API approval/timing/limits are uncertain.

Verdict: free calendar, but not easy API.

### 5. Google Calendar free account/service-account recovery
Cash cost: $0.

Why it may work:
- Google Calendar itself is free and already fits web/Android/reminders/API.
- The problem is current Ubi OAuth/account/client failure, not Google Calendar as a product.

Catches:
- Current OAuth client/account path is broken with disabled_client/Gmail disabled issues.
- Service-account approach needs calendar sharing and setup.

Verdict: still the best free product if auth can be repaired, but not a new alternative.

## Not really free for our purposes

### Fastmail
Good API/access story via CalDAV and good custom-domain email, but paid.

### Microsoft 365 Business
Great API/app story via Graph, but paid. Free Outlook.com may be enough for a test.

### Nylas/Cronofy
They may offer developer trials/free starts, but they are API layers and still need an underlying calendar. Not a free calendar replacement.

## Recommendation
If Adriel wants **free first**, test this order:

1. **Free Outlook.com + Microsoft Graph**: best chance at $0 with good web/Android/API.
2. **Baikal/Radicale CalDAV on existing infrastructure**: lowest cash cost and easiest raw API, but no polished UI and more ops/security burden.
3. **Self-hosted Nextcloud Calendar**: best free self-hosted UI, but heavier ops burden.
4. **Google Calendar service-account recovery**: free and likely best UX if the auth path can be repaired.

Do not buy anything until we run a proof-of-concept.

## Safe proof-of-concept definition
A free-calendar candidate passes only if Ubi can:
- create one test event;
- update the event;
- list/read it back;
- delete it;
- create/update a recurring test reminder;
- verify Android reminder behavior;
- preserve Trello as source of truth with 1 card to 1 event mapping.

## Practical next step
Create a Trello decision/follow-up for **Test free Outlook Graph calendar** unless Adriel prefers self-hosted CalDAV. This is the lowest-cost path that still has a real web and Android app.
