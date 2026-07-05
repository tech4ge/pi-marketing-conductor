---
name: evidence-quality-audit
description: Pipeline quality gate that grades evidence quality between discovery and foundation phases, identifying strong evidence and actionable gaps before building strategy.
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

# Evidence Quality Audit

## Overview

A pipeline quality gate that runs between Phase 1 (Discovery) and Phase 2 (Foundation). It independently grades the quality of ALL evidence produced so far, identifies which evidence is strong enough for downstream skills to rely on, and produces an actionable list of gaps that can be closed with available tools before proceeding.

**When to use:** After completing Phase 1 research artifacts (customer-research, competitive-analysis, market-sizing) and before beginning Phase 2 (positioning → brand-style). This skill answers: "Is our evidence foundation solid enough to build strategy on?"

**Pipeline position:** Between market-gap-analysis and positioning in the pipeline.

## Before Starting

Read the client brief and ALL existing research/strategy artifacts in the client directory. You need the full picture to grade evidence quality.

Check for:
- `brief.md` — Client context
- `customer-research.md` or `research/customer-research.md` — Customer evidence
- `competitive-analysis.md` — Competitive evidence
- `market-sizing.md` — Market evidence
- `research/feature-gap-analysis.md` — Gap analysis (if exists)
- `research/cost-to-serve-analysis.md` — Cost evidence (if exists)
- Any files in `client_context/` — Pre-reading materials

If the client has no research artifacts at all, warn the user that this skill requires at least one Phase 1 deliverable to audit.

## Audit Process

### Step 1: Evidence Inventory

For every research/strategy artifact that exists, catalog:

| Source Artifact | Evidence Type | Topics Covered | Quality Grade | Downstream Consumers | Gaps Identified | Closeable Now? |
|----------------|--------------|---------------|---------------|---------------------|----------------|----------------|
| customer-research.md | [Digital primary / Secondary / Human primary / Mixed] | [List key topics: pain themes, ICP profiles, WTP signals, etc.] | [A/B/C/D — see grading below] | [Which downstream skills need this: positioning, viability-score, copywriting, etc.] | [What's missing] | [Yes/No + what to search] |

**Quality Grade Definitions:**

| Grade | Meaning | Criteria |
|-------|---------|----------|
| **A** | Strong, reliable evidence | 3+ independent sources, cross-validated, recent (within 18 months), specific to the client's market/ICP. Sufficient for downstream skills to build strategy on. |
| **B** | Adequate evidence with minor gaps | 2+ independent sources, mostly recent, some gaps in specificity or recency. Usable for strategy but should note limitations. |
| **C** | Thin or narrow evidence | 1 source, or multiple sources that are outdated, generic, or not specific to the client's market. Downstream skills should treat findings as directional, not definitive. |
| **D** | Claimed only, no supporting evidence | Only the founder's claims or the brief's assertions. Not suitable for building strategy on — must be validated before proceeding. |
| **F** | No evidence exists | The artifact is missing or empty. This is a pipeline blocker for downstream skills that depend on it. |

**Evidence Type Definitions:**
- **Human primary** — Live interviews, surveys with known respondents, customer conversations
- **Digital primary** — Reddit/forum VOC mining, G2/Capterra review analysis, community activity data (per customer-research skill's digital watering hole methodology)
- **Secondary** — Industry reports, analyst data, published research, benchmark studies
- **Mixed** — Combination of the above

### Step 2: Closeable Gaps — Action Items

For every gap identified in Step 1 that is "Closeable Now":

| # | Gap | Current Grade | Target Grade | Search Strategy | # of Queries | Priority |
|---|-----|---------------|--------------|----------------|-------------|----------|
| 1 | [Specific gap description] | [Current grade] | [Target grade after closing] | [What to search, where, what to look for] | [Minimum 2] | [Critical/High/Medium] |

**You MUST attempt to close Critical and High priority gaps before completing this skill.** Use web_search and fetch_content to gather evidence. Document:
- What queries you ran
- What you found
- Whether the gap was closed, partially closed, or remains open
- What the new evidence grade is after your search

### Step 3: Unqualified Evidence Warnings

For every artifact that has quality grade C or below, produce a warning:

> ⚠️ **[artifact-name]**: Evidence is [grade] because [reason]. Downstream skills should [specific guidance: "score at Researched max", "flag this assumption as high-uncertainty", "not rely on this for positioning decisions"].

These warnings must be incorporated into downstream skill outputs. When viability-score encounters a C-grade evidence source, it should note the warning and adjust confidence accordingly.

### Step 4: Pipeline Readiness Verdict

Based on the audit, produce one of three verdicts:

- **✅ READY** — All critical evidence is grade B or above. No critical gaps remain. Phase 2 can proceed with confidence.
- **⚠️ READY WITH CAVEATS** — Most evidence is grade B or above, but some gaps exist. List specific caveats that downstream skills should acknowledge. Specify which gaps are closeable now vs. require client effort.
- **🚫 NOT READY** — Critical evidence is grade D or F. Phase 2 would be built on unsupported assumptions. List specific actions required before proceeding.

## Output Format

```markdown
# Evidence Quality Audit — [Client Name]

*Date: [date]*
*Artifacts audited: [count]*
*Verdict: [READY / READY WITH CAVEATS / NOT READY]*

---

## Evidence Inventory

| Source Artifact | Evidence Type | Topics Covered | Quality Grade | Downstream Consumers | Gaps Identified | Closeable Now? |
|----------------|--------------|---------------|---------------|---------------------|----------------|----------------|
| ... | ... | ... | ... | ... | ... | ... |

## Closeable Gaps — Action Items

| # | Gap | Current Grade | Target Grade | Search Strategy | Priority |
|---|-----|---------------|--------------|----------------|----------|
| ... | ... | ... | ... | ... | ... |

## Gap Closure Attempts

| # | Gap | Queries Run | Found | Result | New Grade |
|---|-----|------------|-------|--------|-----------|
| ... | ... | ... | ... | ... | ... |

## Unqualified Evidence Warnings

⚠️ **[artifact]**: [warning text]

## Pipeline Readiness Verdict

[Verdict with reasoning]

## Recommended Next Steps

[Specific actions before proceeding to Phase 2, if any]
```

## Common Triggers

- "Is our evidence good enough?" / "Can we proceed?"
- "Audit the research" / "Quality check the strategy inputs"
- Before running viability-score, positioning, or brand-style
- After completing Phase 1 research
- Before re-running a failed validation gate

## Related Skills

- **Upstream:** customer-research, competitive-analysis, market-sizing, market-gap-analysis (these produce the evidence being audited)
- **Downstream:** positioning-workshop, brand-style, viability-score (these consume the audited evidence)
- **Companion:** Gap Closer Protocol (embedded in this skill — evidence quality audit IS a structured gap-closing exercise)
