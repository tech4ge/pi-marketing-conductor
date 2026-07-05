# Market Sizing — Free Data Sources Catalog

A region-by-region and type-by-type guide to free public data sources for estimating market size. Use this alongside [search-strategies.md](search-strategies.md) for targeted search queries.

---

## By Region

### United States

#### US Census Bureau — County Business Patterns (CBP)
- **URL**: https://www.census.gov/programs-surveys/cbp.html
- **What it provides**: Annual establishment counts, employment, and payroll by NAICS code at national, state, county, and metro levels
- **When to use it**: Primary source for counting businesses by industry and geography in the US. Use for bottom-up customer count estimation
- **Limitations**: Data lag of ~18 months; revenue data is suppressed for cells with <3 firms (confidentiality); NAICS codes may not perfectly map to your product category
- **Geographic coverage**: US only
- **API**: Free API available at https://www.census.gov/programs-surveys/cbp/data/api.html

#### US Census Bureau — Statistics of US Businesses (SUSB)
- **URL**: https://www.census.gov/programs-surveys/susb.html
- **What it provides**: Establishment counts and receipts by firm size and NAICS code. Essential for SMB vs enterprise segmentation
- **When to use it**: When you need to split the market by company size (e.g., "how many firms with 10–50 employees?"). More granular size breakdowns than CBP
- **Limitations**: Updated less frequently than CBP; same confidentiality suppression rules
- **Geographic coverage**: US only

#### US Census Bureau — Economic Census
- **URL**: https://www.census.gov/programs-surveys/economic-census.html
- **What it provides**: The most comprehensive measure of US business activity — conducted every 5 years. Product-level statistics, geographic area statistics, and establishment/firm size statistics
- **When to use it**: When you need deep, detailed industry data. The gold standard for US market sizing
- **Limitations**: Only updated every 5 years (latest available may be several years old). Detailed tables require navigating data.census.gov which can be complex
- **Geographic coverage**: US only
- **Data access**: https://data.census.gov

#### US Census Bureau — Annual Integrated Economic Survey (AIES)
- **URL**: https://www.census.gov/programs-surveys/aies.html
- **What it provides**: Consolidated annual business survey with national and subnational data on business revenues, expenses, and assets by NAICS
- **When to use it**: When you need annual (not just 5-year) revenue data by industry
- **Limitations**: Relatively new survey; historical depth may be limited
- **Geographic coverage**: US only
- **API**: Free API at https://www.census.gov/data/developers/data-sets/aies.html

#### BLS — Quarterly Census of Employment and Wages (QCEW)
- **URL**: https://www.bls.gov/cew/
- **What it provides**: Quarterly employment and wage data by industry (NAICS) and geography, covering 95%+ of US jobs
- **When to use it**: Strong proxy for demand intensity when direct revenue data is suppressed by Census. More current than CBP (quarterly updates)
- **Limitations**: Employment is a proxy for business activity, not a direct revenue measure. Some industries are excluded (agriculture, private households)
- **Geographic coverage**: US only

#### BLS — Occupational Employment and Wage Statistics (OES)
- **URL**: https://www.bls.gov/oes/
- **What it provides**: Wage rates and employment counts by occupation and industry
- **When to use it**: Useful for labor cost benchmarking and workforce demand signals — growing employment in specific roles = growing market
- **Limitations**: Occupation-based, not establishment-based; less directly useful for counting businesses
- **Geographic coverage**: US only

#### FRED (Federal Reserve Economic Data)
- **URL**: https://fred.stlouisfed.org/
- **What it provides**: Over 800,000 data series from the St. Louis Fed, including industry output, personal consumption expenditures, credit conditions, and macro indicators
- **When to use it**: When you need macro-level industry output or economic indicators to contextualize market size. The most underused free resource in US market research
- **Limitations**: Data is macro-level — won't give you establishment counts or niche segment data. Best for top-down validation
- **Geographic coverage**: US primarily, some international series

