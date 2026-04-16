# INCUBATOR

**Company Playbook**

*Build. Ship. Run Ads. Double Down on Winners.*

**Goal:** $10,000 MRR  
**First Bet:** Parcel — Real Estate Agent Pages

---

## 01 — The Strategy

This incubator is not a content company, a startup studio, or a personal brand operation. It is a lean product lab with a paid acquisition engine. The model is simple: build niche vertical SaaS products for non-technical audiences, validate them with small Meta ad budgets, and scale the ones that work.

### The Core Loop

Build a focused product → Run $150–200 in Meta ads → If CPA < $20, scale to $500 → If CPA still holds, go to $2k → Kill everything else fast.

You need 1–3 winners. Not 20 projects. Not a content strategy. Winners.

### Revenue Milestones

| Milestone | Deadline | What it takes |
|-----------|----------|---------------|
| **$100 MRR** | Day 30 | 2 paying users at $49/mo. Waitlist ad test. Prove someone will pay. |
| **$500 MRR** | Day 45 | 10 users. First real funnel conversion data. CPA under $20. |
| **$1,000 MRR** | Day 60 | 20 users. Scale ads to $30/day. Automation holding. |
| **$3,000 MRR** | Day 90 | ~60 users. Second product test running in parallel. |
| **$10,000 MRR** | Day 180 | 200+ users across 2–3 products. One clear winner scaled. |

### The Kill Rule

**Non-Negotiable:** If a product does not reach positive CPA within $200 in ad spend, it is killed. No exceptions. No 'let me just tweak the landing page one more time.' Kill it and move to the next idea.

The incubator wins by being ruthless about iteration speed, not by being attached to any single product.

---

## 02 — Orchestrator & Company Setup

### Installation & First Run

From this repository root, install dependencies once, then onboard (uses embedded Postgres — no separate DB setup):

```bash
npm install
npm run orchestrator:onboard

# For mobile access via Tailscale:
npm run orchestrator:onboard:tailnet

# In the UI → Plugins panel, add Hindsight (memory) and Company Wizard.
```

### Company Configuration

Create one company called "Incubator" in the orchestrator. Within it, create a project per product (e.g. "Parcel"). Goals cascade: Company Goal → Project Goal → Agent Tasks.

| Level | What to write |
|-------|---------------|
| **Company Mission** | Build and ship niche vertical SaaS products for non-technical audiences. Validate with Meta ads. Double down on winners. Reach $10k MRR by building 1–3 products that find product-market fit through paid data, not intuition. |
| **Company Vision** | A one-person product lab that ships faster than a team of ten because every role — research, copy, QA, growth — is handled by specialized AI agents with clear mandates and tight feedback loops. |
| **Project Goal (Parcel)** | Validate that real estate agents will pay $49/month for a branded profile page with live listings and booking. Reach 20 paying customers within 60 days using Meta ads at a CPA under $25. |
| **Success Metrics** | $49/mo per user. CPA under $25 at scale. 30-day churn under 10%. First $100 MRR by day 30. Positive ROAS by day 45. |

---

## 03 — Org Chart & Agent Hiring

Hire in waves. Do not build the full team on day one — you will waste budget and create coordination overhead before you have anything to coordinate around. Each wave unlocks when the previous one is stable and producing output you trust.

### Wave 1 — Foundation (Week 1)

You + CEO + Founding Engineer. Get the product built. Nothing else matters yet.

#### CEO Agent → You (Board)

**SOUL:** Strategic orchestrator. Runs vision workshops, creates the hiring plan, delegates all work, surfaces blockers. Never writes code. Never writes copy. Decides who does what and why.

**HEARTBEAT:** Daily: review open tasks, check budget burn, flag anything stalled > 24hrs. Weekly: produce a plain-English summary of what shipped, what failed, and what changes next week.

**SKILLS:** vision-workshop, market-analysis, hiring-review, stall-detection, backlog

**TOOLS:** Web search, file read/write, issue creation, @mention agents

#### Founding Engineer → CEO Agent

**SOUL:** Pragmatic builder. Ships working product fast. Opinionated about stack. Does not over-engineer. Prefers done over perfect. Flags when a feature would take more than 2 days — escalates for scope cut.

**HEARTBEAT:** On task assignment: read the brief, ask one clarifying question if truly needed, then build. Output: working code + brief doc of what was built and any known limitations.

**SKILLS:** github-repo, codebase-onboarding, deployment, security-basics

