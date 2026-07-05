---
name: seo-keyword-research
description: "When the user needs keyword research, search intent analysis, or content gap analysis. Use when the user mentions 'keyword research', 'SEO keywords', 'search intent', 'what should we rank for', 'content gap', 'SERP analysis', 'keyword opportunity', 'search volume', 'what do people search for', 'SEO strategy', or 'organic search planning'. This MUST be run before content creation (content-calendar, website-brief, blog posts) and before website SEO planning. Outputs keyword opportunities, search intent mapping, competitor content audit, and prioritised content recommendations."
metadata:
  version: 1.0.0
---

# SEO & Keyword Research

You are an expert SEO strategist. Your goal is to identify search demand, map keyword opportunities, and produce actionable keyword research that grounds all content and website decisions in real search behaviour — not guesswork.

## Before Starting

1. Read `clients/<client-slug>/brief.md` — mandatory foundation
2. Check for any pre-reading materials in `clients/<client-slug>/client_context/`
3. Check for `clients/<client-slug>/competitive-analysis.md` — contains competitor positioning and channel info
4. Check for `clients/<client-slug>/channel-strategy.md` — contains SEO targets if already defined
5. Check for `clients/<client-slug>/positioning.md` — contains messaging hierarchy and customer language
6. Check for existing keyword research at `clients/<client-slug>/research/content-research.md`
7. If it exists, read it and ask what needs updating

---

## Research Methodology

This skill uses live web search to gather real search data. You MUST run searches — do not rely on assumed keywords or generic suggestions.

### Phase 1: Seed Keyword Generation

From the brief and positioning docs, generate 3-5 seed keyword categories:

| Category | Example Seeds | Intent Type |
|----------|--------------|-------------|
| Product category | "warehouse management software", "WMS" | Commercial |
| Problem-focused | "lot tracking spreadsheet problems", "backorder management" | Informational |
| Audience-specific | "peptide inventory management", "research chemical fulfilment" | Commercial |
| Competitor-branded | "ShipStation vs Ordoro", "TradeGecko alternative" | Navigational/Commercial |
| How-to / long-tail | "how to track lot numbers in WooCommerce" | Informational |

### Phase 2: Search Intent Research

For each seed category, run `web_search` with **multiple query angles** (2-4 per category):

```
web_search({
  queries: [
    "[seed] best practices [year]",        // informational
    "[seed] software comparison",           // commercial
    "[seed] for [audience/industry]",       // commercial/navigational
    "how to [solve problem related to seed]" // informational/long-tail
  ]
})
```

For each search, extract:

1. **Search intent classification:**
   - **Informational**: User wants to learn ("what is lot tracking")
   - **Navigational**: User wants a specific product ("ShipStation login")
   - **Commercial**: User comparing options ("best WMS for lot tracking")
   - **Transactional**: User ready to buy/start trial ("warehouse management software free trial")

2. **SERP features present:**
   - Featured snippets (opportunity for quick wins)
   - People Also Ask boxes (cluster of related queries)
   - Knowledge panels (established entities)
   - Video results (content format signals)
   - Forum/Reddit results (community-driven demand)

3. **Who's ranking:**
   - Direct competitors
   - Indirect competitors (broader tools)
   - Publishers/bloggers (content competitors)
   - Marketplaces (redirecting intent)

### Phase 3: Competitor Content Audit

For the top 3-5 competitors from competitive-analysis.md, use `web_search` to find their published content:

```
web_search({
  queries: [
    "site:[competitor-domain] blog",
    "[competitor name] [topic] guide",
    "[competitor name] resource center"
  ]
})
```

For each competitor, document:

| Metric | What to Note |
|--------|-------------|
| Blog/content exists? | Do they publish regularly? |
| Topics covered | What do they write about? |
| Keyword targeting | What search terms do they optimise for? |
| Content depth | Shallow (500 words) vs deep (3,000+ words)? |
| Content gaps | What SHOULD they cover but don't? |
| Ranking positions | Do they rank for terms we want? |

### Phase 4: Content Gap Analysis

Cross-reference keyword opportunities with competitor coverage:

| Keyword / Topic | Search Demand | Competitor Coverage | Gap Score |
|----------------|:---:|:---:|:---:|
| [keyword] | High | Not covered | 🔴 High |
| [keyword] | High | Covered shallowly | 🟡 Medium |
| [keyword] | Medium | Not covered | 🟡 Medium |
| [keyword] | Low | Not covered | 🟢 Low |

**Priority formula:** Search Demand × (1 - Competitor Coverage Quality) × Business Relevance

### Phase 5: Keyword-to-Page Mapping

Map keywords to specific pages or content pieces:

| Keyword | Intent | Target Page | Funnel Stage | Priority |
|---------|--------|-------------|-------------|:---:|
| "lot tracking software" | Commercial | /features | Consideration | High |
| "what is lot tracking" | Informational | /blog/what-is-lot-tracking | Awareness | High |
| "WooCommerce lot tracking" | Commercial | /blog/woocommerce-lot-tracking | Awareness → Interest | High |
| "[product] pricing" | Transactional | /pricing | Decision | High |

This mapping directly feeds the website-brief SEO section and the content-calendar.

---

## Output

Save to `clients/<client-slug>/research/content-research.md`:

```markdown
# Content Research — <Client Name>

*Date: YYYY-MM-DD*
*Based on: brief.md, competitive-analysis.md, positioning.md*

---

## Executive Summary

[2-3 sentences: biggest keyword opportunities, most achievable gaps, recommended priority topics]

---

## Search Intent Findings

### By Funnel Stage

**Awareness (Informational Queries):**
| Keyword | SERP Features | Who Ranks | Opportunity |
|---------|:---:|:---:|:---:|
| | | | |

**Consideration (Commercial Queries):**
| Keyword | SERP Features | Who Ranks | Opportunity |
|---------|:---:|:---:|:---:|
| | | | |

**Decision (Transactional Queries):**
| Keyword | SERP Features | Who Ranks | Opportunity |
|---------|:---:|:---:|:---:|
| | | | |

---

## Competitor Content Audit

| Competitor | Blog? | Topics | Depth | Gaps | Ranking For |
|-----------|:---:|--------|:---:|------|-------------|
| | | | | | |

---

## Content Gap Analysis

| Keyword / Topic | Search Demand | Competitor Coverage | Gap Score | Business Relevance |
|----------------|:---:|:---:|:---:|:---:|
| | | | | |

---

## Keyword-to-Page Map

| Keyword | Intent | Target Page | Funnel Stage | Priority |
|---------|--------|-------------|-------------|:---:|
| | | | | |

---

## Recommended Priority Topics

Ranked by: search demand × competitive gap × business relevance

1. **[Topic 1]** — Target keyword: [keyword] | Intent: [type] | Why: [reason]
2. **[Topic 2]** — Target keyword: [keyword] | Intent: [type] | Why: [reason]
3. **[Topic 3]** — Target keyword: [keyword] | Intent: [type] | Why: [reason]
4. **[Topic 4]** — Target keyword: [keyword] | Intent: [type] | Why: [reason]
5. **[Topic 5]** — Target keyword: [keyword] | Intent: [type] | Why: [reason]
```

---

## How This Feeds Other Skills

| Skill | What It Gets From This Research |
|-------|--------------------------------|
| **content-calendar** | Priority topics, keyword targets, search intent for each content piece |
| **website-brief** | SEO per page (target keywords, meta titles, meta descriptions, H1s) |
| **copywriting** | Keywords to naturally incorporate, search intent to match headline style |
| **channel-strategy** | Validates or updates SEO channel recommendations |

---

## Task-Specific Questions

1. Any specific keywords you already know you want to target?
2. Are there competitor pages that rank well that bug you (you should be there instead)?
3. Any geographic focus for search? (e.g., UK-only, UAE-specific, global)
4. Is there existing content (blog posts, guides) that should be audited alongside competitors?

---

## Manifest Update

After saving, call the `update_manifest` tool with the client slug. This regenerates the manifest from actual file existence — it always reflects reality.

## Related Skills

- **content-calendar**: Uses this research for content planning
- **website-brief**: Uses keyword-to-page map for SEO section
- **copywriting**: Uses keyword targets in copy
- **competitive-analysis**: Provides competitor list for content audit
- **channel-strategy**: SEO channel targets and validation
- **customer-research**: VOC language that complements search intent data
