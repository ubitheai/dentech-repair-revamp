---
name: github-cli-config-link
description: "Ensure GitHub CLI reads persisted OpenClaw gh credentials after gateway startup"
metadata:
  {
    "openclaw":
      {
        "emoji": "🐙",
        "events": ["gateway:startup"],
        "requires": { "bins": ["node"] },
      },
  }
---

# GitHub CLI Config Link

On gateway startup, ensures `/home/node/.config/gh` points at `/home/node/.openclaw/gh` so `gh` uses the persisted OpenClaw credential directory.
