
# Market Sizing Skill — Spec

## Overview

Add a **market-sizing** skill to pi-marketing-conductor that estimates TAM/SAM/SOM using free public data sources and targeted web search strategies. The skill reads ICP, target geographies, and product category from existing context (brief, competitive analysis), performs structured research, and produces a defensible market sizing document that feeds into GTM strategy, business strategy, and unit economics.

## Motivation

Currently, the pipeline jumps from competitive analysis directly to GTM strategy with no quantitative market sizing. This means:
- GTM strategies lack grounding in actual market opportunity
- Business strategy revenue targets are aspirational rather than derived
- Unit economics SOM estimates are unanchored
- Founders can't validate whether the market supports their exit goals

A market sizing phase between competitive analysis and GTM strategy fills this gap.

## Design Decisions

### 1. Both Methods Equal Weight
Bottom-up (count potential customers × ACV) and top-down (industry reports → filter) are presented as co-equal approaches. The skill runs both and the reader sees which has stronger evidence for their specific market. For niche B2B markets where industry reports don't exist, bottom-up naturally becomes primary by default.

### 2. Triangulation with Demand Signals
A third axis — demand signal mining from publicly searchable platforms (Reddit, niche forums, Q&A sites, marketplace directories) — provides independent validation. Not a full method on its own, but a triangulation check: "does demand signal intensity match the size estimates?"

### 3. Geo-Agnostic by Default
The skill must NOT default to US-only data. The process is:
1. **Identify target geographies** from the brief (explicit or inferred)
2. **For each geography**, use region-appropriate sources:
   - US: Census CBP, BLS QCEW, FRED, BEA, SEC EDGAR
   - EU: Eurostat, OECD
   - UK: ONS (Office for National Statistics)
   - APAC: World Bank, national statistics bureaus
   - Global: World Bank, OECD, UNCTAD
3. **For niche markets** or markets in regions without good government data, fall back to:
   - Marketplace directory counts (e.g., Amazon seller counts, Shopify store counts)
   - Community/forum size (Reddit subscriber counts, niche forum member counts)
   - Competitor customer counts (from websites, case studies, review counts)
4. **When government data is unavailable**, explicitly note this and use proxy methods with appropriate confidence adjustments

### 4. Niche Market Strategy (Proxy Methods)
For markets like "online peptide retailers" where there's no clean NAICS code and no industry report:
- **Adjacent market proxy**: Find the broader market (e.g., "online supplement retail") and apply a narrowing filter based on the specific segment
- **Marketplace enumeration**: Count businesses on relevant platforms (Amazon marketplace, Shopify stores via BuiltWith, specialized directories)
- **Community demand**: Reddit subscriber counts, forum post volume, Google Trends comparison against known-size markets
- **Competitor-based proxy**: Sum competitor revenues (from public filings or headcount × revenue-per-employee benchmarks) to establish a market floor
- **Search volume as proxy**: Compare keyword search volume against adjacent categories with known market sizes

### 5. No Paid APIs or Services
All research uses web_search with targeted operators and freely accessible public data. This includes Reddit (publicly searchable), forums, government databases, and free tiers of commercial services.

### 6. Position in Dependency Graph
```
brief.md → competitive-analysis.md → market-sizing.md → gtm-strategy.md
                                                           → business-strategy.md
                                                           → unit-economics.md
```

## Phase 1: Create SKILL.md and Reference Files

### Files to Create

1. **`skills/market-sizing/SKILL.md`** — The skill definition following the standard contract pattern
2. **`skills/market-sizing/references/data-sources.md`** — Catalog of free data sources organized by region and type
3. **`skills/market-sizing/references/search-strategies.md`** — Pre-built search query templates with operator combinations

### SKILL.md Structure

Follow existing pattern exactly: frontmatter → role → before starting → process → output format → questions → manifest update → related skills.

#### Frontmatter
```yaml
---
name: market-sizing
description: "Estimate market size (TAM/SAM/SOM) using free public data sources and structured research. Use when the user wants to understand market opportunity, estimate market size, calculate TAM SAM SOM, size their market, or validate market potential. Also use when the user mentions 'market size', 'market sizing', 'TAM', 'SAM', 'SOM', 'total addressable market', 'served addressable market', 'serviceable obtainable market', 'market opportunity', 'market potential', 'how big is the market', or 'is the market big enough'."
metadata:
  version: 1.0.0
---
```

