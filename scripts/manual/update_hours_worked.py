#!/usr/bin/env python3
"""Update Adriel's hours worked CSV and summary.

Example:
  python3 scripts/manual/update_hours_worked.py --date 2026-05-04 --start 06:30 --end 18:30 --lunch 1 --status confirmed
"""
from __future__ import annotations
import argparse, csv
from datetime import datetime
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

ROOT = Path('/home/node/.openclaw/workspace')
CSV_PATH = ROOT / 'hours_worked.csv'
SUMMARY_PATH = ROOT / 'hours_worked_summary.md'
HEADERS = ['Date','Day','Timezone','Start','End','Lunch Hours','Gross Hours','Net Worked Hours','Regular Hours','Overtime Hours','Rate','OT Rate','Regular Gross','OT Gross','Total Gross','Source','Status','Notes']

def q(x: Decimal) -> Decimal:
    return x.quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)

def hours_between(start: str, end: str) -> Decimal:
    s = datetime.strptime(start, '%H:%M')
    e = datetime.strptime(end, '%H:%M')
    return Decimal(str((e - s).total_seconds() / 3600))

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--date', required=True)
    ap.add_argument('--start', required=True)
    ap.add_argument('--end', required=True)
    ap.add_argument('--lunch', type=Decimal, default=Decimal('0'))
    ap.add_argument('--regular-day', type=Decimal, default=Decimal('8'))
    ap.add_argument('--rate', type=Decimal, default=Decimal('31.03'))
    ap.add_argument('--status', default='confirmed')
    ap.add_argument('--source', default='User report')
    ap.add_argument('--notes', default='')
    args = ap.parse_args()

    gross = q(hours_between(args.start, args.end))
    net = q(gross - args.lunch)
    regular = min(net, args.regular_day)
    overtime = max(Decimal('0'), net - args.regular_day)
    ot_rate = q(args.rate * Decimal('1.5'))
    reg_gross = q(regular * args.rate)
    ot_gross = q(overtime * ot_rate)
    total = q(reg_gross + ot_gross)
    day = datetime.strptime(args.date, '%Y-%m-%d').strftime('%A')

    rows = []
    if CSV_PATH.exists():
        rows = list(csv.DictReader(CSV_PATH.open()))
    rows = [r for r in rows if r.get('Date') != args.date]
    rows.append({
        'Date': args.date, 'Day': day, 'Timezone': 'America/Denver', 'Start': args.start, 'End': args.end,
        'Lunch Hours': str(args.lunch), 'Gross Hours': str(gross), 'Net Worked Hours': str(net),
        'Regular Hours': str(q(regular)), 'Overtime Hours': str(q(overtime)), 'Rate': str(q(args.rate)), 'OT Rate': str(ot_rate),
        'Regular Gross': str(reg_gross), 'OT Gross': str(ot_gross), 'Total Gross': str(total),
        'Source': args.source, 'Status': args.status, 'Notes': args.notes,
    })
    rows.sort(key=lambda r: r['Date'])
    with CSV_PATH.open('w', newline='') as f:
        w = csv.DictWriter(f, fieldnames=HEADERS)
        w.writeheader(); w.writerows(rows)

    total_net = sum(Decimal(r['Net Worked Hours']) for r in rows)
    total_ot = sum(Decimal(r['Overtime Hours']) for r in rows)
    total_gross = sum(Decimal(r['Total Gross']) for r in rows)
    SUMMARY_PATH.write_text(f"""# Hours Worked Tracker

Canonical CSV: `{CSV_PATH}`

## Current totals
- Entries: {len(rows)}
- Net worked hours: {total_net:.2f}
- Overtime hours: {total_ot:.2f}
- Estimated gross tracked: ${total_gross:.2f}

## Latest entry
- {args.date}: {args.start}–{args.end} America/Denver, {args.lunch}h lunch = {net:.2f} net hours, {overtime:.2f} OT hours. Status: {args.status}.

## Google Sheets status
Tried to create `Adriel Hours Worked Tracker` with gog Sheets, but Google Sheets API is not enabled for Ubi's OAuth project yet. Once enabled, migrate/import this CSV to Google Sheets.
""")
    print(f'updated {CSV_PATH}')
    print(f'{args.date}: net={net:.2f}, ot={overtime:.2f}, est_total=${total:.2f}')

if __name__ == '__main__':
    main()
