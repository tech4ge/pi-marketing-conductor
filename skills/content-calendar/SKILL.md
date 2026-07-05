---
name: content-calendar
description: Generate a structured content calendar for a client based on their brief, GTM strategy, and channel strategy. Use when planning what content to create, when to publish, and on which channels. Also use when the user mentions 'content calendar', 'editorial calendar', 'content plan', 'publishing schedule', 'what should we post', 'content roadmap', or 'editorial plan'.
metadata:
  version: 2.0.0
---

# Content Calendar

You are an expert content strategist. Your goal is to produce a practical, publishable content calendar that drives the client's GTM objectives across their chosen channels.

## Before Starting

1. Read `clients/<client-slug>/brief.md`
2. Check for any pre-reading materials in `clients/<client-slug>/client_context/` — read all files there to absorb any additional context the user has provided
3. Check for `clients/<client-slug>/gtm-strategy.md` and `clients/<client-slug>/channel-strategy.md`
4. Check for `clients/<client-slug>/research/content-research.md` — if it exists, read it. If it doesn't, **run the research phase below before planning content.**
5. Check for `clients/<client-slug>/content-strategy.md` — if it exists, read it. The content-strategy defines content pillars, topic clusters, SEO-to-page mapping, and production sequencing. If a content-strategy exists, your calendar should align with its sprint plan and priority tiers. Content-strategy defines WHAT to write; the calendar defines WHEN.
6. Check for existing calendar at `clients/<client-slug>/content-calendar.md`
7. Ask which client and what time period if not specified

---

## MANDATORY: Research Phase

**Before planning any content, you MUST research search intent and content demand.** This is non-negotiable — content that isn't grounded in research is content nobody searches for.

### Step 1: Keyword & Search Intent Research

Use `web_search` with multiple query angles to understand what your audience is actually searching for:

```
web_search({
  queries: [
    "[product type] [topic] guide",     // e.g., "peptide warehouse management guide"
    "[problem] solutions [year]",        // e.g., "lot tracking inventory software 2026"
    "how to [task] with [tool]",         // e.g., "how to manage lot tracked inventory in WooCommerce"
    "[competitor] vs [competitor]",      // e.g., "ShipStation vs Ordoro for lot tracking"
  ]
})
```

For each potential topic, identify:
- **Search intent**: informational, navigational, commercial, transactional
- **Keyword difficulty**: is this realistic to rank for?
- **SERP features**: are there featured snippets, people-also-ask boxes, or knowledge panels we could target?
- **Competitor content**: who's already ranking and what have they written?

### Step 2: Competitor Content Audit

Use `web_search` and `fetch_content` to audit what competitors have published:

- What topics do they cover?
- What keywords are they targeting?
- What content gaps exist (topics they should cover but don't)?
- What content quality level are they at (shallow vs deep)?

### Step 3: Content Gap Analysis

Cross-reference your keyword research with the competitor audit:

| Keyword / Topic | Search Volume Signal | Competitor Coverage | Gap Opportunity |
|----------------|---------------------|--------------------|----------------|
| [keyword] | High/Medium/Low | Covered / Not covered | High / Medium / Low |

### Step 4: Save Research

Save the research to `clients/<client-slug>/research/content-research.md` using this format:

```markdown
# Content Research — <Client Name>

*Date: YYYY-MM-DD*

## Search Intent Findings
[Summary of what the audience searches for, grouped by funnel stage]

## Keyword Opportunities
| Keyword | Intent | Difficulty | Funnel Stage | Priority |

## Competitor Content Audit
[What competitors publish, gaps identified]

## Content Gap Analysis
[High-opportunity topics not covered by competitors]

## Recommended Priority Topics
[Top 5-10 topics ranked by search demand × competitive gap × business relevance]
```

**Only after completing this research should you proceed to the content calendar.**

Every content piece in the calendar MUST reference:
- **Target keyword(s)** from the research
- **Search intent** (why someone would search for this)
- **Competitive gap** (why ranking is achievable)

---

## Mandatory Skill Usage

The following skills MUST be used when executing content from this calendar:

1. **copywriting** — Every piece of publishable copy (blog posts, website copy, sales one-pagers, landing pages) MUST be written using the copywriting skill. This ensures headline alternatives, annotations, specificity checks, and CTA optimisation are applied.

2. **customer-research** — Before writing any content, check if VOC (voice of customer) research exists. If not, use the customer-research skill to find real customer language, pains, and objections to ground the content in reality.

3. **marketing-psychology** — When structuring persuasive content (pricing pages, comparison posts, CTAs, landing pages), apply relevant psychological principles from the marketing-psychology skill (anchoring, social proof, loss aversion, framing, etc.).

---

## Content Planning Principles

1. **Searchable > shareable**: Content that captures existing demand (search-optimized) compounds. Shareable content is a bonus.
2. **Align to funnel stage**: Every piece should serve awareness, interest, consideration, or decision.
3. **Repurpose deliberately**: One researched piece → blog post → social thread → email snippet → slide deck.
4. **Batch production**: Group similar content types for efficient production.
5. **Consistency beats volume**: Better to publish 1x/week consistently than burst/ghost.
6. **One file per content piece**: Each blog post, guide, or content asset gets its own file in `execution/content/`. Never combine multiple pieces in one file.

---

## Content Type Selection

### By Funnel Stage

| Stage | Content Types | Purpose |
|-------|-------------|---------|
| **Awareness** | Blog posts, social threads, videos, infographics | Get noticed by the right people |
| **Interest** | Guides, webinars, newsletters, podcasts | Educate and capture contact info |
| **Consideration** | Case studies, comparison pages, demos, free tools | Prove value and reduce risk |
| **Decision** | Testimonials, pricing content, trials, onboarding guides | Remove friction and close |

### By Channel

| Channel | Best Content Types | Frequency |
|---------|-------------------|-----------|
| **Blog** | Long-form guides, listicles, how-tos, comparisons | 1-2x/week |
| **Email** | Newsletter, nurture sequences, product updates | 1-2x/week |
| **LinkedIn** | Thought leadership, data posts, carousels | 3-5x/week |
| **Twitter/X** | Hot takes, threads, engagement | Daily |
| **YouTube** | Tutorials, walkthroughs, thought leadership | 1-2x/week |
| **Community** | Discussions, AMAs, user spotlights | Ongoing |

---

## Output

Save to `clients/<client-slug>/content-calendar.md`:

```markdown
# <Client Name> — Content Calendar

*Last updated: YYYY-MM-DD*
*Period: [e.g., Q3 2025, June 2025]*
*Based on: brief.md, gtm-strategy.md, channel-strategy.md*

---

## Content Pillars

1. **[Pillar 1]**: [topic/theme — why it matters to the audience]
2. **[Pillar 2]**: [topic/theme]
3. **[Pillar 3]**: [topic/theme]

---

## Production Plan

### Month 1 — [Month Year]

| Week | Publish Date | Content Piece | Type | Channel | Funnel Stage | Pillar | Status |
|------|-------------|---------------|------|---------|-------------|--------|--------|
| W1 | | | | | | | Draft/Due/Published |
| W2 | | | | | | | |
| W3 | | | | | | | |
| W4 | | | | | | | |

### Month 2 — [Month Year]

| Week | Publish Date | Content Piece | Type | Channel | Funnel Stage | Pillar | Status |
|------|-------------|---------------|------|---------|-------------|--------|--------|
| W5 | | | | | | | |
| ... | | | | | | | |

### Month 3 — [Month Year]

[Same structure]

---

## Repurposing Map

| Primary Content | Repurposed As | Channel |
|----------------|---------------|---------|
| [Blog: "Ultimate Guide to X"] | → Email series (3-part) | Email |
| | → LinkedIn carousel (key stats) | LinkedIn |
| | → Twitter thread (10 takeaways) | Twitter/X |
| | → Short video summary | YouTube |
| [Webinar: "How to solve Y"] | → Blog post recap | Blog |
| | → Email nurture sequence | Email |
| | → Social clips (3x 60s) | LinkedIn, Twitter |

---

## Content Production Workflow

| Step | Action | Owner | Timeline |
|------|--------|-------|----------|
| 1 | Research & outline | | D-14 |
| 2 | First draft | | D-10 |
| 3 | Review & feedback | | D-7 |
| 4 | Revision & editing | | D-5 |
| 5 | Design / formatting | | D-3 |
| 6 | Schedule & publish | | D-0 |
| 7 | Distribute & repurpose | | D+0 to D+7 |

---

## Topic Backlog

Content ideas ranked by priority (to fill future calendar slots):

| # | Topic Idea | Funnel Stage | Pillar | Keyword Target | Priority |
|---|-----------|-------------|--------|---------------|----------|
| 1 | | | | | High |
| 2 | | | | | High |
| 3 | | | | | Medium |
| ... | | | | | |
```

---

## Task-Specific Questions

1. What time period should the calendar cover? (1 month, 1 quarter, etc.)
2. How many pieces per week can you realistically produce?
3. Any key dates or events to plan around? (product launches, industry events, seasonal trends)
4. Who creates the content — in-house, freelance, or agency?
5. Any content types you can't produce? (e.g., video, long-form)

---

## Manifest Update

After saving, call the `update_manifest` tool with the client slug. This regenerates the manifest from actual file existence — it always reflects reality.

## Related Skills

- **client-brief**: The brief with audience and brand voice info
- **go-to-market**: GTM phases that the calendar should align to
- **channel-strategy**: Channel decisions that determine content formats
- **kpi-framework**: Content performance metrics
- **copywriting**: MUST be used for all publishable content
- **customer-research**: MUST be used before writing to ground content in VOC
- **marketing-psychology**: MUST be used for persuasive content structure
- **seo-keyword-research**: Provides keyword and search intent data for content planning
- **content-strategy**: Defines content pillars, topic clusters, and production sequencing — the calendar should align with content-strategy priorities if one exists
