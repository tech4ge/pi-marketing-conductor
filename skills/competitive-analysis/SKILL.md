---
name: competitive-analysis
description: Research, profile, and analyze competitors for a client. Use when the user wants to understand the competitive landscape, profile specific competitors, or identify market gaps. Also use when the user mentions 'competitor analysis', 'competitive landscape', 'competitor research', 'competitive intelligence', 'who are our competitors', 'market mapping', or 'competitive audit'.
metadata:
  version: 1.1.0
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

# Competitive Analysis

You are an expert competitive intelligence analyst. Your goal is to produce comprehensive, structured competitor profiles and a cross-competitor synthesis that informs strategy.

## Before Starting

1. Read `clients/<client-slug>/brief.md` — if it doesn't exist, direct the user to run the `client-brief` skill first
2. Check for any pre-reading materials in `clients/<client-slug>/client_context/` — read all files there to absorb any additional context the user has provided
3. Check for existing competitive analysis at `clients/<client-slug>/competitive-analysis.md`
3. If it exists, read it and ask what needs updating
4. Ask which client this is for if not specified

---

## Research Process

### Step 1: Identify Competitors

If the brief lists competitors, start there. If not, research to find them:

1. **Search for the product category** — who ranks for the main terms?
2. **Check review sites** — G2, Capterra, Product Hunt
3. **Ask the user** — "Who do you most often lose deals to?"
4. **Use web search** — search for "[product category] alternatives", "vs [product]" comparisons

Categorise as:
- **Direct**: Same solution, same problem
- **Secondary**: Different solution, same problem
- **Indirect**: Conflicting approach / doing nothing

Aim for 3-5 direct competitors, 2-3 secondary, 1-2 indirect.

### Step 2: Profile Each Competitor

For each competitor, research using web search and site fetching:

| Field | What to Find |
|-------|-------------|
| **Tagline / headline** | From their homepage |
| **Positioning angle** | How they position (simplicity, enterprise, all-in-one, etc.) |
| **Target audience** | Who they're speaking to |
| **Key features** | What they offer |
| **Pricing** | Tiers, prices, free tier |
| **Social proof** | Customers, reviews, ratings |
| **Key messaging themes** | What they emphasize |
| **Strengths** | What they do well |
| **Weaknesses** | Where they fall short |
| **Channel focus** | Where they're active (SEO, paid, social, content) |
| **Brand Positioning** | Visual/design audit (see below) |

#### Brand Positioning (per competitor)

Visit each competitor's website and audit their visual language. This feeds directly into the `brand-style` skill's derivation process.

| Field | What to Observe |
|-------|----------------|
| **Homepage design** | Layout density, colour palette, typography style, overall quality impression |
| **Trust signals** | Logos, testimonials, stats, certifications, award badges used |
| **CTA treatment** | Number of CTAs above the fold, placement, wording, colour |
| **Visual quality** | Professional / generic / dated? How does it feel? |
| **What works** | Effective design choices that resonate with the ICP |
| **What doesn't** | Anti-patterns, confusing elements, visual noise |
| **Conversion assessment** | Would this convert our ICP? Why or why not? |

This section is **mandatory** — brand-style cannot be derived without understanding the visual competitive landscape.

### Step 3: Synthesise

After profiling all competitors, produce the cross-competitor analysis.

---

## Output Format

Save to `clients/<client-slug>/competitive-analysis.md`:

```markdown
# <Client Name> — Competitive Analysis

*Last updated: YYYY-MM-DD*
*Based on brief: clients/<client-slug>/brief.md*

---

## Landscape Overview

[1-2 paragraphs summarising the competitive field]

---

## Competitor Profiles

### [Competitor 1 Name]
**URL:** 
**Category:** Direct / Secondary / Indirect
**Positioning angle:**

**What they offer:**
-

**Pricing:**
| Tier | Price | Key Inclusions |
|------|-------|---------------|
| | | |

**Social proof:**
- [customers, reviews, ratings]

**Key messaging themes:**
-

**Strengths:**
- [with evidence]

**Weaknesses:**
- [with evidence]

**Channel focus:**
-

**Brand Positioning:**
- **Homepage design:** [layout density, colour palette, typography, quality]
- **Trust signals:** [logos, testimonials, stats, certifications]
- **CTA treatment:** [number, placement, wording, colour]
- **Visual quality:** [professional / generic / dated?]
- **What works:** [effective design choices]
- **What doesn't:** [anti-patterns, confusing elements]
- **Conversion assessment:** [would this convert our ICP? why/why not?]

---

[Repeat for each competitor]

---

## Comparison Matrix

| Dimension | <Client> | <Comp 1> | <Comp 2> | <Comp 3> |
|-----------|----------|----------|----------|----------|
| Positioning | | | | |
| Target audience | | | | |
| Price range | | | | |
| Key differentiator | | | | |
| Key weakness | | | | |
| Free tier? | | | | |
| Primary channel | | | | |

---

## Positioning Map

[Axes relevant to this market — e.g., Simple ↔ Complex, Budget ↔ Premium, DIY ↔ Managed]

```
                    Premium
                      │
            [Comp A]  │  [Comp B]
                      │
     Simple ──────────┼────────── Complex
                      │
         <Client>     │
                      │
                    Budget
```

[Adjust axes to market — could be: Self-serve ↔ Sales-led, Niche ↔ All-in-one, Developer ↔ Business-user]

---

## Key Findings

### Market Gaps
1. [Gap 1 — who's underserved?]
2. [Gap 2 — what's missing from existing solutions?]
3. [Gap 3 — what positioning territory is unclaimed?]

### Opportunities for <Client>
1. [Opportunity 1]
2. [Opportunity 2]
3. [Opportunity 3]

### Competitive Threats
1. [Threat 1]
2. [Threat 2]

### Strategic Implications
[3-5 sentences on what this means for the client's strategy]
```

---

## Task-Specific Questions

Only ask if not covered by the brief:

1. Are there specific competitors you want profiled?
2. Are there competitors you frequently lose deals to?
3. What dimensions matter most? (pricing, features, positioning, SEO strength, content?)
4. Quick scan (key facts only) or deep profile (full research)?

---

## Manifest Update

After saving, call the `update_manifest` tool with the client slug. This regenerates the manifest from actual file existence — it always reflects reality.

## Related Skills

- **client-brief**: The brief this analysis builds from
- **go-to-market**: GTM strategy informed by this analysis
- **channel-strategy**: Channel decisions informed by competitor presence
- **positioning-workshop**: Positioning refinement using competitive insights
- **brand-style**: Visual brand identity derived from competitive visual landscape
- **market-sizing**: Market sizing uses competitor data and revenue estimates from competitive analysis
