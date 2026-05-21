# OpenClaw 101 - a detailed guide for new users so you don't make my mistakes

I've gone pretty deep down the OpenClaw rabbithole over the last week, and I consider myself to be relatively tech-savvy but not as proficient as a lot of others in here.

However, I feel like I have worked out a few of the issues that OpenClaw has from some of the posts I am seeing here, so I thought I would share my insights as I think this still has the potential to be a game-changing addition to a lot of people's workflows. MODS - if you feel this is useful, please pin.

For reference, I am using this on a dedicated Mini PC I had spare that has 16GB of RAM and an N97. You can pick one of these up for around $200 (I am in the US), so if you are committed to making a play of OpenClaw for the long term it works out more cost effective than paying a monthly fee for a VPS. That said, if you are messing around with it, you can get a VPS that will be more than capable for around $20 a month. I am also using Windows on my machine, much to the chagrin of my more technically-minded peers. Ensure you have Python installed.

I hope you find this useful - happy Clawdbotting!

**API Recommendations**
This is a big one that I see on here a lot, as this makes a big difference to the viability of your Clawdbot. Alex Finn over on YouTube has some good advice which I used, plus found a bunch of stuff on my own. He has a great analogy of Brain and Muscles. When you go to the gym, you have your main brain which drives the thought process of what you want to work on and achieve when you are working out, but you go to specific machines or do specific exercises to train specific muscles. You need to apply that thought process to your Clawdbot. Some APIs/models are designed for specific instances, so you need to use them appropriately.

As far as costs go, for me I spent $42 on Opus for setup, and now I am spending about $60 a month (as long as Nvidia keeps providing Kimi 2.5 for free), but this includes some optional costs such as ElevenLabs for voice notes and a standalone SIM for Signal.

_**Setup: Claude Opus**_
Not even close for anything else. It'll set you back ~$30-$50 in token costs, but I highly recommend that you manage all of your initial setup and do your onboarding with Opus. It will give your bot the most personality and it will set the tone for your entire experience using your Clawdbot after it's been set up.

_**Ongoing General Use: Kimi 2.5 (especially via Nvidia)**_
Once setup, switch to Kimi 2.5 for your day-to-day use, and have this become the "brain" once your Opus setup has been complete and you have everything configured. If you register for an API key with Nvidia it is currently free. Ride that pony while it lasts. Even without Nvidia, if you buy credits directly from Moonshot it's about 10% of the cost of Claude Sonnet.

_**Heartbeat**_
If Nvidia revokes free use of Kimi 2.5, then use Claude Haiku for the heartbeat. Using Haiku turns this from $10-$20 a month to <$1 a month.

_**Coding: Deepseek Coder v2**_
Great for coding tasks and very cost effective. I have a Claude Max subscription that I use inside Claude by itself so my coding use is limited, but I did use it to put together some quite cool stuff for a personal project and I was impressed with the results. For most people $20 a month would be more than enough.

_**Voice Recognition: OpenAI Whisper**_
There is a skill for this, and it works great for transcribing voice notes into text and actions. I use this fairly regularly and I'll spend around $3 this month.

_**Image Generation: Gemini \ Nano Banana Pro**_
There is a skill for this, get an API key from Google and plug it in. Definitely the best image one out there from my experience. I'm on track to spend around $10 this month.

_**Memory:**_ [_**Supermemory.ai**_](http://supermemory.ai/ "‌")
This is free and a great way to keep your structure and memory backed up and saved (I will get onto memory structure later).

_**Email: Nylas**_
This is free and allows me to connect to multiple email accounts across multiple platforms (Google and Microsoft 365) so they can all be managed by your Clawdbot.

_**Web Search: Brave and Tavily**_
These are both free. Brave is great for general searching and Tavily is great for more specific use cases like scraping contacts etc.

_**Optional: ElevenLabs Text-To-Speech (TTS)**_
This is punchy at $22 a month, but is great for converting my morning brief into a voice memo that I can listen to each morning while I am making my coffee (use case outlined below)

_**Optional: Dedicated phone number for messaging**_
I use Signal exclusively for my Clawdbot. I use WhatsApp for most other things, but I wanted a dedicated channel for my interactions with my Clawdbot. This costs me $2 a month with Sonetel.

**################################**

**Tailscale**
Install Tailscale on the Clawdbot machine and your main computer. As mentioned earlier I am operating on Windows (gasp!) and you can use Remote Desktop via Tailscale, and you can also then use it to control your Clawdbot via the web interface on any other machine that you have Tailscale installed on. It also means you don't need to have any RDP ports open on the server for Remote Desktop which is a "nice to have" for security.

**################################**

**Onboarding**
This is one that I cannot stress enough - be as thorough as you can with your initial Clawdbot setup. You can give it a personality (this is where Opus shines) - don't be shy to have some fun and go into a lot of depth (mine is modelled after Ziggy from the 90's TV show Quantum Leap).

