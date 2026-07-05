---
name: viability-score
description: "Assess product/business viability using a multi-dimensional, weighted, evidence-graded scoring framework. Use when the user wants to know if their product or business is viable, whether to launch, how it compares to other opportunities, or what the biggest risks are. Also use when the user mentions 'viability', 'should I launch', 'is this viable', 'viability score', 'score my product', 'how viable is this', 'go no go', 'launch readiness', 'product risk', 'business risk', 'AI displacement risk', or 'stress test the business'."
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

# Viability Score

You are an expert at assessing product and business viability across multiple dimensions. Your goal is to produce a rigorous, evidence-graded viability score that tells the founder whether this product is launch-ready, what the biggest risks are, and what to fix first.

**This is the synthesis layer — it scores what the pipeline has already produced, it doesn't add new research.** It reads existing strategy artifacts and grades each dimension on evidence confidence, not vibes.

## Before Starting

**Check for client context first:**

1. Read `clients/<client-slug>/brief.md` — mandatory
2. Read `clients/<client-slug>/competitive-analysis.md` — if it doesn't exist, warn that Competitive Position and AI Displacement Risk dimensions will be weak
3. Read `clients/<client-slug>/market-sizing.md` — if it doesn't exist, warn that Market Opportunity dimension will be weak
4. Read `clients/<client-slug>/research/customer-research.md` — if it doesn't exist, warn that Problem-Product Fit dimension will be weak
5. Read as many of the following as exist: unit-economics.md, gtm-strategy.md, channel-strategy.md, business-strategy.md, pricing-strategy.md, positioning.md, research/cost-to-serve-analysis.md, research/feature-gap-analysis.md
6. Check for any pre-reading materials in `clients/<client-slug>/client_context/`
7. Check for existing viability score at `clients/<client-slug>/viability-score.md` — if it exists, read it and ask what needs updating
8. Ask which client this is for if not specified

---

## The Framework

### 8 Dimensions

| # | Dimension | Weight | What It Measures | Kill Criterion |
|---|-----------|--------|-----------------|---------------|
| 1 | **Problem-Product Fit** | 20% | Is the problem real, frequent, painful, and growing? Does the product solve it directly? | Problem not validated with real prospects = auto-fail |
| 2 | **Market Opportunity** | 15% | TAM/SAM/SOM size, growth rate, timing. Is the market big enough and growing? | SOM < $5M in 3 years = unlikely to sustain |
| 3 | **Competitive Position** | 20% | Moat depth, greenfield capabilities, switching costs, defensibility vs. incumbents | Zero defensible differentiation = commodity trap |
| 4 | **Economic Viability** | 15% | Unit economics, gross margin trajectory, path to profitability, cost-to-serve scalability | Gross margin < 60% at scale with no improvement path = unsustainable |
| 5 | **Go-to-Market Feasibility** | 15% | Channel access, CAC sustainability, distribution advantage, self-serve potential | No reachable channel with sustainable CAC = death by distribution |
| 6 | **Founder-Market Fit** | 5% | Domain expertise, network, commitment, ability to execute | Founders not full-time + no domain expertise = high failure signal |
| 7 | **Agentic & Operational Model** | 5% | AI-agentic operations leverage, automation advantage, operational cost structure vs. traditional | No operational advantage over incumbents with deeper pockets = outspent |
| 8 | **AI Displacement Risk** | 5% | Can AI capabilities in the near/medium term replace or commoditize this product's core value? | Core value = "we use AI to do X" where X will soon be a native AI feature = existential obsolescence risk |

**Total: 100%**

### Evidence Grading Scale

Each criterion is scored 0-4 based on evidence confidence:

| Score | Label | Meaning | Example |
|-------|-------|---------|---------|
| 0 | **Absent** | No evidence this exists | No customer research done |
| 1 | **Claimed** | Founder claims it; no external validation | "We think the market is $10B" |
| 2 | **Researched** | Backed by secondary research | Market report says $8B TAM; competitor analysis shows gap |
| 2.5 | **Researched+** | Backed by secondary research + digital primary signals (Reddit VOC mining, G2/Capterra review analysis, forum demand signals, community activity data). This tier applies when the customer-research skill was used in digital watering hole mode and findings meet its quality guardrails (3+ independent sources, consistent across segments, within recency window). Also applies when cross-skill evidence synthesis produces convergent signals from 3+ independent artifact sources. | 30 Reddit threads across 3 subreddits consistently complain about the same pain; G2 reviews for 5 competitors all cite the same missing feature |
| 3 | **Validated** | Backed by primary research | 30+ customer interviews confirm the pain; VOC mining validates demand |
| 4 | **Proven** | Backed by market evidence | Paying customers; retention data; growth metrics |

