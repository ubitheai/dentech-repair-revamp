# Trello webhook bridge

Trello cannot call OpenClaw `/hooks` directly because Trello webhook creation sends `HEAD` and cannot include OpenClaw's required auth header. This bridge accepts Trello `HEAD`/`POST`, checks a query token, optionally verifies `X-Trello-Webhook`, and logs events. Trello is the task source of truth; this bridge must not recreate or depend on the deleted local Kanban board.

**Production architecture:** `workspace-marcos/trello-refactor/trello_production_architecture.md`

## Files

- `server.mjs` — bridge server
- `.env` — local token/settings; do not print token
- `state/events.jsonl` — raw Trello events
- `state/applied.jsonl` — bridge processing results
- `state/queue.jsonl` — queue worker intake

## Production (Docker on droplet)

| Item | Value |
|------|--------|
| Compose service | `trello-bridge` |
| Container | `openclaw-trello-bridge-1` |
| Network | `network_mode: service:openclaw-gateway` (shares OpenClaw gateway net ns) |
| Listen | `0.0.0.0:18990` (compose `PORT=18990`) |
| Host publish | `127.0.0.1:18990` on `openclaw-openclaw-gateway-1` |
| Public webhook URL | `https://ai.sonofwolf.org/trello?token=BRIDGE_TOKEN` |
| Caddy | Host `134.209.38.222` → `reverse_proxy 127.0.0.1:18990` |
| Trello API path | Via gateway: `http://trello-gateway:18792` (`TRELLO_GATEWAY_URL` in `.env`) |

The bridge does **not** call Trello with raw API keys in production; scripts use the gateway.

## Local / dev server

```bash
node /home/node/.openclaw/workspace/trello_bridge/server.mjs
```

Default port in code is `18790` if `PORT` unset; production `.env` / compose uses **18990**.

## Callback URL shape

```text
https://ai.sonofwolf.org/trello?token=BRIDGE_TOKEN
```

Set `TRELLO_CALLBACK_URL` in `.env` to match exactly when registering the webhook.

## Trello webhook creation

```bash
curl --request POST \
  --url "https://api.trello.com/1/webhooks/?key=$TRELLO_API_KEY&token=$TRELLO_API_TOKEN" \
  --header 'Accept: application/json' \
  --header 'Content-Type: application/json' \
  --data "{\"description\":\"Ubi Command Board webhook\",\"callbackURL\":\"$TRELLO_CALLBACK_URL\",\"idModel\":\"$TRELLO_BOARD_ID\"}"
```

(Webhook registration requires a Trello token — run from a context that has API access, e.g. Adriel's machine or a one-off admin script.)

## Needed from Adriel

- Trello board ID (`TRELLO_BOARD_ID` in stack `.env`, e.g. `sKapJDvB`)
- Trello API key + token (gateway container only for runtime automation)
- Public HTTPS route: Caddy on droplet → `127.0.0.1:18990`

## Optional stronger verification

- Set `TRELLO_APP_SECRET`
- Set exact `TRELLO_CALLBACK_URL` used during webhook creation
