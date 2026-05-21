# Human-in-the-middle handoff: browserless-hybrid-research

Status: **waiting_for_human**  
Created: 2026-05-05T01:44:23.391550+00:00  
URL: https://docs.browserless.io/baas/interactive-browser-sessions/hybrid-automation

## Purpose
Ubi has opened the target in the managed browser and paused for human review/CAPTCHA/final-submit decision.

## Human instructions
1. Review the application/form.
2. Complete CAPTCHA/hCaptcha/2FA manually if present.
3. Only final-submit if you approve.
4. Reply to Ubi with one of: `submitted`, `not submitted`, `needs edits`, `blocked`, plus notes.

## Review file
/home/node/.openclaw/workspace/human_in_middle/README.md

## Notes
Research reference for human-in-the-middle CAPTCHA/application review handoff.

## Browser session details
- Managed OpenClaw browser profile: `openclaw`
- Internal CDP endpoint: `http://127.0.0.1:18800` (not externally safe/shareable by itself)
- Target ID: `2E12B1F63E3CEE832375E46283188C0F`

## Snapshot excerpt
```text
- document:
  - region "Skip to main content" [ref=e1]:
    - link "Skip to main content" [ref=e2]:
      - /url: "#__docusaurus_skipToContent_fallback"
  - navigation "Main" [ref=e3]:
    - button "Toggle navigation bar" [ref=e4]
    - link "Browserless.io logo Browserless.io" [ref=e5]:
      - /url: /
      - img "Browserless.io logo"
      - text: Browserless.io
    - button "Toggle search" [ref=e6]:
      - img
    - button "Ask AI" [ref=e7]
  - main:
    - article:
      - navigation "Breadcrumbs" [ref=e8]:
        - list:
          - listitem:
            - link "Home page" [ref=e9]:
              - /url: /
              - img
          - listitem: Interactive Browser Sessions
          - listitem: Hybrid Automation
      - text: "Version: v2"
      - button "Open in AI Assistant" [ref=e10]:
        - img
        - text: Open in ChatGPT
        - img
      - button "On this page" [ref=e11]
      - heading "Hybrid Automation" [ref=e12] [level=1]
      - img
      - text: info
      - paragraph: Hybrid Automation is only available on paid plans.
      - paragraph: Hybrid automation lets you pause an automated script, hand control to a human via a secure live URL, and resume automation once they finish. Use it for login flows, 2FA, CAPTCHAs, or any step that requires human judgment.
      - paragraph:
        - img "hybrid automation preview"
      - heading "How It WorksDirect link to How It Works" [ref=e13] [level=2]:
        - text: How It Works
        - link "Direct link to How It Works" [ref=e14]:
          - /url: "#how-it-works"
          - text: "#"
      - paragraph:
        - text: Create a
        - code: liveURL
        - text: through CDP and Browserless returns a one-time, shareable link. No API tokens are exposed and no extra software is needed. For advanced patterns like multi-stage workflows, read-only monitoring, and bandwidth optimization, see
        - link "Advanced Hybrid Automation Configurations" [ref=e15]:
          - /url: /baas/advanced-configurations/hybrid-automation-configurations
        - text: .
      - table:
        - rowgroup:
          - row "Behavior Default Override":
            - columnheader "Behavior" [ref=e16]
            - columnheader "Default" [ref=e17]
            - columnheader "Override" [ref=e18]
        - rowgroup:
          - 'row "Viewport Resizes to match the end user''s screen resizable: false to keep the current viewport"':
            - cell "Viewport" [ref=e19]:
              - strong: Viewport
            - cell "Resizes to match the end user's screen" [ref=e20]
            - 'cell "resizable: false to keep the current viewport"':
              - code: "resizable: false"
              - text: to keep the current viewport
          - 'row "Interaction Click, type, scroll, touch, and tap enabled interactable: false to block all input (view-only mode)"':
            - cell "Interaction" [ref=e21]:
              - strong: Interaction
            - cell "Click, type, scroll, touch, and tap enabled" [ref=e22]
            - 'cell "interactable: false to block all input (view-only mode)"':
              - code: "interactable: false"
              - text: to block all input (view-only mode)
          - 'row "Stream quality Full quality compressed video quality: 1-100 to reduce bandwidth (useful for mobile)"':
            - cell "Stream quality" [ref=e23]:
              - strong: Stream quality
            - cell "Full quality compressed video" [ref=e24]
            - 'cell "quality: 1-100 to reduce bandwidth (useful for mobile)"':
              - code: "quality: 1-100"
              - text: to reduce bandwidth (useful for mobile)
          - 'row "Tab scope Only the page used to create the URL showBrowserInterface: true to stream all tabs (may increase CAPTCHA challenges)"':
            - cell "Tab scope" [ref=e25]:
              - strong: Tab scope
            - cell "Only the page used to create the URL" [ref=e26]
            - 'cell "showBrowserInterface: true to stream all tabs (may increase CAPTCHA challenges)"':
              - code: "showBrowserInterface: true"
              - text: to stream all tabs (may increase CAPTCHA challenges)
          - row "Events None Listen for Browserless.liveComplete and Browserless.captchaFound":
            - cell "Events" [ref=e27]:
              - strong: Events
            - cell "None" [ref=e28]
            - cell "Listen for Browserless.liveComplete and Browserless.captchaFound" [ref=e29]:
              - text: Listen for
              - code: Browserless.liveComplete
              - text: and
              - code: Browserless.captchaFound
      - heading "Basic ImplementationDirect link to Basic Implementation" [ref=e30] [level=2]:
        - text: Basic Implementation
        - link "Direct link to Basic Implementation" [ref=e31]:
          - /url: "#basic-implementation"
          - text: "#"
      - tablist:
        - tab "Puppeteer" [ref=e32] [selected]
        - tab "Playwright" [ref=e33]
      - tabpan
```

## Prototype limitation
The local OpenClaw CDP browser is not yet exposed as a secure human live-control URL. For true phone/laptop handoff links, likely options are Browserless Hybrid Automation `liveURL` or Browserbase-style remote browser sessions. This packet proves the pause/review/status loop locally.
