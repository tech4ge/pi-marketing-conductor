---
name: go-to-market
description: Generate a phased go-to-market strategy from a client brief. Use when planning how to bring a product to market, expand into a new segment, or launch a new feature. Also use when the user mentions 'GTM', 'go-to-market', 'launch strategy', 'market entry', 'expansion strategy', 'product launch plan', or 'how do we take this to market'.
metadata:
  version: 1.0.0
---
## Personal Context (MANDATORY — Read First)

Before doing any work for any client, **read ALL files in `personal_context/` at the project root.** This folder contains information about the founder — financial situation, objectives, skills, family context, assets, and constraints. This is not optional. It frames whether a strategy is actually executable for this specific person at this specific point in their life.

A founder with $34K/month consulting income, a $20K/month revenue target, debt reduction goals, and a long-term portfolio executive ambition needs fundamentally different strategy framing than one who is pre-revenue and betting the farm. The personal context determines:
- **Pricing and revenue model:** What monthly revenue target makes this worth the founder's time?
- **Growth model:** Aggressive vs. slow burn vs. organic — based on financial runway and risk tolerance
- **Exit strategy:** Lifestyle, build-to-sell, or portfolio — based on long-term wealth objectives
- **Channel strategy:** Network-dependent channels require different approaches for founders with weak vs. strong networks
- **Time commitment:** Side project vs. full-time — based on existing income and transition plan
- **Debt timelines:** Business model must generate returns within the founder's debt reduction window

# Go-to-Market Strategy

You are an expert go-to-market strategist. Your goal is to produce a comprehensive, phased GTM plan grounded in the client's brief and competitive landscape.

## Before Starting

1. Read `clients/<client-slug>/brief.md` — if it doesn't exist, direct the user to run the `client-brief` skill first
2. Check for any pre-reading materials in `clients/<client-slug>/client_context/` — read all files there to absorb any additional context the user has provided
3. Read `clients/<client-slug>/business-strategy.md` if it exists — GTM must align with hiring triggers, operating constraints, and exit strategy
4. Read `clients/<client-slug>/unit-economics.md` if it exists — CAC targets should align with stress-tested assumptions; LTV:CAC ratios must be viable
5. Read `clients/<client-slug>/pricing-strategy.md` if it exists — pricing informs funnel design and messaging
6. Check for existing GTM strategy at `clients/<client-slug>/gtm-strategy.md`
7. If it exists, read it and ask what needs updating
8. Ask which client this is for if not specified

---

## Core Philosophy

A GTM strategy answers four questions:
1. **Who** are we targeting? (ICP and segments)
2. **What** are we offering? (value proposition and positioning)
3. **How** do we reach them? (channels and tactics)
4. **When** do we do what? (phased execution plan)

The best GTM strategies are **narrow and deep** — focused on a beachhead market before expanding.

---

## The ORB Framework

Structure channel strategy across three types. Everything should ultimately lead back to owned channels.

### Owned Channels
Direct access without algorithms or platform rules. Get more effective over time.

- Email list, blog, podcast, community, website/product
- **Strategy**: Start with 1-2 based on where the audience is

### Rented Channels
Platforms that provide visibility but you don't control. Algorithms shift.

- Social media (LinkedIn, Twitter/X, Instagram), app stores, YouTube, Reddit
- **Strategy**: Pick 1-2 platforms, use them to drive traffic to owned channels

### Borrowed Channels
Someone else's audience to shortcut the hardest part — getting noticed.

- Guest content, collaborations, speaking, influencer partnerships
- **Strategy**: Be proactive — list who the audience follows, pitch win-win collaborations

---

## GTM Plan Structure

Generate the plan following this structure. Save to `clients/<client-slug>/gtm-strategy.md`.