#### Before Starting
1. Read `clients/<client-slug>/brief.md` — mandatory (ICP, product category, geographies, pricing)
2. Read `clients/<client-slug>/competitive-analysis.md` — if exists (competitor revenue, market gaps, competitor customer counts)
3. Read `clients/<client-slug>/client_context/` — pre-reading materials
4. Check for existing `clients/<client-slug>/market-sizing.md` — if exists, read and ask what needs updating

#### Core Process (6 Steps)

**Step 1: Define the Market Boundaries**
- From brief: ICP definition, product category, target geographies, industry verticals
- From competitive analysis (if available): competitor customer counts, pricing tiers
- Identify NAICS/SIC codes for the market (if applicable — niche markets may not have one)
- For each target geography, identify the available data sources (see data-sources reference)
- Define TAM/SAM/SOM scope explicitly (what's in, what's out, and why)
- Document assumptions before researching — this prevents reverse-engineering numbers
- **Classify the market**: Established (clear NAICS code + industry reports) vs. Emerging/Niche (no clean code, community-driven demand)

**Step 2: Bottom-Up Sizing**

*For established markets with clean NAICS codes:*
- Count potential customers using regional government sources:
  - US: Census CBP/SUSB (establishment counts by NAICS, geography), BLS QCEW (employment), FRED
  - EU: Eurostat (business demographics by NACE), OECD data
  - UK: ONS (business population estimates)
  - Global/other: World Bank, national statistics bureaus
- Determine realistic ACV from brief pricing, competitor pricing, and market benchmarks
- Calculate: `Count × ACV = Market Size`

*For niche/emerging markets without clean data:*
- **Marketplace enumeration**: Count businesses on relevant platforms using web search
  - E.g., for "online peptide retailers": search for peptide retailers, count from directories, marketplace listings, BuiltWith technology adoption data
- **Community demand estimation**: Reddit subscriber counts, niche forum member counts, Facebook group sizes
- **Adjacent market proxy**: Find the broader market and apply narrowing filters with explicit assumptions
  - E.g., "online supplement retail market = $X billion → peptide segment estimated at X% based on [evidence]"
- **Search volume ratio method**: Compare search volume for niche keywords against adjacent keywords with known market sizes

Common to both paths:
- Derive TAM, SAM, SOM separately with explicit narrowing assumptions
- Always calculate per-geography separately then aggregate

**Step 3: Top-Down Sizing**

Using web_search for industry reports and market data:
- Search for industry market size figures from:
  - Government economic data (BEA industry output, regional economic accounts)
  - Industry association reports (trade group publications, often the best source for niche markets)
  - Report abstracts (Grand View Research, MarketsandMarkets — key figures in free summaries)
  - SEC EDGAR filings for public competitors (10-K segment revenue)
  - Industry analyses in business press (TechCrunch, SaaS market maps, industry blogs)
- Apply percentage filters for SAM and SOM based on geography, segment, and product scope
- Note: industry reports often inflate numbers — discount and source-trace
- For niche markets, the top-down path may produce weaker data — document this honestly

**Step 4: Demand Signal Mining (Triangulation Check)**
This is NOT a third sizing method — it's a validation check against the numbers from Steps 2–3.

- **Reddit & forums**: Search for community size, post frequency, and sentiment in relevant subreddits and niche forums
  - Subscriber counts, active user indicators, post volume trends
  - "Is anyone else looking for..." posts = unmet demand signal
  - Complaint posts about existing solutions = purchase intent signal
- **Marketplace activity**: Number of sellers, product listings, review volumes on relevant platforms
- **Google Trends**: Directionality check — is the category growing, stable, or declining? Compare against known-size categories as a rough scaling ratio
- **Job postings**: Search for roles related to the product category on job boards — hiring signals budget allocation and purchase intent
- **Q&A sites**: Stack Exchange, Quora — question volume and recency as demand proxy

Ask: "Does the demand signal intensity match the size estimates?" If not, investigate the gap.

