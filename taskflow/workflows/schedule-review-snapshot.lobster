name: schedule-review-snapshot
steps:
  - id: constraints
    command: python3 /home/node/.openclaw/workspace/taskflow/scripts/schedule_constraints_snapshot.py
  - id: done
    command: cat
    stdin: $constraints.stdout
