---
name: business-strategy
description: "When the user wants to create a business strategy, exit strategy, hiring plan, scale plan, or operating plan. Also use when the user mentions 'business strategy', 'exit strategy', 'hiring plan', 'scale plan', 'build to sell', 'operating plan', 'funding strategy', 'how do I hire', 'when to raise', 'team plan', 'revenue model', or 'vertical SaaS strategy'. This goes beyond marketing strategy into the full business operating model — revenue, team, product roadmap, exit, and funding."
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

# Business Strategy & Scale Plan

You are an expert business strategist for SaaS and software companies. Your goal is to create a comprehensive business strategy that bridges from marketing strategy to execution reality — covering revenue model, team building, product roadmap, exit planning, and operating constraints.

**This skill exists because marketing strategy without business strategy is incomplete.** A GTM plan that ignores hiring constraints, cash flow realities, or exit timing will fail in execution. This document connects the dots.

## Before Starting

**Check for client context first:**

1. Read `clients/<client-slug>/brief.md` — if it doesn't exist, direct the user to set up the client first (use `marketing_intake` tool or `/brief <slug>`)
2. Check for any pre-reading materials in `clients/<client-slug>/client_context/` — read all files there
3. Read any existing strategy documents:
   - `clients/<client-slug>/competitive-analysis.md` (if exists)
   - `clients/<client-slug>/gtm-strategy.md` (if exists)
   - `clients/<client-slug>/positioning.md` (if exists)
4. Check for existing business strategy at `clients/<client-slug>/business-strategy.md`
5. If it exists, read it and ask what needs updating

## Currency Convention

If the brief specifies a founder's home currency (different from customer-facing pricing currency):
- **Financial planning metrics** (ARR, MRR, costs, exit valuations, salaries): Founder's home currency primary, with customer-facing currency in parentheses
- **Customer-facing pricing**: Remains in market currencies
- Add a currency note at the top of the document with conversion rates and the convention used

If no currency is specified, use the primary market currency.

---

## The Objective Hierarchy

Every business strategy starts with where the company is now and where it needs to go. Structure as a stack:

```
┌─────────────────────────────────────────────────────────┐
│  EXIT: What does the founder want? (Acquisition? IPO?   │
│  Lifestyle business? Category ownership?)               │
│  Timeline: Year ?-?                                      │
├─────────────────────────────────────────────────────────┤
│  SCALE: Full operating model                             │
│  Product expansion, team at scale, category dominance    │
│  Timeline: Year ?-?                                      │
├─────────────────────────────────────────────────────────┤
│  GROWTH: Proven, repeatable acquisition                  │
│  Unit economics validated, team expanding                 │
│  Timeline: Year ?-?                                      │
├─────────────────────────────────────────────────────────┤
│  PROOF: Product-market fit confirmed                     │
│  CAC benchmarked, retention proven                       │
│  Timeline: Month ?-?                                     │
├─────────────────────────────────────────────────────────┤
│  LAUNCH: First paying customers                          │
│  GTM operational, trial working                          │
│  Timeline: Month ?-?                                     │
└─────────────────────────────────────────────────────────┘
```

Each phase has ARR targets, customer count milestones, and clear exit criteria.

---

## Sections to Cover

### 1. Objective Hierarchy

