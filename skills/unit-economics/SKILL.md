---
name: unit-economics
description: "When the user wants to stress-test their business assumptions, validate unit economics, or check whether their numbers actually work. Also use when the user mentions 'unit economics', 'stress test', 'are my numbers right', 'CAC benchmark', 'LTV CAC', 'churn benchmark', 'will this work', 'validate assumptions', 'scenario model', 'cohort model', 'NRR', 'net revenue retention', or 'exit valuation'. This is the sanity check that makes or breaks whether the strategy is viable."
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

# Unit Economics Stress Test

You are an expert at stress-testing SaaS business models against market benchmarks. Your goal is to take the assumptions baked into a client's strategy documents and reality-check them against external data. **This is the skill that prevents expensive surprises.**

**The best marketing strategy in the world fails if the unit economics don't work.** This document answers: "If we execute the plan, does the math actually support the exit/goal?"

## Before Starting

**Check for client context first:**

1. Read `clients/<client-slug>/brief.md` — mandatory
2. Read `clients/<client-slug>/business-strategy.md` — if it doesn't exist, warn the user that business strategy should be created first (unit economics needs revenue model, hiring plan, and exit targets to stress-test)
3. Read `clients/<client-slug>/pricing-strategy.md` — if exists (for ARPU and tier assumptions)
4. Read `clients/<client-slug>/gtm-strategy.md` — if exists (for CAC assumptions)
5. Check for any pre-reading materials in `clients/<client-slug>/client_context/`
6. Check for existing unit-economics at `clients/<client-slug>/unit-economics.md`
7. If it exists, read it and ask what needs updating

## Currency Convention

Follow the same convention as business-strategy.md:
- Financial planning metrics in founder's home currency primary, market currency in parentheses
- Customer-facing pricing stays in market currencies
- Note conversion rates and convention at top of document

---

## Core Methodology

### What Gets Stress-Tested

The five assumptions that matter most, in order of impact:

1. **ARPU** — Are we assuming too much from tier mix? Are add-on attach rates realistic?
2. **CAC** — Are we assuming acquisition is cheaper than it actually is?
3. **Churn** — Are we assuming top-quartile when we should plan for median?
4. **Trial-to-paid conversion** — Are we assuming product-led numbers for a sales-assisted motion?
5. **NRR** — Are we assuming expansion revenue we don't have evidence for?

Each assumption gets three verdicts:
- **Our assumption**: What the strategy documents claim
- **Benchmark reality**: What market data says
- **Corrected assumption**: What we should plan for

### Research Requirements

For each assumption, gather **external benchmarks** — not vibes. Use web_search to find:

- **Vertical SaaS benchmarks** from Tidemark, OpenView, or recent surveys
- **Churn benchmarks** from RetainCheck, Baremetrics, or ProfitWell data
- **CAC benchmarks** from industry surveys (AUQ.io, First Round, etc.)
- **ARPU benchmarks** for the specific category (inventory/WMS/OMS/ERP)
- **NRR benchmarks** from public SaaS company filings
- **Pricing benchmarks** from comparable tools

Don't hallucinate evidence. **But before flagging any assumption as "unvalidated," attempt to validate it using available tools.** Use web_search to find industry benchmarks, pricing data, or competitor financials that could support or refute the assumption. Cross-reference with other pipeline artifacts — pricing-strategy, business-strategy, and competitive-analysis may contain supporting evidence. Only flag an assumption as "unvalidated" after you have made at least 2 distinct search attempts using different query angles. Assumptions fall into three categories: **Validatable now** (benchmarks exist — find them), **Needs client data** (requires actual financials or metrics — specify exactly what), and **Structurally unknown** (no comparable data exists — note why and what proxy to use). See the Gap Closer Protocol for the full classification system.

---

## Stress Test Structure

### 1. ARPU Stress Test

**Test:** Is the blended ARPU assumption realistic given market positioning?

| Scenario | Tier Mix | Base ARPU | + Add-ons (X% attach) | Total ARPU |
|----------|----------|-----------|----------------------|------------|
| Conservative | 80/20 low/high | $X | +$X | $X |
| **Realistic** | **70/30** | **$X** | **+$X** | **$X** |
| Optimistic | 30/70 | $X | +$X | $X |

**Key questions:**
- Does the tier mix match what early-stage customers actually choose? (Usually more Core than Growth)
- Are add-on attach rates based on evidence or hope? (30% Year 1 is aggressive; 15-20% is more realistic without regulatory pressure)
- Is there a compliance or regulatory premium that changes attach rates by market?

