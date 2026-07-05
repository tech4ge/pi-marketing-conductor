---
name: content-strategy
description: "When the client needs a content strategy that converts market research and SEO data into an actionable content plan. Defines content pillars, topic clusters, SEO-to-page mapping, persona-specific content, comparison strategy, production sequencing, and distribution playbooks. Use after SEO/keyword research is complete and before content-calendar and copywriting. Also use when the user mentions 'content strategy', 'what should we write', 'content pillars', 'topic clusters', 'content plan', or 'blog strategy'. Produces content-strategy.md at the client level."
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

# Content Strategy

## When to Use
When a client needs a content strategy grounded in their market research, SEO data, positioning, and GTM plan. This is the bridge between "here's what the market searches for" and "here's what to write, where, and why it converts."

## Prerequisites
- brief.md (required)
- research/content-research.md or equivalent SEO/keyword research (required — content-strategy is built ON search demand data)
- positioning.md (recommended — content pillars align to positioning)
- gtm-strategy.md (recommended — content supports GTM phases)
- channel-strategy.md (recommended — distribution playbook per channel)
- competitive-analysis.md (optional — competitor content gaps)
- brand-style.md (optional — tone/voice guidelines)

## Process

### 1. Synthesise Research into Keyword Opportunity Clusters
Group SEO research into 3-5 keyword opportunity clusters based on:
- Search demand volume
- Competitive gap (are product solutions in SERPs or just advice?)
- Business relevance (does this cluster map to the client's core, hook, or adjacent positioning?)
- Greenfield potential (can we own a term nobody ranks for?)

### 2. Define Content Pillars
Each keyword cluster becomes a content pillar:
- Pillar post (2,000-4,000 words) targeting the primary keyword
- Cluster posts (1,000-2,500 words) targeting long-tail keywords
- Internal link structure between pillar and clusters

### 3. Map Keywords to Pages
For each keyword/intent:
- Which existing page should target it?
- What new page/post is needed?
- What funnel stage (awareness → consideration → decision)?

### 4. Competitor Content Gap Analysis
- What do competitors write about? (competitor blog/content audit)
- What do they NOT write about? (client's content gaps/advantages)
- Where is the client missing from existing listicles/comparisons?

### 5. Persona-Specific Content Mapping
For each persona from positioning.md:
- What do they search for?
- What content format do they prefer?
- What channels do they use?
- What CTA is appropriate per funnel stage?

### 6. Existing Content Audit (if site exists)
- Inventory existing pages, blog posts, comparison content
- Score current content against strategy (messaging, SEO, brand, conversion)
- Identify quick wins (update existing posts vs. create new)

### 7. Production Sequencing
- Sprint plan (Week 1-2, 3-4, 5-8, 9-12)
- Priority ranking based on: search demand × competitive gap × business relevance
- Cadence per format (blog, social, video, newsletter)

### 8. Distribution Playbook
- Blog → social repurposing chain
- Channel-specific tone/CTA/content angle
- Kill criteria per channel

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
- Save to `clients/<slug>/content-strategy.md`
- Call `update_manifest` after saving