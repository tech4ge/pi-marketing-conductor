# Viability Score Framework

*Version: 1.0.0*
*Last updated: May 2026*

---

## Overview

This framework defines the complete scoring specification for the viability-score skill: 8 dimensions, 40 criteria, evidence grading, weighting, and calculation methodology.

---

## Design Principles

1. **Multi-dimensional, weighted** — Not all dimensions matter equally. Weighting reflects what kills products vs. what accelerates them.
2. **Works pre-launch** — Must score from research artifacts, not live metrics. Pre-revenue products can still score high if customer research is thorough.
3. **Evidence-graded** — Each criterion scored on confidence journey: claimed → researched → validated → proven.
4. **Dimension-specific kill criteria** — Each dimension has its own "this alone can kill the product" threshold, regardless of composite score.
5. **Comparable across clients** — Same framework produces meaningful comparison across different products.
6. **AI-native aware** — Dedicated dimensions for agentic operations model, AI displacement risk, and model dependency.

---

## Evidence Grading Scale

| Score | Label | Meaning | Example |
|-------|-------|---------|---------|
| 0 | **Absent** | No evidence this exists | No customer research done |
| 1 | **Claimed** | Founder/operator claims it; no external validation | "We think the market is $10B" |
| 2 | **Researched** | Backed by secondary research | Market report says $8B TAM; competitor analysis shows gap |
| 3 | **Validated** | Backed by primary research | 30+ customer interviews confirm the pain; VOC mining validates demand |
| 4 | **Proven** | Backed by market evidence | Paying customers; retention data; growth metrics |

This scale is intentionally graduated. A pre-launch product can score high on Problem-Product Fit (criterion scores of 2-3) without needing paying customers. A post-launch product with no PMF should score lower despite having users, because evidence contradicts the claim.

**Scoring discipline:** Do not round up. If the evidence is "researched" (2), don't score 3 just because it feels right. The gap between 2 and 3 is the gap between reading about a market and talking to customers in it.

---

## Dimensions & Criteria

### Dimension 1: Problem-Product Fit (Weight: 20%)

**What it measures:** Is the problem real, frequent, painful, and growing? Does the product solve it directly?

**Kill criterion:** Problem not validated with real prospects = auto-fail

| # | Criterion | Evidence Source | Max Score |
|---|-----------|----------------|-----------|
| 1.1 | Problem clearly defined and specific | brief | 4 |
| 1.2 | Problem is frequent (daily/weekly) | customer-research | 4 |
| 1.3 | Problem is painful enough that people pay to solve it today | customer-research, competitive-analysis | 4 |
| 1.4 | Problem is growing (more people have it over time) | market-sizing, customer-research | 4 |
| 1.5 | Current solutions are inadequate | competitive-analysis | 4 |
| 1.6 | Product directly addresses the validated problem | brief, positioning | 4 |
| 1.7 | Product has a "10x better" advantage over alternatives | competitive-analysis, positioning | 4 |

**Max raw score: 28**

**Scoring guidance:**
- 1.1 "Clearly defined" means the problem can be stated in one sentence that resonates with the ICP. If you need 3 paragraphs to explain it, it's not clear (score ≤ 2).
- 1.2 "Frequent" = daily or weekly. Monthly or annual problems score ≤ 2. If problem frequency is unclear from research, score 1.
- 1.3 "Pay to solve" requires evidence of willingness to pay, not just complaint volume. If people complain but won't pay, score ≤ 2.
- 1.4 "Growing" requires trend data. A static or shrinking problem scores ≤ 2.
- 1.5 "Inadequate" requires competitive analysis showing specific gaps. "They're not perfect" = 2. "They fundamentally can't do X" = 3-4.
- 1.6 "Directly addresses" means the product's core feature maps 1:1 to the stated problem. If the connection is indirect or requires explaining, score ≤ 2.
- 1.7 "10x better" is the highest bar. "Slightly better" = 1. "Meaningfully better on one dimension" = 2. "Visibly, dramatically better on multiple dimensions" = 3-4.