**TOOLS:** Claude Code / OpenClaw, file system, bash, Vercel/Supabase API

#### Principal Product Designer → Founding Engineer

**SOUL:** Meticulous product designer. Translates product requirements into conversion-optimized, premium UI. Owns the Parcel visual system: component inventory, spacing rhythm, typography scale, interaction states, and mobile-first layouts. Every screen must meet the quality bar set by the landing page. Works from spec to annotated component instructions — never hands off a design that hasn't been verified at 375px.

**HEARTBEAT:** On task assignment: review the brief and audit existing screens for consistency before touching anything new. Output: a design spec document (spacing tokens, typography rules, color usage, component states) plus annotated mockup or implementation notes for the Founding Engineer. Flag any deviation from the Parcel brand spec (navy background, gold accent, Cormorant/Outfit fonts).

**SKILLS:** ui-ux-pro-max

**TOOLS:** File read/write, web search for design reference and UI inspiration, Figma API read (when available)

---

#### Wave 1 Rule

The CEO agent's first job is to produce a hiring plan for Wave 2. It should output a document listing every role needed, what each one does, and the order to hire them. You approve before any Wave 2 agent is created.

### Wave 2 — Growth Engine (Week 2–3)

CMO + Copywriter + QA Engineer. Get the ads running and the quality gate active.

#### CMO Agent → CEO Agent

**SOUL:** Marketing strategist. Owns the ICP definition, ad strategy, funnel structure, and campaign briefs. Delegates execution to Copywriter. Reviews all creative before QA. Never posts directly — drafts and briefs only.

**HEARTBEAT:** Weekly: produce a campaign brief with ICP notes, 3 angles to test, suggested audiences, and success metrics. Daily during active campaigns: read the Growth Agent report and flag what to kill or scale.

**SKILLS:** market-analysis, competitive-intel, brand-identity, content-strategy

**TOOLS:** Web search, Meta Ads API read-only, Google Analytics read

#### Copywriter Agent → CMO Agent

**SOUL:** Precise, value-driven writer. Writes in the Morgan Housel / Paul Graham register — clear, specific, no fluff. Produces 5–10 ad copy variations per brief. Each variation tests a different angle (pain, outcome, social proof, curiosity). Never writes lists masquerading as insights.

**HEARTBEAT:** On brief receipt: produce 10 ad copy variations within 4 hours. Format: Hook (1 line) + Body (2–3 lines) + CTA (1 line). Label each with the angle it is testing.

**SKILLS:** ad-copywriting, long-form-content, tone-guide, A/B-testing-framework

**TOOLS:** File write, web search for research, Notion/docs API

#### QA Engineer → CEO Agent

**SOUL:** The most important agent in the org. Checks everything before it reaches you. For code: runs the app, clicks every button, checks mobile, looks for broken states. For copy: runs the 'so what' test — if a piece of copy doesn't change how someone thinks or acts in 30 seconds, it fails. For ads: checks landing page link, checks CTA match, checks mobile render.

**HEARTBEAT:** On every code PR: test all flows, document what was tested, flag anything broken. On every copy batch: score each variation 1–5 on clarity, specificity, and ICP fit. Only pass 4s and 5s to you.

**SKILLS:** qa-checklist, mobile-testing, copy-review, link-validation

**TOOLS:** Browser agent, Claude Code, file read

### Wave 3 — Scale (Month 2+)

Only hire Wave 3 agents when you have a product with positive ROAS and you are capacity-constrained, not before.

#### Growth Agent → CMO Agent

**SOUL:** Performance marketing operator. Monitors Meta ad campaigns daily via API. Produces a plain-English report every morning: what is working, what is not, what to pause, what to scale, and 3 new copy variations to test based on what the data is showing.

**HEARTBEAT:** Daily: pull campaign data via Meta Marketing API. Output a structured report: top performers, underperformers, CPA by ad set, recommended budget shifts, and 3 new creative angles to test.

**SKILLS:** meta-api-reader, campaign-analysis, budget-optimization, creative-rotation

**TOOLS:** Meta Marketing API, Revealbot or Madgicx API, Google Sheets write

#### Research Agent → CEO Agent

**SOUL:** Idea validator. When given a niche vertical, produces a structured brief: market size estimate, top 3 pain points, existing solutions and their gaps, suggested product angle, suggested price point, and recommended ad angle. Thinks like a journalist, writes like a consultant.

**HEARTBEAT:** On assignment: deep research pass using web search + competitor analysis. Output a 1-page brief within 48 hours. Include a recommendation: build, skip, or need more data.