#### BEA (Bureau of Economic Analysis)
- **URL**: https://www.bea.gov/
- **What it provides**: GDP by industry, digital economy satellite accounts, regional economic data. Detailed industry-level output data
- **When to use it**: When you need industry-level GDP contribution data for top-down sizing. Good for validating that your market estimate is a reasonable fraction of the broader industry
- **Limitations**: Industry-level data is more aggregated than Census. Not useful for niche segments
- **Geographic coverage**: US only

#### SEC EDGAR
- **URL**: https://www.sec.gov/cgi-bin/browse-edgar
- **What it provides**: Public company financial filings (10-K, 10-Q, 8-K). Direct source for revenue figures, segment breakdowns, and market commentary
- **When to use it**: When there are public competitors in the market. 10-K filings contain segment revenue, customer counts, and management's market size estimates
- **Limitations**: Only covers public companies. Segment definitions may not match your market exactly. Private competitors have no filings here
- **Geographic coverage**: US-listed public companies (may have global operations)

---

### European Union

#### Eurostat — Structural Business Statistics (SBS)
- **URL**: https://ec.europa.eu/eurostat/web/structural-business-statistics
- **What it provides**: Business demographics by NACE code (EU equivalent of NAICS): enterprise counts, employment, turnover, and value added by industry, size class, and member state
- **When to use it**: Primary source for EU market sizing — equivalent to US Census CBP but covering all EU member states
- **Limitations**: Data lag of ~2 years. NACE codes don't always map cleanly to NAICS. Not all member states report all variables
- **Geographic coverage**: EU 27 member states (+ EFTA countries for some series)

#### Eurostat — Business Demography
- **URL**: https://ec.europa.eu/eurostat/web/business-demography
- **What it provides**: Birth, death, and survival rates of enterprises by NACE code. Active enterprise counts by size class
- **When to use it**: For understanding market dynamism — is the number of businesses in this category growing or shrinking? Also useful for getting active enterprise counts
- **Limitations**: Same lag and coverage issues as SBS
- **Geographic coverage**: EU 27 + EFTA

#### OECD Data & Input-Output Tables
- **URL**: https://data.oecd.org/ and https://www.oecd.org/en/data/datasets/input-output-tables.html
- **What it provides**: Industry-level output, value added, employment, investment for OECD countries from 1970 onwards. Harmonized input-output tables map inter-industry flows across 80+ economies
- **When to use it**: For international market sizing beyond the EU. Input-output tables are especially valuable for understanding supply chain positioning
- **Limitations**: Less granular than national statistics. Harmonization means some country-specific nuance is lost
- **Geographic coverage**: 80+ OECD and partner economies

---

### United Kingdom

#### ONS — Business Population Estimates
- **URL**: https://www.ons.gov.uk/businessindustryandtrade/businessactivitysizeandlocation
- **What it provides**: Annual estimates of the number of private sector businesses in the UK, by industry, region, and employment size band
- **When to use it**: Primary source for UK market sizing — equivalent to US Census CBP
- **Limitations**: Based on a combination of ONS data and modeling — not a census. Some industry categories are broad
- **Geographic coverage**: UK only

