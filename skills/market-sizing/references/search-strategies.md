# Market Sizing — Search Strategy Templates

Pre-built search query templates for finding market size data using free, publicly accessible sources. Use alongside [data-sources.md](data-sources.md) for identifying which sources to target.

---

## General Principles

1. **Always trace to the original source** — when a blog cites a market size figure, find the primary research. The methodology and scope of the original matter more than the headline number
2. **Use date filters** — market data older than 2 years is unreliable for high-growth sectors. Add `after:2024` or use Google's time filter (Tools > Any time > Past Year)
3. **Combine operators for precision** — `site:`, `filetype:`, `intitle:` combined produce far better results than single-keyword searches
4. **Search across multiple engines** — Different search engines index different content. Google is the default; also try Bing for government documents
5. **Note query and result in the search log** — every search you run should be recorded in the output template's Search Log section for reproducibility

---

## Government Data Searches

### US Government Sources

| # | Search Template | What It Finds | Example |
|---|----------------|----------------|---------|
| 1 | `"market size" [industry] site:census.gov` | Census Bureau market/industry data | `"market size" retail trade site:census.gov` |
| 2 | `NAICS [code] establishment count site:census.gov` | CBP establishment counts for a specific NAICS code | `NAICS 445120 establishment count site:census.gov` |
| 3 | `[industry] employment wages site:bls.gov` | BLS employment data by industry | `retail trade employment wages site:bls.gov` |
| 4 | `[industry] output GDP site:bea.gov` | BEA industry-level GDP/output data | `retail trade output GDP site:bea.gov` |
| 5 | `[industry] revenue site:census.gov filetype:pdf` | Census reports in PDF format | `bookstore revenue site:census.gov filetype:pdf` |
| 6 | `"market size" [industry] [geography] site:.gov` | Broad government domain search across all US agencies | `"market size" cybersecurity United States site:.gov` |

### EU Sources

| # | Search Template | What It Finds | Example |
|---|----------------|----------------|---------|
| 7 | `[industry] enterprise count site:eurostat.ec.europa.eu` | Eurostat business demographics | `retail enterprise count site:eurostat.ec.europa.eu` |
| 8 | `[industry] turnover NACE site:eurostat.ec.europa.eu` | Eurostat turnover/revenue by NACE code | `retail turnover NACE site:eurostat.ec.europa.eu` |
| 9 | `[industry] business demography site:eurostat.ec.europa.eu` | Business birth/death rates by industry | `manufacturing business demography site:eurostat.ec.europa.eu` |

### UK Sources

| # | Search Template | What It Finds | Example |
|---|----------------|----------------|---------|
| 10 | `[industry] business count site:ons.gov.uk` | ONS business population estimates | `retail business count site:ons.gov.uk` |
| 11 | `[industry] turnover site:ons.gov.uk` | ONS turnover data by industry | `retail turnover site:ons.gov.uk` |
| 12 | `[SIC code] companies site:gov.uk` | Companies House data by SIC code | `47190 companies site:gov.uk` |

### APAC Sources

| # | Search Template | What It Finds | Example |
|---|----------------|----------------|---------|
| 13 | `[industry] business count site:abs.gov.au` | Australian Bureau of Statistics | `retail business count site:abs.gov.au` |
| 14 | `[industry] statistics site:stats.govt.nz` | Stats NZ industry data | `retail statistics site:stats.govt.nz` |
| 15 | `[industry] economic census site:stat.go.jp` | Japan Statistics Bureau | `retail economic census site:stat.go.jp` |

### Global / Multi-Region

| # | Search Template | What It Finds | Example |
|---|----------------|----------------|---------|
| 16 | `[industry] market size site:worldbank.org` | World Bank industry/market data | `retail market size site:worldbank.org` |
| 17 | `[industry] output data.oecd.org` | OECD industry-level statistics | `retail output data.oecd.org` |
| 18 | `"market size" [industry] [geography] site:.gov` | Generic government domain search for any country | `"market size" cybersecurity Germany site:.gov` |

---

## Industry Report Searches

### Finding Published Market Size Figures

