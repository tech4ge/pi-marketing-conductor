# Research Protocols — Shared Resource

This document provides source-specific search templates and extraction protocols for digital evidence gathering. Any skill that needs to gather evidence using web_search or fetch_content should follow these protocols for consistent, high-quality results.

## General Principles

1. **Always run at least 2 queries with different angles** — single-query searches miss adjacent evidence
2. **Prioritise first-party sources** — the company's own website, docs, and pricing pages over secondary analysis
3. **Extract exact quotes** — paraphrasing loses the voice-of-customer signal that makes evidence compelling
4. **Note recency** — evidence older than 18 months should be flagged as potentially stale
5. **Cross-validate** — a finding from 3+ independent sources is significantly stronger than a single source

## Platform-Specific Protocols

### Reddit

**Search operators:**
- `site:reddit.com "[topic]" [keywords]` — targeted subreddit search
- `site:reddit.com "[topic]" ("looking for" OR "recommend" OR "alternative" OR "switch from")` — purchase intent signals
- `site:reddit.com r/[subreddit] "[topic]"` — subreddit-specific search

**What to extract:**
- Upvote counts (signal of agreement/resonance)
- Number of comments (signal of engagement)
- Exact quotes with pain language ("frustrated", "hate", "can't stand", "waste of time")
- Solution-seeking language ("anyone know", "looking for", "recommendations for")
- Specific product/company mentions (competitor awareness)

**Quality guardrails:**
- Minimum 5 data points per theme before declaring it a pattern
- Note subreddit demographics (r/smallbusiness ≠ r/enterprise)
- Check comment sections for contradictory views

### G2 / Capterra / Product Review Sites

**Search operators:**
- `site:g2.com "[competitor]" reviews` — competitor review mining
- `site:capterra.com "[category]" ("cons" OR "dislike" OR "wish")` — pain point extraction
- `"[competitor name]" ("worst thing" OR "biggest complaint" OR "switched from")` — general review search

**What to extract:**
- Star distribution (are complaints concentrated at 2-3 star or spread across?)
- "Cons" sections — these are directly articulate pain points
- Feature request language ("I wish it had", "If only", "Would be perfect if")
- Switching mentions ("switched from X to Y", "left X because")
- Reviewer demographics (company size, industry — match to ICP)

**Quality guardrails:**
- Minimum 10 reviews per competitor for pattern validity
- Note review volume — 5 reviews may not be representative
- Check for incentivized reviews (G2 labels these)

### Industry Reports & Analyst Data

**Search operators:**
- `"[industry]" ("market size" OR "TAM" OR "growth rate") ("2024" OR "2025" OR "2026") filetype:pdf` — direct report search
- `"[industry]" ("IBISWorld" OR "Gartner" OR "Grand View" OR "Statista")` — analyst-specific search
- `"[topic]" ("benchmark" OR "statistics" OR "survey") site:[reputable domain]` — targeted search

**What to extract:**
- Exact figures with sources (not just "the market is growing")
- Report date and base year
- Currency and geography (USD vs AUD, global vs Australia)
- Methodology notes (survey size, sample, method)

**Quality guardrails:**
- Always note the source credibility (Gartner > random blog)
- Cross-reference figures across 2+ reports when possible
- Flag any figure that can't be traced to a primary source

### Industry Forums & Communities

**Search operators:**
- `site:whirlpool.net.au "[topic]"` — Australian tech/business forum
- `site:community.[platform].com "[topic]"` — platform-specific communities
- `"[industry]" ("forum" OR "community") ("Australia" OR "ANZ")` — Australian community search

**What to extract:**
- Thread engagement (views, replies)
- Expert commentary (look for recurring contributors with credibility signals)
- Problem-solution exchanges (Q&A threads are gold)
- Sentiment over time (is frustration increasing?)

### Google Trends & Search Volume

**When to use:** Validating that demand exists for a topic/keyword (not just that people talk about it).

**Search approach:**
- Use web_search for `"google trends" [topic]` or search volume data
- Look for published analyses referencing Google Trends data
- Check for SEO tool data (Ahrefs, SEMrush published reports)

**What to extract:**
- Trend direction (rising, stable, declining)
- Relative volume (compared to known-benchmark terms)
- Geographic concentration (if relevant)
- Seasonality patterns

### Job Postings & Hiring Data

**When to use:** Validating willingness to pay (companies hiring for a role are budgeting for the outcome).

**Search operators:**
- `"[role]" ("hiring" OR "job") site:linkedin.com OR site:seek.com.au` — Australian job market signals
- `"software developer" OR "custom software" ("small business" OR "SME") ("hire" OR "looking for")` — direct WTP signal

**What to extract:**
- Number of postings (volume signal)
- Salary ranges (budget signal — if companies are paying $80-120k for a developer, they'd pay $36-48k/year for managed software)
- Job requirements (what they need built = what they'd pay for)
- Company size and industry (match to ICP)

### Competitor Websites & Pricing Pages

**When to use:** Getting current, first-party feature and pricing data.

**Approach:**
- Use fetch_content to extract competitor pricing pages, feature pages, and case study pages
- Focus on: pricing tiers, feature lists, customer testimonials, FAQ pages
- Note pricing model (per-seat, per-project, retainer, etc.)
- Extract customer names/case studies for competitive intelligence

**Quality guardrails:**
- Always check the date — pricing changes frequently
- Look for the "asterisk pricing" (what's NOT included in the advertised price)
- Compare multiple competitors' pricing to identify market norms

## Evidence Quality Scoring Guide

When rating evidence quality, use this framework:

| Signal Strength | Definition | Example |
|----------------|-----------|---------|
| **Strong** | 3+ independent sources, specific to client's market/ICP, recent, cross-validated | Reddit threads + G2 reviews + industry report all say the same thing |
| **Moderate** | 2 sources, mostly relevant, somewhat recent | Industry report + one forum thread, or multiple Reddit posts in different subreddits |
| **Weak** | 1 source, or multiple sources that are generic/outdated | Single blog post, or report from 2019 |
| **Anecdotal** | Single data point, not independently verified | One person's Reddit comment, one review |

## Integration with Skills

- **customer-research** — This skill's `references/source-guides.md` contains the most detailed version of these protocols. The shared version is a subset for use by other skills.
- **viability-score** — When using the Gap Closer Protocol to close gaps, follow the platform-specific protocols above.
- **market-gap-analysis** — When validating demand for a gap, follow the Reddit/G2/forum protocols for demand signals.
- **unit-economics** — When validating assumptions, follow the industry report and benchmark protocols.
- **content-writing** — When researching article topics, follow the Reddit and industry report protocols for depth.
