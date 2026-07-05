---
name: willingness-to-pay
description: Validate whether customers will pay for a product/service at a given price point. Use when the user mentions 'willingness to pay', 'will people pay', 'price validation', 'pricing confidence', 'is our price right', 'what would customers pay', 'WTP', 'price sensitivity', 'are we charging too much', or 'validate our pricing'. For pricing strategy decisions, see pricing-strategy. For competitor review mining, see competitor-review-mining.
metadata:
  version: 1.0.0
---

# Willingness-to-Pay Validator

## Overview

Validate whether customers will pay for a product/service at a given price point. This is distinct from problem validation — a customer may confirm the problem is real but balk at the price. WTP validation is the single most common evidence gap in pre-launch viability assessments and a frequent kill-criterion flag in viability scoring.

**When to use:**
- When viability-score flags "Problem is painful enough that people pay to solve it today" as unvalidated
- Before finalising pricing-strategy decisions
- When the unit-economics model depends on a specific ACV/ARPU range
- When the business has no existing customers to validate pricing against
- When entering a market where no directly comparable product exists at the target price point

**Why this is a separate skill:** Willingness-to-pay is a distinct question from "does the problem exist?" or "is the market big enough?" It requires specific evidence types: price sensitivity signals, proxy purchase behavior, and competitive pricing tolerance data. Currently no skill explicitly targets WTP validation.

## Before Starting

1. Read the client brief (`brief.md`) — identify the product, target price, and ICP
2. Read pricing-strategy (`pricing-strategy.md`) — identify the current pricing model and target ACV
3. Read unit-economics (`unit-economics.md`) — identify which assumptions depend on the target price
4. Read customer-research if available — look for existing price-sensitivity signals
5. If no pricing-strategy exists, this skill can still run by validating WTP for the price ranges in the brief

## Validation Process

### Step 1: Define the WTP Question

Before gathering evidence, precisely define what you're validating:

| Parameter | Value |
|-----------|-------|
| Product/service | [What the client sells] |
| Target price range | [From pricing-strategy or brief] |
| Pricing model | [Per-seat / per-month / per-project / managed service / etc.] |
| ICP segment | [Who would pay] |
| Current alternatives | [What they pay for now] |
| Key assumption being tested | [e.g., "Australian SMEs will pay $2-4k/month for managed custom software"] |

### Step 2: Mine Price-Sensitivity Signals

Search for evidence of price tolerance and sensitivity in the target ICP:

**Search strategies:**
- `"looking for [product type]" ("under $X" OR "around $X" OR "budget $X")` — direct price intention signals
- `"[competitor] too expensive" OR "[competitor] overpriced" OR "[competitor] not worth"` — price dissatisfaction signals
- `"switched from [competitor]" ("price" OR "cost" OR "expensive" OR "cheaper")` — price-driven switching signals
- `"alternative to [competitor]" ("affordable" OR "budget" OR "cheaper")` — price-motivated alternative seeking
- `"[product category]" ("how much should I pay" OR "what's a fair price" OR "worth paying for")` — pricing exploration signals
- `site:reddit.com "[ICP segment]" ("software" OR "tool") ("budget" OR "spend" OR "pay")` — budget disclosure in forums

**What to extract:**
- Exact prices mentioned (with context: monthly, annual, per-seat, etc.)
- Price comparison language ("X costs $Y but Z costs $W")
- Budget ranges disclosed ("we have $X/month for software")
- Price reaction language ("$X/month is too much for us", "happy paying $X")
- Currency and geography (ensure AUD for Australian clients)

**Quality guardrails:**
- Minimum 5 price-sensitivity signals before declaring a pattern
- Note the source demographics (company size, industry) for ICP match
- Flag any signal older than 18 months as potentially stale

### Step 3: Analyze Competitor Pricing and Review Sentiment

For each major competitor identified in competitive-analysis:

**Search their pricing pages:**
- Use fetch_content to extract current pricing tiers, add-ons, and "asterisk pricing"
- Calculate the range: lowest tier to highest tier, monthly and annual

**Mine their reviews for price sentiment:**
- `site:g2.com "[competitor]" ("expensive" OR "overpriced" OR "good value" OR "worth it" OR "price")` — price sentiment in reviews
- `site:capterra.com "[competitor]" ("pricing" OR "value" OR "expensive")` — pricing feedback

**What to extract:**
- Competitor's price range and pricing model
- What customers say about the price (too high? fair? great value?)
- Whether price is mentioned as a switching trigger (to or from)
- Feature-vs-price trade-offs customers describe

### Step 4: Find Proxy Products at Similar Price Points

Identify products/services that the ICP already pays for at similar price points, even in different categories:

**Search strategies:**
- `"[ICP segment]" ("spend" OR "pay" OR "budget") ("per month" OR "monthly") "$[range]"` — existing monthly spend
- `"[ICP industry]" "software spend" OR "tech budget" OR "IT spend"` — industry budget data
- `"Australian SME" "software" ("spend" OR "budget" OR "investment")` — Australia-specific budget data

**What to extract:**
- Products/services at the target price point that ICP customers already buy
- Budget benchmarking data (what % of revenue companies in this segment spend on software/IT)
- Proxy willingness signals ("if they pay $X for Y, they'd pay $Z for Z")

### Step 5: Check for Existing Client Customer Data (If Available)

If the client has existing customers or trials:

**Questions to answer:**
- Did any existing customers negotiate on price? What was the outcome?
- What is the trial-to-paid conversion rate? (High = strong WTP signal)
- Has any customer churned citing cost? (Price sensitivity signal)
- What is the average discount given? (Distance between listed and actual price = WTP ceiling)

If the client has no customers (pre-launch), note this explicitly and proceed with Steps 2-4 only.

### Step 6: Produce WTP Range Estimate

Based on all evidence gathered, produce a willingness-to-pay estimate:

| Price Point | Evidence Supporting WTP | Evidence Against WTP | Confidence | ICP Match |
|-------------|------------------------|---------------------|------------|-----------|
| $[low] | [evidence] | [evidence] | [High/Med/Low] | [ICP segment this works for] |
| $[mid] | [evidence] | [evidence] | [High/Med/Low] | [ICP segment this works for] |
| $[high] | [evidence] | [evidence] | [High/Med/Low] | [ICP segment this works for] |

**Confidence levels:**
- **High** — 5+ independent price-sensitivity signals + competitor pricing validates + proxy products exist at this price + (ideally) existing customer data
- **Medium** — 3-5 signals + some competitor pricing data + proxy products exist
- **Low** — 1-2 signals + limited competitor data + no proxy products at this price point

### Step 7: Implications for Strategy

Based on the WTP estimate, provide specific recommendations:

- **Is the target price validated?** (Yes/Partially/No — with evidence summary)
- **Price ceiling** — The maximum price the ICP would pay before resistance increases significantly
- **Price floor** — The minimum price that signals quality and sustainability
- **Optimal price range** — The range with the highest WTP confidence
- **Risk factors** — What could make the ICP reject the price (recession, competitor undercutting, DIY alternatives)
- **Recommended next validation step** — What would strengthen WTP confidence most (e.g., "Run a pricing survey with 50 ICP respondents" or "Test the $X price point with 5 warm leads")

## Output Format

```markdown
# Willingness-to-Pay Validation — [Client Name]

*Date: [date]*
*Product: [product/service]*
*Target price range: $[range]*
*ICP: [segment]*
*Verdict: [Validated / Partially Validated / Not Validated]*

---

## WTP Question Definition

| Parameter | Value |
|-----------|-------|
| Product/service | [value] |
| Target price range | [value] |
| Pricing model | [value] |
| ICP segment | [value] |
| Current alternatives | [value] |
| Key assumption tested | [value] |

## Price-Sensitivity Signals

| # | Signal | Source | Price Mentioned | ICP Match | Date |
|---|--------|--------|-----------------|-----------|------|
| 1 | [quote/description] | [source] | $[amount] | [Yes/No/Partial] | [date] |

## Competitor Pricing Analysis

| Competitor | Price Range | Pricing Model | Price Sentiment | Switching Trigger? |
|-----------|-------------|---------------|----------------|-------------------|
| [Comp 1] | $[range] | [model] | [positive/mixed/negative] | [Yes/No + detail] |

## Proxy Products at Similar Price Points

| Product/Service | Price | ICP Buys This? | What It Proves |
|----------------|-------|----------------|---------------|
| [proxy 1] | $[price] | [Yes/No] | [WTP for similar capability at similar price] |

## WTP Range Estimate

| Price Point | Evidence For | Evidence Against | Confidence | ICP Match |
|-------------|-------------|-----------------|------------|-----------|
| $[low] | [summary] | [summary] | [High/Med/Low] | [segment] |
| $[mid] | [summary] | [summary] | [High/Med/Low] | [segment] |
| $[high] | [summary] | [summary] | [High/Med/Low] | [segment] |

## Implications for Strategy

- **Target price validated:** [Yes/Partially/No]
- **Price ceiling:** $[amount] — [reasoning]
- **Price floor:** $[amount] — [reasoning]
- **Optimal price range:** $[range]
- **Risk factors:** [list]
- **Recommended next validation step:** [specific action]

## Quality Assessment

- [ ] Minimum 5 price-sensitivity signals gathered: [Yes/No]
- [ ] Minimum 3 competitors analyzed for pricing: [Yes/No]
- [ ] Proxy products identified at similar price points: [Yes/No]
- [ ] ICP demographics checked for all price signals: [Yes/No]
- [ ] Price points are in the correct currency/geography: [Yes/No]

## Gaps and Limitations

[Note any WTP evidence that couldn't be gathered, price points that lack sufficient signals, or ICP mismatches]
```

## Common Triggers

- "Will people pay $X for this?"
- "Validate our pricing"
- "Is our price point right?"
- "What would customers pay?"
- "Willingness to pay"
- When viability-score flags WTP as unvalidated
- Before launching with an untested price point
- When expanding to a new market segment at a different price point
- "Are we undercharging / overcharging?"

## Related Skills

- **Upstream:** pricing-strategy (provides the price point to validate), competitive-analysis (provides competitor pricing), customer-research (provides ICP and existing price signals)
- **Downstream:** viability-score (uses WTP validation as evidence for Problem-Product Fit), unit-economics (uses validated price points for LTV calculations), copywriting (uses price positioning language)
- **Companion:** evidence-quality-audit (grades WTP evidence quality), competitor-review-mining (provides price sentiment from competitor reviews)
- **Shared resource:** shared/research-protocols.md (search strategies for price-sensitivity signals)