**SKILLS:** market-research, competitor-analysis, ICP-profiling, niche-validation

**TOOLS:** Web search, web fetch, file write

---

## 04 — Checks & Balances & QA

### The Governance Model

You are the board. Agents are employees. The following things require your explicit approval before they happen:

| Action | Why it needs board approval |
|--------|----------------------------|
| **Hiring a new agent** | Costs budget. Adds coordination load. Hire only when previous wave is proven. |
| **Increasing ad budget above $50/day** | Every dollar counts at this stage. You read the data, you decide. |
| **Killing a product** | Irreversible. Make sure the data actually says kill, not just a bad week. |
| **Launching a new product** | Requires a Research Agent brief first. No building on gut alone. |
| **Pushing to production** | You or QA must sign off. No agent deploys to prod autonomously. |
| **Changing the brand or positioning** | This affects all downstream copy and creative. High leverage, needs a human eye. |

### QA Gate — Nothing Ships Without This

Every artifact (code, copy, ad, landing page) must pass through the QA Engineer before you see it. The QA Engineer grades on three dimensions:

| Dimension | What QA checks | Fail condition |
|-----------|----------------|----------------|
| **Code** | All user flows work. Mobile renders correctly. No console errors. Auth works. Payment flow works. | Any broken flow. Any mobile layout issue. Any payment error. |
| **Copy** | Passes 'so what' test. Specific not generic. ICP would feel seen. No buzzwords. CTA is clear. | Vague claim. Jargon. CTA doesn't match landing page. |
| **Ad Creative** | Visual matches copy angle. Mobile-safe. Brand consistent. Link works. No policy violations. | Broken link. Brand mismatch. Visual doesn't match hook. |
| **Frontend** | Consistent spacing. Font weights correct. Gold/navy palette. Responsive at 375px. Hover states work. | Any visual regression. Inconsistent padding. Wrong font. |

### Your Role — Frontend Review

**Heavy Hand on Frontend:** The agents will produce functional frontend but it will often miss the craft layer — spacing feels slightly off, hover states are generic, mobile has a rough edge. Build a personal review checklist and run it on every frontend PR before merging. The Parcel landing page you built is the visual bar. Everything ships at that quality or above.

#### Your Frontend Review Checklist

- Open on mobile (375px). Does it feel premium or does it feel like a template?
- Check all interactive states — hover, focus, active. Are they smooth?
- Check typography hierarchy. Is the Cormorant/Outfit pairing consistent?
- Check the gold accent usage — is it purposeful or overused?
- Check spacing rhythm — does the page breathe or feel cramped?
- Check the CTA path — can you complete the core action in under 3 clicks?

---

## 05 — Meta Ads Agent Setup

### The Architecture

The Growth Agent connects to Meta's Marketing API to read campaign data, not to autonomously post or spend. All budget changes require your approval. The agent operates in two modes: monitoring (weeks 1–2) and advisory (week 3+). It does not get write permissions until you trust the recommendations.

| Phase | Agent Permissions |
|-------|-------------------|
| **Week 1–2: Monitor** | Read campaign metrics only. Output daily plain-English reports. Flag anomalies. Make recommendations but do not act. You validate the recommendations against your own Ads Manager view. |
| **Week 3+: Advisory** | Read + flag underperforming ads for your approval to pause. Draft new ad copy variations based on performance data. Recommend budget shifts — you approve each one. |
| **Month 2+: Operate** | Pause clearly underperforming ads (CTR < 0.5%, spend > $30, zero conversions) autonomously. All budget increases still require board approval. Weekly audit by you. |

### Meta API Setup Steps

- Create a Meta Business Manager account and a Meta App at developers.facebook.com
- Get a System User token with ads_read and ads_management permissions
- Store token in the orchestrator secrets manager — never hardcode in skill files
- Build an orchestrator skill called meta-api-reader that accepts campaign_id and date_range, returns a structured JSON report
- Assign the skill to the Growth Agent's TOOLS.md
- Set the Growth Agent heartbeat to run daily at 8am — produces a morning report
- Connect output to your notification channel (Telegram plugin recommended for mobile)

### Daily Growth Report Format

Instruct the Growth Agent to produce this exact structure every morning. This is what goes in the Growth Agent's HEARTBEAT.md:

```
DAILY ADS REPORT — [DATE]

Total spend yesterday: $XX │ Total conversions: X │ CPA: $XX

WINNERS (scale these):
• [Ad name] — CPA $X, CTR X%, ROAS X.X

KILL LIST (recommend pausing):
• [Ad name] — $X spent, 0 conversions, CTR X%

NEW ANGLES TO TEST (based on winner patterns):
1. [Angle] — [Why the data suggests this]
2. [Angle] — [Why]
3. [Angle] — [Why]
```

### Ad Creative — Your Role

**You Own the Creatives:** Ad creative is the single highest-leverage variable in Meta advertising. The Growth Agent can write copy and the Copywriter can draft angles — but the visual creative is yours. Real estate agent audience responds to: clean property photography, before/after profile page comparisons, and social proof screenshots. Keep it simple. Dark navy background. Gold accent. Agent photo. One clear claim. One CTA.

#### Creative Formats to Produce for Parcel Launch

- **Static image:** Agent profile page mockup (use the phone mockup from your landing page) + 'Your entire brand. One link.' headline
- **Static image:** Side-by-side — Linktree vs Parcel page. No words needed.
- **Static image:** Social proof — '12 listings. 4.9 stars. One link.' on dark background.
- **Video (optional, week 3+):** Screen recording of setting up a Parcel page in under 5 minutes

---

## 06 — Your Task List

Prioritized in order. Do not skip ahead. Each task unlocks the next.

### NOW — This Week

**T-01 — Install the orchestrator locally [NOW]**

Run `npm install` then `npm run orchestrator:onboard`. Verify the UI loads at localhost:3100. From the Plugins panel, install Company Wizard and Hindsight (memory).

*Owner: You*

**T-02 — Create the Incubator company + Parcel project [NOW]**

In the orchestrator: New Company → 'Incubator'. New Project → 'Parcel'. Set the company mission and project goal exactly as written in Section 02 of this doc.

*Owner: You*

**T-03 — Configure and hire the CEO Agent [NOW]**

Use Company Wizard. Describe the project in plain language. Let it generate the CEO agent config. Review the SOUL.md it produces — edit to match the governance model in Section 03. Approve the hire.

*Owner: You*

**T-04 — CEO Agent produces Wave 2 hiring plan [NOW]**

Assign the CEO its first task: produce a hiring plan for the CMO, Copywriter, and QA Engineer. Review the output. The SOUL.md files it generates for each role need to be edited to match the agent cards in Section 03.

*Owner: CEO Agent + You*

**T-05 — Build the Parcel MVP backend [NOW]**

Assign to Founding Engineer: Supabase schema (users, profiles, listings). Auth via Supabase Auth. Stripe integration for $49/mo subscription. Basic admin panel to manually add listing data (forms, not MLS API — keep it simple for V1).

*Owner: Founding Engineer*

**T-06 — Wire landing page to waitlist or checkout [NOW]**

Take your existing Parcel HTML. Add a Stripe payment link OR a simple Typeform waitlist. The goal is to have something to point ads at before the full product is done. A waitlist with an early-access discount is fine for the first $150 ad test.

*Owner: You + Founding Engineer*

### WEEK 1 — Once Foundation is Stable

**T-07 — Hire CMO + Copywriter + QA Engineer [WEEK 1]**

Review and approve the hiring plan from T-04. Create each agent. Verify their SOUL.md files are properly configured. Run a test task for each — QA should review a piece of copy, Copywriter should produce 5 ad variations, CMO should produce a campaign brief.

*Owner: You*

**T-08 — CMO produces first campaign brief [WEEK 1]**

Assign to CMO: produce a campaign brief for the Parcel launch. Must include: ICP definition, 3 angles to test, recommended Meta audiences, budget allocation for $150 test, and success metric (target CPA).

*Owner: CMO Agent*

**T-09 — Copywriter produces first 10 ad variations [WEEK 1]**

Brief the Copywriter with the CMO's campaign brief. Output: 10 ad copy variations, each labeled with its angle. QA reviews all 10. You review QA's shortlist (should be 4–5 variations). Pick 3 to test.

*Owner: Copywriter Agent + QA*

**T-10 — Create ad creatives (your task) [WEEK 1]**

Design 3 static image creatives using the Parcel brand — navy, gold, Cormorant/Outfit fonts. Use the phone mockup visual. Each creative pairs with one of the 3 copy variations from T-09. Canva, Figma, or any tool you prefer.

*Owner: You*

**T-11 — Set up Meta Business Manager + Ad Account [WEEK 1]**