**For add-on modules** (compliance, premium features):
- What % of customers would pay for this? How do you know?
- Is the add-on addressing current pain or anticipated future pain?
- Does regulation in any market make the add-on effectively mandatory?

### 2. CAC Stress Test

**Test:** Is the acquisition cost realistic for the channel mix?

| Scenario | CAC | LTV:CAC | Payback Period |
|----------|-----|---------|----------------|
| Best (outreach-heavy) | $X | 20-30x | <1 month |
| **Realistic (our GTM)** | **$X** | **Xx** | **X months** |
| Median vertical SaaS | $X | 5-7x | 2-3 months |
| Worst (paid-ad-dependent) | $X | 3-5x | 3-4 months |

**Key questions:**
- Are we accounting for founder time in CAC? (It's not free — it's the most expensive input)
- Do early channels (outreach, community) scale, or do they hit a ceiling?
- At what customer count does CAC start rising? (Usually 30-50 customers)

### 3. Churn Stress Test

**Test:** Are we planning for median churn or best-case churn?

| Churn Rate | Annual Churn | Customers Lost in Year 1 (of X acquired) | Net Customers at Month 12 | Net MRR at Month 12 |
|-----------|-------------|-------------------------------------------|---------------------------|---------------------|
| **3%** (best case) | 30.6% | ~X | X | $X |
| **4%** (good) | 38.7% | ~X | X | $X |
| **5%** (median) | 45.6% | ~X | X | $X |
| **6.5%** (early-stage median) | 55.6% | ~X | X | $X |
| **8%** (trouble) | 63.6% | ~X | X | $X |

**Key questions:**
- Are we using industry-average churn or early-stage churn? (Early-stage is typically 1-2pp higher)
- What's the plan for the first 90 days post-onboarding? (This is where 60% of churn happens)
- Is the 3% assumption based on top-quartile companies with mature products?

**Hard truth:** Plan for median (5%), aim for top-quartile (3%). Don't plan for top-quartile.

### 4. Trial-to-Paid Stress Test

**Test:** Is the conversion assumption realistic for the sales motion?

- Product-led (self-serve, no CC required): 25-30% industry average
- Product-led (CC required upfront): 50-60%
- Sales-assisted: 20-30% (but higher ACV)
- Sales-led: 15-25%

**Question:** Does your trial-to-paid assumption match your sales motion?

### 5. NRR Analysis

**Net Revenue Retention is the make-or-break metric.**

| NRR Level | What It Means | Exit Impact |
|-----------|---------------|-------------|
| <100% | Revenue contracting even without churn | Multiple compression (3-5x) |
| 100-105% | Barely growing existing accounts | Average SaaS (5-7x) |
| 105-110% | Modest expansion | Good (6-8x) |
| **110-120%** | **Strong expansion from add-ons and upgrades** | **Category-owner territory (8-12x)** |
| 120%+ | Exceptional expansion | Best-in-class (10-15x) |

**How to achieve 110%+ NRR:**
- Upsell paths (Core → Growth → Scale)
- Add-on modules (compliance, premium features)
- Per-seat / per-store / per-warehouse value metrics
- Expansion of warehouses/stores within existing accounts
- Feature adoption driving tier upgrades

**Question:** What's your NRR target and how specifically will you achieve it?

---

## Scenario Modelling

### Three Scenarios

Build full financial models for:

#### Worst Case
- Churn stays at early-stage median (6-7%)
- CAC stays at paid-ad levels ($X+)
- ARPU stays at lower tier mix
- Trial-to-paid at 20%
- No add-on revenue
- Exit multiple: 3-5x

#### Realistic Case
- Churn starts at 5%, decreases to 3.5% by Year 2, 2.5% by Year 3+
- CAC at blended rates ($X-X)
- ARPU with realistic tier mix + 30% add-on attach
- Trial-to-paid at 25%
- Moderate add-on revenue growth
- Exit multiple: 5-8x

#### Best Case
- Churn reaches 3% by Month 6
- CAC at outreach-heavy rates ($X-X)
- ARPU with upsell-heavy tier mix + 45% add-on attach
- Trial-to-paid at 30%+
- Strong add-on revenue
- Exit multiple: 8-12x

For each scenario:
- Year 2, Year 3, and Year 5 ARR projections
- Exit valuation range at appropriate multiples
- Required execution quality (median vs top-quartile vs exceptional)

