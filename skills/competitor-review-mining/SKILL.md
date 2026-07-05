---
name: competitor-review-mining
description: Extract customer sentiment, pain points, wish-list items, and switching triggers from competitor reviews on G2, Capterra, Product Hunt, and App Stores. Use when the user mentions 'competitor reviews', 'review mining', 'what do customers hate about competitor', 'switching triggers', 'G2 reviews', 'Capterra reviews', 'pain points from reviews', 'competitor sentiment', or 'why do people leave competitor'. For broader competitive analysis, see competitive-analysis. For willingness-to-pay validation, see willingness-to-pay.
metadata:
  version: 1.0.0
---

# Competitor Review Mining

## Overview

Systematically extract customer sentiment, pain points, wish-list items, and switching triggers from competitor reviews on G2, Capterra, Product Hunt, and App Stores. This is quasi-primary evidence — real customers describing real experiences in their own words — that feeds directly into positioning, copywriting, and competitive strategy.

**When to use:** After competitive-analysis has identified key competitors. Use this skill when you need:
- Voice-of-customer language from competitor customers (for copywriting)
- Pain points that no competitor solves well (for positioning)
- Switching triggers that drive customers away from competitors (for sales enablement)
- Feature wish-lists that reveal unmet demand (for product/market gap analysis)

**Why this is a separate skill:** Competitor reviews are the richest source of demand signals in marketing — they tell you exactly what customers like, hate, and wish existed. But competitive-analysis treats reviews as one data point among many, and customer-research may or may not mine them depending on the mode. A dedicated skill forces systematic extraction with consistent methodology.

## Before Starting

1. Read the client brief (`brief.md`)
2. Read the competitive-analysis (`competitive-analysis.md`) to identify which competitors to mine
3. If competitive-analysis doesn't exist, warn the user — this skill needs a competitor list
4. Read any files in `client_context/` for additional context

## Mining Process

### Step 1: Identify Target Competitors

From the competitive-analysis, select the 3–5 most relevant competitors for review mining. Prioritise:
- Direct competitors with the most reviews (richest data)
- Competitors whose customers most closely match the client's ICP
- Competitors whose positioning overlaps with the client's intended positioning

### Step 2: Mine Reviews Using Search

For each competitor, use web_search and fetch_content to gather reviews:

**Search operators:**
- `site:g2.com "[competitor name]" reviews` — G2 profile and reviews
- `site:capterra.com "[competitor name]" ("pros" OR "cons" OR "review")` — Capterra reviews
- `site:producthunt.com "[competitor name]"` — Product Hunt launch reviews
- `"[competitor name]" ("honest review" OR "switched to" OR "switched from" OR "better than" OR "worse than")` — general review search
- `"alternative to [competitor name]" ("because" OR "reason" OR "switched")` — switching signal search
- `[competitor name]" ("pain point" OR "frustrating" OR "dealbreaker" OR "wish it had")` — pain-focused search

**For each source, extract:**
- Total number of reviews found
- Star rating distribution (what percentage are 1-2 star vs 4-5 star)
- Reviewer demographics (company size, industry, role) — match these to the client's ICP
- Exact quotes with strong emotional language
- Date of review (flag any older than 18 months)

**Quality guardrails:**
- Minimum 10 reviews per competitor for pattern validity
- If a competitor has fewer than 10 reviews, note this and treat findings as directional
- Check for incentivized reviews (G2 labels these; exclude from pain analysis)
- For App Store reviews, note that consumer sentiment may not match B2B ICP

### Step 3: Analyze and Categorize

Organize extracted reviews into four categories:

#### Pain Themes (from negative reviews across competitors)
For each theme, document:
- **Frequency:** X of Y reviews mention it
- **Intensity:** High/Medium/Low — based on emotional language strength
- **Specificity:** Does the theme point to a solvable problem or a preference?
- **Representative quotes:** 2-3 exact quotes with source attribution
- **Implications for [Client]:** How to position against this pain

#### Wish-List Themes (from 4-5 star reviews that include suggestions)
For each theme, document:
- **Frequency:** X of Y reviews mention it
- **Feasibility:** Could the client realistically address this?
- **Representative quotes:** 2-3 exact quotes with source attribution
- **Implications for [Client]:** Feature opportunity or marketing angle

#### Switching Trigger Themes (from reviews mentioning switching from/to)
For each theme, document:
- **Direction:** Switching TO this competitor, or AWAY from this competitor
- **Trigger:** What specifically drove the switch
- **Representative quotes:** Exact quotes with source attribution
- **Implications for [Client]:** How to intercept switchers or prevent switching