#### Companies House
- **URL**: https://www.gov.uk/government/organisations/companies-house
- **What it provides**: Free search of all registered companies in the UK. You can search by company type, SIC code, and incorporation date
- **When to use it**: For directly counting companies by SIC code. Useful when ONS data is too aggregated
- **Limitations**: Registration doesn't mean active — many registered companies are dormant. Doesn't include sole traders (who don't need to register)
- **Geographic coverage**: UK only

---

### Asia-Pacific

#### Australian Bureau of Statistics (ABS)
- **URL**: https://www.abs.gov.au/
- **What it provides**: Australian business counts, industry data, and economic statistics by ANZSIC code
- **When to use it**: When Australia is a target market. Similar data structure to US Census
- **Limitations**: Australian market only. Some detailed data requires paid access
- **Geographic coverage**: Australia only

#### Stats NZ
- **URL**: https://www.stats.govt.nz/
- **What it provides**: New Zealand business demographics, industry statistics, and economic indicators by ANZSIC code
- **When to use it**: When New Zealand is a target market
- **Limitations**: Small market — data suppression rules may apply to niche categories
- **Geographic coverage**: New Zealand only

#### Japan — Statistics Bureau
- **URL**: https://www.stat.go.jp/english/
- **What it provides**: Economic Census, Establishment and Enterprise Census data for Japan
- **When to use it**: When Japan is a target market
- **Limitations**: Language barrier — English-language data may be limited. JSIC (Japanese industry classification) differs from NAICS/NACE
- **Geographic coverage**: Japan only

#### National statistics bureaus for other APAC markets
- Search for: `[country name] statistics bureau` or `[country name] business census`
- Coverage and quality varies significantly. Singapore (DOS), South Korea (KOSTAT), and India (MOSPI) have reasonable English-language data

---

### Global

#### World Bank Open Data
- **URL**: https://data.worldbank.org/
- **What it provides**: Free and open access to global development data including GDP, trade, demographics, and industry indicators for 200+ countries
- **When to use it**: When you need international market context, especially for emerging markets. Enterprise surveys include business demographics for developing economies
- **Limitations**: Less granular than national statistics. Industry data may be at a very high level of aggregation
- **Geographic coverage**: 200+ countries

#### UNCTAD (UN Conference on Trade and Development)
- **URL**: https://unctad.org/
- **What it provides**: International trade, investment, and development statistics. Maritime, digital economy, and FDI data
- **When to use it**: For cross-border market sizing, international trade flows, and digital economy statistics
- **Limitations**: Focused on trade and investment rather than business demographics
- **Geographic coverage**: Global

---

## By Type (Geo-Agnostic)

### Industry Association Reports

Many trade associations publish free market size estimates, member directories, and annual industry reviews. These are often the most specific data available for niche categories.

**How to find them**: Search `"[industry] association" market size site:.org` or `"[industry] trade group" annual report`

| What to Look For | Search Strategy |
|-----------------|-----------------|
| Market size estimates | `"[industry] association" "market size" site:.org` |
| Member directories (for counting) | `"[industry] association" members directory` |
| Annual state-of-industry reports | `"[industry] association" annual report filetype:pdf` |
| Regulatory / compliance data | `"[industry] regulatory" compliance requirements` |

**Quality**: Medium–High. Associations have no incentive to inflate (unlike analyst firms) but may only cover dues-paying members, not the full market.

---

### Marketplace & Platform Counts

| Platform | What to Count | How |
|----------|--------------|-----|
| **Amazon** | Seller counts, product listing counts, review volumes | Search Amazon for category; note number of results and top sellers |
| **BuiltWith** (free tier) | Technology adoption counts (e.g., "X sites use Shopify in [category]") | https://builtwith.com/ — limited free queries |
| **Shopify** / **WooCommerce** | Store counts in specific categories | BuiltWith is the easiest aggregator |
| **G2 / Capterra** | Product counts per category, review counts | Browse category pages — total product count is a proxy for market density |
| **Product Hunt** | Product launches in category, upvote counts | Search for [category] products on producthunt.com |
| **Specialized directories** | Business listings for niche categories | Search `"[product category] directory" OR "[product category] retailers list"` |

**Quality**: Variable. Marketplace counts may include inactive or duplicate listings. Always triangulate across 2+ sources.

---

### Community Platforms

| Platform | What to Measure | How |
|----------|----------------|-----|
| **Reddit** | Subreddit subscriber counts, posts/day, comment trends | Search `"[product category]" site:reddit.com`; visit relevant subreddits for stats |
| **Niche forums** | Member counts, post frequency, thread counts | Search `"[product category] forum"` or `"[product category] community"` |
| **Facebook Groups** | Member counts, post frequency | Search Facebook Groups for [category] |
| **Discord** | Server member counts, activity levels | Search discords.com or disboard.org for category servers |
| **Stack Exchange / Quora** | Question volume, view counts, recency | Search `"[product category]" site:stackexchange.com` or `site:quora.com` |

**Quality**: Community counts are demand signals, not market size measures. A subreddit with 50K subscribers doesn't mean 50K customers — but it indicates the level of interest. Compare community sizes across adjacent categories with known market sizes to derive a rough scaling ratio.

---

### Search Demand

| Tool | What It Provides | Access |
|------|-----------------|--------|
| **Google Trends** | Relative search interest (0–100) over time and by region | Free — trends.google.com |
| **SEMrush** (free tier) | Limited keyword lookups with search volume estimates | Free account, limited queries |
| **Ahrefs** (free tier) | Top-10 keywords with volume estimates | Free account, limited queries |
| **Google Keyword Planner** | Search volume, competition level, bid estimates | Free with Google Ads account (no spend required) |

**Quality**: Google Trends gives directionality (growing/declining) but not absolute volume. SEMrush/Ahrefs free tiers give approximate volumes. For market sizing, search volume is a proxy — compare against known-size categories to derive a scaling factor.

---

### Company Databases

| Database | What It Provides | Access |
|----------|-----------------|--------|
| **Crunchbase** (free) | Company profiles, industry tags, funding data, basic search | Free basic search at crunchbase.com |
| **LinkedIn** (public search) | Company counts by industry/size/location | Search LinkedIn companies with filters |
| **G2** | Category pages with product counts, review counts, comparisons | Free at g2.com |
| **Capterra** | Category pages with product counts and reviews | Free at capterra.com |
| **Owler** | Crowd-sourced competitor revenue estimates | Free basic access at owler.com |
| **Growjo** | Algorithmic revenue estimates for companies | Free at growjo.com |

**Quality**: Crunchbase tends to over-represent funded startups. LinkedIn company search counts include some duplicates and inactive profiles. G2/Capterra review counts are incomplete but proportional to market interest. Owler and Growjo are approximations — cross-reference with other sources.

---

## For Niche Markets (Special Methods)

When your target market has no clean NAICS/NACE code, no industry report, and no obvious government data — use these proxy methods:

### Method 1: Adjacent Market Proxy

**How it works**:
1. Identify a broader market that CONTAINS your niche and has published size data
2. Estimate what percentage of the broader market your niche represents
3. Derive the niche market size from: `% × Broader Market = Niche Market`

**How to estimate the %**:
- Search volume ratio: niche keyword volume / broader category keyword volume
- Community size ratio: niche subreddit subscribers / broader category subscribers
- Marketplace listing ratio: niche product listings / broader category listings
- Expert opinion: industry blog posts, forum discussions that estimate the split

**Example**: Online peptide retailers
- Broader market: "online supplement retail" = $X billion
- Search volume: "peptides" gets ~X% of the search volume of "supplements"
- Community: r/peptides has ~Y% of r/supplements' subscriber count
- Estimate: peptides = 2–5% of online supplement retail
- **Niche market ~2–5% × $X billion**

**Limitations**: The narrowing percentage is the key assumption and carries wide confidence intervals. Document how you derived it.

---

### Method 2: Marketplace Enumeration

**How it works**:
1. Search for directories, listing sites, and marketplaces where businesses in your niche are listed
2. Count businesses found across multiple sources
3. Triangulate to get a count range
4. Apply ACV to derive market size

**How to enumerate**:
- Search `"[product category] retailers"` or `"[product category] directory"`
- Search marketplace platforms: Amazon, specialized e-commerce sites
- Use BuiltWith to count e-commerce sites with relevant technologies/keywords
- Search for supplier/wholesaler directories (upstream = proxy for downstream market size)

**Example**: Online peptide retailers
- Search "peptide retailers" → find X businesses in directory listings
- BuiltWith: Y e-commerce sites selling peptides
- Amazon: Z sellers in peptide category
- Triangulated count: 200–500 retailers
- Average revenue per retailer (from public financials or headcount proxy): $X
- **Market size = 200–500 × $X**

**Limitations**: Directory counts are incomplete. Some businesses may not appear in any directory. Duplicate listings inflate counts.

---

### Method 3: Community Demand Estimation

**How it works**:
1. Find communities where your target customers gather (Reddit, forums, groups)
2. Measure community size and engagement level
3. Compare against similar communities in categories with known market sizes
4. Use the ratio to estimate demand intensity and approximate market size

**How to measure**:
- Reddit: subscriber count, posts per day, upvote patterns
- Forums: registered members, active threads, post frequency
- Facebook Groups: member count, post/comment frequency

**Quality indicators**:
- High subscribers + high post frequency = active market demand
- High subscribers + low post frequency = interest but low engagement (possibly overserved market)
- Growing subscribers + growing posts = expanding market
- Declining subscribers or posts = contracting market

**Limitations**: Community activity ≠ purchasing behavior. Enthusiasts may discuss but not buy. Community demographics may not match your ICP.

---

### Method 4: Search Volume Ratio

**How it works**:
1. Get search volume for your niche keywords (SEMrush/Ahrefs free tier, Google Keyword Planner)
2. Get search volume for adjacent keywords in categories with known market sizes
3. The ratio provides a scaling factor: `Niche Market ≈ (Niche Search Volume / Known Market Search Volume) × Known Market Size`

**Example**: Peptide retail vs supplement retail
- "buy peptides online" = X monthly searches
- "buy supplements online" = Y monthly searches
- Online supplement retail market = $Z billion
- Ratio = X/Y
- Estimated peptide market = Ratio × $Z billion

**Limitations**: Search volume ≠ purchase volume. Search intent varies ("buy X" vs "what is X"). Google Trends gives directionality; absolute volume estimates from free tools are approximate. Works best when comparing similar-intent keywords.

---

### Method 5: Competitor Revenue Sum (Market Floor)

**How it works**:
1. List all known competitors in the market
2. Estimate each competitor's revenue:
   - Public companies: use SEC/regulatory filings (exact)
   - Private companies: estimate from headcount × revenue-per-employee benchmarks
   - SaaS benchmarks: $150K–$250K revenue per employee at scale; $100K–$150K at growth stage
3. Sum competitor revenues = minimum market size (market floor)

**Revenue per employee benchmarks (B2B SaaS)**:
| Stage | Revenue per Employee |
|-------|---------------------|
| Early (pre-PMF) | $50K–$100K |
| Growth | $100K–$150K |
| Scale | $150K–$250K |
| Mature | $250K+ |

**Limitations**: This gives a market FLOOR, not the total market — there are always competitors you don't know about and businesses that don't appear as competitors. The revenue-per-employee benchmark varies widely by category.

---

### Combining Niche Methods

For niche markets, use 2–3 proxy methods and triangulate:

| Method | Gives You | Strength | Weakness |
|--------|----------|----------|----------|
| Adjacent market proxy | Market ceiling (broad estimate) | Uses published data | Narrowing % is assumed |
| Marketplace enumeration | Customer count (bottom-up) | Counts actual businesses | Incomplete coverage |
| Community demand | Demand validation | Independent signal | Activity ≠ purchases |
| Search volume ratio | Cross-check scaling factor | Objective data | Intent varies |
| Competitor revenue sum | Market floor | Based on real financials | Misses unknown competitors |

If 3+ methods converge within 2x, the estimate is medium-confidence. If they diverge >3x, the estimate is low-confidence — flag this and recommend primary research.