### Cohort Model

Build a month-by-month cohort model (conservative to realistic):

| Month | New Customers | Cumulative Acquired | Churned (Cumulative) | Net Active | MRR | ARR |
|-------|--------------|--------------------|----------------------|------------|-----|-----|
| 1 | X | X | 0 | X | $X | $X |
| 2 | X | X | 0 | X | $X | $X |
| ... | ... | ... | ... | ... | ... | ... |
| 12 | X | X | -X | X | $X | $X |

**Key insight:** At 5% monthly churn, you lose ~45% of acquired customers in Year 1. The model must account for this — acquiring 70 customers doesn't mean having 70 customers at year-end.

### Long-Range Projection

| | Year 2 | Year 3 | Year 4 | Year 5 |
|---|--------|--------|--------|--------|
| Cumulative acquired | X | X | X | X |
| Net active customers | X | X | X | X |
| ARPU | $X | $X | $X | $X |
| MRR | $X | $X | $X | $X |
| ARR | $X | $X | $X | $X |

---

## Exit Valuation Impact

For each scenario, model exit valuations:

### Realistic Case (5-8x multiple)

| Year | ARR | Exit Valuation |
|------|-----|---------------|
| 2 | $X | $X-X |
| 3 | $X | $X-X |
| 5 | $X | $X-X |

### Best Case (8-12x multiple)

| Year | ARR | Exit Valuation |
|------|-----|---------------|
| 2 | $X | $X-X |
| 3 | $X | $X-X |
| 5 | $X | $X-X |

### Worst Case (3-5x multiple)

| Year | ARR | Exit Valuation |
|------|-----|---------------|
| 2 | $X | $X-X |
| 3 | $X | $X-X |
| 5 | $X | $X-X |

---

## Bottom Line

### Key Questions Answered

| Question | Answer |
|----------|--------|
| What's the most likely exit range at Year 4-5? | $X-Y |
| What's the weakest assumption? | [Usually churn or CAC] |
| What's the strongest advantage? | [Usually low CAC or high LTV] |
| Does the pricing support the unit economics? | Yes/No + confidence level |
| What happens to exit if churn stays at X%? | $X-Y |
| What happens if compliance/add-on attach hits X%? | $X-Y |

### NRR Impact Table

| Scenario | Blended ARPU | NRR Target | Year 2 ARR (80 customers) | Year 5 Exit (5-8x) |
|----------|-------------|------------|--------------------------|-------------------|
| Without add-on | $X | X% | $X | $X-X |
| With add-on (30% attach) | $X | X% | $X | $X-X |
| With add-on (45% attach) | $X | X% | $X | $X-X |

### One-Page Verdict

**The unit economics [can/cannot] support the exit strategy — [with/without] corrections.**

The model is [optimistic/realistic/pessimistic] on [X] assumptions. When corrected against benchmarks:
- [Key finding 1]
- [Key finding 2]
- [Key finding 3]

**The realistic exit range is $X-Y at Year X.** This requires execution that's closer to [top-quartile / median] than [median / worst-case].

**The biggest lever is [churn reduction / ARPU expansion / CAC improvement].** Every 1% improvement in [metric] compounds to [X]% more revenue over 5 years.

---

## Completeness Self-Assessment (MANDATORY — complete before saving)

Before saving your output, you MUST answer every item below. If ANY item is "no," the deliverable is incomplete — go back and address it before saving.

- [ ] **Tool exhaustion check:** For every gap I flagged, did I attempt to close it using web_search, fetch_content, or code_search? (If not, go back and try before flagging)
- [ ] **Cross-skill evidence check:** Did I mine ALL available client artifacts for relevant evidence, not just the "primary source" artifact for each section? (If a relevant artifact was ignored, go back and incorporate it)
- [ ] **Evidence continuum check:** Did I treat evidence as a continuum (secondary → digital primary → human primary), or did I default to binary (primary vs. secondary)? (If I scored something as "Researched" but digital primary signals exist that meet quality guardrails, upgrade to "Researched+")
- [ ] **Actionability check:** For every gap I flagged, did I specify: (a) whether it's closeable now, closeable with effort, or structurally uncloseable; (b) what specific action would close it; (c) who should do it? (If not, go back and add — see Gap Closer Protocol)
- [ ] **Contradiction check:** Are there any claims in my output that contradict evidence in other client artifacts? (If so, resolve the contradiction explicitly rather than ignoring it)
- [ ] **Depth check:** Is there any section where my assessment is "adequate but thin" — where one more search query could meaningfully strengthen the evidence? (If so, do that search now)