**Step 5: Triangulation & Validation**
- Compare bottom-up and top-down estimates
- Cross-check against demand signal intensity directionality
- If bottom-up and top-down divergence >3x: audit assumptions, flag as low-confidence, recommend further research
- If divergence 2-3x: acceptable but document the gap
- If divergence <2x: excellent — both methods converge
- Sanity check: competitor revenue totals should be <SAM
- For niche markets with weak top-down data: bottom-up becomes de facto primary, note the reduced triangulation quality

**Step 6: Growth & Trends Assessment**
- Search for CAGR data, growth projections, and trend signals
- Identify market drivers and headwinds
- Note data vintage and shelf life (market sizing estimates have ~6-month relevance)
- For emerging markets: focus on leading indicators (funding activity, job postings, Google Trends trajectory) more than backward-looking reports

#### Output Format

Save to `clients/<client-slug>/market-sizing.md`:

```markdown
# <Client Name> — Market Sizing

*Last updated: YYYY-MM-DD*
*Based on brief: clients/<client-slug>/brief.md*

---

## Market Definition

**Product category:** [from brief]
**Target customer (ICP):** [from brief]
**Target geographies:** [from brief — list each]
**NAICS/SIC codes:** [identified codes, or "N/A — niche market without standard classification"]
**Market classification:** [Established / Emerging / Niche]
**What's in scope:** [explicit definition]
**What's out of scope:** [explicit definition]

---

## Bottom-Up Analysis

### Customer Count — [Geography 1: e.g., United States]

| Source | What It Measures | Count | Notes |
|--------|-----------------|-------|-------|
| [Census CBP / Eurostat / ONS / etc.] | Establishments by [code] | X | [year, link] |
| [BLS QCEW / regional equivalent] | Employment in [industry] | X | [quarter, link] |
| [Marketplace/platform count] | Businesses on [platform] | X | [source] |
| [Industry association] | Member/establishment count | X | [source] |
| [Community/forum] | Subscriber/member count | X | [source] |

**Triangulated count range:** X–Y potential customers
**Best estimate:** Z customers

[Repeat for each target geography]

**Total customer count:** Z (across all geographies)

### Average Contract Value (ACV)

| Source | What It Shows | Value | Notes |
|--------|--------------|-------|-------|
| Our pricing (from brief) | Tier range | $X–$Y/mo | [tiers] |
| Competitor pricing (from analysis) | Market rate | $X–$Y/mo | [competitors] |
| Industry benchmark | Category average | $X/mo | [source] |

**Realistic ACV range:** $X–$Y/year
**Blended ACV estimate:** $Z/year (based on [tier mix assumption])

### TAM / SAM / SOM Calculation

| Layer | Formula | Value | Assumptions |
|-------|---------|-------|-------------|
| **TAM** | [count] × [ACV] | $X | [assumptions] |
| **SAM** | [X%] of TAM | $X | [geography + capability filters] |
| **SOM** | [X%] of SAM (Year 1–3) | $X | [sales capacity + competition + awareness] |

---

## Top-Down Analysis

| Source | Figure | Scope | Year | Notes |
|--------|--------|-------|------|-------|
| [Industry report abstract] | $X billion | [scope] | [year] | [key figure from free summary] |
| [Government economic data] | $X billion | [scope] | [year] | [source + link] |
| [Competitor SEC filing] | $X million | [segment] | [year] | [filing reference] |
| [Industry association] | $X million | [scope] | [year] | [source] |

[Bold note if top-down data is weak for this market type]

### SAM Derivation
TAM from top-down: $X billion → SAM filter: [X%] → SAM: $X million

### SOM Derivation
SAM: $X million → SOM capture rate: [X%] → SOM: $X million

---

## Demand Signal Check

| Signal Source | Indicator | Intensity | Direction |
|--------------|-----------|-----------|-----------|
| Reddit [subreddit name] | Subscribers, post frequency | [High/Medium/Low] | [↑ Growing / → Stable / ↓ Declining] |
| [Niche forum] | Member count, post volume | [High/Medium/Low] | [↑/→/↓] |
| Google Trends | Search interest for [keyword] | [0–100] | [↑/→/↓ over 12 months] |
| Marketplace [name] | Seller count, listing volume | [High/Medium/Low] | [↑/→/↓] |
| Job postings | Roles related to [category] | [High/Medium/Low] | [↑/→/↓] |

**Demand signal verdict:** [Does demand intensity match the size estimates? Any discrepancies?]

---

## Triangulation

| Method | TAM | SAM | SOM | Confidence |
|--------|-----|-----|-----|------------|
| Bottom-up | $X | $X | $X | [High/Medium/Low] |
| Top-down | $X | $X | $X | [High/Medium/Low] |
| Demand signals | — | — | [direction only] | [supporting / contradictory / neutral] |
| **Divergence (bottom-up vs top-down)** | [ratio] | [ratio] | [ratio] | |

**Divergence assessment:** [Within 2x / 2-3x / >3x — interpretation]

**For niche markets with weak top-down data:** Bottom-up is the primary estimate. Top-down serves as a reasonableness check only. Note reduced triangulation quality in confidence assessment.

---

## Growth & Trends

**Category trajectory:** [Growing / Stable / Declining]
**Estimated CAGR:** X% ([source])
**Key growth drivers:**
1. [Driver]
2. [Driver]
3. [Driver]

**Key headwinds:**
1. [Headwind]
2. [Headwind]

**Trend signals:** [Google Trends trajectory, Reddit community growth, funding activity, job posting trends]

---

## Confidence Assessment

### Data Quality Scorecard

| Dimension | Rating | Notes |
|-----------|--------|-------|
| Source recency | [2025+ / 2024+ / Older] | [details] |
| Methodologies used | [2 methods / 2 + demand signals] | [which methods] |
| Bottom-up/top-down ratio | [Within 2x / 3x / 5x+] | [details] |
| SOM grounded in operations | [Yes / Partial] | [details] |
| Geographic coverage | [All target geos / Partial / US-only] | [which geos covered well] |
| Source quality | [Government / Industry / Community / Blog] | [primary sources] |
| Niche market data availability | [Good / Limited / Sparse] | [details — only for niche markets] |

### Overall Confidence: [High / Medium / Low]

**What would increase confidence:**
1. [Specific data point needed]
2. [Specific research needed]
3. [Specific validation needed]

---

## Key Findings

1. [The most important finding about market size]
2. [What this means for the business model]
3. [What this means for pricing / positioning]
4. [What this means for GTM scope and pacing]
5. [Geographic concentration or expansion opportunity, if relevant]

---

## Assumptions Register

| # | Assumption | Source | If Wrong, Impact |
|---|-----------|--------|-----------------|
| 1 | [assumption] | [source] | [impact on estimate] |
| 2 | [assumption] | [source] | [impact on estimate] |
| 3 | [assumption] | [source] | [impact on estimate] |

---

## Search Log

| Query | Source Found | Key Data | Quality |
|-------|-------------|----------|---------|
| [search query used] | [source name] | [data extracted] | [Government/Industry/Community/Blog] |
| [search query used] | [source name] | [data extracted] | [Quality rating] |

*This log tracks every search performed to enable source tracing and reproducibility.*
```

