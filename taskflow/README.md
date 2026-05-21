# Ubi TaskFlow Setup

TaskFlow is the durable coordination layer for work that should survive a single chat turn or background run.

## Current TaskFlow status
- OpenClaw has the `tasks flow` inspector available.
- `openclaw tasks audit` shows no TaskFlow errors.
- Current TaskFlow list is empty unless a detached ACP/subagent run creates a mirrored flow or custom managed flow code creates one.

## Ubi operating rule
Use TaskFlow-style orchestration for any job that has:
- multiple steps across days,
- waiting on Adriel or an external reply,
- child agent/browser/coding tasks,
- a need for progress summaries and resume state.

## Primary lanes to run as TaskFlows

### 1. Job application pipeline
Goal: keep QA/junior dev applications moving without losing state.
States:
- source role
- fit check
- draft application
- fill form up to final submit
- wait for Adriel review/captcha/final approval
- submitted / skipped / follow-up date
Rules:
- Never final-submit without Adriel approval.
- Never bypass captcha/hCaptcha.
- Demographics default to Prefer not to say.

### 2. Client acquisition / SP Tech Repair pipeline
Goal: build Tampa Bay/St. Petersburg web-client opportunities.
States:
- prospect list
- qualification
- outreach draft
- sent/needs approval
- follow-up date
- outcome
Rules:
- Do not share Adriel PII without approval.
- Keep positioning: remote web + tech support from Denver for St. Pete/Tampa Bay, with Tampa Bay Computer Repair as in-person partner.

### 3. Scheduling / Cheryl review lane
Goal: keep the next 3 days sane.
States:
- calendar read
- conflicts/risks
- suggested changes
- waiting for Adriel decision
- changes applied
Rules:
- Consider Lora/family events if visible.
- Treat sciatica routine as 35 minutes minimum; reserve 35–40 minutes.
- No wakeups before 7 AM.

### 4. Money/admin lane
Goal: support $500 extra/week target and credit/admin tasks.
States:
- weekly target
- OT hours planned/completed
- bills/admin items
- blockers
- next action
Rules:
- Prefer OT over Uber.
- Estimated OT: $46.55/hr gross; ~11 hours/week ≈ $500 gross.

## CLI inspection commands
```bash
openclaw tasks list
openclaw tasks flow list
openclaw tasks flow show <flowId-or-ownerKey>
openclaw tasks audit
```

## Practical use today
Until a custom plugin/Lobster runner creates managed flows directly, Ubi should use this file plus detached subagents/ACP sessions as the operational pattern, and inspect TaskFlow state when those detached tasks are running.
