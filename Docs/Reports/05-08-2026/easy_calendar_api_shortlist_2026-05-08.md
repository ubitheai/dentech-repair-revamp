# Easy calendar API shortlist for Ubi

Date: 2026-05-08 UTC
Source Trello card: https://trello.com/c/KqiLScwT

## What Adriel clarified
Teamup is less attractive because API access requires submitting/requesting an API key through a form. The priority is now: find a calendar path with easier API access.

## Key distinction
There are two different things we can choose:

1. A real calendar service with web + Android UI and an API/sync protocol.
2. A calendar API layer that connects to another provider.

For Ubi, the ideal option has both a usable calendar UI and easy automation access.

## Best API-easy options

### 1. Fastmail Calendar via CalDAV
Type: real calendar service.

Why it fits:
- Web calendar exists.
- Android works through DAVx5 sync adapter, then normal Android calendar apps can show/remind.
- API access is standards-based CalDAV, using app passwords/OAuth-style access rather than a special vendor form.
- Works well if Adriel also wants custom-domain email outside Google.

Tradeoffs:
- Android needs DAVx5 because Android does not natively support CalDAV/CardDAV.
- CalDAV is more annoying than a modern JSON REST API, but it is open and stable.
- Fastmail Basic may not include all needed DAV/app-password features, so plan tier must be checked.

Verdict: **Best practical non-Google calendar source with easy standards-based automation.**

### 2. Microsoft 365 / Outlook Calendar via Microsoft Graph
Type: real calendar service plus first-party API.

Why it fits:
- Web calendar and Android Outlook app are strong.
- Microsoft Graph is a mature REST API.
- No vendor sales/API request form for normal developer setup, but app registration and permissions still need configuration.
- Good if Ubi needs business-grade account durability.

Tradeoffs:
- More Microsoft ecosystem/admin complexity.
- OAuth and Graph permissions need careful setup.
- If using consumer Outlook.com, some business/admin features differ from Microsoft 365.

Verdict: **Best full-suite Google replacement if we can tolerate Microsoft setup.**

### 3. Nextcloud Calendar via CalDAV
Type: real calendar service, self-hosted or managed.

Why it fits:
- Web calendar exists.
- Android works through DAVx5.
- CalDAV access is direct and standards-based.
- No external API approval form if we host/manage it.
- Strong control/privacy story.

Tradeoffs:
- Self-hosting adds maintenance, updates, backups, uptime, and security.
- Managed Nextcloud reduces maintenance but requires provider selection.
- UI and mobile experience may be less polished than Microsoft/Fastmail.

Verdict: **Best control path, but higher maintenance.**

### 4. Nylas Calendar API
Type: API layer, not a calendar replacement by itself.

Why it fits:
- Self-serve developer account/API key is available.
- REST Events API can create/update/delete events.
- Normalizes Google, Microsoft, iCloud, and Exchange behind one API.
- Good developer experience.

Tradeoffs:
- Still requires connecting an underlying calendar provider.
- Adds a third-party data processor.
- Pricing/limits must be checked before relying on it.
- Does not itself solve Android UI unless the underlying provider has one.

Verdict: **Best easy API layer, but not the calendar source.**

### 5. Cronofy Calendar API
Type: API layer, not a calendar replacement by itself.

Why it fits:
- Developer account and OAuth flow.
- Unified API for Google, Microsoft, Apple, Outlook, Exchange.
- Strong sync/webhook/scheduling focus.
- Handles provider inconsistencies.

Tradeoffs:
- Still needs an underlying calendar provider.
- Likely more business/SaaS oriented and may be paid/plan-gated.
- Adds another vendor between Ubi and the calendar.

Verdict: **Good serious integration platform, but maybe heavier than we need.**

### 6. Cal.com
Type: scheduling/booking platform, not the primary personal calendar source.

Why it fits:
- API exists and can be self-hosted or cloud-hosted.
- Great for booking flows and availability.

Tradeoffs:
- It is not really a replacement for Adriel's daily schedule calendar.
- Usually connects to Google/Microsoft/Apple calendars rather than replacing them.

Verdict: **Useful later for bookings, not the core schedule layer.**

### 7. Teamup
Type: real shared calendar service.

Why it fits:
- Web + Android.
- Shared/team scheduling model.
- Granular permissions.
- API can read/write/update/delete events.

Problem:
- API key requires requesting through Teamup's form. From Ubi's unauthenticated session, the request page redirects to login/register.

Verdict: **Still interesting, but lower priority because API access is not easy/self-serve enough.**

## Recommended ranking now

1. **Fastmail Calendar via CalDAV** if non-Google/custom-domain simplicity is priority.
2. **Microsoft 365 / Outlook via Graph** if strongest web + Android + API suite is priority.
3. **Nextcloud Calendar via CalDAV** if control/privacy is priority and maintenance is acceptable.
4. **Nylas** only if we want an API abstraction layer over an underlying provider.
5. **Cronofy** only if we want a more enterprise scheduling API layer.
6. **Teamup** only if Adriel is willing to request the API key and test it.

## My recommendation
For Ubi's actual needs, test **Fastmail CalDAV** and **Microsoft Graph** first.

Fastmail is attractive if we are already considering custom-domain email. Microsoft is attractive if we want the least weird calendar UX on web/Android plus a very capable API.

Do not pick Nylas/Cronofy as the main calendar unless we first choose the underlying calendar provider. They are adapters, not the schedule home.

## Suggested next action
Create a short decision card: choose one test path:
- Fastmail CalDAV test
- Microsoft Graph test
- Nextcloud CalDAV test

Then Ubi can build a tiny proof-of-concept script that creates, updates, lists, and deletes one harmless test event.
