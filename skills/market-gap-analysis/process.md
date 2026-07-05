# Market Gap Analysis Process

*Version: 1.0.0*
*Last updated: May 2026*

---

## Overview

This document defines the detailed process steps, research methods, and output specifications for the market-gap-analysis skill. It is the companion to SKILL.md — the skill defines triggers and dependencies; this document defines how to execute.

---

## Process Steps

### Step 1: Map Client Feature Set

**Goal:** Produce a complete, discrete list of every feature the client currently has.

**Sources:**
- `brief.md` — product description, key differentiators, core features
- `client_context/` — product marketing context, spec sheets, feature lists
- `pricing-strategy.md` — tier-specific features and gates
- `business-strategy.md` — planned features and roadmap items

**Method:**
1. Read all source files
2. Extract each feature as a discrete, named capability
3. Note the current state: "Built / In Progress / Planned / Not Started"
4. Note the pricing tier: "All / Starter+ / Pro+ / Team+ / Enterprise"
5. Categorise each feature:
   - **Core workflow** (what the product does)
   - **AI/automation** (AI-powered features)
   - **Integration** (connections to other tools)
   - **Collaboration** (team features)
   - **Export/output** (how users get value out)
   - **Platform** (infrastructure capabilities like API, MCP)

**Output:** Structured feature list used as the comparison baseline in Step 3.

---

### Step 2: Map Competitor Feature Sets

**Goal:** Produce the same discrete feature list for each competitor.

**Sources:**
- `competitive-analysis.md` — comparison matrix, competitor profiles
- `research/*.md` — individual competitor research files

**Method:**
1. Read all competitor research files
2. For each competitor, extract features using the same categories as Step 1
3. Note feature quality: "Strong / Adequate / Weak / Absent"
4. Flag features that are "announced but not shipped"

**Output:** Feature comparison matrix enabling supply-side gap identification in Step 3.

---

### Step 3: Identify Supply-Side Gaps

**Goal:** Find features competitors have that the client doesn't, and vice versa.

**Method:**
1. Compare client features against each competitor's features
2. For each feature a competitor has that the client doesn't:
   - Is there demand for this feature from the client's ICP? (Cross-reference with customer research in Step 4)
   - Can the client build this, or is it a deliberate exclusion?
   - Would building this strengthen or dilute the client's positioning?
3. Classify each gap:
   - **Build opportunity** — High demand, client can build, strengthens position
   - **Partner/integrate opportunity** — High demand, client shouldn't build natively, API/integration is better
   - **Deliberate exclusion** — Doesn't fit positioning or ICP, building it would dilute focus
   - **Monitor** — Low demand now, but could become important

---

### Step 4: Identify Demand-Side Signals

**Goal:** Validate which gaps have real customer demand, not just competitor feature parity.

**Sources:**
- `research/customer-research.md` — VOC quotes, pain points, workarounds
- `research/customer-research-pm-founder.md` — Additional persona research
- `brief.md` — Customer language section

**Method:**
1. Extract every customer pain point, complaint, and wish from research files
2. Map each pain point to a feature gap (if one exists)
3. Classify demand intensity:
   - **Extreme** — Multiple independent VOC sources, workarounds being built, emotional language
   - **Very High** — Multiple VOC mentions, clear willingness to pay
   - **High** — Several VOC mentions, implicit demand from behaviour patterns
   - **Moderate** — Some VOC mentions, directional but not overwhelming
   - **Low** — Occasional mentions, not a primary pain point

**Critical discipline:** A gap without demand validation is just a feature idea. Only include gaps in the final output if there is at least SOME demand evidence. Feature parity for parity's sake is not a gap — it's scope creep.

---

### Step 5: Identify Market Momentum

**Goal:** Find external validation that the gap is real and growing.

**Method:**
Use web_search to find:

1. **Open-source tools** emerging to solve the gap
   - Search: `"[gap description]" github` or `"[gap keyword]" open source tool 2025 2026`
   - High GitHub star count = strong validation
   - Multiple independent tools = even stronger validation

2. **Funding activity** in the gap area
   - Search: `"[gap keyword]" startup funding seed series` or `"[gap keyword]" venture capital`
   - VC money flowing in = smart money validation

3. **Community demand signals**
   - Search: `"[gap keyword]" reddit site:reddit.com` or `"[gap keyword]" feature request`
   - Active Reddit/forum threads = grassroots demand

4. **Industry thought leadership**
   - Search: `"[gap keyword]" analysis guide 2026` or `"[gap keyword]" why it matters`
   - Respected voices calling for the capability = thought leadership validation

5. **Incumbent movement**
   - Search: `"[competitor]" "[gap keyword]" roadmap feature` or `"[competitor]" "[gap keyword]" announced`
   - Competitors moving toward the gap = market validation AND urgency

**Cite every source.** A gap analysis without evidence is just opinion.

---

### Step 6: Cross-Reference and Score

**Goal:** Prioritise gaps by demand × underservice × strategic alignment.

**Scoring axes:**

#### Market Demand
| Level | Symbol | Meaning |
|-------|--------|---------|
| Extreme | 🔴 | Multiple independent sources; workarounds being built; emotional language in VOC |
| Very High | 🟠 | Multiple VOC mentions; clear willingness to pay; funding activity |
| High | 🟡 | Several VOC mentions; directional evidence; community activity |
| Moderate | 🟢 | Some VOC mentions; plausible but not overwhelming |
| Low | ⚪ | Occasional mentions; not a primary pain; "nice to have" |