However, the biggest thing to do here is tell it as much about yourself as you can. Ask it to give you a very in-depth Q&A about yourself, your work habits, your personal habits, what you want to use it for, what things you are interested in, what content you watch, what foods you like, what sports you follow etc. - the better it knows you, the more helpful it will be.

Also, have a long think about what you want it to do for you. You need to think of AI agents as an extremely cheap source of labor who will work for 10c an hour to do basic tasks for you. The basic tasks are incredibly powerful when chained together into a work flow. Make sure that you explain very carefully to your Clawdbot all of the things that you want it to do for you as a part of your onboarding.

**################################**

**Memory**
This is one that I see a lot of people complain about, that it forgets what you are talking about mid-sentence. Unlike ChatGPT which tells you it's out of context, Clawdbot will just automatically compact and forget as you go along - this can be hugely frustrating for the uninitiated.

Run this prompt - it sets you on the right path outside of the defaults to help with your memory management:
_Enable memory flush before compaction and session memory search in my Clawdbot config. Set compaction.memoryFlush.enabled to true and set memorySearch.experimental.sessionMemory to true with sources including both memory and sessions. Apply the config changes._

The best thing to do after you finish your onboarding, is setup a memory structure as a part of your heartbeat protocol, and also make sure you run /compact before you give it any workflow examples or agent setups. For example, before you explain to it how you want it to check your emails and you spend a bunch of time typing out the instructions, run /compact beforehand so that it has clear memory context.

After each task that you setup for it, ask it to commit that to memory so that it doesn't forget. Also make sure you ask it to check the memory before you start creating a new repetitive task so that it can include that in the context - as you will often find you chain basic repetitive things together.

I have a cron job setup for it once daily to check the memory and repeat back to me a summary of all the things it has saved for our workflows. If anything is not correct, tell it to correct what it needs to, and then repeat back the update. Once you get this and you are happy with it, make sure that it commits it to Supermemory (API I outlined above) and that way if anything goes askew on your local instance, you can restore from Supermemory.

Key takeaway here - make sure you /compact before any new task discussion, and make sure you tell it to commit things to memory and then repeat back what it has committed to make sure it's correct.

I run a manual backup once a week via Windows task scheduler to run a bat file that copies my .clawdbot folder into a backup folder on the PC. I also manually run Claude Desktop on the machine once a week to access the local filesystem (after my automated backup of my markdown, json, js and python scripts), and then audit my files, consolidate any duplicate markdown, and delete anything that was a one-time run or is not needed. I also have it create a prompt to send my Clawdbot with the consolidation summary. And as always, I ask my Clawdbot to repeat the memory back to me after the change so I know it's correct.