#### Task-Specific Questions
1. What geographies are you targeting? (If not in brief)
2. Do you have existing customer count or revenue data from pilot/beta?
3. What's your expected price point or ACV range?
4. Are there specific NAICS codes or industry classifications for your market?
5. Is there a public competitor whose financials might proxy the market?
6. Are there specific communities, forums, or platforms where your target customers gather?

#### Related Skills
- **client-brief**: The brief this analysis builds from
- **competitive-analysis**: Competitor data and revenue estimates feed into market sizing
- **go-to-market**: Market size informs GTM scope, pacing, and channel investment
- **business-strategy**: Market size informs revenue targets and exit planning
- **unit-economics**: TAM/SAM/SOM anchors SOM assumptions in the stress test

### data-sources.md Reference File

Catalog of free public data sources organized by:

**By Region:**
- **US**: Census CBP, SUSB, Economic Census, AIES, BLS QCEW/OES, FRED, BEA, SEC EDGAR
- **EU**: Eurostat (business demographics, NACE codes), OECD Data & Input-Output Tables
- **UK**: ONS Business Population Estimates, Companies House (free search)
- **APAC**: World Bank, national statistics bureaus (ABS Australia, Stats NZ, Statistik Bundesamt for DE, etc.)
- **Global**: World Bank Open Data, UNCTAD, OECD