| # | Search Template | What It Finds | Example |
|---|----------------|----------------|---------|
| 19 | `"[industry] market size" filetype:pdf` | PDF reports, white papers, and industry analyses | `"peptide market size" filetype:pdf` |
| 20 | `"market size" [industry] "billion" "CAGR"` | Report summaries with headline figures and growth rates | `"market size" cybersecurity "billion" "CAGR"` |
| 21 | `intitle:"market size" [industry] [year]` | Pages specifically about market sizing (filters tangential mentions) | `intitle:"market size" retail technology 2025` |
| 22 | `"market size" [industry] "billion" "CAGR" [year]` | Targets specific language used in market research report abstracts | `"market size" inventory management "billion" "CAGR" 2025` |
| 23 | `"[industry] market" valuation forecast report` | Market valuation and forecast reports | `"peptide market" valuation forecast report` |

### Industry Association Reports

| # | Search Template | What It Finds | Example |
|---|----------------|----------------|---------|
| 24 | `"[industry] association" market size site:.org` | Trade association market size publications | `"supplement association" market size site:.org` |
| 25 | `"[industry] trade group" annual report filetype:pdf` | Annual industry reviews from trade groups | `"retail trade group" annual report filetype:pdf` |
| 26 | `"[industry] association" "state of the industry"` | State-of-industry reports | `"pharmacy association" "state of the industry"` |

### Free Report Abstracts (Paid Reports with Free Summaries)

Many paid analyst firms include key figures in their freely accessible summary sections:

| Firm | What's Free | How to Find |
|------|------------|-------------|
| **Grand View Research** | Market size and CAGR in the summary paragraph | Search `"grand view research" [industry] market size` |
| **MarketsandMarkets** | Market size, CAGR, and segment breakdown in the free abstract | Search `"marketsandmarkets" [industry] market size` |
| **Fortune Business Insights** | Market size and growth rate in the report overview | Search `"fortune business insights" [industry] market` |
| **Mordor Intelligence** | Market size and CAGR in the executive summary | Search `"mordor intelligence" [industry] market` |
| **Allied Market Research** | Market size and growth rate in the report snapshot | Search `"allied market research" [industry] market size` |

**Important**: These firms have incentives to make markets look attractive — their business model depends on it. VCs mentally discount these numbers by 80%+. Always trace the methodology if possible and compare against bottom-up estimates.

---

## Competitor Financial Searches

### US Public Companies (SEC Filings)

| # | Search Template | What It Finds | Example |
|---|----------------|----------------|---------|
| 27 | `[company name] 10-K revenue segment site:sec.gov` | SEC filing with revenue breakdowns | `Shopify 10-K revenue segment site:sec.gov` |
| 28 | `[company name] annual report revenue [year]` | Annual report revenue figures | `BigCommerce annual report revenue 2024` |
| 29 | `[company name] investor relations revenue breakdown` | Investor relations pages with segment data | `"inventory management" company investor relations revenue breakdown` |

### UK / EU Public Companies

| # | Search Template | What It Finds | Example |
|---|----------------|----------------|---------|
| 30 | `[company name] annual report revenue site:gov.uk` | UK Companies House filings | `"retail company" annual report revenue site:gov.uk` |
| 31 | `[company name] annual report segment revenue` | Annual report with segment breakdowns (generic) | `"European retailer" annual report segment revenue` |

### Private Company Revenue Estimation (Proxy Methods)

When companies are private (no filings), estimate from headcount:

| # | Search Template | What It Finds | Example |
|---|----------------|----------------|---------|
| 32 | `[company name] employees site:linkedin.com` | Employee count (for revenue estimation via benchmark) | `"private SaaS company" employees site:linkedin.com` |
| 33 | `[company name] revenue estimate site:growjo.com` | Algorithmic revenue estimates | `"private company" revenue estimate site:growjo.com` |
| 34 | `[company name] revenue site:owler.com` | Crowd-sourced revenue estimates | `"private company" revenue site:owler.com` |

**Revenue-per-employee benchmarks**: B2B SaaS — $150K–$250K/employee at scale, $100K–$150K at growth stage. Multiply headcount × benchmark to estimate revenue.

---

## Niche Market Searches

These templates are for markets where no NAICS code or industry report covers the specific segment.

### Directory & Listing Discovery

