#!/usr/bin/env python3
import json, pathlib, re
root = pathlib.Path('/home/node/.openclaw/workspace')
files = ['job_search_shortlist.md','job_application_status.md','versapay_qa_engineer_application_draft.md','reveal_technology_qa_engineer_application_draft.md']
items=[]
for name in files:
    p=root/name
    if p.exists():
        txt=p.read_text(errors='replace')
        items.append({'file':name,'exists':True,'chars':len(txt),'head':txt[:1200]})
    else:
        items.append({'file':name,'exists':False})
print(json.dumps({'lane':'job_application_pipeline','approvalRequiredBeforeSubmit':True,'captchaBypassAllowed':False,'files':items}, indent=2))
