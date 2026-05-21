name: job-application-review
steps:
  - id: collect
    command: python3 /home/node/.openclaw/workspace/taskflow/scripts/job_status_summary.py
  - id: review_gate
    command: cat
    stdin: $collect.stdout
    approval: required
  - id: done
    command: cat
    stdin: $collect.stdout
    condition: $review_gate.approved
