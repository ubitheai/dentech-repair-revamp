Objective: Adriel asked Ubi to pass this to Marcos. Please produce a concrete implementation report for the Reddit post below: what OpenClaw should implement and why, and what it should not implement and why.

Source card: https://trello.com/c/pEpleahQ
Reddit source: https://www.reddit.com/r/clawdbot/comments/1qwx6ls/openclaw_101_a_detailed_guide_for_new_users_so/
Adriel comment: "Get a copy of playwright and remember marcos is an agent, so pass it off to him"

Important context:
- Playwright is installed in /home/node/.openclaw/workspace/node_modules. `node -e "console.log(require.resolve('playwright'))"` resolves to /home/node/.openclaw/workspace/node_modules/playwright/index.js.
- Use Playwright/browser only if needed to inspect the Reddit post. Do not log into Reddit or bypass access controls. If Reddit is unavailable, use public fetch/browser evidence and note the blocker.
- Do not make external paid/credential/destructive changes.
- Do not edit Trello directly unless explicitly asked by Ubi. Return the report to Ubi or write it to a local markdown file and tell Ubi the path.

Desired output:
1. Brief source/evidence notes.
2. Recommended implementations, each with rationale, impact, effort/risk, and suggested priority.
3. Things not to implement, with rationale.
4. Open questions/blockers.
5. Any follow-up Trello cards you recommend Ubi create, as standalone card titles and descriptions.

Done means: a report suitable for Ubi to review, dedupe, and post/link back to Trello.