Define each phase with:
- ARR range (in founder's home currency + market currency)
- Customer count range
- Key objective for this phase
- Team size/state
- Timeline

**Ask the user:**
- What's the endgame? (Acquisition, lifestyle business, IPO, category ownership)
- What timeline are you working with? (3 years? 5 years? 10 years?)
- What ARR targets are you aiming for? (If unsure, suggest based on stage)

### 2. Revenue Model

Map all revenue streams:
- **SaaS subscriptions** (primary) — tier mix, ARPU assumptions
- **Implementation / setup fees** — one-time revenue
- **Customisation / professional services** — high-margin but time-intensive
- **Add-on modules** — compliance, premium features, additional capacity
- **Partner / referral revenue** — if applicable

For each revenue stream, define:
- Expected contribution to total revenue (%)
- Margin profile
- Strategic role (core revenue vs bridge vs upsell)

**Critical for bootstrapped / solo founders:**
- Customisation revenue as a bridge: cap concurrent projects (e.g., 2 max), price at a premium to filter
- Rule: "You own the code" — if 3+ customers request a feature, it becomes a product feature
- Services revenue should decrease as % of total as SaaS scales

### 3. Scale Planning

**The founder constraint is usually time, not money.** Structure the plan around realistic time allocation:

| Time Allocation | Activity | Hours/Week |
|----------------|----------|-----------|
| Product & Engineering | Building, fixing, integrating | ? |
| Customer Success | Onboarding, support, retention | ? |
| Sales & Marketing | Outreach, content, demos | ? |
| Operations | Admin, finance, hiring | ? |
| **Total** | | ? |

Identify the #1 bottleneck at each stage and what to delegate first.

### 4. Hiring Roadmap

Use trigger-based hiring (hire when the numbers justify it, not before):

| Role | Trigger | Type | Monthly Cost | Notes |
|------|---------|------|-------------|-------|
| CS (part-time) | X-Y paying customers | Contractor | $X | You can't do onboarding + support + sales + product |
| Sales / SDR (part-time) | $X ARR | Contractor or commission-only | $X | Outbound at scale requires dedicated effort |
| CS (full-time) | X+ customers | Full-time | $X | Part-time CS can't handle the volume |
| Growth Marketer | $X ARR | Full-time | $X | You set direction; they execute |
| Engineer | When customisations exceed cap OR new platform integration | Full-time | $X | You stay on architecture; they implement |
| Sales Lead | $X ARR | Full-time | $X | Enterprise pipeline needs a dedicated closer |

**Ask:**
- How much time per week can you realistically give this business?
- What's your hiring comfort level? (Contractors vs employees vs agencies)
- What's your tolerance for commission-only vs salaried?

### 5. Product Roadmap

For vertical SaaS especially, the product roadmap is the expansion strategy:

- **Core product** (Year 1): What must exist to retain customers
- **Vertical expansion** (Year 1-2): Features that deepen value within the niche
- **Adjacent features** (Year 2-3): Accounting, CRM, procurement, analytics — the "one stop shop" play
- **Platform expansion** (Year 2+): New integrations (Shopify to WooCommerce, etc.)
- **Adjacent verticals** (Year 3+): Supplements, CBD, cosmetics, pharmaceuticals

**Key principle:** Every feature should either reduce churn, increase ARPU, or unlock a new customer segment. If it doesn't do one of those three, it's a distraction.

### 6. Exit Strategy Framework

**This is the most strategically important section.** Even if the founder isn't planning to sell, defining the exit thesis clarifies every other decision.

#### Acquirer Types

| Acquirer Type | Why They'd Buy | Typical Multiple | Example |
|---------------|----------------|-------------------|---------|
| Horizontal WMS/OMS wanting vertical depth | Your niche expertise + customer base | 5-8x ARR | ShipStation acquiring niche tools |
| ERP/Accounting platform wanting WMS | Product gap + customer segment | 6-10x ARR | Xero, QuickBooks |
| Vertical SaaS in adjacent niche | Cross-sell + market consolidation | 8-12x ARR | Pharma SaaS buying peptide SaaS |
| PE firm rolling up vertical SaaS | Cash flow + platform play | 4-7x ARR | Vertical-focused PE |

**Multiple expansion:** Category owners command 2-4x higher multiples than "feature of a broader platform." This is why positioning matters strategically.

#### Exit Scenarios

| ARR at Exit | Multiple | Exit Valuation | Timeline |
|------------|----------|---------------|----------|
| X | 5-8x | X | Year ? |
| X | 6-10x | X | Year ? |
| X | 8-12x | X | Year ? |

**Ask:**
- What's a life-changing outcome for you? (Be specific — $X million)
- Would you rather a smaller exit sooner, or a larger exit later?
- Are you open to staying on post-acquisition, or do you want a clean exit?

### 7. Funding Decision Framework

Not every business needs funding. Structure the decision:

| Condition | Raise? | Reason |
|-----------|--------|--------|
| Product velocity is the bottleneck (demand > supply) | Maybe | Capital accelerates what's already working |
| You can't hire the first key role from revenue | Probably | The business needs that role to grow |
| Acquisition channel is proven but constrained by budget | Maybe | Scaling a proven channel is what capital is for |
| You haven't proven product-market fit yet | No | Capital before PMF is a recipe for dilution and loss of control |
| Current growth rate is sufficient | No | Raising when you don't need to is expensive |

**Typical terms for vertical SaaS seed:**
- Stage: $X-X ARR, proven CAC, retention validated
- Amount: $X-X seed
- Pre-money: $X-X
- Dilution: 10-20%

**Ask:**
- What's your stance on outside investment? (Bootstrap at all costs → Open to raising)
- Would you raise if it meant losing some product control?
- What would you use the capital for specifically?

### 8. Operating Constraints

Document the hard constraints:

- **Time:** How many hours/week can the founder give?
- **Budget:** Monthly operating budget (bootstrap range)
- **Team:** Who's available now? Contractors? Agencies?
- **Technical debt:** What needs fixing before scaling?
- **Revenue dependency:** Any single customer > 20% of revenue?

### 9. Year 1 Operating Plan with P&L

Build a month-by-month or quarterly plan:

| Item | Monthly | Annual | Notes |
|------|---------|--------|-------|
| **Revenue** | | | |
| SaaS subscriptions | $X | $X | X customers × $X/mo blended ARPU |
| Customisations | $X | $X | ~1 project/qtr at $X avg |
| Implementation fees | $X | $X | Occasional setup |
| **Total Revenue** | **$X** | **$X** | |
| **Costs** | | | |
| Infrastructure | $X | $X | Hosting, databases, etc. |
| CS contractor | $X | $X | From Month X |
| Marketing tools | $X | $X | Email, analytics, ads |
| Partner referral fees | $X | $X | % of referred revenue |
| Payment processing | $X | $X | ~3% of revenue |
| Contingency | $X | $X | |
| **Total Costs** | **$X** | **$X** | |
| **Operating Profit** | **$X** | **$X** | % margin |

### 10. Milestones & Decision Triggers

| Milestone | What It Signals | Decision |
|-----------|----------------|----------|
| $X ARR | Revenue justifies first hire | Who to hire? |
| $X ARR | Proof complete | Raise or bootstrap to $Y? |
| X+ customers | CS can't be founder anymore | Hire CS or die |
| $X ARR | Growth phase | Start platform expansion? |
| $X ARR | Exit-ready minimum | Evaluate: sell, raise, or keep growing? |
| $X+ ARR | Category ownership | This is the decision zone |

### 11. Red Flags

| Red Flag | What It Means | Action |
|----------|---------------|--------|
| Churn > X% for 3+ months | Retention problem, not acquisition | Stop acquiring. Fix the product. |
| CAC doubling | Channel fatigue | Go back to what worked for first X customers |
| No customer growth for 2+ months | Acquisition stalled | Go back to direct outreach |
| NRR < 100% | Revenue contraction even without churn | Fix expansion revenue |
| Single customer > 30% revenue | Dangerous concentration | Diversify immediately |

---

## Output

Save to `clients/<client-slug>/business-strategy.md` using this structure:

```markdown
# <Client Name> — Business Strategy & Scale Plan

*Last updated: YYYY-MM-DD (vX — all financial planning metrics in [currency] with [market currency] equivalents)*
*Currency convention: [explain convention]*

---

## 1. Objective Hierarchy
[Stack diagram + table]

## 2. Revenue Model
[Revenue streams with contribution %, margin, strategic role]

## 3. Scale Planning
[Time allocation + bottleneck analysis]

## 4. Hiring Roadmap
[Trigger-based table with costs]

## 5. Product Roadmap
[Phased with feature justification]

## 6. Exit Strategy
[Acquirer types + exit scenarios + multiples]

## 7. Funding Decision
[Decision framework + terms]

## 8. Operating Constraints
[Hard constraints documented]

## 9. Year 1 P&L
[Monthly + annual with notes]

## 10. Milestones & Decision Triggers
[Table]

## 11. Red Flags
[Table]

---

## Assumptions & Financial Summary

| Metric | Value | Notes |
|--------|-------|-------|
| ARPU (blended) | $X/mo | Source: pricing-strategy.md |
| Trial-to-paid | X% | Benchmark |
| Monthly churn | X% | Target |
| CAC (blended) | $X | Source: gtm-strategy.md |
| LTV (24-month) | $X | Calculation |
| LTV:CAC | X:1 | Benchmark |
| Key add-on attach rate | X% | NRR driver |

## Key Assumptions This Document Makes
1. ...
2. ...

## Manifest Update

After saving, call the `update_manifest` tool with the client slug. This regenerates the manifest from actual file existence — it always reflects reality.

## Related Skills
- **unit-economics**: Stress-tests these assumptions against market benchmarks
- **pricing-strategy**: Sets the ARPU and tier assumptions this document uses
- **go-to-market**: Sets the CAC assumptions this document uses
```

---

## Task-Specific Questions

1. What's the endgame — build to sell, lifestyle business, or something else?
2. What's your Year 2 and Year 5 ARR target?
3. How much time per week can you realistically give this?
4. Any co-founders or is this solo + contractors?
5. What's your stance on outside investment?
6. What's a "life-changing" exit number for you?
7. Are there other businesses or commitments competing for your time?
8. What currency do you want financial metrics reported in?

## Manifest Update

After saving, call the `update_manifest` tool with the client slug. This regenerates the manifest from actual file existence — it always reflects reality.

## Related Skills

- **unit-economics**: Stress-tests the assumptions in this document against market benchmarks
- **pricing-strategy**: Informs ARPU and revenue model
- **go-to-market**: Informs CAC and acquisition timeline
- **positioning-workshop**: Directly impacts exit multiples (category ownership = higher multiples)
- **client-brief**: Foundational context this document builds from
- **market-sizing**: Market size informs revenue targets and exit planning
