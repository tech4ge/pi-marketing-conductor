# Skills Architecture — pi-marketing-conductor

## Files Retrieved
1. `skills/client-brief/SKILL.md` (full) — Foundational skill; creates the brief every other skill reads
2. `skills/competitive-analysis/SKILL.md` (full) — Consumes brief; produces competitive-analysis.md; feeds brand-style, GTM, positioning
3. `skills/go-to-market/SKILL.md` (full) — Consumes brief + competitive-analysis + business-strategy + unit-economics + pricing-strategy; produces gtm-strategy.md
4. `skills/customer-research/SKILL.md` (full) — Consumes brief; produces research/customer-research.md; feeds positioning, copywriting, content
5. `skills/client-brief/references/manifest-template.md` (full) — Defines the manifest structure and critical path
6. `extensions/index.ts` (full) — Runtime: registers `client_info`, `update_manifest`, `marketing_intake` tools; `/status` and `/new-client` commands; manages DELIVERABLES table and `scanManifest()`
7. `skills/positioning-workshop/SKILL.md` (lines 1-50) — Reads brief + competitive-analysis + gtm-strategy; produces positioning.md
8. `skills/business-strategy/SKILL.md` (lines 1-50) — Reads brief + competitive-analysis + gtm-strategy + positioning; produces business-strategy.md
9. `skills/brand-style/SKILL.md` (lines 1-50) — Reads brief + competitive-analysis + positioning + customer-research; produces brand-style.md

## SKILL.md Contract Pattern

Every SKILL.md follows a consistent contract structure:

### 1. Frontmatter (YAML)
```yaml
---
name: <skill-name>          # kebab-case identifier
description: <description>   # When to invoke this skill (includes trigger phrases)
metadata:
  version: <semver>          # e.g., 1.0.0, 1.1.0
---
```

### 2. Role Definition
A single sentence: "You are an expert [role]. Your goal is to [outcome]."

### 3. Before Starting (Input Contract)
A numbered checklist that defines **what the skill reads before doing work**:
- **Mandatory**: `clients/<slug>/brief.md` — every skill reads this first
- **Optional**: Any pre-reading materials in `clients/<slug>/client_context/`
- **Optional**: Other strategy documents the skill consumes (competitive-analysis.md, positioning.md, etc.)
- **Check for existing output**: Check if the skill's own output file already exists

### 4. Process / Methodology
The core reasoning and research steps — varies by skill.

### 5. Output Format (Output Contract)
An explicit markdown template showing:
- **File path**: Where to save (e.g., `clients/<slug>/competitive-analysis.md`)
- **Template**: The exact structure including headers, tables, and sections
- **Metadata**: Always includes `*Last updated: YYYY-MM-DD*` and `*Based on brief: clients/<slug>/brief.md*`

### 6. Task-Specific Questions
Questions to ask if not covered by the brief — only when needed.

### 7. Manifest Update
Every skill ends with: "After saving, call the `update_manifest` tool with the client slug."

### 8. Related Skills
A section listing other skills that consume or produce related documents.

## Data Flow Between Skills

### Hub-and-Spoke Model
The `brief.md` is the central hub. Every skill reads it first. Data then flows outward through a dependency graph:

```
                          ┌──────────────┐
                          │  client-brief │
                          │  → brief.md   │
                          └──────┬───────┘
                                 │ (read by all)
                 ┌───────────────┼───────────────┐
                 ▼               ▼               ▼
   ┌──────────────────┐ ┌──────────────┐ ┌─────────────────┐
   │ competitive-     │ │ customer-   │ │ business-       │
   │ analysis         │ │ research    │ │ strategy        │
   │ → competitive-   │ │ → research/ │ │ → business-     │
   │   analysis.md    │ │   customer- │ │   strategy.md   │
   └───────┬──────────┘ │   research  │ └───────┬─────────┘
           │            └──────────────┘         │
           │                    │                 │
           ▼                    ▼                 ▼
   ┌──────────────────┐ ┌──────────────┐ ┌──────────────┐
   │ positioning-     │ │ copywriting  │ │ pricing-     │
   │ workshop         │ │ (uses VOC)   │ │ strategy     │
   │ → positioning.md │ │              │ │ → pricing-   │
   └───────┬──────────┘ └──────────────┘ │   strategy.md│
           │                              └──────┬───────┘
           ▼                                     │
   ┌──────────────────┐ ┌──────────────┐         │
   │ brand-style      │ │ gtm-strategy │◄────────┘
   │ → brand-style.md │ │ → gtm-       │
   └──────────────────┘ │   strategy.md│
                         └──────┬───────┘
                                │
                 ┌──────────────┼───────────────┐
                 ▼              ▼               ▼
        ┌─────────────┐ ┌──────────────┐ ┌──────────────┐
        │ channel-    │ │ content-     │ │ kpi-         │
        │ strategy    │ │ calendar     │ │ framework    │
        └─────────────┘ └──────────────┘ └──────────────┘
```