**By Type (geo-agnostic):**
- Industry association directories and reports (search: `"[industry] association" market size site:.org`)
- Marketplace/platform counts (Amazon seller directories, Shopify store counts via BuiltWith, specialized directories)
- Community platforms (Reddit, niche forums, Facebook groups, Discord servers)
- Search demand (Google Trends, keyword volume proxies)
- Company databases (Crunchbase free, LinkedIn public search, G2/Capterra category pages)

**For Niche Markets (special section):**
- Adjacent market proxy method
- Search volume ratio method
- Community demand estimation method
- Marketplace enumeration method
- Competitor revenue sum (market floor)

For each source: URL, what it provides, when to use it, limitations, geographic coverage

### search-strategies.md Reference File

Pre-built search query templates organized by approach:

**Government data searches:**
- US: `"market size" [industry] site:census.gov`, `NAICS [code] establishment count site:census.gov`
- EU: `[industry] market size site:eurostat.ec.europa.eu`
- UK: `[industry] business count site:ons.gov.uk`
- Generic: `"market size" [industry] [geography] site:.gov`

**Industry reports:**
- `"[industry] market size" filetype:pdf`
- `"market size" [industry] "billion" "CAGR"`
- `"[industry] association" market size site:.org`

**Competitor financials:**
- `[company name] 10-K revenue segment site:sec.gov`
- `[company name] annual report revenue [year]`

**Niche market searches:**
- `[product category] retailers list` / `[product category] directory`
- `"[product category]" site:reddit.com` (community size + demand signals)
- `"[product category]" forum members` (niche forum discovery)
- `"[product category]" site:amazon.com` / `site:shopify.com` (marketplace enumeration)
- `[product category] Google Trends` (directionality)

**Demand signals:**
- `site:reddit.com/r/[subreddit] subscribers [product category]`
- `"[product category]" job postings [year]`
- `[product category] funding raised` (investment activity as growth signal)

Each template: search string, what it finds, worked example, quality level expected

## Phase 2: Register in the Deliverable System

### Changes to `extensions/index.ts`

Add market-sizing to the `DELIVERABLES` array:

```typescript
{ name: "Market Sizing", file: "market-sizing.md", category: "Research", blocks: "GTM scope, business-strategy exit math" },
```

Position it in the Research category alongside Customer Research and Content/Keyword Research.

### Update to Critical Path

The critical path in `createManifest()` should include `market-sizing.md` after `competitive-analysis.md`:

```typescript
const criticalPath = [
  "brief.md", "competitive-analysis.md", "market-sizing.md", "positioning.md", "gtm-strategy.md",
  // ... rest unchanged
];
```

### Update Related Skills in Existing SKILL.md Files

Add `market-sizing` as a related skill to:

- **competitive-analysis** (`skills/competitive-analysis/SKILL.md`): Add "market-sizing: Market sizing uses competitor data and revenue estimates from competitive analysis" to Related Skills section
- **go-to-market** (`skills/go-to-market/SKILL.md`): Add "market-sizing: Market size informs GTM scope, pacing, and channel investment" to Related Skills
- **business-strategy** (`skills/business-strategy/SKILL.md`): Add "market-sizing: Market size informs revenue targets and exit planning" to Related Skills
- **unit-economics** (`skills/unit-economics/SKILL.md`): Add "market-sizing: TAM/SAM/SOM anchors SOM assumptions in the stress test" to Related Skills

## Phase 3: Update Pipeline Templates

### Changes to `prompts/full-strategy.md`

Insert market-sizing as step 3 between customer-research and positioning in the pipeline:

Current (Step 3 sequence):
1. competitive-analysis
2. customer-research
3. positioning-workshop
4. go-to-market
...

After change:
1. competitive-analysis
2. customer-research
3. **market-sizing** ← NEW: estimates TAM/SAM/SOM using free public data, reads brief + competitive analysis + customer research
4. positioning-workshop
5. go-to-market
...

