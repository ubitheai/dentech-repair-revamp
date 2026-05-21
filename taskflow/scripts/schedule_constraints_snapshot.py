#!/usr/bin/env python3
import json
print(json.dumps({
  'lane':'scheduling_cheryl_review',
  'reviewWindowDays':3,
  'constraints':{
    'workHours':'07:00-16:00 America/Denver',
    'noWakeupsBefore':'07:00',
    'lunchUsuallyAround':'12:00',
    'sciaticaRoutineMinimumMinutes':35,
    'sciaticaCalendarBlockMinutes':40,
    'considerLoraFamilyEvents':True,
    'weeklyExtraTarget':'$500/week',
    'preferredExtraIncome':'overtime before Uber'
  },
  'calendarId':'adriellpz@gmail.com',
  'gogAccount':'ubitheai@gmail.com'
}, indent=2))
