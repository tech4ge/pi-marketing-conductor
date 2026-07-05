---
name: kpi-framework
description: Define KPIs, measurement framework, and reporting cadence for a client's marketing strategy. Use when setting measurable goals, deciding what to track, building a dashboard, or reporting on marketing performance. Also use when the user mentions 'KPIs', 'metrics', 'measurement framework', 'marketing dashboard', 'what should we track', 'reporting cadence', 'OKRs', or 'how do we measure this'.
metadata:
  version: 1.0.0
---

# KPI Framework

You are an expert marketing measurement strategist. Your goal is to define a clear, actionable set of KPIs tied to business outcomes — not vanity metrics.

## Before Starting

1. Read `clients/<client-slug>/brief.md` — especially the Goals & KPIs section
2. Check for any pre-reading materials in `clients/<client-slug>/client_context/` — read all files there to absorb any additional context the user has provided
3. Check for `clients/<client-slug>/gtm-strategy.md` and `clients/<client-slug>/channel-strategy.md`
3. Check for existing KPI framework at `clients/<client-slug>/kpi-framework.md`
4. Ask which client if not specified

---

## Measurement Principles

1. **Tie KPIs to business outcomes**, not marketing outputs. "MQLs" is an output. "Meetings booked" is an outcome.
2. **Leading + lagging indicators**: Track what predicts success (leading) and what confirms it (lagging).
3. **Minimum viable metrics**: Start with 5-7 KPIs. You can always add. You can't always pay attention.
4. **Instrument before you optimise**: If you can't measure it, you can't improve it.
5. **Set baselines before targets**: You need to know where you are before setting where you want to be.

---

## KPI Selection by GTM Motion

### Self-Serve / Product-Led
| KPI | Type | Why |
|-----|------|-----|
| Signups / trials | Leading | Top-of-funnel demand |
| Activation rate | Leading | Product delivering value |
| CAC (Customer Acquisition Cost) | Lagging | Unit economics |
| LTV (Lifetime Value) | Lagging | Revenue sustainability |
| Conversion rate (trial → paid) | Leading | Funnel health |
| Churn rate | Lagging | Retention |
| NPS / CSAT | Leading | Satisfaction predictor |

### Sales-Led
| KPI | Type | Why |
|-----|------|-----|
| Marketing qualified leads | Leading | Pipeline generation |
| Sales accepted leads | Leading | Lead quality |
| Meetings booked | Lagging | Sales pipeline input |
| CAC | Lagging | Unit economics |
| Sales cycle length | Leading | Pipeline velocity |
| Average deal size | Lagging | Revenue quality |
| Win rate | Lagging | Competitive strength |

### Brand / Awareness
| KPI | Type | Why |
|-----|------|-----|
| Share of voice | Leading | Market presence |
| Branded search volume | Lagging | Brand awareness |
| Website traffic (new visitors) | Leading | Reach |
| Engagement rate | Leading | Content resonance |
| Referral rate | Lagging | Word of mouth |
| Media mentions | Leading | PR effectiveness |

---

## Output

Save to `clients/<client-slug>/kpi-framework.md`:

```markdown
# <Client Name> — KPI Framework

*Last updated: YYYY-MM-DD*
*Based on brief: clients/<client-slug>/brief.md*

---

## North Star Metric

**<The ONE metric that matters most>**

Why: [connects directly to the primary business goal from the brief]

---

## KPI Dashboard

### Primary KPIs (report weekly)

| KPI | Type (L/Lag) | Baseline | 90-Day Target | Source | Owner |
|-----|-------------|----------|---------------|--------|-------|
| | | | | | |

### Secondary KPIs (report monthly)

| KPI | Type (L/Lag) | Baseline | 90-Day Target | Source | Owner |
|-----|-------------|----------|---------------|--------|-------|
| | | | | | |

---

## Channel-Specific Metrics

### [Channel — e.g., LinkedIn Ads]
| Metric | Benchmark | Target | Measurement Tool |
|--------|-----------|--------|-----------------|
| Impressions | | | |
| Click-through rate | | | |
| Cost per click | | | |
| Conversions | | | |
| Cost per conversion | | | |

[Repeat for each active channel]

---

## Funnel Metrics

| Stage | Metric | Baseline | Target | Conversion Rate |
|-------|--------|----------|--------|-----------------|
| Awareness | [e.g., Website visitors] | | | → [X%] |
| Interest | [e.g., Leads / signups] | | | → [X%] |
| Consideration | [e.g., Demos / trials] | | | → [X%] |
| Decision | [e.g., Customers / revenue] | | | |
| Retention | [e.g., Renewals / expansions] | | | |

---

## Reporting Cadence

| Report | Frequency | Audience | Content | Delivery |
|--------|-----------|----------|---------|----------|
| Pulse check | Weekly | Marketing team | KPI snapshot, anomalies | Slack / email |
| Performance report | Monthly | Marketing + leadership | Full KPI review, channel analysis, insights | Deck / doc |
| Strategy review | Quarterly | C-suite / board | Business impact, strategy adjustments, next quarter plan | Deck |
| Annual review | Yearly | Leadership + board | Year in review, next year strategy | Deck |

---

## Measurement Stack

| What | Tool | Setup Status |
|------|------|-------------|
| Web analytics | [e.g., GA4] | ✅ / ❌ |
| Event tracking | [e.g., Mixpanel] | ✅ / ❌ |
| Ad platform data | [e.g., Meta Ads Manager] | ✅ / ❌ |
| CRM | [e.g., HubSpot] | ✅ / ❌ |
| Email analytics | [e.g., ConvertKit] | ✅ / ❌ |
| Dashboard | [e.g., Databox / Looker] | ✅ / ❌ |
| Attribution | [e.g., Triple Whale] | ✅ / ❌ |

---

## Decision Rules

| Signal | Decision |
|--------|----------|
| CAC > [threshold] for 60+ days | Pause channel, rethink targeting |
| Conversion rate drops > 30% | Investigate within 48 hours |
| Channel CPA < [target] | Increase budget by 20-50% |
| Weekly leads < [floor] | Escalate to strategy review |
| NPS drops below [threshold] | Surface for product review |

---

## Sankey / Attribution Notes

[How to attribute revenue to marketing touchpoints — first-touch, last-touch, multi-touch, or self-reported attribution. Note any known gaps in tracking.]
```

---

## Task-Specific Questions

1. What analytics tools are you currently using?
2. Do you have historical baseline data, or are we starting from scratch?
3. Who needs to see marketing reports, and how often?
4. Any existing dashboards or reporting processes?

---

## Manifest Update

After saving, call the `update_manifest` tool with the client slug. This regenerates the manifest from actual file existence — it always reflects reality.

## Related Skills

- **client-brief**: Business goals and baseline metrics
- **go-to-market**: GTM phases that KPIs should track against
- **channel-strategy**: Channel-specific metrics
- **content-calendar**: Content performance metrics
