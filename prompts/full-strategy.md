---
description: Run the full marketing strategy pipeline with chained research and synthesis
argument-hint: "<client-name>"
---

Run the full marketing strategy pipeline for "$@" using chained subagent workflows.

**Step 1: Context check**
- Use `client_info(action: "list_clients")` to verify the client exists
- If no brief exists, use `marketing_intake` to create a quick brief stub, then proceed
- If the brief is a stub, ask the user if they want to flesh it out first with `/brief $1`

**Step 2: Parallel research phase**
Launch a chain with a first parallel step to gather competitive, channel, and audience evidence:

```
subagent({
  chain: [{
    parallel: [
      { agent: "researcher", task: "Research the competitive landscape for [product from brief]. Find 3-5 direct competitors. For each: positioning, pricing, strengths, weaknesses, channel focus. Be thorough.", output: "clients/$1/research/competitive-research.md", outputMode: "file-only" },
      { agent: "researcher", task: "Research effective marketing channels and tactics for [product type/industry from brief]. What's working for similar companies? Channel benchmarks?", output: "clients/$1/research/channel-research.md", outputMode: "file-only" },
      { agent: "researcher", task: "Research the target audience for [product from brief]: where they spend time online, what content they consume, what language they use, what objections they have.", output: "clients/$1/research/audience-research.md", outputMode: "file-only" }
    ],
    concurrency: 3
  }],
  context: "fresh"
})
```

**Step 3: Sequential strategy synthesis**
After the parallel research completes, synthesise into strategy documents one by one. **The order matters** — each document builds on the previous ones:

1. Use `competitive-analysis` skill → save to `clients/$1/competitive-analysis.md`
2. Use `customer-research` skill (Mode 2: Go Find Research) → save to `clients/$1/research/customer-research.md`
   - Find VOC: what language prospects use, what pains they express, what objections they have
   - This grounds everything downstream — positioning, copywriting, content
3. Use `market-sizing` skill → save to `clients/$1/market-sizing.md`
   - Estimates TAM/SAM/SOM using free public data and web search
   - Reads brief + competitive analysis + customer research for context
   - Produces bottom-up and top-down estimates with demand signal validation
   - Informs GTM scope, business strategy exit math, and unit economics SOM
4. Use `positioning-workshop` skill → save to `clients/$1/positioning.md`
5. Use `go-to-market` skill → save to `clients/$1/gtm-strategy.md`
6. Use `business-strategy` skill → save to `clients/$1/business-strategy.md`
   - This reads GTM + competitive + brief to define the operating model
   - It may refine the GTM approach based on hiring constraints, budget, and exit timeline
7. Use `pricing-strategy` skill → save to `clients/$1/pricing-strategy.md`
   - This reads business-strategy to set ARPU targets that support the exit strategy
8. Use `unit-economics` skill → save to `clients/$1/unit-economics.md`
   - This stress-tests ALL prior assumptions against benchmarks
   - If the math doesn't work, flag which assumptions need revisiting and suggest corrections
9. Use `channel-strategy` skill → save to `clients/$1/channel-strategy.md`
10. Use `seo-keyword-research` skill → save to `clients/$1/research/content-research.md`
    - This MUST run before website-brief and content-calendar
    - Keyword research grounds all content and SEO decisions in real search behaviour
11. Use `website-brief` skill → save to `clients/$1/execution/website-brief.md`
    - This synthesises positioning + pricing + GTM into a buildable web spec
    - Copy references point to execution/website-copy/ (not duplicated inline)
12. Use `copywriting` skill (MANDATORY) → save each page to `clients/$1/execution/website-copy/<page>.md`
    - One file per page (homepage.md, pricing.md, features.md, etc.)
    - Must read customer-research, marketing-psychology, seo-keyword-research before writing
13. Use `kpi-framework` skill → save to `clients/$1/kpi-framework.md`
14. Use `content-calendar` skill → save to `clients/$1/content-calendar.md`
    - This reads seo-keyword-research output for keyword targets and search intent
    - Each content piece = one file in execution/content/

Each document should reference the research and prior documents — the strategy should be cohesive, not independent documents.

**Step 4: Sanity check & manifest update**
After all documents are created:

1. Read unit-economics.md — if it flags any assumptions as broken, recommend which upstream documents need revising
2. Check that GTM budget allocation in gtm-strategy.md aligns with the operating budget in business-strategy.md
3. Check that pricing-strategy.md ARPU assumptions match what unit-economics.md validated
4. Check that website-brief.md copy blocks are consistent with positioning.md messaging
5. If any corrections are needed, note them but do NOT auto-fix — ask the user whether to revise
6. Update `clients/$1/manifest.md` — set all produced deliverables to ✅ and update the readiness score

**Step 5: Executive summary**
Create `clients/$1/strategy-summary.md` — a 1-page executive summary linking all documents with:
- Top 5 priorities
- Immediate next steps (this week)
- Budget overview
- Key risks
- Unit economics verdict (viable / needs adjustment / doesn't work)
- Exit strategy summary (if applicable)

Present the summary to the user and ask: "What needs adjusting?"

## Pipeline Order

The pipeline is structured in 5 phases with parallel tracks and validation gates:

### Phase 1: Discovery (parallel)
```
customer-research ∥ competitive-analysis ∥ market-sizing
  → market-gap-analysis (consumes all three)
```

### Phase 2: Foundation
```
positioning → BRAND-STYLE
```

### Phase 3: Economic Model
```
business-strategy ∥ pricing-strategy
  → unit-economics (VALIDATION GATE)
  → viability-score (synthesis)
```

### Phase 4: Go-to-Market
```
gtm-strategy → channel-strategy
kpi-framework (parallel)
```

### Phase 5: Execution
```
seo-keyword-research → website-brief → COPYWRITING (mandatory)
content-calendar (after seo-keyword-research + channel-strategy)
[cold-emails, email-sequences, social-content, sales-enablement, lead-magnets, referral-program — parallel after dependencies]
```

**Validation gates:** Unit economics validates pricing + business-strategy (if fail, revise and re-run). Viability-score validates Phases 1-3 (A/B = proceed, C/D/F = fix before execution). Brand-style gates visual deliverables, not strategy.

**Why parallel discovery?** Customer research, competitive analysis, and market sizing are independent discovery activities. Running them in parallel cuts pipeline time by ~40% with no quality loss — they all feed positioning and market-gap-analysis downstream.

**Why validation gates?** The pipeline acknowledges that strategy outputs often need iteration. Unit economics is not a terminal step — if the numbers don't work, you revise pricing and/or business strategy before proceeding. Same for viability-score: if the product isn't viable, fix the weak dimensions before committing to execution.

**Why seo-keyword-research before website-brief?** The website brief's SEO section needs real keyword data. The website-brief and content-calendar decisions should come from search demand, not assumptions.

**Why copywriting as a separate step after website-brief?** The website brief owns the spec (page map, sections, design direction, integrations). The copywriting skill owns the actual copy (one file per page in execution/website-copy/). The brief references the copy files — it doesn't duplicate them. This prevents drift and keeps a single source of truth.

**Why business-strategy before pricing?** The business strategy defines operating constraints (team size, budget, timeline) and exit targets (ARR needed, acquirer types) that pricing must support. A pricing page that yields $200 ARPU can't support a team of 5 or a $10M exit.

**Why unit-economics after business-strategy AND pricing?** Unit economics needs both the revenue model (from business strategy) and the price points (from pricing strategy) to stress-test. It's the sanity check between "here's what we want to do" and "here's what the numbers say."