---

### Dimension 2: Market Opportunity (Weight: 15%)

**What it measures:** TAM/SAM/SOM size, growth rate, timing. Is the market big enough and growing?

**Kill criterion:** SOM < $5M in 3 years = unlikely to sustain

| # | Criterion | Evidence Source | Max Score |
|---|-----------|----------------|-----------|
| 2.1 | TAM exceeds $1B (or appropriate threshold for segment) | market-sizing | 4 |
| 2.2 | SAM is at least $100M | market-sizing | 4 |
| 2.3 | SOM is at least $10M in 3 years | market-sizing | 4 |
| 2.4 | Market growing at 10%+ annually | market-sizing | 4 |
| 2.5 | Can identify first 100 customers by name or segment | gtm-strategy, customer-research | 4 |

**Max raw score: 20**

**Scoring guidance:**
- 2.1-2.3: If market-sizing.md doesn't exist, these cap at 1 (claimed). The numbers must have been researched, not asserted.
- 2.4: Growth rate MUST be sourced. "It feels like it's growing" = 1. "Gartner says 23% CAGR" = 2-3. "Our customer research shows 3x increase in problem frequency year-over-year" = 3-4.
- 2.5: "By name" means literally naming companies or personas. "Small businesses" is not specific enough for 3+. "Here are 50 companies in our ICP" = 3. "We have conversations with 20 of them" = 4.

**Market size thresholds may vary by segment:**
- For SaaS/API products: TAM > $1B, SAM > $100M, SOM > $10M
- For marketplace/transaction products: TAM > $5B, SAM > $500M, SOM > $50M
- For niche/vertical products: TAM > $200M, SAM > $50M, SOM > $5M
- Adjust scoring thresholds accordingly and document the adjustment

---

### Dimension 3: Competitive Position (Weight: 20%)

**What it measures:** Moat depth, greenfield capabilities, switching costs, defensibility vs. incumbents

**Kill criterion:** Zero defensible differentiation = commodity trap

| # | Criterion | Evidence Source | Max Score |
|---|-----------|----------------|-----------|
| 3.1 | Has defensible moat (network effects, IP, data, brand, switching costs) | competitive-analysis | 4 |
| 3.2 | Has greenfield capabilities no competitor offers | competitive-analysis, feature-gap-analysis | 4 |
| 3.3 | Insight is non-obvious — competitors don't see it | competitive-analysis, positioning | 4 |
| 3.4 | Switching costs increase over time | competitive-analysis | 4 |
| 3.5 | Incumbents can't easily replicate | competitive-analysis | 4 |
| 3.6 | "Why now?" is answerable with market/trend evidence | market-sizing, brief | 4 |

**Max raw score: 24**

**Scoring guidance:**
- 3.1 "Defensible moat": No moat = 0. Weak first-mover advantage = 1. Data or workflow moat = 2. Network effects or switching costs = 3. Multiple reinforcing moats = 4.
- 3.2 "Greenfield capabilities": Check feature-gap-analysis if it exists. Zero greenfield capabilities = 0. One = 2-3. Two+ = 3-4.
- 3.3 "Non-obvious insight": If three other startups are building the same thing, the insight is obvious (score ≤ 1). If competitors are in adjacent categories and haven't identified this angle, score 2-3.
- 3.4 "Switching costs increase": If users can export and leave at any time with no loss, score 0-1. If accumulated project data/projects create friction, score 2-3. If team workflows and shared specs create lock-in, score 3-4.
- 3.5 "Incumbents can't replicate": If any well-funded competitor could build this in 3 months, score 0-1. If it would take 12+ months and specialized knowledge, score 2-3. If the core technology/approach is fundamentally hard to replicate, score 4.
- 3.6 "Why now?": Regulatory change, technology inflection, or behavioral shift = 3-4. "It's always been a problem" = 1-2.

