# Teamup Calendar evaluation for Ubi

Date: 2026-05-08 UTC
Trello: https://trello.com/c/KqiLScwT

## What Teamup is
Teamup is a shared calendar service focused on teams, operations, resources, field crews, rooms, schedules, and external collaborators. It is less like a personal calendar and more like a permissioned shared scheduling board.

It has:
- web app for PC/browser use;
- Android app;
- iOS app;
- sub-calendars with colors and filters;
- multiple views, including scheduler/timeline/table-style views;
- share links and account-based access;
- granular permission levels;
- API access for integrations.

## Can Ubi access Teamup?
Publicly, yes. Ubi can access Teamup's public site/docs.

Privately, not yet. To access a real Teamup calendar, Ubi would need:
1. a Teamup calendar created by Adriel or for Ubi;
2. a Teamup API key, requested from Teamup;
3. a Teamup calendar access key/link or account permissions;
4. those secrets stored securely, ideally 1Password or OpenClaw SecretRefs.

## How Teamup access works
Teamup has two main access models:

### Account-based users
An admin adds a user's email under Settings > Sharing. The admin chooses which sub-calendars the user can access and what permission level applies.

This is better for long-term users because access is tied to an account and can be managed centrally.

### Shareable calendar links
An admin can create a special calendar link. Anyone with that link can access the calendars/permissions attached to the link.

This is convenient, but needs caution because the link acts like a key. The link should have the minimum permission needed and should be reviewed/rotated if exposed.

## Permission levels that matter for Ubi
Teamup supports granular permissions. The most relevant are:

- Read-only: Ubi can inspect schedule but not change anything.
- Add-only: Ubi can add events, but cannot reliably edit/delete existing events later. Probably not enough for us.
- Modify my events / modify from same link: Ubi can create events and later modify/delete events it created, while not touching other users' events. This is likely the safest useful permission for an automation test.
- Full modify/admin: Powerful, but too much for first test.

Recommended test permission: **modify my events / modify from same link** on a dedicated Ubi test sub-calendar.

## API fit
Teamup's API documentation says the API can read, write, update, and delete calendar events. Working with the API requires a Teamup API key, which can be requested from Teamup.

For Ubi, this means we could build a Teamup adapter that does roughly what the Google Calendar integration currently does:
- create event from Trello card;
- update event when Trello scheduling details change;
- delete event when card moves to Missed or Done cleanup requires it;
- keep the Trello card linked to the Teamup event URL or event ID;
- audit 1 Trello card to 1 calendar event mapping.

## What the workflow would look like

### Human workflow
1. Adriel opens Teamup on web or Android.
2. Schedule blocks appear in Teamup instead of Google Calendar.
3. Teamup reminders happen through the Teamup app or chosen notification settings.
4. Trello remains the authoritative task board.

### Ubi workflow
1. Trello card enters Scheduled or needs time-blocking.
2. Ubi/Cheryl creates or updates a Teamup event through the API.
3. Trello card description/comment stores the Teamup event link or ID.
4. If Adriel moves card to Missed, Ubi deletes or updates the corresponding Teamup event.
5. If Adriel marks Done, Ubi adjusts future Teamup events if appropriate.
6. Periodic audit checks for 1 Trello card to 1 Teamup event.

## Why Teamup might be better than Google for us
- More team/shared-schedule focused.
- Granular permissions by sub-calendar and link.
- Dedicated Ubi sub-calendar can limit blast radius.
- Web + Android exists.
- API exists for automation.
- Could work without relying on a disabled Google OAuth client.

## Risks and unknowns
Need to test before migration:
- Android reminder reliability.
- Recurring event support via API.
- Timezone handling, especially America/Denver and daylight saving time.
- Event update/delete behavior.
- Whether API access is free enough or plan-gated.
- Rate limits.
- How Teamup event URLs/IDs work for stable Trello linking.
- Whether Teamup can preserve our strict 1 Trello card to 1 calendar event workflow.
- Whether Teamup reminders are enough for medication/routine reminders like antacid.

## Recommended low-risk test spike
Do not migrate the real schedule yet.

Test setup:
1. Create a Teamup test calendar.
2. Create a sub-calendar called `Ubi Test`.
3. Give Ubi/API access only to `Ubi Test` with modify-my-events style permission.
4. Store API key/access key securely.
5. Build a tiny script to create, update, list, and delete one test event.
6. Test on Android: reminder fires, event updates appear, delete disappears.
7. Test recurring event behavior with one harmless daily reminder.
8. If all pass, evaluate replacing Google Calendar scheduling layer.

## Recommendation
Teamup is worth a serious test. It may fit Ubi better than a personal calendar because it is built for controlled shared scheduling. But it should be treated as a candidate, not a replacement, until the API and Android reminders pass a real test.