### Detailed Input/Output Per Skill

| Skill | Reads (inputs) | Produces (output) | File Path |
|-------|---------------|-------------------|-----------|
| **client-brief** | `client_context/` files | `brief.md` | `clients/<slug>/brief.md` |
| **competitive-analysis** | `brief.md`, `client_context/` | `competitive-analysis.md` | `clients/<slug>/competitive-analysis.md` |
| **customer-research** | `brief.md`, `client_context/` | `customer-research.md` | `clients/<slug>/research/customer-research.md` |
| **go-to-market** | `brief.md`, `client_context/`, `business-strategy.md`*, `unit-economics.md`*, `pricing-strategy.md`* | `gtm-strategy.md` | `clients/<slug>/gtm-strategy.md` |
| **positioning-workshop** | `brief.md`, `client_context/`, `competitive-analysis.md`*, `gtm-strategy.md`* | `positioning.md` | `clients/<slug>/positioning.md` |
| **business-strategy** | `brief.md`, `client_context/`, `competitive-analysis.md`*, `gtm-strategy.md`*, `positioning.md`* | `business-strategy.md` | `clients/<slug>/business-strategy.md` |
| **brand-style** | `brief.md`, `competitive-analysis.md`, `positioning.md`, `client_context/`, `customer-research.md`* | `brand-style.md` | `clients/<slug>/brand-style.md` |

\* = optional (read if exists)

### Cross-Skill References (explicit "Related Skills" sections)

**client-brief** references:
- go-to-market, competitive-analysis, channel-strategy, content-calendar, kpi-framework, positioning-workshop

**competitive-analysis** references:
- client-brief (input), go-to-market (consumer), channel-strategy (consumer), positioning-workshop (consumer), brand-style (consumer — explicit: "Brand Positioning section per competitor tells you the visual language of the space")

**go-to-market** references:
- client-brief (input), competitive-analysis (input), channel-strategy (deeper work), content-calendar (derives from GTM), kpi-framework (measurement), positioning-workshop (deeper work), business-strategy (alignment), unit-economics (validation)

**customer-research** references:
- copywriting, page-cro, competitor-alternatives, churn-prevention, paid-ads, cold-email, content-strategy

## Manifest & Status Tracking System

### How It Works
The manifest system is **file-existence based** — not manual status updates. The `scanManifest()` function in `extensions/index.ts` checks whether each deliverable file/directory actually exists on disk and computes readiness percentage from that.

### DELIVERABLES Table (source of truth)
Defined in `extensions/index.ts` as a hardcoded array of 24 deliverables across 7 categories:
- **Strategy** (8): brief, competitive-analysis, positioning, brand-style, gtm-strategy, business-strategy, pricing-strategy, unit-economics
- **Research** (2): customer-research, content/keyword-research
- **Channel & Measurement** (3): channel-strategy, kpi-framework, content-calendar
- **Website** (4): website-brief, homepage copy, pricing page copy, feature page copy
- **Outreach** (2): cold email sequence, email sequence
- **Social & Content** (2): social content, content pieces
- **Sales** (2): demo script, one-pager
- **Growth** (2): referral program, lead magnet

Each deliverable has: `name`, `file` (path relative to client dir), `category`, `blocks` (what downstream work is blocked).

### Critical Path
```
brief.md → competitive-analysis.md → positioning.md → gtm-strategy.md →
business-strategy.md → pricing-strategy.md → unit-economics.md →
channel-strategy.md → execution/website-brief.md →
execution/cold-emails/ → execution/email-sequences/
```

