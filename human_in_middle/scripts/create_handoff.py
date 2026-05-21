#!/usr/bin/env python3
import argparse, json, subprocess, urllib.request
from pathlib import Path
from datetime import datetime, timezone
ROOT = Path('/home/node/.openclaw/workspace')
STATE = ROOT / 'human_in_middle' / 'state'
STATE.mkdir(parents=True, exist_ok=True)
def run(cmd):
    p = subprocess.run(cmd, text=True, stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
    return p.returncode, p.stdout
def cdp_tabs():
    try:
        with urllib.request.urlopen('http://127.0.0.1:18800/json/list', timeout=2) as r:
            return json.load(r)
    except Exception as e:
        return [{'error': str(e)}]
ap = argparse.ArgumentParser(description='Create a human-in-the-middle handoff packet for browser/application review.')
ap.add_argument('--url', required=True)
ap.add_argument('--label', default='application-review')
ap.add_argument('--notes', default='')
ap.add_argument('--review-file', default='')
args = ap.parse_args()
run(['openclaw','browser','--json','start'])
code, opened = run(['openclaw','browser','--json','open', args.url])
try: opened_json = json.loads(opened)
except Exception: opened_json = {'raw': opened, 'code': code}
code2, snap = run(['openclaw','browser','--timeout','15000','--json','snapshot'])
try: snap_json = json.loads(snap)
except Exception: snap_json = {'raw': snap, 'code': code2}
tabs = cdp_tabs()
now = datetime.now(timezone.utc).strftime('%Y%m%dT%H%M%SZ')
packet_id = f'{now}-{args.label}'
json_path = STATE / f'{packet_id}.json'
md_path = STATE / f'{packet_id}.md'
packet = {'id': packet_id,'createdAt': datetime.now(timezone.utc).isoformat(),'status':'waiting_for_human','url':args.url,'label':args.label,'notes':args.notes,'reviewFile':args.review_file,'browser':{'profile':'openclaw','cdpUrlInternal':'http://127.0.0.1:18800','opened':opened_json,'tabs':tabs},'snapshot':snap_json,'humanInstructions':['Review the application/form in the browser session.','Complete any CAPTCHA/hCaptcha/2FA manually. Do not use CAPTCHA bypass services.','Do not submit unless you intend final submission.','Reply to Ubi with: submitted, not submitted, needs edits, or blocked, plus notes.'],'nextAutomationStep':'After human reply, update job_application_status.md and relevant draft/status files.'}
json_path.write_text(json.dumps(packet, indent=2))
snapshot_text = snap_json.get('snapshot') or snap_json.get('raw','') if isinstance(snap_json, dict) else ''
md = f'''# Human-in-the-middle handoff: {args.label}

Status: **waiting_for_human**  
Created: {packet['createdAt']}  
URL: {args.url}

## Purpose
Ubi has opened the target in the managed browser and paused for human review/CAPTCHA/final-submit decision.

## Human instructions
1. Review the application/form.
2. Complete CAPTCHA/hCaptcha/2FA manually if present.
3. Only final-submit if you approve.
4. Reply to Ubi with one of: `submitted`, `not submitted`, `needs edits`, `blocked`, plus notes.

## Review file
{args.review_file or '(none)'}

## Notes
{args.notes or '(none)'}

## Browser session details
- Managed OpenClaw browser profile: `openclaw`
- Internal CDP endpoint: `http://127.0.0.1:18800` (not externally safe/shareable by itself)
- Target ID: `{opened_json.get('targetId','unknown') if isinstance(opened_json, dict) else 'unknown'}`

## Snapshot excerpt
```text
{snapshot_text[:5000]}
```

## Prototype limitation
The local OpenClaw CDP browser is not yet exposed as a secure human live-control URL. For true phone/laptop handoff links, likely options are Browserless Hybrid Automation `liveURL` or Browserbase-style remote browser sessions. This packet proves the pause/review/status loop locally.
'''
md_path.write_text(md)
print(json.dumps({'ok': True, 'packetJson': str(json_path), 'packetMd': str(md_path), 'targetId': opened_json.get('targetId') if isinstance(opened_json, dict) else None, 'url': args.url}, indent=2))
