# Research: Estimating Market Size (TAM/SAM/SOM) Using Public Data & Free Sources

## Summary

Market sizing relies on three primary frameworks—top-down, bottom-up, and value-theory—with bottom-up being the gold standard for credibility among investors and practitioners. A robust ecosystem of free, public data sources exists (US Census, BLS, FRED, OECD, World Bank, Google Trends, LinkedIn, BuiltWith, SEC EDGAR) that enables credible market sizing without paid databases. Startups and consultants who can't afford Statista or Gartner use bottom-up counting methods triangulated across multiple free sources, then validate with competitor revenue proxy estimates. Confidence levels vary: top-down is typically ±30–50%, bottom-up ±15–30%, and best practice demands cross-validation—if top-down and bottom-up diverge by more than 3x, assumptions need re-examination. Strategic use of web search operators (site:, filetype:, intitle:) can surface buried industry reports and government data that would otherwise require paid subscriptions.

---

## Findings

### 1. Frameworks for Bottom-Up and Top-Down Market Sizing

1. **Top-Down Method** — Starts with a macro-level aggregate (total industry revenue, national payroll, global spending figure) and applies successive percentage filters for geography, segment, company size, etc. Fast and efficient for established industries, but compounds errors: a 5% error repeated across four filters can distort the final estimate by 20%+. Most commonly seen in pitch decks but widely distrusted by investors because the base numbers come from reports with opaque methodology and the filter percentages are often arbitrary. [Umbrex](https://umbrex.com/resources/market-sizing-playbook/top-down-market-sizing-methodology/)

2. **Bottom-Up Method** — Builds from the ground up: count potential customers × average annual revenue per customer (or × price × purchase frequency). More work but produces defensible numbers because each assumption is explicit and independently verifiable. Formula: `Market Size = Number of Potential Customers × Average Revenue Per Customer`. VCs and experienced investors strongly prefer bottom-up. Dan Bowyer (SuperSeed): "The way the vast majority of startups present their TAM data is just totally meaningless." [PitchDoctor](https://www.pitchdoctor.app/modules/market/how-to-market-size) · [OScom](https://oscom.ai/blog/market-sizing-bottoms-up)

3. **Value-Theory Method** — Calculates the total economic value created for customers by the product/service, then applies a willingness-to-pay ratio (typically 10–30%). Particularly useful for new categories, disruptive products, or markets where no comparable exists. The least commonly used but provides a valuable independent cross-check. [KnowledgeLib](https://knowledgelib.io/business/market-research/market-sizing-methodology/2026)

4. **TAM/SAM/SOM Layering** — Applied across all three methods:
   - **TAM** = Total revenue if 100% of the defined market bought your product (theoretical ceiling)
   - **SAM** = Portion of TAM your business model can realistically serve (constrained by geography, channels, product capabilities)
   - **SOM** = Portion of SAM you can capture in 1–3 years given sales capacity, competition, and brand awareness
   - Critical rule: each layer must be derived independently, not reverse-engineered from a desired outcome. [VantaInsights](https://vantainsights.com/insights/how-to-calculate-market-size) · [Orrjo](https://orrjo.com/market-sizing-b2b-tam-sam-som)

5. **Triangulation (Cross-Validation)** — Best practice: run at least two methods independently and compare. If top-down and bottom-up estimates diverge by more than 30%, audit your assumptions before presenting. Cross-validation quality benchmarks: within 5x = minimum, within 3x = good, within 2x = excellent. [KnowledgeLib](https://knowledgelib.io/business/market-research/market-sizing-methodology/2026) · [MarketGeist](https://marketgeist.com/blog/market-sizing-methodology)

6. **Hybrid Rule** — Use bottom-up as the primary methodology; top-down as the cross-check/sanity check. Top-down answers "is this in the right ballpark?" Bottom-up answers "what can we actually capture?" [VantaInsights](https://vantainsights.com/insights/how-to-calculate-market-size)

---

### 2. Free/Public Data Sources for Market Sizing

#### US Federal Government Sources (Gold Standard)

7. **US Census Bureau — County Business Patterns (CBP)** — Annual establishment counts, employment, and payroll by NAICS code at national, state, county, and metro level. Primary source for bottom-up sizing and geographic segmentation. Free API available. [Census CBP API](https://census.gov/programs-surveys/cbp/data/api.html)

8. **US Census Bureau — Statistics of US Businesses (SUSB)** — Establishment counts and receipts by firm size and NAICS code. Essential for SMB vs. enterprise segmentation. [Census SUSB](https://www.census.gov/)

9. **US Census Bureau — Economic Census** — Conducted every 5 years; most comprehensive measure of US business activity. Provides product-level statistics, geographic area statistics, and establishment/firm size statistics. Data available via data.census.gov, FTP, and API. [Economic Census](https://www.census.gov/EconomicCensus)

10. **US Census Bureau — Annual Integrated Economic Survey (AIES)** — Consolidated seven annual business surveys into one; provides national and subnational data on business revenues, expenses, and assets by NAICS. Free API with JSON/XML output. [AIES](https://www.census.gov/data/developers/data-sets/aies.html)

11. **BLS — Quarterly Census of Employment and Wages (QCEW)** — Quarterly employment and wage data by industry and geography, covering 95%+ of US jobs. Strong proxy for demand intensity when direct revenue data is suppressed by Census confidentiality rules. [BLS QCEW](https://www.bls.gov/)

12. **BLS — Occupational Employment and Wage Statistics (OES)** — Wage rates and employment counts by occupation and industry. Useful for labor cost benchmarking and workforce demand signals. [BLS OES](https://www.bls.gov/)

13. **FRED (Federal Reserve Economic Data)** — Over 800,000 data series from the St. Louis Fed, including industry output, personal consumption expenditures, credit conditions, and macro indicators. The most underused free resource in US market research. [FRED](https://fred.stlouisfed.org/)

14. **BEA (Bureau of Economic Analysis)** — GDP by industry, digital economy satellite accounts, regional economic data. Published detailed industry-level output data. [BEA Digital Economy Report](https://www.bea.gov/system/files/2022-11/new-and-revised-statistics-of-the-us-digital-economy-2005-2021.pdf)

15. **SEC EDGAR** — Public company financial filings (10-K, 10-Q). Direct source for revenue figures, segment breakdowns, and market commentary from public competitors. Free and comprehensive. [SEC EDGAR](https://www.sec.gov/cgi-bin/browse-edgar)

#### International Sources

16. **World Bank Open Data** — Free and open access to global development data including GDP, trade, demographics, and industry indicators for 200+ countries. [World Bank Open Data](https://data.worldbank.org/)

17. **OECD Data & Input-Output Tables** — Industry-level output, value added, employment, investment, and capital stock for OECD countries from 1970 onwards. Harmonized input-output tables map inter-industry flows across 80+ economies. Essential for sizing international B2B markets. [OECD IOTs](https://www.oecd.org/en/data/datasets/input-output-tables.html) · [OECD Data](https://data.oecd.org/)

18. **Eurostat** — Free statistical data for EU member states covering industry, trade, demographics, and economic indicators. Data explorer, databases, and interactive publications all free. [Eurostat](https://ec.europa.eu/eurostat/en/web/main/help/products-and-tools)

#### Free/Low-Cost Commercial & Web Sources

19. **LinkedIn Sales Navigator** — Filter companies by industry, headcount, geography, growth rate, and technology used. The single most useful tool for bottom-up B2B market sizing. Total count from filtered searches provides a starting point, and the result is a list of actual target accounts, not just a number. ~$100/mo but many have access via existing subscriptions. [OScom](https://oscom.ai/blog/market-sizing-bottoms-up)

20. **BuiltWith** — Crawls the web to identify technology adoption across millions of sites. Find how many companies use Shopify, Salesforce, HubSpot, etc. Technology adoption is a strong buying signal. Free tier available with limited queries. [BuiltWith](https://builtwith.com/)

21. **G2, Capterra, TrustRadius** — Category pages show total review counts, comparison traffic, and category interest over time. Review volume serves as a proxy for category awareness and purchase intent. Cross-referencing across platforms reduces bias. All have free tiers. [OScom](https://oscom.ai/blog/market-sizing-bottoms-up)

22. **Google Trends** — Shows relative search interest (0–100 normalized scale) over time and by region. Not absolute volume, but validates demand directionality, seasonality, and geographic concentration. Free. The OECD even uses Google Trends data for its Weekly Tracker of GDP. [Google Trends](https://trends.google.com/home)

23. **Crunchbase** — Startup and company database with industry tags, funding data, and company profiles. Free basic search; useful for counting companies in specific segments and cross-referencing LinkedIn counts. [Crunchbase](https://www.crunchbase.com/)

24. **Job Postings (LinkedIn Jobs, Indeed, Greenhouse)** — Job postings for specific roles reveal budget allocation and purchase intent 3–6 months before it manifests in market data. An underrated leading indicator. Free to search. [OScom](https://oscom.ai/blog/market-sizing-bottoms-up)

25. **SEMrush / Ahrefs (Free Tiers)** — Keyword search volume data reveals demand signals. SEMrush offers limited free keyword lookups; Ahrefs' free tier shows top-10 results for keywords. Useful for gauging interest in product categories. Not a direct market size proxy, but validates demand intensity. [SEMrush](https://semrush.com/features/keyword-research) · [Ahrefs](https://ahrefs.com/keywords-explorer)

26. **NAICS Code Lookup** — The North American Industry Classification System is the standard used by federal agencies. Essential first step: identify the correct NAICS code for your market, then pull all Census/BLS data for that code. Free. [Census NAICS](https://www.census.gov/naics/)

27. **Industry Association Publications** — Many trade associations publish free market size estimates, member directories, and annual industry reviews. Found via `"[industry] association" market size report site:.org`. Often more specific to niche categories than broad analyst reports.

---

### 3. How Startups and Consultants Estimate Market Size Without Paid Databases

28. **Bottom-Up Counting as the Default** — Startups that can't afford Gartner/Statista rely on bottom-up modelling: define an ICP precisely, count matching companies using free sources (Census CBP, LinkedIn, Crunchbase), multiply by realistic pricing. This produces a defensible number without any paid data. One practitioner formula: "47,000 B2B SaaS companies with 10-50 employees in the US (Census + Crunchbase estimate) × $99/month × 12 months = $55.8M SOM." [Preuve](https://preuve.ai/blog/market-size-calculator) · [TestYourIdea](https://testyouridea.app/blog/market-size-calculator)

29. **6-Step Bottom-Up Process for Startups** (from OScom):
   1. Define ICP precisely (industry, size, geography, tech stack)
   2. Identify primary data sources for counting (LinkedIn, BuiltWith, G2, Census)
   3. Count companies matching ICP across multiple sources and triangulate
   4. Determine realistic ACV from current pricing, competitor pricing, or willingness-to-pay research
   5. Calculate TAM/SAM/SOM separately with explicit assumptions at each step
   6. Validate with competitor revenue analysis (headcount × revenue-per-employee benchmarks) [OScom](https://oscom.ai/blog/market-sizing-bottoms-up)

30. **Competitor Revenue Estimation via Headcount Proxies** — For private SaaS companies, headcount is the most reliable revenue proxy. B2B SaaS benchmarks: $150K–$250K revenue per employee at scale; $100K–$150K at growth stage. Find employee count on LinkedIn, multiply by the benchmark. Track quarterly for growth signals. Headcount growth >5% without recent VC infusion = strong indicator of organic revenue growth. [OScom](https://oscom.ai/blog/market-sizing-bottoms-up)

31. **Additional Revenue Estimation Tools** — Growjo (algorithmic revenue estimates), Latka.com (self-reported SaaS metrics from founder interviews), Owler (crowd-sourced estimates). None are perfectly accurate alone, but cross-referencing 2–3 sources alongside headcount-based estimates produces a reasonably tight range. [OScom](https://oscom.ai/blog/market-sizing-bottoms-up)

32. **Bass Diffusion Model for SOM** — For new product/technology adoption forecasting, the Bass Diffusion Model provides a mathematically grounded approach to estimating adoption curves. It models innovators and imitators to predict how a market will grow over time. More rigorous than arbitrary percentage assumptions. [Alex Niemi](https://www.alexniemi.com/evaluating-market-size-tam-sam-som/)

33. **The "Work Backwards" Approach** — Start with SOM (what you can realistically capture based on sales capacity), then work up to SAM and TAM. A credible $50M SOM beats an unsourced $5B TAM with investors every time. This forces grounding in operational reality. [Preuve](https://preuve.ai/blog/market-size-calculator)

34. **Census Data Workarounds for Suppression** — When Census suppresses revenue data for cells with <3 firms (confidentiality), use QCEW employment data combined with industry-average revenue-per-employee ratios from SUSB as a reliable proxy. This is a standard technique among consultants working with federal data. [VantaInsights](https://vantainsights.com/insights/how-to-calculate-market-size)

35. **Consultant Quality Benchmarks** (from KnowledgeLib):

| Metric | Minimum | Good | Excellent |
|--------|---------|------|-----------|
| Methodologies used | 2 | 3 | 3 + sensitivity |
| Top-down/bottom-up ratio | Within 5x | Within 3x | Within 2x |
| Source recency | 2023+ | 2024+ | 2025–2026 |
| SOM grounded in operations | Yes | With conversion rates | With comparable benchmarks |

[KnowledgeLib](https://knowledgelib.io/business/market-research/market-sizing-methodology/2026)

---

### 4. Limitations and Confidence Levels

36. **Top-Down Error Compounding** — Each ratio in a top-down chain embeds assumptions that compound multiplicatively. A 5% error repeated across four filters can shrink or swell the final estimate by 20%. Top-down is fast but typically ±30–50% accuracy at best for the resulting segment estimate. [Umbrex](https://umbrex.com/resources/market-sizing-playbook/top-down-market-sizing-methodology/)

37. **Bottom-Up: More Accurate but Input-Sensitive** — Bottom-up estimates are typically ±15–30% when built on solid data (federal sources, multiple triangulated counts). The primary risk is garbage in/garbage out: using list price instead of realized price inflates TAM by 30%+; double-counting across data sources inflates counts; ignoring the adoption curve (only 15–25% of addressable market may be actively buying in emerging categories) overstates near-term opportunity. [OScom](https://oscom.ai/blog/market-sizing-bottoms-up)

38. **Industry Reports Inflate Numbers** — Analyst firms (Gartner, IDC, Grand View Research) have incentives to make markets look attractive—their business model depends on it. When a report says "the global X market will reach $Y billion by 2030," the methodology is often opaque and the number may include categories tangentially related to your product. VCs mentally discount Statista-cited numbers by 80% or more. [Orrjo](https://orrjo.com/market-sizing-b2b-tam-sam-som) · [TheMarketingJuice](https://themarketingjuice.com/top-down-market-sizing/)

39. **Census Data Limitations** — Census suppresses revenue data for cells with fewer than 3 firms. Data is updated on 5-year cycles for the Economic Census (though CBP and QCEW are annual/quarterly). NAICS codes may not perfectly map to your product category. Suppression flags must be actively checked; treating blank cells as zeros dramatically understates market size in concentrated industries. [VantaInsights](https://vantainsights.com/insights/how-to-calculate-market-size)

40. **Confidence Declines with Market Novelty** — For new/Disruptive categories where no comparable market exists, all methods become less reliable. Value-theory helps but willingness-to-pay assumptions carry wide confidence intervals. Market data older than 2 years is unreliable for high-growth sectors. [KnowledgeLib](https://knowledgelib.io/business/market-research/market-sizing-methodology/2026)

41. **The TAM/SAM/SOM Framing Itself Has Critics** — Some experienced VCs argue that presenting three numbers is harder to defend than one, investors anchor to the lowest number, and definitions of TAM/SAM/SOM vary across investors. The PitchDoctor recommends presenting one well-defended bottom-up number rather than three circles. [PitchDoctor](https://www.pitchdoctor.app/modules/market/how-to-market-size)

42. **Market Size Estimates Have a Shelf Life of ~6 Months** — Companies are founded, shut down, change size. Pricing shifts. Regulations change. A market size estimate calculated once and referenced for 18 months is stale. Best operators re-run bottom-up models quarterly. [OScom](https://oscom.ai/blog/market-sizing-bottoms-up)

43. **Top-Down vs. Bottom-Up Divergence Thresholds** — If top-down and bottom-up differ by >5x, your market definitions likely don't align. If they differ by >3x, audit assumptions. Within 2x = excellent quality. The cross-validation step is not optional—it's the credibility anchor. [KnowledgeLib](https://knowledgelib.io/business/market-research/market-sizing-methodology/2026)

---

### 5. Search Query Strategies for Finding Market Size Data

44. **Target Government Domains with site: Operator** — `market size [industry] site:.gov` surfaces Census, BEA, BLS, and other federal data that would otherwise be buried. Example: `"HVAC contractors" revenue site:census.gov`. The `site:` operator is the most universally supported and productive search operator for market research. [UNC LibGuide](https://guides.lib.unc.edu/market-research-tutorial/web-search)

45. **Use filetype: for Buried Reports** — `"[industry] market size" filetype:pdf` finds PDF reports, white papers, and industry analyses that don't rank well in standard web results. Government agencies, trade associations, and consulting firms often publish detailed market assessments as PDFs. Example: `"construction technology market size" filetype:pdf`. [MaxIntel](https://maxintel.org/google-dorking-reference-2026.html)

46. **Combine Operators for Precision** — `"market size" [industry] [geography] site:.gov filetype:pdf` combines domain restriction with file type filtering. This is extremely effective at surfacing detailed government and academic reports. Example: `"market size" cybersecurity United States site:.gov filetype:pdf`. [UNC LibGuide](https://guides.lib.unc.edu/market-research-tutorial/web-search)

47. **Target Trade Associations and Industry Bodies** — `"[industry] association" market size site:.org` finds trade group publications, which often contain the most specific market data available for free. These organizations frequently publish annual industry reports with market statistics that are more granular than broad analyst reports. [UNC LibGuide](https://guides.lib.unc.edu/market-research-tutorial/web-search)

48. **Search for NAICS Code Data Directly** — `NAICS [code] [industry] revenue employment site:census.gov` or `NAICS [code] establishment count` directly surfaces Census data tables for specific industries. Knowing the right NAICS code before searching dramatically improves federal data retrieval.

49. **Find Competitor Financials via SEC Filings** — `[company name] 10-K revenue segment site:sec.gov` returns public company filings with detailed revenue breakdowns. Free and authoritative.Essential for validating bottom-up estimates against real market data. [SEC EDGAR](https://www.sec.gov/cgi-bin/browse-edgar)

50. **Use intitle: for Research-Focused Results** — `intitle:"market size" [industry] [year]` forces the phrase "market size" into the page title, filtering for pages specifically about market sizing rather than tangentially mentioning it. Useful for cutting through SEO-optimized content. [MaxIntel](https://maxintel.org/google-dorking-reference-2026.html)

51. **Search for Industry Report Summaries** — `"market size" [industry] "billion" "CAGR" [year]` targets the specific language used in market research report summaries, which often include headline figures and growth rates even in free abstracts. Many paid reports (Grand View Research, MarketsandMarkets) include key figures in their freely accessible summary sections. [Advergize](https://www.advergize.com/market-sizing-methods/)

52. **Original Source Tracing** — When you find a market size figure cited in a blog post or article, search for the original source: `"[cited number] [industry]" [original source name]`. Many secondary sources cite data from primary research; tracing to the primary source reveals methodology, scope, and date—critical for assessing reliability. [VantaInsights](https://vantainsights.com/insights/how-to-calculate-market-size)

53. **Use Date Filters for Recency** — Add `after:2024` or use Google's Tools > Any time > Past Year to ensure data recency. Market data older than 2 years is unreliable for high-growth sectors. For stable/mature industries, data up to 3–5 years old may still be relevant for establishment counts but not for market value. [KnowledgeLib](https://knowledgelib.io/business/market-research/market-sizing-methodology/2026)

54. **Perplexity AI as a Research Engine** — Perplexity is the first AI search engine to support structured operators (`site:`, `filetype:`, `before:`, `after:`) within natural language prompts. Useful for market sizing research because you can ask natural language questions with source restrictions, e.g., "What is the market size for cybersecurity in the US according to government sources?" [MaxIntel](https://maxintel.org/google-dorking-reference-2026.html)

55. **Search Demand as a Market Proxy** — Use Google Trends for directionality and relative demand comparison, and SEMrush/Ahrefs free tiers for absolute search volume estimates. While search volume ≠ market size, the ratio of search volume to known market sizes in adjacent categories can provide a rough scaling factor. [TheMarketingJuice](https://themarketingjuice.com/how-to-measure-market-size/)

---

## Sources

### Kept (High Value)
- VantaInsights — How To Calculate Market Size (https://vantainsights.com/insights/how-to-calculate-market-size) — Comprehensive guide with worked Census data example; five federal data sources listed; pitfalls section
- OScom — How to Size Your Market Using Bottom-Up Data (https://oscom.ai/blog/market-sizing-bottoms-up) — Detailed 6-step process; free data source evaluation; competitor revenue via headcount proxies; worked B2B example
- KnowledgeLib — Market Sizing Methodology (https://knowledgelib.io/business/market-research/market-sizing-methodology/2026) — Three-method framework (top-down, bottom-up, value-theory); cross-validation benchmarks; quality scoring rubric
- PitchDoctor — How to Market Size (https://www.pitchdoctor.app/modules/market/how-to-market-size) — VC perspective on what works; critique of TAM/SAM/SOM presentation; bottom-up emphasis
- Umbrex — Top-Down Market-Sizing Methodology (https://umbrex.com/resources/market-sizing-playbook/top-down-market-sizing-methodology/) — Detailed error-compounding analysis; when top-down is appropriate
- Census Bureau — CBP APIs (https://census.gov/programs-surveys/cbp/data/api.html) — Primary free data source for US establishment counts
- Census Bureau — AIES (https://www.census.gov/data/developers/data-sets/aies.html) — Consolidated annual business survey with free API
- BLS — QCEW, OES (https://www.bls.gov/) — Quarterly employment/wage data by industry; demand proxy
- FRED (https://fred.stlouisfed.org/) — 800K+ economic data series free; underused market research resource
- World Bank Open Data (https://data.worldbank.org/) — Global development data for international market sizing
- OECD Data & IOTs (https://www.oecd.org/en/data/datasets/input-output-tables.html) — Inter-industry flow data for 80+ economies
- Eurostat (https://ec.europa.eu/eurostat/en/web/main/help/products-and-tools) — EU statistical data, free
- MaxIntel — Google Dorking Reference 2026 (https://maxintel.org/google-dorking-reference-2026.html) — Complete search operator reference for OSINT/research
- UNC LibGuide — Advanced Web Searching (https://guides.lib.unc.edu/market-research-tutorial/web-search) — University library search strategies for market research
- MarketGeist — Market Sizing Methodology (https://marketgeist.com/blog/market-sizing-methodology) — Step-by-step with B2B vs B2C data source recommendations
- TheMarketingJuice — Top-Down Market Sizing: When the Numbers Lie (https://themarketingjuice.com/top-down-market-sizing/) — Honest assessment of top-down limitations
- Funding Blueprint — Market Sizing Errors (https://fundingblueprint.io/pitch-deck-market-sizing-errors) — TAM-to-SOM collapse example; common credibility-destroying mistakes

### Dropped
- CognitiveMarketResearch blog — SEO-heavy, thin on original insight
- Introspective Market Research blog — Generic restatement of TAM/SAM/SOM definitions
- Alex Niemi — Interesting Bass Diffusion Model reference but too domain-specific for general guide
- SightX — 8-step process but surface-level; less actionable than OScom or VantaInsights

---

## Gaps

- **No rigorous empirical data on confidence intervals** — While practitioners cite ±15–30% for bottom-up and ±30–50% for top-down, these are practitioner estimates, not statistically derived confidence intervals. No academic study was found that systematically measures forecast accuracy across methods.
- **Limited coverage of non-US markets** — While OECD, World Bank, and Eurostat provide international data, specific country-level Census-equivalent sources for emerging markets were not fully catalogued. A region-by-region data source guide would be valuable.
- **No free substitute for B2C consumer spending data** — Census/BLS covers business demographics well, but consumer expenditure surveys (BLS CE) offer limited category-level granularity for free. Mintel, Nielsen, and Simmons—all paid—are the standard for B2C market sizing.
- **Private company financial data remains a gap** — Without PitchBook, Crunchbase Pro, or Dun & Bradstreet, estimating competitor revenue relies on proxy methods (headcount,Growjo, Owler) with acknowledged imprecision.
- **Google Trends search volume is relative, not absolute** — There's no reliable free method to convert Google Trends' normalized 0–100 scale into absolute search counts, which limits its utility as a direct market sizing input. Cross-referencing with Google Keyword Planner (free with a Google Ads account) partially addresses this.

## Suggested Next Steps

- Build a NAICS-code-to-free-data-source mapping template for rapid market sizing
- Create a master search query template with pre-built operator combinations for common market sizing scenarios
- Investigate whether any free LLM-based tools (e.g., Perplexity, Google AI) can automate the data-gathering step of bottom-up market sizing
- Compile a region-specific international data source guide (EU, UK, APAC, LATAM)