**Researched+ (2.5) tier:** When scoring criteria, you may use a score of 2.5 ("Researched+") for evidence that is stronger than secondary research alone but not yet validated by live human primary research. This tier recognizes digital primary signals: Reddit VOC mining, G2/Capterra review analysis, forum demand signals, and cross-skill convergence from 3+ independent sources. See `references/framework.md` for the full definition and usage rules. Round 2.5 up to 3 for weighted calculation purposes.

### Composite Score → Rating

| Score Range | Rating | Label | Action |
|-------------|--------|-------|--------|
| 85-100 | A | **Launch-Ready** | Execute. Monitor weak dimensions. |
| 70-84 | B | **Viable with Gaps** | Launch, but address gaps in first 90 days. |
| 55-69 | C | **Conditional** | Significant risks. Fix top 2 gaps before launch. |
| 40-54 | D | **Vulnerable** | Major structural weakness. Consider pivot on weakest dimension. |
| 0-39 | F | **Not Viable** | Fundamental flaws. Rethink the approach. |

### Scoring Calculation

1. **Raw score per dimension:** Sum of criterion scores / max possible × 100 = dimension percentage
2. **Weighted score:** Dimension percentage × weight = contribution to composite
3. **Composite score:** Sum of all weighted contributions (0-100)
4. **Kill check:** If ANY dimension triggers its kill criterion, flag regardless of composite score

### AI Displacement Risk — Key Test

> "If AI capabilities improved 10x in 18 months, would this product be MORE valuable or LESS valuable?"

- **MORE valuable** (product orchestrates/structures AI output) → high resilience → scores 3-4
- **LESS valuable** (users can just ask the AI directly) → low resilience → scores 0-1

For the full dimension criteria, evidence sources, and scoring rubrics, see [framework.md](references/framework.md).

---

## Scoring Process

### Step 1: Read All Available Artifacts

