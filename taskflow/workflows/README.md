# Lobster workflows for Ubi

These are starter deterministic workflows. They are designed to be safe by default: anything that could lead to external action has an approval gate.

## Workflows
- `job-application-review.lobster` — collects current job pipeline files and pauses for approval/review before any follow-up action. Never final-submits applications.
- `schedule-review-snapshot.lobster` — emits Cheryl scheduling constraints for use in recurring schedule reviews.
- `client-acquisition-snapshot.lobster` — collects SP Tech Repair client-acquisition/site state and pauses before outreach.

## Expected Lobster tool calls after plugin enablement
```json
{"action":"run","pipeline":"/home/node/.openclaw/workspace/taskflow/workflows/job-application-review.lobster","cwd":"/home/node/.openclaw/workspace","timeoutMs":30000}
```

```json
{"action":"run","pipeline":"/home/node/.openclaw/workspace/taskflow/workflows/schedule-review-snapshot.lobster","cwd":"/home/node/.openclaw/workspace","timeoutMs":30000}
```

```json
{"action":"run","pipeline":"/home/node/.openclaw/workspace/taskflow/workflows/client-acquisition-snapshot.lobster","cwd":"/home/node/.openclaw/workspace","timeoutMs":30000}
```
