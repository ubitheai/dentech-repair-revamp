#!/usr/bin/env python3
"""Regenerate a plain-English OpenClaw cron living summary."""
import json, datetime
from pathlib import Path

JOBS_PATH = Path('/home/node/.openclaw/cron/jobs.json')
OUT_PATH = Path('/home/node/.openclaw/workspace/openclaw_cron_jobs_living_summary.md')

def schedule(job):
    s = job.get('schedule', {}) or {}
    kind = s.get('kind') or s.get('type')
    if kind == 'cron':
        expr = s.get('expr')
        tz = s.get('tz') or s.get('timezone') or ''
        if expr == '30 6 * * *': return f'every morning at 6:30 AM {tz}'.strip()
        if expr == '0 20 * * *': return f'every evening at 8:00 PM {tz}'.strip()
        return f'on cron schedule {expr} {tz}'.strip()
    if kind == 'every':
        ms = s.get('everyMs')
        if ms == 900000: return 'every 15 minutes'
        if ms == 7200000: return 'every 2 hours'
        if ms == 60000: return 'every minute'
        if ms == 120000: return 'every 2 minutes'
        if isinstance(ms, int): return f'every {ms/60000:g} minutes'
    if kind == 'at': return f'once at {s.get("at")}'
    return 'custom schedule'

PLAIN = {
 'Morning TODO action sweep': {
   'plain': 'Looks across Adriel’s current goals and TODOs every morning and does safe prep work Ubi can do without approval.',
   'why': 'Keeps job search, SP Tech/client work, health routines, admin/money items, and relationship/date planning from drifting.',
   'outputs': 'Usually stays quiet. Speaks up only when it completed something, found a real blocker, or needs a decision.',
   'guardrails': 'Does not submit applications, send external messages, spend money, expose private info, or change production systems without approval.'},
 'Cheryl nightly 3-day schedule review': {
   'plain': 'Checks the next three days of calendar plans each evening and looks for conflicts, overloaded days, missing routine blocks, or schedule decisions.',
   'why': 'Helps tomorrow and the next few days stay realistic before the day starts.',
   'outputs': 'A short note only if something matters: conflict, blocker, hours prompt, schedule issue, or safe adjustment.',
   'guardrails': 'Does not delete personal/recurring events without approval. Uses Trello as task truth and calendar as schedule truth.'},
 'Trello completion confirmation check': {
   'plain': 'After scheduled Trello work blocks end, checks whether Adriel needs to mark the task Done, Missed, Reschedule, or leave it pending.',
   'why': 'Prevents scheduled work from disappearing after the calendar time passes.',
   'outputs': 'Prompts Adriel only when a scheduled task’s calendar time has ended and the card still needs a status decision.',
   'guardrails': 'Uses the card’s Calendar time, not Trello due date. Trello due date is the two-week close-out deadline.'},
 'Trello proactive work sweep': {
   'plain': 'Periodically reviews the Trello board and cleans up safe things: empty Backlog/Blocked parking lots, enforce owners, start dates, deadlines, and priority rules.',
   'why': 'Keeps Trello usable as the source of truth instead of becoming a junk drawer with better branding.',
   'outputs': 'Usually silent progress. Speaks up for completed results, real blockers, or needed decisions.',
   'guardrails': 'Does not do paid, destructive, credential, or final-submit actions. Uses existing calendar events when rescheduling.'},
 'Trello actionable intake poll legacy': {
   'plain': 'Old disabled backup poll that was used to catch Trello-created cards/comments/moves when webhook handling was being stabilized.',
   'why': 'Kept as reference/fallback history, not active daily machinery.',
   'outputs': 'Disabled, so it should not run.',
   'guardrails': 'If re-enabled, must follow current Trello rules and tag Adriel in Trello replies.'},
 'Trello actionable intake poll': {
   'plain': 'Disabled replacement Trello intake poll that can catch cards, comments, mentions, and Backlog moves if near-real-time webhook flow needs a fallback.',
   'why': 'Backup option for Trello event intake.',
   'outputs': 'Disabled, so it should not run right now.',
   'guardrails': 'If re-enabled, it should handle one Trello item at a time and make visible Trello follow-up state.'},
}

def main():
    jobs = json.loads(JOBS_PATH.read_text()).get('jobs', [])
    now = datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%d %H:%M UTC')
    lines = [
        '# OpenClaw Cron Jobs — Plain-English Living Summary', '',
        f'Last updated: {now}', '',
        'This document explains what each recurring OpenClaw job does in normal human language. It is intentionally not a technical dump.', '',
        'Quick context:',
        '- Trello is the task source of truth.',
        '- Google Calendar is for schedule/time blocks.',
        '- Trello due dates are two-week close-out deadlines, not the calendar time.',
        '- Ubi should speak up only for real progress, blockers, decisions, or useful prompts — otherwise stay quiet.', '',
        '## At-a-glance', '',
        '| Status | Job | When it runs | Plain-English purpose |',
        '|---|---|---|---|',
    ]
    for job in jobs:
        info = PLAIN.get(job.get('name'), {})
        status = 'On' if job.get('enabled') else 'Off'
        lines.append(f"| {status} | {job.get('name')} | {schedule(job)} | {info.get('plain', job.get('description',''))} |")
    lines += ['', '## Details']
    for job in jobs:
        info = PLAIN.get(job.get('name'), {})
        lines += ['', f"### {job.get('name')}", '',
            f"- Status: {'On / active' if job.get('enabled') else 'Off / disabled'}",
            f"- Runs: {schedule(job)}",
            f"- What it does: {info.get('plain', job.get('description',''))}",
            f"- Why it exists: {info.get('why', 'To support Adriel’s task/calendar system.')}",
            f"- What Adriel should expect: {info.get('outputs', 'A concise update only when useful.')}",
            f"- Guardrails: {info.get('guardrails', 'Follow current Trello/calendar rules and ask before risky actions.')}",
        ]
    lines += ['', '## Technical reference (for Ubi)', '', 'The technical source of truth is `/home/node/.openclaw/cron/jobs.json`. Ubi should update this plain-English doc whenever cron jobs are added, removed, renamed, enabled/disabled, rescheduled, or materially reprompted.']
    OUT_PATH.write_text('\n'.join(lines)+'\n')
    print(OUT_PATH)
if __name__ == '__main__': main()