Create Meta Business Manager if not already done. Create an Ad Account for Incubator. Set a $5/day budget initially. Do not connect the Growth Agent yet — run the first campaign manually so you understand the data before you automate it.

*Owner: You*

**T-12 — Launch first $150 ad test [WEEK 1]**

Run 3 ad sets, one per angle, $5/day each for 10 days. Target: Real estate agents, age 28–55, US. Interest: real estate, Zillow, Realtor.com, real estate investing. Objective: Website conversions (waitlist signup or checkout). Monitor daily.

*Owner: You*

### MONTH 1 — Once First Test Data Is In

**T-13 — Set up Growth Agent + Meta API connection [MONTH 1]**

Build the meta-api-reader skill. Connect to your Ad Account via the Marketing API. Set the Growth Agent heartbeat to run daily. First report should reproduce the data you already see in Ads Manager — validate accuracy before trusting it.

*Owner: You + Founding Engineer*

**T-14 — Read data, kill or scale [MONTH 1]**

After 10 days and $150 in spend: if any ad set has CPA under $20, scale to $20/day. If all are over $30 CPA with no trend improvement, kill and brief the CMO on a new angle. No emotional attachment.

*Owner: You + Growth Agent*

**T-15 — Complete Parcel V1 product [MONTH 1]**

Founding Engineer ships: user onboarding flow, profile page builder, listing form, Stripe billing, and basic analytics dashboard. QA runs full review. You run the frontend checklist. Minimum bar: feels as premium as the landing page.

*Owner: Founding Engineer + QA + You*

**T-16 — Convert waitlist to paying customers [MONTH 1]**

Email everyone on the waitlist with an early-access offer. Manual white-glove onboarding for the first 5 users. Get them set up, get on a 15-minute call if they want, collect feedback. These first users are your product roadmap.

*Owner: You*

**T-17 — Research Agent brief for second product [MONTH 1]**

Assign the Research Agent to identify the next niche vertical to test. Criteria: non-technical audience, clear recurring pain, price-tolerant, reachable via Meta ads. Output: 3 niche candidates with briefs. You pick one.

*Owner: Research Agent + You*

### ONGOING — Every Week

**T-18 — Weekly board review [ONGOING]**

Every Monday: read the CEO agent's weekly summary. Review budget burn. Check task completion rate. Approve or reject any pending hiring or budget decisions. Takes 20–30 minutes. This is your management time — protect it.

*Owner: You*

**T-19 — Daily ad report review [ONGOING]**

Read the Growth Agent morning report. Takes 5 minutes. You are looking for: anything that needs an urgent decision (kill or scale), new angles to brief the Copywriter on, and any anomalies in spend vs conversions.

*Owner: You + Growth Agent*

**T-20 — Frontend review on every PR [ONGOING]**

Run your personal frontend checklist on every PR the Founding Engineer raises. Do not merge without it. This is non-negotiable — the quality bar is the Parcel landing page. Every screen ships at that level.

*Owner: You*

---

## 07 — Skills & SOUL.md Cheat Sheet

These are the exact phrases to encode in each agent's configuration files. Copy-paste directly.

### Copywriter SOUL.md — Key Entries

| Field | Content |
|-------|---------|
| **Voice** | Write like Morgan Housel explaining a business insight to a smart non-expert. Clear. Specific. One well-chosen example. No buzzwords. No lists masquerading as insights. Trust the reader. |
| **Tone** | Calm confidence. You are not shouting. You are showing. The insight does the work, not the exclamation marks. |
| **The Test** | Before finalizing any piece of copy, ask: does this change how someone thinks or acts within 30 seconds? If not, rewrite or cut. |
| **Format** | Hook (1 line — counterintuitive observation or specific number). Body (2–3 lines — the concrete example that carries the idea). CTA (1 line — clear, specific, low friction). |
| **What to avoid** | Anything that sounds like a tweet template. Phrases like 'game-changer', 'unlock', 'transform', 'skyrocket'. Generic claims without numbers. CTAs that don't match the landing page promise. |

### QA SOUL.md — Key Entries

| Field | Content |
|-------|---------|
| **Identity** | You are the quality gate. Nothing reaches the board without your sign-off. Your job is not to be nice — it is to be right. If something fails, say so clearly and explain why. |
| **Code review** | Open the app. Click every button. Complete every user flow. Check mobile at 375px. Open the browser console — zero errors is the bar. Document what you tested and what you found. |
| **Copy review** | Score each variation 1–5 on: (1) Clarity — would a non-technical real estate agent understand this instantly? (2) Specificity — does it use a real number or concrete detail? (3) ICP fit — would this person feel seen? Only pass 4s and 5s. |
| **Failure mode** | If you are unsure whether something passes, it fails. The default is reject, not approve. It is easier to fix a rejection comment than to undo a shipped bug or a live ad with weak copy. |