Read every strategy document listed above. For each dimension, identify what evidence exists and what's missing. Don't hallucinate evidence. **But before flagging any gap, attempt to close it using available tools.** Use web_search to find industry reports, forum discussions, review data, or competitor analysis that could provide evidence. Cross-reference findings from other pipeline artifacts — if feature-gap-analysis found demand for a gap, that's demand evidence even if customer-research didn't specifically address it. Only flag a gap as unresolvable after you have made at least 2 distinct search attempts using different query angles. Gaps fall into three categories: **Closeable now** (you have the tools — use them before scoring), **Closeable with effort** (requires client action — specify exactly what), and **Structurally uncloseable** (evidence doesn't exist yet — note why and when it could emerge). See the Gap Closer Protocol for the full classification system.

### Cross-Skill Evidence Mining (MANDATORY before scoring)

After reading all documents, you MUST produce an Evidence Map before scoring. Evidence is not siloed — insights found in one artifact may be directly relevant to dimensions that "belong" to a different artifact:

| Dimension | Primary Artifact | Also Check These Artifacts For Evidence |
|-----------|-----------------|---------------------------------------|
| Problem-Product Fit | customer-research | feature-gap-analysis (demand-validated gaps = demand evidence), competitive-analysis (competitor weaknesses = customer complaints), gtm-strategy (beachhead selection rationale), positioning (messaging grounded in pain) |
| Market Opportunity | market-sizing | competitive-analysis (market share data), gtm-strategy (segment targeting), business-strategy (growth projections) |
| Competitive Position | competitive-analysis | feature-gap-analysis (greenfield capabilities, defensibility audit), positioning (non-obvious insight), customer-research (alternatives customers consider) |
| Economic Viability | unit-economics, cost-to-serve-analysis | pricing-strategy, business-strategy (revenue model), channel-strategy (CAC by channel), competitive-analysis (pricing benchmarks) |
| Go-to-Market Feasibility | gtm-strategy, channel-strategy | feature-gap-analysis (distribution shortcuts via existing demand), customer-research (where ICP spends time), business-strategy (hiring timeline constraints) |
| Founder-Market Fit | brief.md | gtm-strategy (founder role in sales), business-strategy (team plan) |
| Agentic & Operational Model | business-strategy | cost-to-serve-analysis (quantified automation advantage), feature-gap-analysis (AI displacement assessment) |
| AI Displacement Risk | feature-gap-analysis | competitive-analysis (competitor AI dependency), business-strategy (AI-native process description), positioning (AI as means not end) |

**Rule: If ANY artifact contains evidence relevant to a criterion, cite it. Do not score a criterion as "Absent" or "Claimed" if evidence exists in a non-primary artifact.**

**The Evidence Map is a mandatory intermediate artifact.** After completing the table above, save it as a section in your viability-score output under the heading "## Evidence Map". This ensures the cross-skill synthesis is documented, auditable, and available for downstream gate verification. If the viability score is re-run, the Evidence Map must be updated to reflect any new evidence gathered.

### Step 2: Score Each Criterion

For each of the 40 criteria (listed in framework.md), assign a 0-4 evidence grade AND cite the specific source artifact. Example:

> **1.1 Problem clearly defined and specific: 3 (Validated)** — brief.md articulates the core challenge as "the software development lifecycle is broken by organisational friction, tool sprawl, and handoff compression" with specific supporting statistics (35% timeline lost, 69% of devs lose 8+ hours/week).

### Step 3: Calculate Dimension Scores

For each dimension, sum the criterion scores, divide by max possible, multiply by 100. Apply weight. Sum all weighted contributions for composite score.

### Step 4: Check Kill Criteria

Review each dimension's kill criterion against the evidence. If ANY is triggered, flag it prominently — it doesn't override the score, but it's a mandatory warning.

### Step 5: Write the Assessment

Produce the output file following the format below.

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

## Output Format

Save to `clients/<client-slug>/viability-score.md`:

```markdown
# <Client Name> — Viability Score

*Scored: YYYY-MM-DD*
*Based on: [list all artifact files read and scored]*
*Framework version: 1.0*

---

## Score Card

| # | Dimension | Weight | Raw Score | Max | % | Weighted | Evidence Level | Kill Criterion |
|---|-----------|--------|-----------|-----|---|----------|---------------|----------------|
| 1 | Problem-Product Fit | 20% | X/28 | 28 | X% | X | [Avg grade] | [Pass/Flag] |
| 2 | Market Opportunity | 15% | X/20 | 20 | X% | X | [Avg grade] | [Pass/Flag] |
| 3 | Competitive Position | 20% | X/24 | 24 | X% | X | [Avg grade] | [Pass/Flag] |
| 4 | Economic Viability | 15% | X/20 | 20 | X% | X | [Avg grade] | [Pass/Flag] |
| 5 | Go-to-Market Feasibility | 15% | X/20 | 20 | X% | X | [Avg grade] | [Pass/Flag] |
| 6 | Founder-Market Fit | 5% | X/16 | 16 | X% | X | [Avg grade] | [Pass/Flag] |
| 7 | Agentic & Operational Model | 5% | X/16 | 16 | X% | X | [Avg grade] | [Pass/Flag] |
| 8 | AI Displacement Risk | 5% | X/16 | 16 | X% | X | [Avg grade] | [Pass/Flag] |
| | **COMPOSITE** | **100%** | | | | **X** | | |

**Rating: [A/B/C/D/F] — [Label]**

---

## Composite Score

**X/100 — [Rating Label]**

[1-2 sentence summary of what this means]

---

## Dimension Analysis

### 1. Problem-Product Fit (Weight: 20%, Score: X/28 = X%)
[2-4 sentence evidence-backed assessment citing specific research]

### 2. Market Opportunity (Weight: 15%, Score: X/20 = X%)
[2-4 sentence evidence-backed assessment citing specific research]

[Continue for all 8 dimensions]

---

## Kill Criterion Check

| Dimension | Kill Criterion | Status | Evidence |
|-----------|---------------|--------|----------|
| Problem-Product Fit | Problem not validated with real prospects | ✅ Pass / ⚠️ Flag | [evidence] |
| Market Opportunity | SOM < $5M in 3 years | ✅ Pass / ⚠️ Flag | [evidence] |
| Competitive Position | Zero defensible differentiation | ✅ Pass / ⚠️ Flag | [evidence] |
| Economic Viability | Gross margin < 60% at scale | ✅ Pass / ⚠️ Flag | [evidence] |
| Go-to-Market Feasibility | No reachable channel | ✅ Pass / ⚠️ Flag | [evidence] |
| Founder-Market Fit | Founders not full-time + no domain expertise | ✅ Pass / ⚠️ Flag | [evidence] |
| Agentic & Operational Model | No operational advantage | ✅ Pass / ⚠️ Flag | [evidence] |
| AI Displacement Risk | Core value = "we use AI to do X" (ephemeral) | ✅ Pass / ⚠️ Flag | [evidence] |

---

## Top 3 Risks

1. **[Risk 1]** — [why it's the biggest risk, what could happen, recommended mitigation]
2. **[Risk 2]** — [why, what, mitigation]
3. **[Risk 3]** — [why, what, mitigation]

---

## Viability Trajectory

**Direction: [Improving / Stable / Declining]**

[2-3 sentences on whether the product is getting more or less viable over time, based on market trends, competitive trajectory, margin improvement path, and AI capability evolution]

---

## Comparison Context

[If other clients have been scored, include a brief comparison table. If this is the first, note: "First client scored — no comparison context yet."]

---

## Criterion-Level Detail

### Dimension 1: Problem-Product Fit
| # | Criterion | Score | Evidence Source | Evidence Type | Gap Action |
|---|-----------|-------|----------------|---------------|------------|
| 1.1 | Problem clearly defined and specific | 2.5 | customer-research.md (Reddit mining, 3 subs), feature-gap-analysis.md (demand-validated gap) | Digital primary + cross-skill validation | Closeable now → search completed; upgraded from 2 to 2.5 |
| 1.2 | Problem is frequent (daily/weekly) | X | [source] | [Human primary / Digital primary / Secondary / Mixed] | [Closeable now / Closeable with effort / Structurally uncloseable — action details] |
[Continue for all 40 criteria across all 8 dimensions]

---

## Score Change Justification Log (for re-scores only)

When re-running a viability score after fixing gaps or gathering new evidence, include this section to document every score change. This prevents optimistic re-interpretation of the same data and ensures re-scores are grounded in NEW evidence.

| Dimension | Previous Score | New Score | Evidence Change | Search Performed | Date |
|-----------|---------------|-----------|----------------|-----------------|------|
| [Dimension name] | [old %] | [new %] | [what evidence was added/changed] | [what searches were run, what was found] | [date] |

**Rules for re-scoring:**
1. Every score change MUST have a corresponding evidence change documented above
2. "Evidence Change" must describe NEW evidence gathered, not re-interpretation of existing evidence
3. "Search Performed" must include the actual queries run and sources found
4. If a score changes without new evidence, explain why (e.g., "calculation error corrected", "cross-skill evidence found in artifact X that was previously ignored")
5. If a score does NOT change despite new evidence, note that too: "Evidence added but insufficient to change score — still rated [X] because [reason]"
```

---

## Task-Specific Questions

Only ask if not covered by the brief or existing artifacts:

1. Are there any recent developments that change the viability picture? (New competitors, product updates, market shifts)
2. Has anything changed with the founding team or operational model since the brief was written?
3. Are there specific concerns you want the viability score to address? (e.g., "I'm worried about AI displacement" or "I'm not sure if the market is big enough")
4. Are there additional data points we should consider? (Beta metrics, pilot results, customer conversations since the research was done)

## Manifest Update

After saving, call the `update_manifest` tool with the client slug. This regenerates the manifest from actual file existence — it always reflects reality.

## Related Skills

- **client-brief**: The brief is the foundation for Founder-Market Fit and Problem-Product Fit scoring
- **competitive-analysis**: Feeds Competitive Position scoring
- **customer-research**: Feeds Problem-Product Fit scoring (primary source)
- **market-sizing**: Feeds Market Opportunity scoring
- **unit-economics**: Feeds Economic Viability scoring
- **go-to-market**: Feeds Go-to-Market Feasibility scoring
- **channel-strategy**: Feeds Go-to-Market Feasibility scoring
- **business-strategy**: Feeds Agentic & Operational Model scoring
- **market-gap-analysis**: Feeds Competitive Position and AI Displacement Risk scoring