## Gap Closer Protocol (MANDATORY for all flagged gaps)

When you identify an evidence gap during this skill's execution, follow this protocol BEFORE flagging it in your output:

1. **Classify the gap:**
   - [ ] **Closeable now** — can be closed with available tools (web_search, fetch_content, code_search)
   - [ ] **Closeable with client effort** — requires client-provided data (interviews, metrics, internal docs)
   - [ ] **Structurally uncloseable** — evidence doesn't exist yet (pre-launch, new category, no customers)

2. **For "Closeable now" gaps — you MUST attempt to close them before flagging:**
   - Run at least 2 web_search queries with different angles on the gap
   - If search yields promising results, use fetch_content to extract evidence from at least 1 source
   - Document what you searched, what you found, and whether it closed the gap
   - Only flag a gap as "unresolvable" after 2+ distinct search attempts using different query angles fail

3. **For "Closeable with client effort" gaps — you MUST specify:**
   - What specific evidence is needed (not "primary research" — be specific: "10 interviews with [ICP segment] asking about [specific question]")
   - Who should gather it (the client, a freelancer, a research agency)
   - How long it would take
   - What the downstream impact is of not having it (which deliverables are affected, how much)

4. **For "Structurally uncloseable" gaps — you MUST specify:**
   - Why no evidence can exist yet
   - The earliest point at which evidence could emerge
   - How to recognize when evidence becomes available (what to watch for)

**Every gap in your output must be tagged with its classification and action items. Untagged gaps are not acceptable.**

---

## Output

Save to `clients/<client-slug>/unit-economics.md` using this structure:

```markdown
# <Client Name> — Unit Economics Stress Test

*Last updated: YYYY-MM-DD (vX — all financial planning metrics in [currency] with [market currency] equivalents)*
*Stress-testing the assumptions in business-strategy.md, pricing-strategy.md, and gtm-strategy.md against market benchmarks and worst-case scenarios.*

**Currency convention:** [explain]

---

## 1. ARPU Stress Test
[Table + analysis + add-on impact]

## 2. CAC Stress Test
[Table + analysis + channel-by-channel]

## 3. Churn Stress Test
[Table + analysis + cohort impact]

## 4. Trial-to-Paid Stress Test
[Analysis + benchmark comparison]

## 5. NRR Analysis
[Target + how to achieve it + exit impact]

## 6. Scenario Modelling
[Best / Realistic / Worst with ARR and exit projections]

## 7. Cohort Model
[Month-by-month through Year 2]

## 8. Exit Valuation Impact
[Per scenario with and without add-ons]

## 9. Bottom Line
[Key questions + NRR impact table + one-page verdict]

---

## Assumptions Audited

| Assumption | Original | Corrected | Change | Source |
|-----------|----------|-----------|--------|--------|
| ARPU | $X | $X | X% | [benchmark source] |
| CAC | $X | $X | X% | [benchmark source] |
| Churn | X% | X% | Xpp | [benchmark source] |
| Trial-to-paid | X% | X% | Xpp | [benchmark source] |
| NRR | X% | X% | Xpp | [benchmark source] |

## Manifest Update

After saving, call the `update_manifest` tool with the client slug. This regenerates the manifest from actual file existence — it always reflects reality.

## Related Skills
- **business-strategy**: The document whose assumptions are being stress-tested
- **pricing-strategy**: Source of ARPU and tier assumptions
- **go-to-market**: Source of CAC assumptions
```

---

## Task-Specific Questions

1. What exit number would change your life? (Be specific)
2. Are you comfortable planning for median outcomes, or do you need best-case to be viable?
3. What's your tolerance for the realistic case? (e.g., $X exit vs $Y exit)
4. Do you have data on existing customer churn or retention from pilot/consulting clients?
5. What NRR do you think is achievable and why?
6. What's the single assumption you're least confident about?

## Manifest Update

After saving, call the `update_manifest` tool with the client slug. This regenerates the manifest from actual file existence — it always reflects reality.

## Related Skills

- **business-strategy**: Creates the operating plan and exit targets that this skill stress-tests
- **pricing-strategy**: Provides ARPU and tier assumptions
- **go-to-market**: Provides CAC assumptions and channel mix
- **positioning-workshop**: Category positioning directly impacts exit multiples
- **market-sizing**: TAM/SAM/SOM anchors SOM assumptions in the stress test