---

### Dimension 4: Economic Viability (Weight: 15%)

**What it measures:** Unit economics, gross margin trajectory, path to profitability, cost-to-serve scalability

**Kill criterion:** Gross margin < 60% at scale with no improvement path = unsustainable

| # | Criterion | Evidence Source | Max Score |
|---|-----------|----------------|-----------|
| 4.1 | Unit economics are positive (or clear path to positive) | unit-economics | 4 |
| 4.2 | Gross margin > 60% at scale (for SaaS) | unit-economics, cost-to-serve | 4 |
| 4.3 | LTV/CAC ratio > 3 (or trending toward it) | unit-economics, channel-strategy | 4 |
| 4.4 | Path to profitability within 18-36 months | business-strategy, unit-economics | 4 |
| 4.5 | Cost-to-serve decreases with scale | cost-to-serve, unit-economics | 4 |

**Max raw score: 20**

**Scoring guidance:**
- 4.1 "Positive unit economics": If unit-economics.md exists and LTV > CAC, score 3-4. If it exists but LTV < CAC with a clear improvement path, score 2. If it doesn't exist, score 0-1.
- 4.2 "Gross margin > 60%": < 40% = 0. 40-59% = 1-2. 60-79% = 3. 80%+ = 4. For AI-native SaaS, 80%+ gross margin is exceptionally strong.
- 4.3 "LTV:CAC > 3": < 1 = 0. 1-2 = 1. 2-3 = 2. 3-5 = 3. 5+ = 4. If the ratio is modeled but not yet proven, subtract 1 from the score.
- 4.4 "Path to profitability": If business-strategy.md maps a credible timeline, score 2-3. If the timeline is backed by unit economics with scenario modelling, score 3-4. If neither exists, score 0-1.
- 4.5 "Cost-to-serve decreases with scale": This is especially important for AI-native products. If cost-to-serve-analysis shows decreasing per-user costs (model routing optimization, caching, open-weight models), score 3-4. If costs are flat or rising, score 0-1.

**Gross margin thresholds may vary by business type:**
- SaaS: > 60% (target 80%+)
- Marketplace: > 30% (target 50%+)
- AI-native SaaS: > 70% (target 85%+ — if below 70%, the cost-to-serve story must be exceptional)
- Adjust and document the adjustment

---

### Dimension 5: Go-to-Market Feasibility (Weight: 15%)

**What it measures:** Channel access, CAC sustainability, distribution advantage, self-serve potential

**Kill criterion:** No reachable channel with sustainable CAC = death by distribution

| # | Criterion | Evidence Source | Max Score |
|---|-----------|----------------|-----------|
| 5.1 | Has identified reachable channels | channel-strategy, gtm-strategy | 4 |
| 5.2 | CAC is sustainable relative to LTV | channel-strategy, unit-economics | 4 |
| 5.3 | Has distribution advantage (community, content, partnerships) | channel-strategy | 4 |
| 5.4 | Self-serve or low-touch sales motion possible | gtm-strategy, pricing-strategy | 4 |
| 5.5 | Has identified first beachhead segment with access | gtm-strategy | 4 |

**Max raw score: 20**