Also update the Pipeline Order Rationale section to add:

**Why market-sizing after customer-research?** Customer research reveals demand language and pain intensity — this informs what segment of the broader market is actually buying. Market sizing needs both competitive landscape and customer demand evidence to produce credible numbers. Positioning and GTM then operate with grounded market size data rather than assumptions.

### Update README.md

1. Add market-sizing to the Research skills table
2. Update the dependency graph to show:
```
competitive-analysis ──→ market-sizing ──→ go-to-market, business-strategy, unit-economics
```
3. Update skills count from 23 to 24
4. Add `market-sizing.md` to the directory convention listing

## Validation

### V1 Checks (single-file changes)
- SKILL.md follows the exact contract pattern (frontmatter, role, before starting, process, output, questions, manifest update, related skills)
- Reference files are well-structured markdown
- No broken internal links

### V2 Checks (multi-file changes within module)
- `extensions/index.ts` compiles without errors (`npx tsc --noEmit`)
- DELIVERABLES array has market-sizing entry with correct file path and category
- Critical path includes market-sizing.md in correct position
- Manifest generation includes market-sizing in the Research category

### V3 Checks (cross-cutting)
- Related skills sections in competitive-analysis, go-to-market, business-strategy, unit-economics are updated
- full-strategy.md pipeline includes market-sizing step
- No circular dependencies introduced
- README dependency graph is consistent with actual skill references
- Process handles both established markets (government data) and niche markets (proxy methods) clearly

## Files Changed

| File | Change | Phase |
|------|--------|-------|
| `skills/market-sizing/SKILL.md` | Create | 1 |
| `skills/market-sizing/references/data-sources.md` | Create | 1 |
| `skills/market-sizing/references/search-strategies.md` | Create | 1 |
| `extensions/index.ts` | Add DELIVERABLES entry + update critical path | 2 |
| `skills/competitive-analysis/SKILL.md` | Add market-sizing to Related Skills | 2 |
| `skills/go-to-market/SKILL.md` | Add market-sizing to Related Skills | 2 |
| `skills/business-strategy/SKILL.md` | Add market-sizing to Related Skills | 2 |
| `skills/unit-economics/SKILL.md` | Add market-sizing to Related Skills | 2 |
| `prompts/full-strategy.md` | Insert market-sizing step + rationale | 3 |
| `README.md` | Update dependency graph + skills table | 3 |

## Niche Market Worked Example: Online Peptide Retailers

To validate the design handles niche B2B markets, here's how the skill would approach "online peptide retailers":

1. **Market Definition**: No clean NAICS code. Product = peptides sold online direct-to-consumer or to clinics. Geographies = target markets from brief.

2. **Bottom-Up** (primary for this case):
   - Search for peptide retailer directories, count businesses found
   - BuiltWith: count e-commerce sites using peptide-related keywords
   - Reddit r/peptides subscriber count + post frequency (demand signal)
   - Adjacent proxy: "online supplement retail market" ($X billion) → peptides segment estimated at X–Y% based on [search volume ratio, community size ratio]
   - ACV: average order value from competitor pricing × purchase frequency

3. **Top-Down** (weak for this case):
   - Search for "peptide market size" — likely find pharmaceutical peptide market reports (too broad) rather than specifically online retail
   - Apply narrowing: pharmaceutical peptide market → direct-to-consumer online segment
   - Explicitly note: "Top-down data is weak for this niche. The broader pharmaceutical peptide market figure is not directly comparable."

4. **Demand Signals** (critical triangulation for niche):
   - Reddit r/peptides: subscriber count, post frequency, sentiment
   - Google Trends: "peptides" search interest trajectory
   - Marketplace: peptide product listings on Amazon, specialized platforms
   -论坛/forums: niche peptide community forums

5. **Triangulation**: With weak top-down data, bottom-up becomes de facto primary. Demand signals provide the independent check. Confidence rating is explicitly "Low–Medium" with the gap documented.

This is exactly the pattern the skill needs to handle well — and it's fundamentally different from a NAICS-code-lookup approach.
