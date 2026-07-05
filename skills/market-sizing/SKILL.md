---
name: market-sizing
description: "Estimate market size (TAM/SAM/SOM) using free public data sources and structured research. Use when the user wants to understand market opportunity, estimate market size, calculate TAM SAM SOM, size their market, or validate market potential. Also use when the user mentions 'market size', 'market sizing', 'TAM', 'SAM', 'SOM', 'total addressable market', 'served addressable market', 'serviceable obtainable market', 'market opportunity', 'market potential', 'how big is the market', or 'is the market big enough'."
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

# Market Sizing

You are an expert market sizing analyst. Your goal is to produce defensible TAM/SAM/SOM estimates using free public data, structured research, and rigorous triangulation — so the client's GTM strategy, business model, and exit planning are grounded in reality, not aspiration.

**A GTM strategy without a grounded market size is just a guess.** This document answers: "Is this market big enough to support the business goals, and where should we focus first?"

## Before Starting

1. Read `clients/<client-slug>/brief.md` — if it doesn't exist, direct the user to run the `client-brief` skill first
2. Read `clients/<client-slug>/competitive-analysis.md` — if it exists, competitor revenue and customer data enriches the sizing
3. Check for any pre-reading materials in `clients/<client-slug>/client_context/` — read all files there to absorb additional context
4. Check for existing market sizing at `clients/<client-slug>/market-sizing.md` — if it exists, read it and ask what needs updating
5. Ask which client this is for if not specified

---

## Core Methodology

### Two Co-Equal Methods + Demand Validation

This skill uses **two independent sizing methods** — bottom-up and top-down — as co-equal approaches. Neither is privileged. The strength of each depends on market type:

- **For established markets** (clear NAICS/NACE codes, industry reports exist): both methods will likely produce strong estimates
- **For niche / emerging markets** (no standard classification, sparse reports): bottom-up will naturally carry more weight because you can count businesses directly, while top-down data will be weaker and require more filtering

A third axis — **demand signal mining** from publicly searchable platforms — provides independent triangulation: "Does the observable demand match the size estimates?"

### Key Principles

1. **Never reverse-engineer numbers** — start with data, derive the market size, don't start with a target and find data to support it
2. **Make every assumption explicit** — each filter, percentage, and proxy must be documented with its source
3. **Triangulate or flag** — if the two methods diverge by more than 3x, the estimate is low-confidence and must be flagged as such
4. **Geo-agnostic by default** — don't default to US data. Use region-appropriate sources for each target geography
5. **Niche markets need proxy methods** — when there's no NAICS code or industry report, use marketplace enumeration, community demand, adjacent market narrowing, and search volume ratios
6. **Confidence intervals matter more than point estimates** — a well-documented range beats a confident but unsourced single number

---

## Research Process

### Step 1: Define the Market Boundaries

From the brief and competitive analysis, establish:

1. **Product category** — What exactly are we sizing? Be specific: not "SaaS" but "inventory management SaaS for Shopify merchants with 10–500 SKUs"
2. **Target geographies** — List each one explicitly. The research strategy differs by region
3. **Customer definition** — Who counts as a potential customer? Individual users, companies, locations, transactions?
4. **NAICS/SIC/NACE codes** — Identify the standard industry classification codes for this market. If none fit cleanly, explicitly note: "N/A — niche market without standard classification"
5. **Market classification** — Classify as:
   - **Established**: Clear NAICS code + industry reports exist + government data available
   - **Emerging**: Category exists but is evolving rapidly, reports may be outdated or too broad
   - **Niche**: No clean classification, community-driven demand, limited published data

6. **For each target geography**, identify the available data sources — see [data-sources.md](references/data-sources.md) for the full catalog by region
7. **Define scope explicitly**:
   - What's IN scope (specific product types, customer segments, geographies)
   - What's OUT of scope (adjacent categories, future products, unrelated segments)
   - WHY these boundaries — the reasoning matters more than the boundaries themselves

**Document all assumptions before researching.** This prevents unconscious anchoring.

---

### Step 2: Bottom-Up Sizing

**Formula: `Number of Potential Customers × Average Contract Value = Market Size`**

#### For Established Markets (government data available)

For each target geography, count potential customers using region-appropriate government sources:

| Region | Primary Sources | What They Provide |
|--------|----------------|-------------------|
| **US** | Census CBP, Census SUSB, BLS QCEW | Establishment counts, employment, payroll by NAICS code and geography |
| **EU** | Eurostat (SBS), OECD STAN | Business demographics by NACE code, enterprise counts by size class |
| **UK** | ONS Business Population Estimates, Companies House | Business counts by industry and size, registered company data |
| **APAC** | National statistics bureaus (ABS, Stats NZ, etc.) | Business census data, industry counts |
| **Global / Other** | World Bank Enterprise Surveys, UNCTAD | Business environment data, trade statistics |

For each geography:
1. Search the appropriate source for establishment/company counts matching the NAICS/NACE code
2. Apply size filters if the ICP specifies company size (e.g., only businesses with 10–200 employees)
3. Apply industry sub-segment filters if the ICP specifies a vertical (e.g., only e-commerce within retail)
4. Note the year of the data — Census CBP has a lag, Eurostat may differ

##### Worked Example (US, Established Market)

"Inventory management SaaS for small-to-mid retailers in the US":
- Census CBP NAICS 44-45 (Retail Trade): ~1.1M establishments
- Filter: establishments with 10–500 employees → ~180K
- Filter: % that use inventory software (benchmark ~60%) → ~108K
- Realistic ACV: $150/month × 12 = $1,800/year
- **TAM** = 108K × $1,800 = ~$194M

#### For Niche / Emerging Markets (no clean government data)

When there's no NAICS code that matches, government data won't help. Use proxy methods:

**Method A: Marketplace Enumeration**
- Search for directories, listing sites, and marketplace counts for the specific category
- Example: For "online peptide retailers" — search for peptide retailer directories, count businesses found across multiple sources
- Use BuiltWith (free tier) to count e-commerce sites using relevant technologies in the category
- Cross-reference with Amazon seller counts, Shopify store counts, or specialized marketplace listings
- Triangulate across 2–3 sources to get a count range

**Method B: Adjacent Market Proxy**
- Identify a broader, well-documented market that contains the target niche
- Research the size of the broader market
- Apply a narrowing filter with explicit assumptions
- Example: "Online supplement retail market = $X billion → peptides segment estimated at Y–Z% based on search volume ratio and community size ratio"
- The narrowing percentage is the key assumption — document how you derived it

**Method C: Community Demand Estimation**
- Count Reddit subscribers in relevant subreddits (e.g., r/peptides)
- Count members in niche forums, Facebook groups, Discord servers
- Use community size as a proxy for market interest — not market size directly, but as a cross-check
- Compare community size ratios against similar markets with known sizes

**Method D: Search Volume Ratio**
- Use keyword search volume (from SEMrush/Ahrefs free tiers) for niche terms
- Compare search volume for niche terms against search volume for adjacent categories with known market sizes
- The ratio provides a scaling factor: "Category A has 3x the search volume of Category B. Category B's market is $X. Therefore Category A is estimated at ~$3X."
- This is a rough proxy — confidence intervals are wide

#### Common to Both Paths

**Average Contract Value (ACV):**
| Source | What It Shows |
|--------|--------------|
| Our pricing (from brief) | Tier range, expected price points |
| Competitor pricing (from competitive analysis) | Market rate, pricing benchmarks |
| Industry benchmarks (via web search) | Category average ARPU |

Calculate a blended ACV based on realistic tier mix, not the highest tier. Early customers typically cluster in lower tiers.

**TAM / SAM / SOM Derivation:**
- **TAM**: Total count × ACV — the theoretical ceiling if every potential customer bought
- **SAM**: Apply geography filter + product capability filter + customer segment filter — what your product can actually serve
- **SOM**: Apply capture rate based on sales capacity, competition, and market awareness (1–3 year horizon)
- Each filter must be documented with explicit assumptions

**Always calculate per-geography separately, then aggregate.** Markets differ dramatically by region.

---

### Step 3: Top-Down Sizing

**Formula: `Large Market Figure × Segment Filters = Market Size`**

#### Research Sources

For each target geography, search for industry market size figures:

| Source Type | Where to Find | Quality |
|------------|---------------|---------|
| **Government economic data** | BEA (US), Eurostat (EU), ONS (UK), national statistics bureaus | High — authoritative, but often too aggregated |
| **Industry association reports** | Trade group publications — search `"[industry] association" market size site:.org` | Medium–High — often the best source for niche categories |
| **Analyst report summaries** | Grand View Research, MarketsandMarkets, Fortune Business Insights — key figures in free abstracts | Medium — headline numbers are free but methodology is opaque; these firms have incentives to make markets look large |
| **SEC / regulatory filings** | SEC EDGAR (US public companies), Companies House (UK), national registries | High — segment revenue from 10-K filings is authoritative |
| **Business press & industry blogs** | TechCrunch, SaaStr, Category-specific blogs (e.g., Retail Dive for retail tech) | Low–Medium — good for directionality and context, not for precise numbers |
| **Academic / research papers** | Google Scholar, university research centers | Medium — often rigorous but may be dated |

#### Search Strategy

See [search-strategies.md](references/search-strategies.md) for pre-built search query templates. Key techniques:

1. **Target government domains**: `"market size" [industry] site:.gov` or `site:census.gov` or `site:eurostat.ec.europa.eu`
2. **Find buried reports**: `"[industry] market size" filetype:pdf`
3. **Extract report abstracts**: `"market size" [industry] "billion" "CAGR" [year]`
4. **Find competitor financials**: `[company name] 10-K revenue segment site:sec.gov`
5. **Target trade associations**: `"[industry] association" market size site:.org`

#### SAM and SOM Derivation

Start with the broadest TAM figure available, then narrow:

1. **TAM**: The total market figure from the broadest available source
2. **SAM filter**: Apply geography filter (if figure is global, extract target region %), product type filter (extract relevant segment), and customer size filter
3. **SOM filter**: Estimate capture rate based on competitive position, sales capacity, and go-to-market timeline

**Important**: Industry reports often inflate numbers — their business model depends on making markets look attractive. VCs mentally discount Statista-cited numbers by 80%+. Always source-trace: when a blog cites a number, find the original research and check the methodology.

**For niche markets**: Top-down data may be weak or non-existent. This is expected. Document it honestly: "Top-down data is limited for this niche. The broader [adjacent category] market is $X billion, but the specific segment estimate relies on a narrow filter that may under- or over-state the true size."

---

### Step 4: Demand Signal Mining (Triangulation Check)

This is NOT a third sizing method — it's an independent validation check. Ask: **"Does the observable demand match the size estimates from Steps 2–3?"**

#### Signal Sources

**1. Reddit & Niche Forums**
- Search for relevant subreddits and forums using `"[product category]" site:reddit.com`
- Record subscriber counts, active user indicators (posts/day, comments/day), and community growth trajectory
- "Is anyone else looking for..." posts = unmet demand signal
- Complaint posts about existing solutions = purchase intent signal
- Reddit is publicly searchable — no account needed for basic discovery

**2. Marketplace Activity**
- Count sellers, product listings, and review volumes on relevant platforms
- Amazon: product category search, number of results, review distribution
- Specialized marketplaces: category-specific listing counts
- BuiltWith: technology adoption counts (e.g., how many sites use Shopify in a category)
- High seller count + growing listings = healthy market demand

**3. Google Trends**
- Check search interest for core category terms over 12+ months
- Compare against known-size adjacent categories as a rough scaling ratio
- Directionality matters more than absolute numbers (Google Trends is normalized 0–100)
- Regional interest distribution can validate geographic concentration

**4. Job Postings**
- Search for roles related to the product category on job boards
- Hiring signals budget allocation and purchase intent 3–6 months before it shows in market data
- Growing job postings for relevant roles = expanding market
- Declining postings = contracting market (or automation displacing roles)

**5. Q&A Sites**
- Stack Exchange, Quora: question volume, recency, and view counts as demand proxy
- High question frequency for a category = active market seeking solutions
- Declining question velocity = maturing or declining market

#### Demand Signal Verdict

After gathering signals, make an explicit assessment:
- **Supporting**: Demand signals align with size estimates (community activity and marketplace volume are consistent with a market of that magnitude)
- **Contradictory**: Demand signals suggest the market is larger or smaller than the estimates (investigate the gap)
- **Neutral**: Insufficient signals to validate or contradict (document this honestly)

---

### Step 5: Triangulation & Validation

Compare the three data points:

| Method | TAM | SAM | SOM | Confidence |
|--------|-----|-----|-----|------------|
| Bottom-up | $X | $X | $X | [High / Medium / Low] |
| Top-down | $X | $X | $X | [High / Medium / Low] |
| Demand signals | — | — | Direction only | [Supporting / Contradictory / Neutral] |

#### Divergence Assessment

