name: client-acquisition-snapshot
steps:
  - id: collect
    command: python3 /home/node/.openclaw/workspace/taskflow/scripts/client_pipeline_snapshot.py
  - id: outreach_gate
    command: cat
    stdin: $collect.stdout
    approval: required
  - id: done
    command: cat
    stdin: $collect.stdout
    condition: $outreach_gate.approved
