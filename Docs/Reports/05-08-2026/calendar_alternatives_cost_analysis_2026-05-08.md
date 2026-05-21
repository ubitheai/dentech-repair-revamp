# Calendar alternatives cost analysis

Date: 2026-05-08 UTC
Source Trello card: https://trello.com/c/KqiLScwT

## Short answer
For Ubi's needs, the cheapest viable path is probably **Fastmail Calendar via CalDAV** if we also want custom-domain email, or **Microsoft 365 Business Basic / Outlook** if we want the strongest calendar UI + first-party REST API. **Teamup** is not expensive for a shared calendar, but the API-key-request step is a practical blocker. **Nylas/Cronofy** add extra monthly API-layer cost and still require an underlying calendar, so they only make sense if provider abstraction becomes worth paying for.

## Assumptions
- 1-2 primary users initially.
- Need web/PC access, Android access, reminders, recurring events, and automation access for Ubi.
- Trello remains source of truth; the calendar is the scheduled/reminder layer.
- Prices are public-page estimates as of 2026-05-08; final checkout/taxes/annual-vs-monthly terms need verification before purchasing.

## Cost comparison

| Option | Rough direct cost | Hidden/implementation cost | Cost verdict |
|---|---:|---|---|
| Fastmail Calendar + DAVx5 | About $5/user/mo for individual-style Fastmail; family/duo bundles may lower per-user cost. DAVx5 is a small Android app cost if needed. | Need CalDAV adapter code and Android DAVx5 setup. CalDAV is more work than a JSON API but no extra API vendor. | **Best low-cost real calendar if custom-domain email is also valuable.** |
| Microsoft 365 / Outlook | Business Basic is about $6/user/mo now; price increase reports say ~$7/user/mo from July 2026. | Need Microsoft tenant/app registration/Graph permissions. OAuth setup is real work but API is mature. | **Best API + UI value even if slightly more admin-heavy.** |
| Zoho Workplace/Calendar | Public pricing starts around $3/user/mo billed annually for Workplace Standard. | Need hands-on testing for Android/reminders/API quality. Ecosystem less proven for our automation path than Microsoft/Fastmail. | **Cheapest suite candidate, but higher validation risk.** |
| Nextcloud Calendar | Self-host: roughly a small VPS cost ($4-10/mo) plus backups; managed Nextcloud varies, often low single digits to ~$10+/mo depending provider/storage. | Highest maintenance/security/backup burden if self-hosted. Android needs DAVx5. | **Can be cheap, but only if we accept maintenance.** |
| Teamup | Free limited plan; Plus $12/mo annual or $15 monthly per master calendar; Pro $30/mo annual or $35 monthly. | API key requires request/form/account approval before Ubi can test real access. Not a full email/calendar-suite replacement. | **Good shared-calendar price, but API access blocker reduces value for us right now.** |
| Nylas | Pricing page shows monthly base fee around $10-$15 including 5 connected accounts, then ~$1.50-$2 per additional connected account. | Still need Fastmail/Microsoft/iCloud/etc underneath. Adds vendor/data-processing dependency. | **Cheap API layer, but not a calendar home. Only worth it if abstraction saves enough dev time.** |
| Cronofy | API pricing is less transparent/public for our use; current public page emphasizes usage/minimums for meeting-agent features. | Likely heavier/business-oriented than we need; still needs underlying calendar. | **Probably overkill unless we need enterprise scheduling abstraction.** |

## 1-year rough cost for the likely finalists

- **Fastmail path:** about $60/year for one user, before any bundle discounts/taxes; plus a small DAVx5 Android setup cost if not already owned.
- **Microsoft 365 Basic path:** about $72/year now, possibly about $84/year after the reported July 2026 increase.
- **Zoho path:** about $36/year per user if the $3/user/mo annual plan covers everything we need.
- **Teamup Plus path:** $144/year per master calendar when billed annually, but that covers multiple users/sub-calendars within the plan.
- **Self-host/managed Nextcloud path:** roughly $50-$120/year infrastructure/provider cost, but maintenance risk is the bigger cost.

## Recommendation
1. **Test Microsoft Graph first** if API reliability and Android UX are the priority. The extra ~$1-2/mo over cheaper options is probably worth the reduced integration weirdness.
2. **Test Fastmail CalDAV first** if replacing Google/custom-domain email is part of the same decision. It is likely the best cost/value bundle.
3. Keep **Teamup** as a shared-ops-calendar candidate only after the API key can be requested/approved.
4. Do **not** pay for Nylas/Cronofy until we choose the underlying calendar and prove we actually need an API abstraction layer.