This is what my [Heartbeat.md](http://heartbeat.md/ "‌") outputs:

[**HEARTBEAT.md**](http://heartbeat.md/ "‌") **- Periodic Tasks**

Daily (Every Heartbeat)

- Review recent memories for important context

Automated (Every 6 Hours via Cron)

- Supermemory backup runs automatically (12am, 6am, 12pm, 6pm PT)

Weekly (Check on Mondays)

- Verify backup logs are clean
- Review [MEMORY.md](http://memory.md/ "‌") for outdated info to archive
- Store key decisions from past week in Supermemory

Monthly

- Full memory audit: what's working, what's missing
- Update [TOOLS.md](http://tools.md/ "‌") with any new API keys or services
- Review Supermemory tags for consistency

When Starting Work

1. Search Supermemory for current project context
2. Load relevant memories into working context
3. Check for any action items or pending tasks

When Ending Work

1. Store key decisions made
2. Update project status in Supermemory
3. Note any blockers or next steps

Context Management Rules

- Store important decisions immediately in Supermemory
- Tag consistently: project-{name}, decision, action-item
- Search Supermemory when context seems incomplete
- Use [MEMORY.md](http://memory.md/ "‌") for quick reference, Supermemory for deep storage

**################################**

**Cron Jobs and Sub-agents**
Depending on what you are asking it to do, don't expect cron jobs to run well, unless you are using them to spawn an agent for a specific task that you have already set up. I had to spend a lot of time with trial-and-error to make sure that these ran smoothly. I have a morning brief that it creates for me (see use case below) and when trying to put it together in the heartbeat cron job (which it defaults to) it would timeout and fail most of the time.

For any routine tasks, tell it to create a sub-agent to run the task, and then the heartbeat cron just spawns the sub-agent to run the job so that you don't have to worry about timeouts. That one took me a long while and frustration to work out.

**################################**

**Security**
This is the elephant in the room for a lot of people, and is a risk, but one that can be mitigated reasonably well. Clawdbot has a built-in security scan you can run, but some of the key ones for me are:

- Move your API keys to a .env file rather than the main config file
- Rotate your keys every 30 days
- Create a .gitignore file to stop sensitive files getting committed
- Use input validation for your email scripts so it can't send without your approval
- Rate limit your external API calls
- Encrypt your memory files (I am using Windows EFS because I am on Windows)
- Use Tailscale for remote access

**################################**

**Use Cases**
What do I use my Clawdbot for? Here are some ideas and examples for other people.

_**Email Scanning**_
It goes through my emails (6 accounts) every hour, filters out any marketing emails that are not important, or automated updates etc. and then summarizes the ones it thinks are important. It then drafts responses to those and sends it to me for approval, or has them saved in my Outlook drafts for anything I need to edit before sending.

_**Task Monitoring**_
I use a fantastic project management/task management tool called Dart ([www.dartai.com](http://www.dartai.com/ "‌")) which I have connected into my Clawdbot via API. This tool has multiple Project task boards and sub-boards for all of the various things that I work on. My Clawdbot helps manage these for me and gives me a briefing every day of what tasks are slipping and what isn't. If I am waiting on someone else before I can finish something? Clawdbot will add a tag for it and ignore it in the next summary etc. - you can really customize what it needs to do. Do I have a task from my Email Scanner? Clawdbot recognizes that from the email, and suggests moving it to the appropriate board.

_**Morning Brief**_
This is where it really shines for me. It scans my Dart boards and gives me a summary of what tasks I have open. I have given it the schedule of what days I am where etc. so it will focus on those tasks for that day. It gives me local weather and a summary of news for things I am interested in, reminders for things on my calendar etc. and then sends it to me as a 3-5 minute audio file that I use ElevenLabs for. While I am making my morning coffee, my Clawdbot is getting me setup for the day.

_**Link Scraping and CRM Management**_
I use the Apify scraper API, and Pipedrive CRM. I can ask my Clawdbot to search for specific things (i.e. all wedding venues in Seattle), it will use the Brave Search API to go and find company leads, then use Apify scraper to get contact information, and put it into Pipedrive CRM. You can also then get it to plan and implement email campaigns and automate follow-up etc. - I have used this is the real world, and after a little trial-and-error it is working surprisingly well.

_**Basic Coding**_
If you want to vibecode an app or website, you're better off using a more purpose built tool. However, if you want it to do more basic stuff it does a pretty good job using DeepSeek to whip up prototypes or models etc. - I got it to build a basic personal health dashboard getting data from my Garmin Watch, my Withings Scales and my Oura Ring to create a consolidated dashboard for me of my overall health. I was pleasantly surprised at how well it put it together.

_**Web Testing**_
Using the browser integration skill, as well as having it build custom Python scripts using Playwright, it does a pretty good job of UI and website testing, and produces good reports afterwards to isolate issues. A great use of time while you are sleeping!

_**Constant Improvement**_
I have my Clawdbot scanning Moltbook, Moltcities, Reddit and other sites, referencing against my projects and making suggestions on how I can improve things twice a day.