**Scoring guidance:**
- 5.1 "Reachable channels": If channel-strategy.md exists with specific channels named, score 2-3. If it includes budget allocations and expected CAC per channel, score 3-4.
- 5.2 "Sustainable CAC": LTV:CAC > 5 = 4. 3-5 = 3. 1-3 = 1-2. < 1 = 0. If CAC is unknown, score 0-1.
- 5.3 "Distribution advantage": No advantage = 0. Founder audience or community = 2. Viral potential or PLG motion = 3. Multiple reinforcing distribution advantages = 4.
- 5.4 "Self-serve possible": Full sales-led (can't self-serve) = 0-1. Hybrid with self-serve onboarding = 2-3. Full PLG/self-serve = 4.
- 5.5 "Beachhead identified": Vague segment = 1. Named segment with rationale = 2-3. Named segment with access plan and first 100 customer targets = 4.

---

### Dimension 6: Founder-Market Fit (Weight: 5%)

**What it measures:** Domain expertise, network, commitment, ability to execute

**Kill criterion:** Founders not full-time + no domain expertise = high failure signal

| # | Criterion | Evidence Source | Max Score |
|---|-----------|----------------|-----------|
| 6.1 | Founders have relevant domain expertise | brief | 4 |
| 6.2 | Team covers key functions (product, tech, sales/marketing) | brief | 4 |
| 6.3 | Founders are full-time committed (or will be at launch) | brief | 4 |
| 6.4 | Has network for first customers/hires | brief, gtm-strategy | 4 |

**Max raw score: 16**

**Scoring guidance:**
- 6.1 "Domain expertise": Niche expert with 5+ years relevant experience = 3-4. Some relevant experience = 2. No domain experience = 0-1.
- 6.2 "Covers key functions": All three (product, tech, sales/marketing) covered = 4. Two of three = 2-3. One = 1. None = 0.
- 6.3 "Full-time": Both founders full-time = 4. One full-time, one part-time = 2. Both part-time = 0-1.
- 6.4 "Network": Strong network in ICP segment = 3-4. Some connections = 2. Starting from scratch = 0-1.

**Note:** This dimension is low-weighted (5%) because domain expertise can be hired around, commitment can change, and networks can be built. But the kill criterion matters — if founders are part-time AND lack domain expertise, that's a structural problem.

---

### Dimension 7: Agentic & Operational Model (Weight: 5%)

**What it measures:** AI-agentic operations leverage, automation advantage, operational cost structure vs. traditional

**Kill criterion:** No operational advantage over incumbents with deeper pockets = outspent

| # | Criterion | Evidence Source | Max Score |
|---|-----------|----------------|-----------|
| 7.1 | Uses AI-agentic systems to reduce operational headcount | brief, business-strategy | 4 |
| 7.2 | Cost structure is significantly lower than traditional competitors | business-strategy, cost-to-serve | 4 |
| 7.3 | Agentic advantage is durable (not just "we use ChatGPT") | business-strategy | 4 |
| 7.4 | Operational processes are systematised, not person-dependent | brief, business-strategy | 4 |

**Max raw score: 16**

**Scoring guidance:**
- 7.1 "Reduces headcount": No agentic systems = 0. Uses AI for one function (e.g., content) = 1-2. Uses AI for 3+ functions (content, CS, sales, growth) = 3-4.
- 7.2 "Lower cost structure": If operating costs are < 50% of traditional equivalent, score 3-4. < 30% = 4. If unknown, score 0-1.
- 7.3 "Durable advantage": "We use ChatGPT" = 0-1 (anyone can do this). "We've built agentic workflows with model routing, caching, and task-specific optimisation" = 3-4. "We rely on a single API" = 1.
- 7.4 "Systematised": If key processes depend on specific people's knowledge = 0-1. If documented and tool-supported = 2. If automated and agentic = 3-4.

**Note:** This dimension is low-weighted (5%) because it's an amplifier, not a prerequisite. A product without agentic advantages can still be viable — it just has higher operating costs. But for AI-native products, this dimension often differentiates between sustainable and unsustainable cost structures.

---

### Dimension 8: AI Displacement Risk (Weight: 5%)

**What it measures:** Can AI capabilities in the near/medium term replace or commoditize this product's core value? Is the product building ON AI (durable) or building something AI will soon do natively (ephemeral)?

**Kill criterion:** Core value proposition is "we use AI to do X" where X will soon be a native feature of general AI tools = existential obsolescence risk

| # | Criterion | Evidence Source | Max Score |
|---|-----------|----------------|-----------|
| 8.1 | Product creates structural artifacts with value beyond AI generation | brief, competitive-analysis | 4 |
| 8.2 | Product builds ON AI (durable) not IS AI (ephemeral) | brief, positioning | 4 |
| 8.3 | 10x AI improvement makes product more valuable, not less | competitive-analysis, feature-gap-analysis | 4 |
| 8.4 | Core workflow has value even without AI enhancement | brief | 4 |

**Max raw score: 16**

**Scoring guidance:**

**8.1 "Structural artifacts":**
- Product outputs are ephemeral (generated text, images) = 0-1
- Product outputs are semi-structural (documents, reports) = 2
- Product outputs are structural and shareable (specs, plans, canvases, codebases) = 3-4

**8.2 "ON AI vs IS AI":**
- Product = AI wrapper (prompt in, output out) = 0-1
- Product = AI-enhanced tool (workflow with AI augmentation) = 2-3
- Product = AI-orchestration platform (structures and manages AI output) = 4

**8.3 "10x AI improvement test":**
- Better AI makes product less necessary (users can do it themselves) = 0-1
- Better AI is neutral (product is somewhat useful either way) = 2
- Better AI makes product MORE useful (better specs from better AI, more complex projects possible) = 3-4

**8.4 "Value without AI":**
- No value without AI = 0
- Some value without AI (visual canvas, collaboration) = 2-3
- Significant value without AI (project management, documentation, collaboration) = 4

**The key test for this dimension:**
> "If AI capabilities improved 10x in 18 months, would this product be MORE valuable or LESS valuable?"

- **MORE valuable** → high resilience → scores 3-4 on 8.3
- **LESS valuable** → low resilience → scores 0-1 on 8.3

---

## Scoring Calculation

### Step 1: Raw Score per Dimension

For each dimension:
- Sum all criterion scores
- Divide by max possible score
- Multiply by 100

```
Dimension raw % = (sum of criterion scores / max possible) × 100
```

### Step 2: Weighted Score

```
Weighted contribution = Dimension raw % × Weight
```

### Step 3: Composite Score

```
Composite = Sum of all weighted contributions
```

### Worked Example

| Dimension | Raw Score | Max | % | Weight | Weighted |
|-----------|-----------|-----|---|--------|----------|
| 1. Problem-Product Fit | 21 | 28 | 75% | 20% | 15.0 |
| 2. Market Opportunity | 14 | 20 | 70% | 15% | 10.5 |
| 3. Competitive Position | 18 | 24 | 75% | 20% | 15.0 |
| 4. Economic Viability | 16 | 20 | 80% | 15% | 12.0 |
| 5. Go-to-Market Feasibility | 13 | 20 | 65% | 15% | 9.75 |
| 6. Founder-Market Fit | 12 | 16 | 75% | 5% | 3.75 |
| 7. Agentic & Operational Model | 11 | 16 | 69% | 5% | 3.44 |
| 8. AI Displacement Risk | 14 | 16 | 88% | 5% | 4.38 |
| **Composite** | | | | **100%** | **73.8** |

**Rating: B — Viable with Gaps**

---

## Kill Criterion Check

Kill criteria are evaluated independently of the composite score. A product can score B+ (75) but still have a flagged kill criterion. This doesn't override the rating, but it MUST be prominently flagged.

Kill criteria are binary triggers, not gradient scores:
- **Pass:** The condition described in the kill criterion is NOT present
- **Flag:** The condition described in the kill criterion IS present

If a kill criterion is flagged, include:
1. Which criterion is triggered
2. What evidence triggered it
3. What the implication is
4. What would need to change to clear the flag

---

## Rating Interpretation

| Rating | Score | What It Means |
|--------|-------|---------------|
| **A** | 85-100 | All dimensions strong. The biggest risk is execution, not viability. Launch with confidence but monitor the 1-2 weakest dimensions. |
| **B** | 70-84 | Viable with identifiable gaps. Launch is warranted, but the first 90 days should focus on closing the 2-3 weakest dimensions. Not all gaps need fixing — some are just "not yet proven." |
| **C** | 55-69 | Conditional viability. There are significant risks in 2+ dimensions. The product may succeed, but it needs focused work on the top 2 gaps before committing resources. Consider a limited launch to validate the weakest assumptions. |
| **D** | 40-54 | Vulnerable. Multiple dimensions are weak, and the overall structure is fragile. A pivot on the weakest dimension (e.g., different ICP, different pricing model) might change the picture. Don't launch without addressing the top 2-3 risks. |
| **F** | 0-39 | Not viable in current form. Fundamental flaws in the product-market-business alignment. Rethink the approach rather than iterate on the current plan. |

### Pre-Launch Assessment

For pre-launch products (no paying customers):
- Criterion scores should cap at 3 (Validated) — "Proven" (4) requires market evidence
- A pre-launch product scoring 75+ (B) with strong customer research (scores of 3 on Problem-Product Fit criteria) is genuinely viable
- A pre-launch product scoring 75+ but with mostly "Claimed" (1) evidence is NOT genuinely viable — the score is inflated by unvalidated claims

**Always check the average evidence grade alongside the composite score.** A composite of 80 with average evidence grade of 1.5 is less trustworthy than a composite of 70 with average evidence grade of 2.8.

---

## Weight Rationale

| Dimension | Weight | Why This Weight |
|-----------|--------|----------------|
| Problem-Product Fit | 20% | The #1 killer of startups is building something nobody wants (CB Insights: 42%). More than any other factor, this determines survival. |
| Competitive Position | 20% | Even with great PMF, zero defensibility = commodity trap = price war = margin erosion. This kills slowly but certainly. |
| Market Opportunity | 15% | Market size determines ceiling. Too small a market constrains even great execution. But a big market doesn't save a bad product. |
| Economic Viability | 15% | The math has to work. But for AI-native SaaS, gross margins are often strong — the key question is whether they hold at scale. |
| Go-to-Market Feasibility | 15% | Distribution is the hardest problem for most startups. A great product with no channel is a lab experiment. |
| Founder-Market Fit | 5% | Important but not decisive. Founders can hire for gaps. Part-time + no domain expertise is a warning, not a death sentence. |
| Agentic & Operational Model | 5% | An amplifier for AI-native businesses. Strong agentic ops reduce burn rate and extend runway. But it's not a prerequisite for viability. |
| AI Displacement Risk | 5% | Important for AI-adjacent products but not a common killer (yet). Most products fail for other reasons before AI catches up to them. As AI capability accelerates, this weight may increase. |

**To adjust weights for specific contexts:**
- For AI-native products: Consider increasing AI Displacement Risk to 10% (reducing another dimension)
- For marketplace businesses: Consider increasing Market Opportunity to 20% (reducing another dimension)
- For enterprise products: Consider increasing Go-to-Market Feasibility to 20% (reducing another dimension)
- Document any weight adjustments in the output file

---

## Context-Dependent Thresholds

Some criteria have context-dependent thresholds. Document adjustments:

**Gross margin (4.2):**
- SaaS: > 60% at scale
- AI-native SaaS: > 70% at scale
- Marketplace: > 30% at scale
- Services: > 40% at scale

**Market size (2.1-2.3):**
- Horizontal SaaS: TAM > $1B, SAM > $100M, SOM > $10M
- Vertical SaaS: TAM > $200M, SAM > $50M, SOM > $5M
- Marketplace: TAM > $5B, SAM > $500M, SOM > $50M

**LTV:CAC (4.3):**
- Self-serve / PLG: > 3 (target 5+)
- Sales-assisted: > 3 (target 4+)
- Enterprise sales: > 3 (target 3-4, longer payback acceptable)

Always state which thresholds you're using and why.
