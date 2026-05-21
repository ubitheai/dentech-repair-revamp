#!/usr/bin/env python3
import argparse, json
from pathlib import Path
from datetime import datetime, timezone
STATE = Path('/home/node/.openclaw/workspace/human_in_middle/state')
ap=argparse.ArgumentParser()
ap.add_argument('packet')
ap.add_argument('--status', required=True, choices=['submitted','not_submitted','needs_edits','blocked'])
ap.add_argument('--notes', default='')
args=ap.parse_args()
p=Path(args.packet)
if not p.exists(): p=STATE/f'{args.packet}.json'
data=json.loads(p.read_text())
data['status']=args.status
data['completedAt']=datetime.now(timezone.utc).isoformat()
data['completionNotes']=args.notes
p.write_text(json.dumps(data, indent=2))
print(json.dumps({'ok': True, 'packet': str(p), 'status': args.status}, indent=2))