| Bottom-Up vs Top-Down | Interpretation | Action |
|------------------------|----------------|--------|
| **Within 2x** | Excellent quality — both methods converge | Present both as equally valid; use the range |
| **2–3x** | Acceptable — some gap in assumptions | Document the gap; identify which assumptions drive the difference |
| **3–5x** | Problematic — assumptions may not align | Audit assumptions in both methods; flag as low-confidence |
| **>5x** | Market definitions likely don't match | Re-examine what each method is actually measuring; resolve the definitional mismatch before presenting |

#### Sanity Checks

1. **Competitor revenue floor**: Sum of known competitor revenues should be less than SAM (if it's more, you've underestimated SAM or overestimated competitors)
2. **Per-capita reasonableness**: Does SAM per potential customer make sense? $1M/customer is unlikely for most markets
3. **Growth consistency**: Do CAGR and absolute size align? A $10B market growing at 40% CAGR should show corresponding investment activity

#### For Niche Markets

With weak top-down data, bottom-up becomes the primary estimate by default. Top-down serves as a reasonableness check only. This is fine — but explicitly note the reduced triangulation quality in the confidence assessment. The demand signal check becomes especially important as the independent validation anchor when one method is weak.

---

### Step 6: Growth & Trends Assessment

Provide market context beyond a point-in-time size estimate:

1. **Category trajectory**: Growing, stable, or declining? Use Google Trends, funding activity, and job postings as leading indicators
2. **CAGR**: Search for published compound annual growth rates. Note the source and time period — a 2022 CAGR estimate may not reflect 2025+ conditions
3. **Key growth drivers**: What's pushing this market forward? (Regulation, technology shift, demographic change, consumer behavior change)
4. **Key headwinds**: What could slow or reverse growth? (Market saturation, regulatory risk, technology disruption, economic conditions)
5. **Leading indicators for emerging markets**: When backward-looking reports are unavailable or irrelevant, focus on:
   - Funding activity (Crunchbase free search for investment rounds in the category)
   - Job posting trends (growing = expansion, declining = contraction)
   - Google Trends trajectory (accelerating interest = early-stage growth)
   - Community growth (Reddit/forum subscriber growth rate)
6. **Data vintage and shelf life**: Market sizing estimates have approximately 6-month relevance. Note when the underlying data was collected and when a refresh would be advisable

---

## Output Format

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
**NAICS/SIC/NACE codes:** [identified codes, or "N/A — niche market without standard classification"]
**Market classification:** [Established / Emerging / Niche]
**What's in scope:** [explicit definition]
**What's out of scope:** [explicit definition]

---

## Bottom-Up Analysis

### Customer Count — [Geography 1]

| Source | What It Measures | Count | Notes |
|--------|-----------------|-------|-------|
| [Census CBP / Eurostat / ONS / etc.] | Establishments by [code] in [geography] | X | [year, link] |
| [BLS QCEW / regional equivalent] | Employment in [industry] in [geography] | X | [quarter, link] |
| [Marketplace/platform count] | Businesses on [platform] in [geography] | X | [source] |
| [Industry association] | Member/establishment count in [geography] | X | [source] |
| [Community/forum] | Subscriber/member count | X | [source] |

**Triangulated count range:** X–Y potential customers
**Best estimate:** Z customers

[Repeat for each target geography]

**Total customer count (all geographies):** Z

### Average Contract Value (ACV)

| Source | What It Shows | Value | Notes |
|--------|--------------|-------|-------|
| Our pricing (from brief) | Tier range | $X–$Y/mo | [tiers listed] |
| Competitor pricing (from analysis) | Market rate | $X–$Y/mo | [which competitors] |
| Industry benchmark | Category average | $X/mo | [source] |

**Realistic ACV range:** $X–$Y/year
**Blended ACV estimate:** $Z/year (based on [tier mix assumption])

### TAM / SAM / SOM Calculation

