---
name: website-gap-analysis
description: "When the client already has a website and needs it audited against their marketing strategy stack. Compares existing site pages, copy, structure, and SEO against positioning, brand-style, content-strategy, pricing-strategy, and GTM strategy. Produces a prioritised gap list and execution plan. Use instead of website-brief when a site already exists. Also use when the user mentions 'website audit', 'site gap analysis', 'what is wrong with my website', 'improve existing site', or 'audit our website against strategy'."
---

# Website Gap Analysis

## When to Use
When a client already has a live website and needs it evaluated against their full marketing strategy stack. This replaces website-brief for clients with existing sites.

**Do NOT use when:** The client has no website — use website-brief instead.

## Prerequisites
- brief.md (required)
- positioning.md (recommended)
- brand-style.md (recommended)
- content-strategy.md (recommended)
- pricing-strategy.md (optional but valuable)
- gtm-strategy.md (optional but valuable)

## Process

### 1. Inventory Existing Site
- Fetch all pages from the live site
- Document per page: URL, page title, meta description, H1, word count, primary CTA
- Map existing site structure (navigation, footer, internal links)
- Note which persona pages exist, which are missing
- Identify blog content (titles, dates, topics, keyword targets)

### 2. Score Against Strategy Stack
For each existing page, evaluate against the following dimensions:

| Dimension | Source File | Score 1-5 | Notes |
|-----------|-----------|-----------|-------|
| Messaging alignment | positioning.md | — | Does page copy match the positioning statement and message hierarchy? |
| Visual brand compliance | brand-style.md | — | Does page design match brand tokens (colours, typography, spacing)? |
| SEO keyword targeting | content-strategy.md / content-research.md | — | Does page target the right keywords? Are meta tags optimised? |
| Pricing page completeness | pricing-strategy.md | — | Does pricing match the decided tiers, levers, and messaging? |
| Persona coverage | positioning.md + gtm-strategy.md | — | Are all personas addressed? Are persona pages compelling? |
| Content freshness | content-strategy.md | — | Is blog active? Are pillar topics started? Comparison pages present? |
| Conversion architecture | gtm-strategy.md + channel-strategy.md | — | Are CTAs consistent? Is the signup flow clear? |
| Technical SEO | — | — | Page speed, mobile responsiveness, structured data, sitemap, canonical URLs |

### 3. Gap Analysis Output
Produce `execution/website-gap-analysis.md` containing:

**Section 1: Existing Page Audit**
- For each page: current state vs. strategy alignment (scored 1-5 per dimension)
- Specific copy recommendations (headline alternatives, CTA improvements, keyword targeting)
- Missing keyword targets per page

**Section 2: Missing Pages & Content**
- Pages that should exist but don't (from content-strategy site structure)
- Blog topics to create (from content-strategy sprint plan)
- Comparison pages to add (from content-strategy comparison strategy)

**Section 3: Priority Execution Plan**
- P0 (Week 1): Pages/content that blocks GTM launch
- P1 (Week 2-4): High-SEO-value content that captures existing demand
- P2 (Month 2): Ongoing content engine topics
- P3 (Quarter 2): Nice-to-have improvements

**Section 4: Copywriting Briefs**
- For each gap item, provide enough context for the copywriting skill to execute
- This feeds directly into COPYWRITING (mandatory) — the gap analysis replaces website-brief as the copywriting input
- Each brief should include: target URL, persona, target keywords, source strategy docs, success criteria

## Completeness Self-Assessment (MANDATORY — complete before saving)

Before saving your output, you MUST answer every item below. If ANY item is "no," the deliverable is incomplete — go back and address it before saving.

- [ ] **Tool exhaustion check:** For every gap I flagged, did I attempt to close it using web_search, fetch_content, or code_search? (If not, go back and try before flagging)
- [ ] **Cross-skill evidence check:** Did I mine ALL available client artifacts for relevant evidence, not just the "primary source" artifact for each section? (If a relevant artifact was ignored, go back and incorporate it)
- [ ] **Evidence continuum check:** Did I treat evidence as a continuum (secondary → digital primary → human primary), or did I default to binary (primary vs. secondary)? (If I scored something as "Researched" but digital primary signals exist that meet quality guardrails, upgrade to "Researched+")
- [ ] **Actionability check:** For every gap I flagged, did I specify: (a) whether it's closeable now, closeable with effort, or structurally uncloseable; (b) what specific action would close it; (c) who should do it? (If not, go back and add — see Gap Closer Protocol)
- [ ] **Contradiction check:** Are there any claims in my output that contradict evidence in other client artifacts? (If so, resolve the contradiction explicitly rather than ignoring it)
- [ ] **Depth check:** Is there any section where my assessment is "adequate but thin" — where one more search query could meaningfully strengthen the evidence? (If so, do that search now)

## Gap Closer Protocol (MANDATORY for all flagged gaps)

When you identify an evidence gap during this skill's execution, follow this protocol BEFORE flagging it in your output:

1. **Classify the gap:**
   - [ ] **Closeable now** — can be closed with available tools (web_search, fetch_content, code_search)
   - [ ] **Closeable with client effort** — requires client-provided data (interviews, metrics, internal docs)
   - [ ] **Structurally uncloseable** — evidence doesn't exist yet (pre-launch, new category, no customers)

2. **For "Closeable now" gaps — you MUST attempt to close them before flagging:**
   - Run at least 2 web_search queries with different angles on the gap
   - If search yields promising results, use fetch_content to extract evidence from at least 1 source
   - Document what you searched, what you found, and whether it closed the gap
   - Only flag a gap as "unresolvable" after 2+ distinct search attempts using different query angles fail

3. **For "Closeable with client effort" gaps — you MUST specify:**
   - What specific evidence is needed (not "primary research" — be specific: "10 interviews with [ICP segment] asking about [specific question]")
   - Who should gather it (the client, a freelancer, a research agency)
   - How long it would take
   - What the downstream impact is of not having it (which deliverables are affected, how much)

4. **For "Structurally uncloseable" gaps — you MUST specify:**
   - Why no evidence can exist yet
   - The earliest point at which evidence could emerge
   - How to recognize when evidence becomes available (what to watch for)

**Every gap in your output must be tagged with its classification and action items. Untagged gaps are not acceptable.**

## Output
- Save to `clients/<slug>/execution/website-gap-analysis.md`
- Call `update_manifest` after saving