### Tools & Commands

| Name | Type | Purpose |
|------|------|---------|
| `client_info` | Tool | Query client dirs: `list_clients`, `list_files`, `read_file` |
| `update_manifest` | Tool | Regenerate manifest.md after saving deliverables |
| `marketing_intake` | Tool | Quick intake for new clients (product, audience, goal) → creates directory scaffold + brief stub |
| `/status <slug>` | Command | Show readiness score, deliverable status, next blocker |
| `/new-client <slug>` | Command | Scaffold client directory with brief, manifest, execution dirs |
| `/brief <slug>` | Prompt command | Run client-brief skill interactively |
| `/gtm <slug>` | Prompt command | Run go-to-market skill |

### before_agent_start Hook
The `before_agent_start` event handler in `extensions/index.ts` injects project runtime context into every agent session:
- Lists all clients with brief status and readiness scores
- Injects intake process rules
- Injects manifest tracking rules
- Detects "build ready" nudges (website briefs complete but no website project)

## Key Architectural Patterns

### 1. Brief-First Contract
Every skill's "Before Starting" section mandates reading `brief.md` first. If no brief exists, the skill redirects to the client-brief skill. This is enforced at the skill level (instructions) and the prompt level (e.g., `/gtm` prompt checks for brief first).

### 2. client_context/ as Pre-Reading
Each client may have a `client_context/` directory where users drop raw materials (pitch decks, notes, transcripts). Skills are instructed to "read all files there" before asking questions — this enriches the brief and avoids re-asking answered questions.

### 3. Append-Only Output
Skills save to fixed file paths. If the file already exists, the skill reads it and asks what needs updating — it doesn't silently overwrite.

### 4. Manifest as Derived State
The manifest is never manually edited. It's always regenerated from file existence checks via `scanManifest()`. The `update_manifest` tool is called after every deliverable save.

### 5. Skills Don't Call Other Skills
Skills are independent execution units. They reference each other via "Related Skills" lists and file-path conventions, but there's no programmatic invocation between skills. The agent decides which skill to use based on the SKILL.md descriptions. Cross-skill data flow happens **implicitly through the filesystem** — one skill writes a file, another reads it.

### 6. Execution/ Directory Convention
Buildable execution assets (website briefs, cold emails, sales decks) live in `clients/<slug>/execution/` with subdirectories per asset type. Strategy documents (competitive-analysis.md, gtm-strategy.md) live at the client root level.

## Specific Data Flows: The Four Focus Skills

### client-brief → competitive-analysis
- **What flows**: ICP, product category, differentiators, target audience, competitive landscape section
- **How**: competitive-analysis reads `brief.md` first; if the brief lists competitors, it starts there
- **Key contract**: "If the brief lists competitors, start there. If not, research to find them."

### client-brief → customer-research
- **What flows**: ICP definition, target audience, pain points, customer language
- **How**: customer-research reads `brief.md` first; uses ICP type to determine which digital watering holes to mine
- **Output used by**: The VOC quote bank and persona document feed into copywriting, positioning, and page optimization

### competitive-analysis → go-to-market
- **What flows**: Competitor profiles, positioning map, market gaps, competitive threats, strategic implications
- **How**: go-to-market reads `competitive-analysis.md` if it exists (optional but referenced in Related Skills); competitive insights directly inform the positioning statement and message hierarchy in the GTM plan
- **Note**: GTM also reads business-strategy.md, unit-economics.md, and pricing-strategy.md if they exist — it's the most input-hungry skill

### competitive-analysis → brand-style
- **What flows**: The "Brand Positioning" section per competitor (homepage design, trust signals, CTA treatment, visual quality, conversion assessment)
- **How**: brand-style's SKILL.md declares this section **mandatory** — "brand-style cannot be derived without understanding the visual competitive landscape"
- **This is the tightest cross-skill contract in the system**: competitive-analysis has a specific output section (Brand Positioning per competitor) that brand-style has a specific input requirement for

## Start Here
Open `skills/client-brief/SKILL.md` — it defines the foundational contract that all other skills depend on. Then `extensions/index.ts` for the runtime implementation of the manifest system and tool registrations.