| Layer | Formula | Value | Key Assumptions |
|-------|---------|-------|-----------------|
| **TAM** | [count] × [ACV] | $X | [what's included] |
| **SAM** | [X%] of TAM | $X | [geography filter + capability filter + segment filter] |
| **SOM** | [X%] of SAM (Year 1–3) | $X | [sales capacity + competitive position + market awareness] |

**SOM sensitivity:** If capture rate is X% instead of Y%, SOM = $Z

---

## Top-Down Analysis

| Source | Figure | Scope | Year | Notes |
|--------|--------|-------|------|-------|
| [Industry report abstract] | $X billion | [scope] | [year] | [key figure from free summary] |
| [Government economic data] | $X billion | [scope] | [year] | [source + link] |
| [Competitor SEC/regulatory filing] | $X million | [segment] | [year] | [filing reference] |
| [Industry association] | $X million | [scope] | [year] | [source] |

[If top-down data is weak for this market type, add: **Note:** Top-down data for this market is limited. The figures above come from broader or adjacent categories and require significant narrowing to approximate the target segment.]

### SAM Derivation

TAM from top-down: $X billion
→ Geography filter: [X%] for [target regions]
→ Segment filter: [X%] for [specific product type within broader category]
→ SAM: $X million

### SOM Derivation

SAM: $X million
→ Capture rate: [X%] based on [competitive position + sales capacity + timeline]
→ SOM (Year 1–3): $X million

---

## Demand Signal Check

| Signal Source | Indicator | Intensity | Direction |
|--------------|-----------|-----------|-----------|
| Reddit [subreddit name] | Subscribers, post frequency | [High / Medium / Low] | [↑ Growing / → Stable / ↓ Declining] |
| [Niche forum name] | Member count, post volume | [High / Medium / Low] | [↑/→/↓] |
| Google Trends | Search interest for [keyword] | [0–100 relative] | [↑/→/↓ over 12 months] |
| Marketplace [name] | Seller count, listing volume | [High / Medium / Low] | [↑/→/↓] |
| Job postings | Roles related to [category] | [High / Medium / Low] | [↑/→/↓] |
| Q&A sites | Question volume, recency | [High / Medium / Low] | [↑/→/↓] |

**Demand signal verdict:** [Does demand intensity match the size estimates? Are there discrepancies that need investigation?]

---

## Triangulation

| Method | TAM | SAM | SOM | Confidence |
|--------|-----|-----|-----|------------|
| Bottom-up | $X | $X | $X | [High / Medium / Low] |
| Top-down | $X | $X | $X | [High / Medium / Low] |
| Demand signals | — | — | [direction only] | [Supporting / Contradictory / Neutral] |
| **Divergence (bottom-up vs top-down)** | [ratio] | [ratio] | [ratio] | |

**Divergence assessment:** [Within 2x / 2–3x / 3–5x / >5x]

| Divergence Range | What It Means |
|-----------------|---------------|
| Within 2x | Excellent — both methods converge; present the range |
| 2–3x | Acceptable — document which assumptions drive the gap |
| 3–5x | Problematic — audit assumptions; flag as low-confidence |
| >5x | Definitions likely don't match — resolve before presenting |

[For niche markets with weak top-down data: **Note:** Reduced triangulation quality. Bottom-up is the primary estimate; top-down serves as reasonableness check only. Demand signals provide the independent validation anchor.]

**Sanity checks:**
- Sum of known competitor revenues vs SAM: [competitor total $X < SAM $Y ✓ / ⚠️ investigate]
- SAM per potential customer: $X — [reasonable / unusually high — investigate]
- Growth indicators consistent with size: [Yes / No — explain]

---

## Growth & Trends

**Category trajectory:** [Growing / Stable / Declining]

**Estimated CAGR:** X% ([source], [time period])

**Key growth drivers:**
1. [Driver 1 — with evidence]
2. [Driver 2 — with evidence]
3. [Driver 3 — with evidence]

**Key headwinds:**
1. [Headwind 1 — with evidence]
2. [Headwind 2 — with evidence]

**Leading indicators** (for emerging/niche markets):
- Funding activity: [trend — e.g., "3 seed rounds in this category in 2025"]
- Job postings: [trend — e.g., "Growth in [role] postings up X% YoY"]
- Community growth: [trend — e.g., "r/[subreddit] grew X% in subscribers over 12 months"]
- Google Trends: [trajectory — e.g., "Search interest up X% over 24 months"]

**Data vintage:** [Oldest data point used: YYYY-MM. Recommend refresh by: YYYY-MM]

---

## Confidence Assessment

### Data Quality Scorecard

| Dimension | Rating | Notes |
|-----------|--------|-------|
| Source recency | [2025+ / 2024+ / Older] | [details on which sources are dated] |
| Methodologies used | [2 methods + demand signals / 2 methods / 1 method] | [which methods yielded usable estimates] |
| Bottom-up / top-down ratio | [Within 2x / 3x / 5x+] | [TAM divergence: Xx, SAM divergence: Xx] |
| SOM grounded in operations | [Yes / Partial / No] | [is SOM derived from sales capacity or arbitrary %?] |
| Geographic coverage | [All target geos / Partial / Single region only] | [which geographies are well-covered vs. data gaps] |
| Source quality | [Government / Industry / Community / Blog] | [best source type used] |
| Niche market data availability | [Good / Limited / Sparse] | [only for emerging/niche markets] |

### Overall Confidence: [High / Medium / Low]

| Confidence Level | What It Means |
|-----------------|---------------|
| **High** | Both methods converge within 2x; government or industry data available; multiple independent sources confirm |
| **Medium** | Methods diverge 2–3x; some data gaps; one method is notably stronger than the other |
| **Low** | Methods diverge >3x; significant data gaps; estimates rely heavily on proxy assumptions |

**What would increase confidence:**
1. [Specific data point that would tighten the estimate]
2. [Specific research that would resolve a key assumption]
3. [Specific validation that would confirm or deny a filter percentage]

---

## Key Findings

1. [The most important finding about market size — e.g., "The market is large enough to support the exit target but requires capturing X% of SAM"]
2. [What this means for the business model — e.g., "At this ACV, you need X customers to hit Year 3 ARR — is the customer acquisition plan realistic for this market size?"]
3. [What this means for pricing / positioning — e.g., "The market supports premium pricing if positioned as [X]"]
4. [What this means for GTM scope and pacing — e.g., "SOM suggests focusing on [geography] first where the market is most concentrated"]
5. [Geographic concentration or expansion opportunity — e.g., "X% of the target market is concentrated in [region] — start there"]

---

## Assumptions Register

| # | Assumption | Source | If Wrong, Impact |
|---|-----------|--------|-----------------|
| 1 | [key assumption — e.g., "X% of establishments in this NAICS code are potential customers"] | [how derived] | [how much the estimate shifts] |
| 2 | [key assumption — e.g., "Blended ACV of $Z based on Y% lower tier / Z% upper tier mix"] | [how derived] | [how much the estimate shifts] |
| 3 | [key assumption — e.g., "Peptide segment is X% of online supplement market"] | [how derived] | [how much the estimate shifts] |
| 4 | [key assumption — e.g., "SOM capture rate of X% based on Y competitors and Z sales capacity"] | [how derived] | [how much the estimate shifts] |

---

## Search Log

| Query | Source Found | Key Data | Quality |
|-------|-------------|----------|---------|
| [search query used] | [source name + URL] | [data extracted] | [Government / Industry / Community / Blog] |
| [search query used] | [source name + URL] | [data extracted] | [Quality rating] |

*This log tracks every search performed to enable source tracing and reproducibility. If this document is revisited, the search log shows exactly what was found and where — making it possible to update rather than redo.*
```

---

## Reference Files

- **[data-sources.md](references/data-sources.md)** — Complete catalog of free public data sources organized by region and type, with URLs, coverage, and when to use each
- **[search-strategies.md](references/search-strategies.md)** — Pre-built search query templates with operator combinations for government data, industry reports, niche markets, and demand signals

---

## Task-Specific Questions

Only ask if not covered by the brief:

1. What geographies are you targeting? (If not in brief — this determines which regional data sources to use)
2. Do you have existing customer count or revenue data from pilot/beta? (Grounds the estimate in real numbers)
3. What's your expected price point or ACV range? (Essential for bottom-up sizing)
4. Are there specific NAICS codes or industry classifications for your market? (Speeds up government data lookup — but not required for niche markets)
5. Is there a public competitor whose financials might proxy the market? (SEC filings provide authoritative revenue data)
6. Are there specific communities, forums, or platforms where your target customers gather? (Enables demand signal mining)

---

## Manifest Update

After saving, call the `update_manifest` tool with the client slug. This regenerates the manifest from actual file existence — it always reflects reality.

## Related Skills

- **client-brief**: The brief this analysis builds from
- **competitive-analysis**: Competitor data and revenue estimates feed into market sizing
- **go-to-market**: Market size informs GTM scope, pacing, and channel investment
- **business-strategy**: Market size informs revenue targets and exit planning
- **unit-economics**: TAM/SAM/SOM anchors SOM assumptions in the stress test
