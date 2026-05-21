# Calendar options cost analysis

Date: 2026-05-08 UTC
Source Trello card: https://trello.com/c/KqiLScwT
Decision card: https://trello.com/c/qrOtc0Yy

## Bottom line
If the goal is **easy API access at low cost**, the best short list is:

1. **Fastmail Calendar via CalDAV**: likely cheapest practical paid path if we also want custom-domain email. Expect about **$5/user/month for Standard** or **$10/user/month for Professional** when paid monthly/standard market pricing, plus **DAVx5 about $5 one-time** on Android if using Android calendar sync.
2. **Microsoft 365 / Outlook via Graph**: strongest API and app ecosystem. Expect about **$6/user/month Business Basic annual**, **$12.50/user/month Business Standard annual**, or **$22/user/month Business Premium annual**. Monthly billing can be higher. Graph API setup costs time, not usually a separate API fee.
3. **Nextcloud Calendar via CalDAV**: software is free/open-source, but real cost is hosting/maintenance. Self-host likely **$5-$12/month VPS minimum**, plus backups/admin time. Managed hosting varies. Lowest license cost, highest maintenance risk.
4. **Nylas**: easy API layer, but not the calendar home. Pricing page shows **$10/month base including 5 connected accounts**, then **$1.50 per additional connected account/month** on the lower tier. Also still need the underlying calendar provider cost.
5. **Cronofy**: strong API layer, but pricing is less transparent/API-sales oriented from public pages. Treat as likely more business/SaaS-priced than we need unless they publish a cheap starter tier or approve us.
6. **Teamup**: pricing is clear, but API access is gated by a request form. Free tier exists, paid starts around **$12/month yearly or $15 monthly per master calendar**. Higher tiers: **Pro $30/month yearly or $35 monthly**, **Business $70/month yearly or $85 monthly**, **Enterprise $125/month yearly or $160 monthly**. API key friction makes it lower priority.

## Cost table

| Option | What we pay for | Approx monthly cost | Hidden/extra costs | API access cost/friction | Cost verdict |
|---|---:|---:|---|---|---|
| Fastmail Calendar | mailbox/calendar account | ~$5/user/mo Standard, ~$10/user/mo Professional | DAVx5 Android sync app about $5 one-time; custom domain if needed | CalDAV/app-password style access, no special API approval expected | Best low-cost practical path |
| Microsoft 365 / Outlook | M365 business account | ~$6 Basic, ~$12.50 Standard, ~$22 Premium per user/month annual | monthly billing may cost more; domain/admin setup time | Microsoft Graph app registration and OAuth permissions | Best API/app quality for the money |
| Nextcloud Calendar | hosting/managed instance | software free; VPS roughly $5-$12/mo minimum, managed varies | maintenance, security updates, backups, monitoring | Direct CalDAV, easy technically if hosted correctly | Cheapest license, highest ops burden |
| Nylas | API layer + connected accounts | $10/mo base incl. 5 accounts, +$1.50/additional account/mo on lower tier | underlying calendar account still needed | self-serve developer account/API key | Good API, but adds recurring vendor cost |
| Cronofy | API/scheduling layer | public API pricing not clearly listed in fetched docs | underlying calendar account still needed; possibly sales/commitment | developer/OAuth flow, but pricing opacity | Probably overkill unless API reliability is worth paying |
| Teamup | master calendar | Free tier; Plus $12/mo yearly or $15 monthly; Pro $30/$35; Business $70/$85 | API key request form; API approval wait; maybe plan/API limits | API key must be requested via form | Clear calendar price, poor API-easy fit |

## Notes by option

### Fastmail
Why cost is attractive:
- One account can cover email, calendar, contacts, and custom-domain identity.
- CalDAV avoids a proprietary API fee.
- If Ubi already needs email identity recovery, Fastmail may solve two problems at once.

Cost risk:
- Android does not natively support CalDAV/CardDAV, so DAVx5 or another sync adapter is needed.
- Need verify exact plan required for CalDAV/app passwords and custom domain before purchase.

### Microsoft 365 / Outlook
Why cost is reasonable:
- Business Basic is usually enough for web Outlook/calendar, email, OneDrive, and Graph API access.
- Outlook Android app is first-party, no DAVx5 bridge.
- Graph is a strong REST API and better developer experience than raw CalDAV.

Cost risk:
- Admin/app registration/OAuth setup is more involved.
- Monthly billing may be more than annual prices.
- If we need full desktop Office apps, Business Standard costs more than Basic.

### Nextcloud
Why cost can be low:
- The calendar app and CalDAV are open-source.
- If we already have infrastructure, incremental cash cost can be low.

Cost risk:
- Self-hosting pushes reliability/security/backups onto us.
- Calendar reminders become as reliable as our hosting and Android sync setup.
- Managed Nextcloud provider pricing varies and needs provider-specific research.

### Nylas
Why it is tempting:
- Easy REST API, webhooks, recurring events, normalized provider behavior.
- Public pricing page shows a low base tier.

Cost risk:
- It does not replace the calendar. We still pay for Fastmail/Microsoft/iCloud/etc.
- It adds a third party with access to calendar data.
- If usage grows, connected-account charges or tier limits may matter.

### Cronofy
Why it is tempting:
- Strong scheduling/sync platform and supports major providers.
- Good for SaaS-style calendar integration.

Cost risk:
- Public API pricing was not straightforward in fetched docs, and the page points toward API pricing/sales-style info.
- Likely more than we need for one personal assistant workflow.

### Teamup
Why cost is okay but API fit is weaker:
- Free and paid calendar plans are clear.
- Good shared/team calendar model.

Cost/API problem:
- API key requires submitting/requesting through Teamup's form.
- From Ubi's unauthenticated session, the request URL redirected to login/register.
- This violates Adriel's current priority: easy API access.

## Recommendation
For the next test, I would choose one of these two:

### Cheapest sensible path
**Fastmail Standard + DAVx5**

Likely recurring cost: about **$5/month** for one user, plus about **$5 one-time** for DAVx5 on Android.

Best if custom-domain email/calendar is also part of the Gmail fallback plan.

### Best developer/API path
**Microsoft 365 Business Basic + Graph**

Likely recurring cost: about **$6/user/month annual**.

Best if we want web + Android + stable first-party API with less CalDAV weirdness.

## What I would not choose first
- Teamup, because API access is gated by a form.
- Cronofy, because it is probably overkill and pricing is less transparent.
- Nylas alone, because it still needs an underlying calendar provider.
- Self-hosted Nextcloud first, unless we explicitly accept the maintenance burden.

## Next decision
Pick one test path:
1. Fastmail CalDAV cost-minimal test.
2. Microsoft Graph best-API test.
3. Nextcloud CalDAV control/privacy test.

No real schedule migration until one test can create, update, list, delete, handle recurring events, and prove Android reminders.