| # | Search Template | What It Finds | Example |
|---|----------------|----------------|---------|
| 35 | `[product category] retailers list` | Lists/directories of businesses in the category | `peptide retailers list` |
| 36 | `[product category] directory` | Dedicated directories for the niche | `peptide supplier directory` |
| 37 | `"[product category]" companies directory filetype:pdf` | PDF directories or lists | `"compounding pharmacy" companies directory filetype:pdf` |
| 38 | `[product category] vendors OR suppliers OR manufacturers` | Upstream supply chain (proxy for market size) | `peptide vendors OR suppliers` |

### Marketplace Enumeration

| # | Search Template | What It Finds | Example |
|---|----------------|----------------|---------|
| 39 | `"[product category]" site:amazon.com` | Amazon marketplace listing count for the category | `"research peptides" site:amazon.com` |
| 40 | `[product category] stores site:builtwith.com` | BuiltWith technology adoption data | `peptide stores site:builtwith.com` |
| 41 | `[product category] shopify stores` | Shopify store counts for the niche | `peptide shopify stores` |
| 42 | `"[product category]" site:g2.com` | G2 category page (product count as market density proxy) | `"inventory management" site:g2.com` |

### Community Discovery & Sizing

| # | Search Template | What It Finds | Example |
|---|----------------|----------------|---------|
| 43 | `"[product category]" site:reddit.com` | Relevant subreddits and community size | `"peptides" site:reddit.com` |
| 44 | `[product category] forum community members` | Niche forum discovery and sizing | `peptide forum community members` |
| 45 | `[product category] subreddit subscribers` | Reddit community size | `peptides subreddit subscribers` |
| 46 | `"[product category]" site:facebook.com groups` | Facebook groups in the niche | `"peptide research" site:facebook.com groups` |
| 47 | `[product category] discord server members` | Discord community sizing | `peptide discord server members` |

### Adjacent Market Proxy Discovery

| # | Search Template | What It Finds | Example |
|---|----------------|----------------|---------|
| 48 | `"[broader category]" market size [geography]` | Size of the broader/adjacent market for narrowing | `"supplement retail" market size United States` |
| 49 | `"[niche]" vs "[broader category]" market share percentage` | Market share estimates for narrowing | `"peptides" vs "supplements" market share percentage` |
| 50 | `[niche category] percentage of [broader category]` | Explicit narrowing estimates from industry sources | `peptides percentage of supplement market` |

---

## Demand Signal Searches

### Reddit & Forum Demand Mining

| # | Search Template | What It Finds | Example |
|---|----------------|----------------|---------|
| 51 | `site:reddit.com "[product category]" "looking for" OR "need" OR "recommend"` | Unmet demand / purchase intent posts | `site:reddit.com "peptide" "looking for" OR "need" OR "recommend"` |
| 52 | `site:reddit.com "[product category]" "frustrated" OR "hate" OR "problem"` | Complaints about existing solutions (purchase intent signal) | `site:reddit.com "SaaS" "frustrated" OR "hate" OR "problem"` |
| 53 | `"[product category]" "is anyone else" OR "does anyone"` | Community interest sizing | `"inventory management" "is anyone else" OR "does anyone"` |
| 54 | `site:reddit.com/r/[subreddit] subscribers growth` | Community growth trajectory | `site:reddit.com/r/peptides subscribers growth` |

### Google Trends Validation

