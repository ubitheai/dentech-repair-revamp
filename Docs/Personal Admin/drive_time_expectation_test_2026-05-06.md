# Drive-time expectation test - 2026-05-06

Trello card: https://trello.com/c/7iITHgwm

## Rule applied
Cheryl owns drive-time scheduling. Use expectation-based location, not live tracking:
- Work block means home unless the event says offsite.
- Unscheduled usually means home.
- Scheduled event means Adriel is expected to be at that event/location until it ends.
- If ambiguous, use a conservative buffer or ask.
- Drive buffers are Google Calendar mechanics only, not separate Trello cards.

## Test scope
Looked at existing future drive-time buffers in the next 10 days. Updated existing buffers only. No duplicate events created.

## Calendar updates made
- Sat May 9, 9:30-10:00 AM: `Drive: home → Planet Fitness`, assumption: unscheduled/usually home before workout.
- Sat May 9, 11:00-11:30 AM: `Drive: Planet Fitness → home`, assumption: next Adriel task is home/remote.
- Wed May 13, 6:30-6:45 PM: `Drive: home → Planet Fitness`, assumption: after Work/unscheduled time, Adriel is usually home.
- Wed May 13, 7:30-7:45 PM: `Drive: Planet Fitness → home`, assumption: return to expected home/base.
- Sat May 16, 9:30-10:00 AM: `Drive: home → Planet Fitness`, assumption: unscheduled/usually home before workout.
- Sat May 16, 11:00-11:30 AM: `Drive: Planet Fitness → home`, assumption: return to expected home/base.

## Not changed
- `Route-based drive times` Trello-linked planning event was left alone because it is the parent/test task event, not a drive buffer.
- `Decide drive-time automation rule` was left alone because it is a decision/planning event, not a drive buffer.

## Result
Expectation-based drive buffer descriptions are now explicit on existing Planet Fitness drive buffers. No live location needed.