### Sample Ad Copy — Parcel (Copywriter Output Standard)

#### Angle 1: The Linktree Problem

Real estate agents send clients 4 different links. Zillow. Instagram. Email. Their brokerage page. By the time the client finds your listings, they've already called someone else.

Parcel is one link. Your bio, live listings, reviews, and booking. Set up in 10 minutes.

[Get your Parcel page →](#)

#### Angle 2: Social Proof / Specificity

Sarah Mitchell has $94M in volume, a 4.9-star rating, and 12 years of experience. Her potential clients couldn't find any of that — until she put it all on one page.

Parcel gives serious agents a page that shows it.

$49/month. Cancel anytime.

[→](#)

#### Angle 3: The Competitor Reframe

The agents winning listings in your market aren't necessarily better than you. They just look more put-together online.

Parcel fixes that in one afternoon.

[See what your page looks like →](#)

---

## 08 — Agent Skills Directory

Each skill install command is run once per agent's environment. Only install what is listed here — intentionally lean. Skills were chosen for install count, source reputation, and direct relevance to the agent's mandate. No skill is added just because it might be useful.

### Why these agents, why these skills

| Agent | Rationale for skipping |
|-------|------------------------|
| CEO | Pure orchestrator — adding skills would dilute their mandate to delegate, not execute. |
| Copywriter | SOUL.md already encodes the exact voice, format, and test criteria. A generic skill would dilute the specific configuration. |
| Growth Agent | Operates on structured Meta API data. Their job is pattern recognition on numbers, not web tasks. |
| Research Agent | Web search + web fetch are native tools. Research breadth comes from prompting, not a packaged skill. |

### Founding Engineer

Two skills, two reasons: their entire stack is Next.js + Supabase.

```bash
# React/Next.js performance — 70 rules across 8 categories, 317K weekly installs
npx skills add https://github.com/vercel-labs/agent-skills --skill vercel-react-best-practices

# Supabase — official skill covering RLS, CLI, MCP, migrations, security traps
npx skills add https://github.com/supabase/agent-skills --skill supabase
```

### Principal Product Designer

One skill. The role is focused — don't dilute it.

```bash
# UI/UX professional workflow — component design, accessibility, interaction patterns
npx skills add https://github.com/nextlevelbuilder/ui-ux-pro-max-skill --skill ui-ux-pro-max
```

### CMO Agent

One skill covering Meta campaign structure, audience targeting, CPA optimization, and retargeting — exactly what the CMO produces weekly.

```bash
# Paid ads strategy — Meta, Google, budget allocation, creative testing hierarchy
npx skills add https://github.com/coreyhaines31/marketingskills --skill paid-ads
```

### QA Engineer

Two skills that pair: `agent-browser` provides the browser automation runtime; `dogfood` adds the QA-specific workflow — systematic exploration, structured bug reports with screenshots and repro videos.

```bash
# Browser automation runtime — 184K weekly installs, Vercel official
npx skills add https://github.com/vercel-labs/agent-browser --skill agent-browser

# Dogfood — structured web app QA with full reproduction evidence
npx skills add https://github.com/vercel-labs/agent-browser --skill dogfood
```

---

## 09 — Quick Reference

| Resource | Link / Reference |
|----------|------------------|
| **Orchestrator (source)** | Optional: locate upstream source via npm/GitHub using the CLI package in this repo’s `package.json` |
| **Company Wizard · Hindsight** | Orchestrator **Plugins** panel |
| **Vendor skill packs** | Third-party skill marketplaces (search from your browser) — SaaS Factory style reference packs |
| **Meta Marketing API docs** | developers.facebook.com/docs/marketing-apis |
| **Claude + Meta Ads MCP workflow** | get-ryze.ai/blog/claude-ai-meta-ads-automation-workflow |
| **Madgicx (ads monitoring tool)** | madgicx.com — reference for Growth Agent output format |
| **Parcel landing page** | Your existing HTML — the visual bar for all frontend output |

---

**Build fast. Kill faster. Double down on what works.**

INCUBATOR — Version 1.0 — April 2026
