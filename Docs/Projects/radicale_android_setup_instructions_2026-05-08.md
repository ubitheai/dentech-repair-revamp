# Radicale Android setup instructions

Date: 2026-05-08 UTC
Trello: https://trello.com/c/knwFIKtT

## Correct Android app
Use **DAVx5**. It is the standard Android sync adapter for CalDAV/CardDAV and is specifically listed as compatible with Radicale.

Play Store:
https://play.google.com/store/apps/details?id=at.bitfire.davdroid&hl=en

Free open-source option via F-Droid:
https://f-droid.org/packages/at.bitfire.davdroid/

What it does:
- DAVx5 syncs CalDAV calendars into Android's native calendar provider.
- After that, events can show in a normal calendar app on the phone.
- DAVx5 is not mainly the calendar UI. It is the sync layer.

## Important current limitation
The current Radicale POC is local-only on Ubi's machine:

`http://127.0.0.1:5232/`

Adriel's phone cannot connect to that yet. This is intentional for safety. Before phone setup can actually sync, Ubi needs an approved private/public access URL and credentials path.

## What Adriel can do now
1. Install DAVx5 from the Play Store:
   https://play.google.com/store/apps/details?id=at.bitfire.davdroid&hl=en
2. Make sure a calendar app is installed. Google Calendar, Samsung Calendar, or another Android calendar app should be able to show calendars synced through Android's calendar provider.
3. Wait for Ubi to provide the Radicale URL and credentials through a secure path after access is approved.

## Setup steps once Ubi provides URL and credentials
1. Open DAVx5.
2. Tap the plus/add account button.
3. Choose **Login with URL and user name** or equivalent.
4. Enter the Radicale base URL Ubi provides.
5. Enter username and password from the secure secret path.
6. Continue/login.
7. Select the calendar named **Ubi Test**.
8. Enable calendar sync.
9. Open your normal calendar app.
10. Make sure the **Ubi Test** calendar is visible/enabled.
11. Wait for Ubi to create a test reminder event.
12. Confirm whether the event appears and whether the notification fires.

## Reminder test procedure
After DAVx5 is connected:
1. Ubi creates a harmless test event with a reminder.
2. Adriel confirms it appears on Android.
3. Adriel confirms whether the notification actually fires.
4. Ubi updates the event time/title.
5. Adriel confirms the update appears.
6. Ubi deletes the event.
7. Adriel confirms it disappears.

## Do not do yet
- Do not put real schedule data into Radicale.
- Do not reuse passwords from other accounts.
- Do not paste credentials into Trello/chat.
- Do not expose Radicale publicly without an explicit access/security decision.
