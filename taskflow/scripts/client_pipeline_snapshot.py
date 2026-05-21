#!/usr/bin/env python3
import json, pathlib
root=pathlib.Path('/home/node/.openclaw/workspace')
site=root/'sptechrepair-overhaul'
files=[]
for rel in ['index.html','about.html','assets/styles.css','netlify.toml']:
    p=site/rel
    files.append({'file':str(p.relative_to(root)),'exists':p.exists(),'chars':len(p.read_text(errors='replace')) if p.exists() else 0})
print(json.dumps({
  'lane':'sp_tech_repair_client_acquisition',
  'market':'St. Petersburg / Tampa Bay Florida web clients',
  'operatingModel':'Remote web + tech support from Denver',
  'inPersonPartner':'Tampa Bay Computer Repair',
  'previewUrl':'https://sptechrepair-ubi-preview.netlify.app',
  'siteFiles':files,
  'nextUsefulActions':['build prospect list','draft outreach','create/prune services-pricing-intake page']
}, indent=2))