Google Trends (https://trends.google.com) is accessed directly, not via search operators. Use these comparison strategies:

| Strategy | What It Reveals | How |
|----------|----------------|-----|
| **Category trajectory** | Is interest growing, stable, or declining? | Search for core category term, set to 12+ months, look at trend line |
| **Geographic concentration** | Where is interest highest? | Check interest by region / subregion |
| **Seasonality** | Does demand have seasonal patterns? | Set to 5 years, look for recurring peaks and troughs |
| **Adjacent category scaling** | How does this category compare to known-size categories? | Compare search interest for niche category vs 2–3 categories with known market sizes. Ratio of interest ≈ ratio of market size |
| **Related queries** | What adjacent terms are growing? | Check "Related queries" and "Rising" for emerging demand signals |

### Job Posting Demand

| # | Search Template | What It Finds | Example |
|---|----------------|----------------|---------|
| 55 | `"[product category]" job postings [year]` | Hiring activity as market demand signal | `"inventory management" job postings 2025` |
| 56 | `[specific role] hiring [industry] [year]` | Role-specific hiring as proxy for investment | `warehouse manager hiring retail 2025` |
| 57 | `[product category] jobs site:linkedin.com` | LinkedIn job postings | `inventory management jobs site:linkedin.com` |

### Q&A Site Demand

| # | Search Template | What It Finds | Example |
|---|----------------|----------------|---------|
| 58 | `"[product category]" site:quora.com` | Quora question volume as demand proxy | `"inventory management" site:quora.com` |
| 59 | `"[product category]" site:stackexchange.com` | Stack Exchange question volume | `"retail technology" site:stackexchange.com` |
| 60 | `"[product category]" "best" OR "alternative" OR "comparison"` | Purchase-intent comparison queries | `"CRM" "best" OR "alternative" OR "comparison"` |

### Funding & Investment Activity

| # | Search Template | What It Finds | Example |
|---|----------------|----------------|---------|
| 61 | `[product category] funding raised [year]` | Investment activity as growth signal | `retail technology funding raised 2025` |
| 62 | `[product category] startup funding site:crunchbase.com` | Crunchbase funding data | `inventory management startup funding site:crunchbase.com` |
| 63 | `[product category] seed series A investment [year]` | Early-stage investment as market emergence signal | `peptide retail seed series A investment 2025` |

---

## Combined / Advanced Search Strategies

### Multi-Operator Precision Searches

| # | Search Template | What It Finds | Example |
|---|----------------|----------------|---------|
| 64 | `"market size" [industry] [geography] site:.gov filetype:pdf` | Government reports in PDF format for specific geography | `"market size" cybersecurity Germany site:.gov filetype:pdf` |
| 65 | `"[industry] market" report site:.org filetype:pdf after:2024` | Recent trade association reports | `"peptide market" report site:.org filetype:pdf after:2024` |
| 66 | `intitle:"market size" [industry] [geography] after:2024` | Recent pages specifically about market sizing | `intitle:"market size" retail technology UK after:2024` |

### Source Tracing (When You Find a Cited Figure)

| # | Search Template | What It Finds | Example |
|---|----------------|----------------|---------|
| 67 | `"[cited number]" [industry] [original source name]` | The original source for a market size figure cited secondhand | `"$12.5 billion" cybersecurity Grand View Research` |
| 68 | `[industry] market size methodology [source name]` | Methodology behind a cited figure | `cybersecurity market size methodology MarketsandMarkets` |

### NAICS Code Discovery

| # | Search Template | What It Finds | Example |
|---|----------------|----------------|---------|
| 69 | `NAICS code [industry description] site:census.gov` | The correct NAICS code for an industry | `NAICS code inventory management software site:census.gov` |
| 70 | `[NAICS code] description site:census.gov` | Description of what a specific NAICS code covers | `445120 description site:census.gov` |
| 71 | `[industry] NAICS site:census.gov/naics` | NAICS code search tool | `retail grocery NAICS site:census.gov/naics` |

---

## Search Quality Expectations

| Source Type | Expected Quality | Typical Use |
|------------|-----------------|-------------|
| **Government statistics** (Census, BLS, ONS, Eurostat) | High — authoritative, methodologically rigorous | Customer count, employment, industry output |
| **SEC/regulatory filings** | High — audited financial data | Competitor revenue, segment breakdowns |
| **Industry association reports** | Medium–High — specific to the category, but may only cover members | Market size, industry trends, growth rates |
| **Analyst report abstracts** (Grand View, MarketsandMarkets) | Medium — headline figures are free, methodology is opaque | Top-down market size, CAGR — but verify against other sources |
| **Company databases** (Crunchbase, LinkedIn) | Medium — good for counting, but incomplete | Customer count, competitor identification |
| **Community platforms** (Reddit, forums) | Low–Medium — demand signals only, not size measures | Demand validation, market direction, niche discovery |
| **Business press** (TechCrunch, industry blogs) | Low–Medium — good for context, not for precise numbers | Market trends, investment activity, category awareness |
| **Review platforms** (G2, Capterra) | Low–Medium — product/review counts proportional to market density | Market density, competitive landscape |
