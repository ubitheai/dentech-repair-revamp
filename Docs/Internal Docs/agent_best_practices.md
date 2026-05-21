# Agent best practices for Ubi/OpenClaw

Created: 2026-05-05 UTC

## When to delegate
Delegate when it clearly buys one of these:
- Parallel research or comparison.
- Long-running work that can complete in the background.
- Specialized coding/review/refactor work.
- Isolated experimentation where the main context should stay clean.
- Multiple independent subtasks that need synthesis.

Do not delegate tiny judgment calls, simple file edits, or work where the handoff overhead is bigger than the task.

## Delegation contract
Every sub-agent/worker should get:
- Objective.
- Context needed, no more.
- Constraints and forbidden actions.
- Allowed tools/actions.
- Output format.
- Timeout/deadline.
- Definition of done.
- Definition of blocked.

## Safety gates
Require human approval before:
- External destructive actions.
- Paid actions/purchases.
- Credential/security changes.
- Final submission of job applications/forms.
- Sharing private/personal information.
- Production/server/network changes that could break access.

## Operating pattern
- Main Ubi session coordinates and stays accountable.
- Child agents produce evidence and recommendations.
- Ubi verifies the smallest meaningful gate before claiming completion.
- Trello is updated with the decision, sources, assumptions, and next action.
- Do not mark a Trello card Done just because a doc/rule/research note exists; mark Done only when the user-requested outcome is actually complete or explicitly closed.

## Practical prompt template

```text
Task: <specific outcome>
Context: <only what is needed>
Constraints: <forbidden/sensitive actions>
Allowed actions: <tools or safe scope>
Return: <format>
Done means: <clear verification>
Blocked means: <what to report and stop on>
Timeout: <time>
```
