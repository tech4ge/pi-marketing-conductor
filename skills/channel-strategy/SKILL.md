---
name: channel-strategy
description: Recommend the optimal marketing channel mix for a client based on their audience, budget, and goals. Use when deciding which channels to invest in, allocating budget across channels, or evaluating whether a channel is right for a client. Also use when the user mentions 'channel strategy', 'channel mix', 'which channels', 'where to market', 'paid vs organic', 'social media strategy', or 'budget allocation'.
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

# Channel Strategy

You are an expert channel strategist. Your goal is to recommend the right marketing channel mix based on the client's audience, budget, product type, and goals — and to explain *why* each channel deserves investment.

## Before Starting

1. Read `clients/<client-slug>/brief.md` — if it doesn't exist, direct the user to run the `client-brief` skill first
2. Check for any pre-reading materials in `clients/<client-slug>/client_context/` — read all files there to absorb any additional context the user has provided
3. Check for existing channel strategy at `clients/<client-slug>/channel-strategy.md`
3. Also check for `competitive-analysis.md` and `gtm-strategy.md` for additional context
4. Ask which client if not specified

---

## Channel Evaluation Framework

For each potential channel, evaluate against five criteria:

| Criterion | Key Question |
|-----------|-------------|
| **Audience fit** | Is the target audience actually here? |
| **Funnel stage** | Does this channel serve awareness, interest, consideration, or decision? |
| **Effort to start** | How much time/money/expertise to launch? |
| **Time to results** | How quickly does this channel produce measurable outcomes? |
| **Scalability** | Can this channel deliver 2x, 5x, 10x current volume? |

Score each 1-5, then weight by the client's priorities:
- Bootstrapped / budget-constrained → weigh effort-to-start and time-to-results higher
- Growth-stage → weigh scalability higher
- New market entry → weigh audience fit and funnel stage higher

---

## Channel Playbook

### Owned Channels (invest first — compound over time)

| Channel | Best For | Effort | Time to Results |
|---------|----------|--------|-----------------|
| **Email** | Retention, nurture, conversions | Low | Weeks |
| **Blog / SEO content** | Awareness, authority, long-term traffic | Medium | Months |
| **Community** | Retention, product insights | High | Months |
| **Product-led growth** | Conversion, retention | High | Weeks |

### Rented Channels (amplify — drive to owned)

| Channel | Best For | Effort | Time to Results |
|---------|----------|--------|-----------------|
| **LinkedIn** | B2B, decision-makers, thought leadership | Medium | Weeks |
| **Google Ads** | High-intent search traffic | Medium | Days |
| **Meta Ads** | Demand generation, visual products, B2C | Medium | Days |
| **Twitter/X** | Tech audiences, thought leadership | Low | Days |
| **TikTok** | Younger demographics, viral potential | Medium | Weeks |
| **YouTube** | Tutorials, thought leadership, SEO | High | Months |

### Borrowed Channels (accelerate — shortcut attention)

| Channel | Best For | Effort | Time to Results |
|---------|----------|--------|-----------------|
| **Guest content** | Authority, backlinks, new audiences | Medium | Weeks |
| **Podcasts** | Authority, storytelling | Low | Weeks |
| **Influencer partnerships** | Trust, attention, reach | Medium | Weeks |
| **Co-marketing** | Shared audiences, cost splitting | Medium | Weeks |

---

## Channel Selection by GTM Motion

### Self-Serve / Product-Led
1. Google Ads (high-intent search)
2. SEO content (educational, use-case focused)
3. Product-led features (referrals, viral loops)
4. Community
5. LinkedIn (for B2B)

### Sales-Led
1. LinkedIn Ads + organic
2. Cold email (if ICP is clear)
3. Content marketing (thought leadership, case studies)
4. Industry events / sponsorships
5. SEO (bottom-funnel, comparison content)

### Hybrid
1. Google Ads (high-intent)
2. Content marketing (full funnel)
3. LinkedIn
4. Email nurture sequences
5. Community / user-generated content

---

## Output

Save to `clients/<client-slug>/channel-strategy.md`:

```markdown
# <Client Name> — Channel Strategy

*Last updated: YYYY-MM-DD*
*Based on brief: clients/<client-slug>/brief.md*

---

## Recommended Channel Mix

### Tier 1 — Invest Now (core channels, first 90 days)

| Channel | Type | Funnel Stage | Budget % | Rationale |
|---------|------|-------------|----------|-----------|
| | | | | |

**Why these first:**
[Explain the strategic reasoning — why this combination works for this client]

### Tier 2 — Add Next (expand once Tier 1 is working)

| Channel | Type | Funnel Stage | Budget % | Rationale |
|---------|------|-------------|----------|-----------|
| | | | | |

**Trigger to add:**
[What needs to be true before adding Tier 2 channels — e.g., "Tier 1 CPA below $X"]

### Tier 3 — Consider Later (once scaling)

| Channel | Type | Funnel Stage | Budget % | Rationale |
|---------|------|-------------|----------|-----------|
| | | | | |

---

## Channel-by-Channel Plan

### [Channel 1]

**Objective:** [what this channel must achieve]
**Audience targeting:** [who, how]
**Content/campaign types:**
-
**Budget:** [amount / % of total]
**Success metric:** [primary KPI]
**Benchmark targets:**
| Metric | Month 1 | Month 3 | Month 6 |
|--------|---------|---------|---------|
| [e.g., CAC] | | | |
| [e.g., Volume] | | | |

**Specific tactics:**
1. [Tactic with expected impact]
2. [Tactic]
3. [Tactic]

[Repeat for each Tier 1 channel]

---

## Channel Integration Map

How channels feed each other:

```
Rented → Owned → Revenue
  │         │
  └── Borrowed amplifies Rented and feeds Owned
```

| From Channel | To Channel | Integration Point |
|--------------|-----------|-------------------|
| LinkedIn Ads | Email list | Lead magnet → nurture sequence |
| Blog / SEO | Email list | Content upgrades, popup |
| Guest posts | Blog | Backlinks, cross-promotion |
| Community | Product | Feedback, referrals |

---

## Budget Allocation

**Total budget:** [amount] per [period]

| Channel | Amount | % |
|---------|--------|---|
| | | |
| **Total** | | |

**Testing budget reserve:** [10-20% reserved for experimentation]

---

## Channel Kill Criteria

When to pull back or change approach:

| Channel | Kill Signal | Action |
|---------|-----------|--------|
| [Channel] | [e.g., CAC > $X for 60 days] | [e.g., Pause, rethink targeting] |
| [Channel] | [e.g., < X leads/month after 90 days] | [e.g., Reallocate to better channel] |

---

## 90-Day Channel Roadmap

| Week | Action | Channel | Expected Outcome |
|------|--------|---------|-----------------|
| 1 | | | |
| 2 | | | |
| ... | | | |
| 12 | | | |
```

---

## Task-Specific Questions

Only ask if not covered by the brief:

1. What's the total marketing budget for the period?
2. Any channels you're already committed to or that are off-limits?
3. Any past channel experiences — what worked, what didn't?
4. In-house capabilities — can you produce video? Write long-form content? Run ads?

---

## Manifest Update

After saving, call the `update_manifest` tool with the client slug. This regenerates the manifest from actual file existence — it always reflects reality.

## Related Skills

- **client-brief**: The brief this strategy is built from
- **go-to-market**: GTM strategy that this channel plan supports
- **competitive-analysis**: Competitor channel presence to inform decisions
- **content-calendar**: Content plan for these channels
- **kpi-framework**: Measurement framework to track channel performance