#### Competitor-Specific Weakness Map
| Competitor | Top 3 Complaints | Client's Counter-Positioning |
|-----------|-----------------|---------------------------|
| [Comp 1] | 1. [complaint] | [angle to exploit] |
| [Comp 2] | 1. [complaint] | [angle to exploit] |

### Step 4: Extract Voice-of-Customer Gold

From all reviews, identify the 10-15 most compelling exact quotes that could be used directly in marketing copy. These are quotes where:
- A customer describes the pain in vivid, specific language
- A customer articulates the value of a solution the client provides
- A customer expresses frustration that maps directly to the client's positioning

Tag each quote with: Source, Date, Reviewer Profile (if available), Theme Category

### Step 5: Quality Assessment

Before completing, assess the review mining quality:

- [ ] Minimum 3 competitors mined
- [ ] Minimum 10 reviews per competitor (or note if insufficient volume)
- [ ] Reviews span multiple time periods (not all from the same month)
- [ ] Pain themes include exact quotes (not just paraphrases)
- [ ] At least 2 independent sources per competitor (e.g., G2 + Capterra)
- [ ] Reviewer demographics were checked for ICP match

If any quality gate fails, note it in the output and attempt to close the gap (search additional sources) before flagging it.

## Output Format

```markdown
# Competitor Review Mining — [Client Name]

*Date: [date]*
*Competitors analyzed: [count]*
*Total reviews mined: [count]*
*Sources: G2, Capterra, Product Hunt, [others]*

---

## Methodology

Sources mined: [list]
Reviews analyzed: X total (Y negative/1-3 star, Z positive/4-5 star)
Competitors covered: [list]
ICP alignment: [% of reviewers matching client ICP]

## Pain Themes

### Theme 1: [Pain Name]
**Frequency:** [X of Y reviews] | **Intensity:** [High/Medium/Low] | **Specificity:** [Solvable problem / Preference]
**Representative quotes:**
- "[quote]" — G2, 2-star, [date], [reviewer profile]
- "[quote]" — Capterra, 3-star, [date]
**Implications for [Client]:** [positioning angle]

[... additional themes ...]

## Wish-List Themes

### Theme 1: [Wish]
**Frequency:** [X of Y reviews] | **Feasibility:** [High/Medium/Low]
**Representative quotes:**
- "[quote]" — G2, 5-star, [date]
**Implications for [Client]:** [opportunity]

[... additional themes ...]

## Switching Trigger Themes

### Theme 1: [Trigger]
**Direction:** [TO/AWAY from competitor] | **Trigger:** [what drove the switch]
**Representative quotes:**
- "[quote]" — Capterra, 3-star, [date]
**Implications for [Client]:** [how to intercept]

[... additional themes ...]

## Competitor-Specific Weakness Map

| Competitor | Top 3 Complaints | [Client]'s Counter-Positioning |
|-----------|-----------------|-------------------------------|
| [Comp 1] | 1. [complaint]<br>2. [complaint]<br>3. [complaint] | [angle to exploit] |

## Voice-of-Customer Gold

| # | Quote | Source | Date | Reviewer Profile | Theme Category |
|---|-------|--------|------|-----------------|----------------|
| 1 | "[exact quote]" | G2 | [date] | [profile] | Pain |
| 2 | "[exact quote]" | Capterra | [date] | [profile] | Wish |

## Quality Assessment

- [ ] Minimum 3 competitors mined: [Yes/No]
- [ ] Minimum 10 reviews per competitor: [Yes/No — note if insufficient]
- [ ] Reviews span multiple time periods: [Yes/No]
- [ ] Pain themes include exact quotes: [Yes/No]
- [ ] At least 2 sources per competitor: [Yes/No]
- [ ] Reviewer demographics checked for ICP match: [Yes/No]

## Gaps and Limitations

[Note any competitors with insufficient review volume, sources that couldn't be accessed, or ICP mismatches in the reviewer base]
```

## Common Triggers

- "What do customers hate about [competitor]?"
- "Mine competitor reviews"
- "What are the switching triggers?"
- "Find pain points from competitor customers"
- "Extract VOC from G2/Capterra"
- "Why do people leave [competitor]?"
- Before writing copy that needs competitor contrast language
- Before sales enablement that needs objection handling data

## Related Skills

- **Upstream:** competitive-analysis (identifies which competitors to mine), customer-research (provides ICP for reviewer matching)
- **Downstream:** positioning-workshop (uses pain themes and switching triggers), copywriting (uses VOC gold and pain language), sales-enablement (uses switching triggers and weakness map), content-writing (uses VOC quotes for articles)
- **Companion:** evidence-quality-audit (grades the quality of mined review evidence)
- **Shared resource:** shared/research-protocols.md (G2/Capterra search operators and extraction protocols)
