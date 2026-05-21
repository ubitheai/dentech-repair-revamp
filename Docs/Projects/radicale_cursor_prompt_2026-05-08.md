# Cursor prompt for Radicale public HTTPS setup

Use this prompt in Cursor on the host/server that runs Caddy for `ai.sonofwolf.org`.

---

We need to expose a local-only Radicale CalDAV server at `https://cal.sonofwolf.org` for Android DAVx5 testing.

Important constraints:
- Do not expose OpenClaw internals.
- Do not migrate real calendar data.
- Do not paste credentials into logs, Trello, or chat.
- Keep Radicale bound to localhost/host loopback only.
- Public access must terminate TLS at Caddy.
- Use DNS-only A record, not Cloudflare proxy, unless origin TLS is confirmed.
- Do not break the existing `ai.sonofwolf.org` Caddy/OpenClaw config.

Context:
- Current OpenClaw/Caddy public host IP appears to be `134.209.38.222`.
- Existing Caddy config artifact in workspace: `/home/node/.openclaw/workspace/UbiClawBot/Caddyfile.droplet`
- Existing prepared Radicale Caddy snippet: `/home/node/.openclaw/workspace/radicale-poc/deploy/Caddyfile.cal.sonofwolf.org`
- Existing local POC files are inside the OpenClaw container workspace at `/home/node/.openclaw/workspace/radicale-poc`, but you may need to deploy Radicale on the host, not only inside the container.

Tasks:

1. DNS
   - Create or verify Cloudflare DNS record:
     - Type: A
     - Name: `cal`
     - Content: `134.209.38.222`
     - Proxy status: DNS only / gray cloud
   - Confirm `cal.sonofwolf.org` resolves to `134.209.38.222`.

2. Radicale service
   - Run Radicale on the host, or as a container published only to host loopback:
     - Listen: `127.0.0.1:5232`
   - Use persistent data storage.
   - Use strong htpasswd/bcrypt auth.
   - Create one test user only for now.
   - Create or preserve a test calendar named `Ubi Test`.
   - Do not import real schedule data.

3. Caddy
   - Add this site block without breaking `ai.sonofwolf.org`:

```caddyfile
cal.sonofwolf.org {
    encode zstd gzip

    reverse_proxy 127.0.0.1:5232

    header {
        Strict-Transport-Security "max-age=31536000; includeSubDomains"
        X-Content-Type-Options "nosniff"
        Referrer-Policy "no-referrer"
    }
}
```

   - Run Caddy validate/test before reload.
   - Reload Caddy safely.

4. Verification
   - `curl -I https://cal.sonofwolf.org/` should return from Caddy/Radicale, not OpenClaw.
   - DAV auth should require credentials, no anonymous calendar access.
   - Confirm Radicale is not listening publicly except through Caddy:
     - direct `:5232` should be loopback-only.
   - Confirm existing `https://ai.sonofwolf.org` still works.

5. Secure output back to Ubi/Adriel
   - Report only:
     - DNS record status
     - Caddy reload status
     - public URL
     - whether auth is required
     - where credentials are stored securely
   - Do not paste passwords/tokens into Trello or chat.

After this is done, Ubi will use DAVx5 setup on Android with:
- URL: `https://cal.sonofwolf.org/`
- username/password from secure path
- calendar: `Ubi Test`

Acceptance criteria:
- `cal.sonofwolf.org` resolves and serves HTTPS.
- Existing `ai.sonofwolf.org` remains healthy.
- Radicale requires auth.
- Radicale is loopback-only behind Caddy.
- No real schedule data is present.
- Credentials are stored securely, not pasted in Trello/chat.