#### Competitor Underservice
| Level | Symbol | Meaning |
|-------|--------|---------|
| Nil | ❌ | No competitor has it at all — greenfield |
| Weak | ⚠️ | One competitor has it partially or it's announced but not shipped |
| Moderate | 🟡 | Some competitors have it but implementation is poor or narrow |
| Well-served | ✅ | Multiple competitors have it and it works well — NOT a gap |

**Only include gaps where competitor coverage is Nil, Weak, or Moderate.** If the gap is well-served, it's not a gap — it's a feature parity question.

#### Strategic Alignment
| Level | Symbol | Meaning |
|-------|--------|---------|
| Core | 🔴 | Directly reinforces positioning statement and core value proposition |
| Strengthens | 🟠 | Aligns with positioning and adds depth |
| Adjacent | 🟡 | Tangentially related; could expand the product's scope |
| Dilutes | ⚪ | Would distract or contradict the positioning — don't build |

**Only include gaps where alignment is Core, Strengthens, or Adjacent.** If building the gap would dilute positioning, flag it explicitly and recommend against building it.

#### Priority Calculation

**Priority = Demand × Underservice × Alignment**

High-priority gaps have all three scores high. A gap with Extreme demand but Dilutes alignment should NOT be built — recommend "monitor" instead.

---

### Step 7: Defensibility Audit

**Goal:** Identify features the client already has that competitors don't — the "reverse gap analysis."

**Method:**
1. From Step 2, identify features where the client is the only provider
2. For each, assess:
   - **Moaat depth:** Can competitors replicate it? How long would it take?
   - **Strategic value:** Does this feature drive conversion? Retention? Expansion?
   - **Sustainability:** Is this advantage structural (hard to copy) or temporal (first-mover, will be caught)?

**Moaat categories:**
- **Structural moat** — Would require fundamental architecture change to replicate (e.g., visual spec canvas when all competitors are text-first)
- **Data moat** — Accumulated data creates increasing value (e.g., codebase analysis library)
- **Network moat** — User activity creates lock-in (e.g., template marketplace, collaboration features)
- **Brand moat** — Category ownership creates default status (e.g., "the context engineering platform")
- **Cost moat** — Structural cost advantage from technology choices (e.g., deterministic export = zero token cost)
- **No moat** — Easily replicable, temporal advantage only

---

### Step 8: Prioritise and Tier

**Goal:** Translate priority scores into actionable recommendations.

**For each gap, recommend:**

#### Priority (When to Build)
| Priority | Timing | Criteria |
|----------|--------|----------|
| Day 1 | Launch | Low engineering cost + high activation impact (UX gaps, onboarding) |
| Q3 Y1 | 6-9 months | Strong demand + client has structural advantage + strengthens positioning |
| Q4 Y1 | 9-12 months | Strong demand + requires more engineering + Team/Enterprise tier driver |
| Year 2 | 12+ months | High demand but requires foundational work (drift detection → living specs) |
| Monitor | No build | Demand exists but alignment is weak; watch for market shifts |

#### Tier Placement
| Tier | Logic |
|------|-------|
| All tiers | Table-stakes features that every user needs |
| Pro+ | Features that justify upgrade from Starter — "stress-test" features |
| Team+ | Features that enable multi-user workflows — collaboration, sync |
| Enterprise | Features that enable governance, compliance, scale |

**Pricing page principle:** Every tier exclusion should be a clean, intuitive value step. If a gap doesn't fit a clear tier narrative, reconsider the placement.

---

## Output Specifications

### File Location

`clients/<client-slug>/research/feature-gap-analysis.md`

### Structure (Required Sections)

1. **Methodology** — How the analysis was conducted, what was compared
2. **Gap Analysis** — Each gap with all sub-sections (see SKILL.md output format)
3. **Summary Priority Matrix** — Single table comparing all gaps
4. **Top Opportunity** — The single biggest gap with highest strategic return
5. **Defensibility Audit** — Reverse gap analysis with moat assessment
6. **Roadmap Implications** — Phase-by-phase gap resolution plan

### Section Requirements

**Each gap must include ALL of these sub-sections:**
- The Gap (what's missing, why it matters, scope clarifications)
- Market Demand (with specific sources — VOC quotes, tool links, funding data)
- Competitor Coverage (table with each competitor's status)
- Client's Advantage (why the client is positioned to build this)
- Implementation Path (concrete steps, as specific as available context allows)
- Strategic Value (connection to positioning, conversion levers, business strategy)
- Priority and Tier (when to build, which tier)

**The Summary Priority Matrix must include ALL identified gaps** in a single comparison table.

**The Top Opportunity section must name ONE gap** as the single most important opportunity and explain why in 2-3 paragraphs.

**The Defensibility Audit must cover ALL client-unique features** and assess moat depth for each.

---

## Quality Checklist

Before saving the output, verify:

- [ ] Every gap has at least one demand-side source citation (VOC quote, community data, or industry coverage)
- [ ] Every gap has a competitor coverage table with specific competitor assessments
- [ ] No gap is included that has "Well-served" competitor coverage (that's feature parity, not a gap)
- [ ] No gap is included that "Dilutes" positioning (flag it, don't recommend building it)
- [ ] The Top Opportunity is clearly identified and justified
- [ ] The Defensibility Audit covers all greenfield capabilities, not just the obvious ones
- [ ] Priority and tier recommendations are specific (not "TBD" or "when resources allow")
- [ ] Web research was performed for market momentum (Step 5) — not just internal document review
