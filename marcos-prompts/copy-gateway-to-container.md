# Deploy updated Trello Gateway to production container

## What changed

Added `system` agent support to `trello_gateway.mjs` so automated handler scripts (reschedule, missed, done) post Trello actions as `systemworker` instead of falling back to `ubitheai1` shared credentials.

### Changes

| Area | Change |
|------|--------|
| **AGENT_CREDS** (line 58) | Added `'system'` to the per-agent credential lookup loop |
| **AGENT_RULES** | Added `system` with `['*']` from/to (broad automation) + `canComment: true` |
| **SIGN_OFF_MAP** | Added `system: '— systemworker'` |
| **Rate limits** | Added `system: { maxTokens: 30, refillPerSec: 1.5 }` |
| **Move handler** (line ~493) | Passes `agentId` to `trelloApi()` so moves use per-agent credentials — previously always used shared key |

## Steps

### 1. Copy the updated gateway source into the container

```bash
# Source (in main container)
LOCAL_GATEWAY="/home/node/.openclaw/workspace/scripts/trello/gateway/trello_gateway.mjs"

# Copy into gateway container
docker cp "$LOCAL_GATEWAY" trello-gateway:/usr/local/bin/trello_gateway.mjs

# Fix permissions
docker exec trello-gateway chmod 700 /usr/local/bin/trello_gateway.mjs
```

### 2. Restart the gateway

```bash
docker restart trello-gateway
sleep 3
docker exec trello-gateway pgrep -f trello_gateway
```

### 3. Verify

Move any Scheduled card to Reschedule, wait for the queue worker to process it (up to ~60s), then check the Trello card history. The action should now say `systemworker moved this card from Reschedule to Scheduled` instead of `ubitheai1`.

To test directly:

```bash
curl -s -X POST http://trello-gateway:18792 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer 1930e8effaf705c9fc17bba5d65b9948719f3e8b585df3d5101932562506d5bb" \
  -d '{"agentId":"system","operation":"status","cardId":"69f9f6e4f4b651e6d0468d5f"}' | jq .
```