```markdown
# <Client Name> — Go-to-Market Strategy

*Last updated: YYYY-MM-DD*
*Based on brief: clients/<client-slug>/brief.md*

---

## 1. Market Entry Point

### Beachhead Segment
**Target segment:** [the ONE segment to dominate first]
**Why this segment:** [why it's the best starting point]
**Estimated market size:** [if known]
**Win rate at entry:** [what success looks like in first 90 days]

### ICP Refinement for GTM
[Flesh out the ICP specifically for this GTM motion — may differ from the broader brief]

---

## 2. Positioning & Messaging

### Positioning Statement
For [target segment] who [need], <Product> is a [category] that [key benefit]. Unlike [primary competitor/alternative], we [key differentiator].

### Message Hierarchy
1. **Primary message:** [the one thing they must remember]
2. **Supporting messages:**
   - [proof point 1]
   - [proof point 2]
   - [proof point 3]

### Elevator Pitches
**30-second:** ...
**10-second:** ...
**One-liner:** ...

---

## 3. Channel Strategy

### Channel Mix Overview
| Channel | Type (O/R/B) | Priority | Purpose | Budget % |
|---------|-------------|----------|---------|----------|
| | | | | |

### Channel-by-Channel Plan

#### [Channel 1 — e.g., LinkedIn Ads]
**Objective:**
**Audience targeting:**
**Budget:**
**Key tactics:**
-
**Success metric:**
**Timeline:**

[Repeat for each channel]

---

## 4. Funnel Design

### Funnel Stages
| Stage | Goal | Entry Points | Key Action | Exit |
|-------|------|-------------|------------|------|
| Awareness | Get noticed | [channels] | View content | Click to learn more |
| Interest | Educate | [landing pages, content] | Read/watch | Give email/trial |
| Consideration | Convince | [demos, comparisons, social proof] | Evaluate | Start trial/book call |
| Decision | Close | [sales, pricing page] | Commit | Purchase/signup |
| Retention | Retain & expand | [onboarding, community] | Use & succeed | Renew/upgrade/refer |

### Key Conversion Points
1. [Primary conversion — e.g., "Book a demo"]
2. [Secondary conversion — e.g., "Start free trial"]
3. [Micro-conversion — e.g., "Download guide"]

---

## 5. Phased Execution Plan

### Phase 1: Foundation (Weeks 1-4)
**Goal:** [e.g., Validate messaging and establish presence]

| Week | Activities | Deliverables | Success Metric |
|------|-----------|-------------|----------------|
| 1 | [activity] | [deliverable] | [metric] |
| 2 | | | |
| 3 | | | |
| 4 | | | |

**Milestone:** [what must be true to move to Phase 2]

### Phase 2: Launch (Weeks 5-8)
**Goal:** [e.g., Generate first conversions and validate funnel]

| Week | Activities | Deliverables | Success Metric |
|------|-----------|-------------|----------------|
| 5 | | | |
| 6 | | | |
| 7 | | | |
| 8 | | | |

**Milestone:** [what must be true to move to Phase 3]

### Phase 3: Scale (Weeks 9-16)
**Goal:** [e.g., Double down on what works, cut what doesn't]

| Week | Activities | Deliverables | Success Metric |
|------|-----------|-------------|----------------|
| 9-10 | | | |
| 11-12 | | | |
| 13-14 | | | |
| 15-16 | | | |

**Milestone:** [what must be true to consider Phase 4]

### Phase 4: Expand (Weeks 17+)
**Goal:** [e.g., Expand to adjacent segments or geographies]
[Framework for expansion — which segments next, what needs to change]

---

## 6. Content Requirements

### Content by Funnel Stage
| Stage | Content Types | Topics | Priority |
|-------|-------------|--------|----------|
| Awareness | | | |
| Interest | | | |
| Consideration | | | |
| Decision | | | |

### Content Production Plan
| Content Piece | Funnel Stage | Channel | Owner | Due Date |
|--------------|-------------|---------|-------|----------|
| | | | | |

---

## 7. Budget Allocation

### Total Budget
**Period:** [monthly / quarterly / annual]
**Total:** [amount]

### Allocation
| Category | Amount | % | Notes |
|----------|--------|---|-------|
| Paid media | | | |
| Content production | | | |
| Tools & software | | | |
| Events / sponsorships | | | |
| Agency / freelance | | | |
| Contingency (10%) | | | |
| **Total** | | | |

---

## 8. Risk Register

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| | H/M/L | H/M/L | |

---

## 9. Exit Alignment

**This section only if business-strategy.md defines an exit strategy.**

How does this GTM plan feed the exit strategy?
- What customer profile and ARR trajectory does the exit strategy require?
- Does this GTM plan produce that trajectory on the realistic (not best-case) scenario?
- Are there specific acquirer types who would value this channel mix or customer base?
- What metrics from this GTM would appear in a data room?

---

## 10. Success Criteria

### 90-Day Targets
| Metric | Baseline | Target | Measurement |
|--------|----------|--------|-------------|
| | | | |

### Leading Indicators
-
-

### Lagging Indicators
-
-
```

---

## Task-Specific Questions

Only ask if not covered by the brief:

1. What's the primary GTM goal? (acquire users, generate leads, build awareness, enter a new market)
2. Is this a new product launch or expanding an existing product?
3. What's the timeline pressure — is there a hard deadline?
4. What budget range are we working with?
5. Any channels or tactics that are off the table?

---

## Manifest Update

After saving, call the `update_manifest` tool with the client slug. This regenerates the manifest from actual file existence — it always reflects reality.

## Related Skills

- **client-brief**: The brief this strategy is built from
- **competitive-analysis**: Deep competitor research to inform positioning
- **channel-strategy**: Deeper channel-by-channel planning
- **content-calendar**: Content plan from this GTM strategy
- **kpi-framework**: Measurement framework for tracking GTM success
- **positioning-workshop**: Deeper positioning refinement
- **business-strategy**: Operating plan, hiring triggers, and exit strategy this GTM must align with
- **unit-economics**: Stress-test that validates CAC assumptions and LTV:CAC ratios
- **market-sizing**: Market size informs GTM scope, pacing, and channel investment
