# Skill Implementation Pattern — pi-marketing-conductor

## Files Retrieved

1. `package.json` (full) — Package manifest; declares `pi.extensions`, `pi.skills`, `pi.prompts` entry points
2. `extensions/index.ts` (full) — Single extension file; registers tools, commands, and `before_agent_start` hook
3. `README.md` (full) — Architecture overview, skill dependency graph, directory conventions
4. `.conductor/config.json` (full) — Conductor runtime config (guardrails, subagents, pruning, companions)
5. `.conductor/state.json` (full) — Runtime state (active phases, companion status, checkpoint)
6. `skills/client-brief/SKILL.md` (full) — Foundational skill; most complete example of the pattern
7. `skills/go-to-market/SKILL.md` (full) — Strategy skill; shows cross-skill reading and output template
8. `skills/cold-email/SKILL.md` (full) — Content skill; shows reference files and mandatory skill usage
9. `skills/competitive-analysis/SKILL.md` (full) — Research skill; shows web search + subagent orchestration pattern
10. `skills/content-calendar/SKILL.md` (full) — Content planning; shows research-first mandatory phase + cross-skill mandating
11. `skills/copywriting/SKILL.md` (full) — Core writing skill; shows reference-based copy frameworks
12. `skills/unit-economics/SKILL.md` (lines 1-50) — Validation skill; shows multi-document cross-reading
13. `skills/brand-style/SKILL.md` (lines 1-50) — Derivation skill; shows mandatory cross-reading of 3+ docs
14. `skills/revops/SKILL.md` (lines 1-50) — Operations skill; shows lifecycle framework pattern
15. `skills/email-sequence/SKILL.md` (lines 1-50) — Lifecycle email; shows mandatory skill usage header
16. `skills/social-content/SKILL.md` (lines 1-50) — Social media skill; shows reference files
17. `skills/lead-magnets/SKILL.md` (lines 1-50) — Growth skill; shows principle-based structure
18. `skills/marketing-ideas/SKILL.md` (lines 1-40) — Library skill; shows category-based idea library
19. `skills/marketing-psychology/SKILL.md` (lines 1-40) — Cross-cutting skill; provides mental models for other skills
20. `skills/pricing-strategy/SKILL.md` (lines 1-40) — Pricing skill; shows cross-reading of business-strategy + unit-economics
21. `skills/client-brief/references/manifest-template.md` (full) — Template for manifest output
22. `prompts/brief.md` (full) — Prompt template for `/brief`
23. `prompts/gtm.md` (full) — Prompt template for `/gtm`
24. `prompts/audit.md` (full) — Prompt template for `/audit` (parallel subagents)
25. `prompts/full-strategy.md` (full) — Prompt template for `/full-strategy` (chained pipeline)
26. `prompts/compare.md` (full) — Prompt template for `/compare` (parallel subagents)
27. `prompts/status.md` (full) — Prompt template for `/status`

## Key Code

### Package Manifest (`package.json`)

```json
{
  "pi": {
    "extensions": ["./extensions"],
    "skills": ["./skills"],
    "prompts": ["./prompts"]
  }
}
```

Three entry points that Pi's runtime discovers:

- **`extensions/`** → TypeScript code registering tools, commands, and hooks
- **`skills/`** → Markdown files (SKILL.md) that are injected as system-prompt context when activated
- **`prompts/`** → Markdown files defining slash-command templates

### SKILL.md Frontmatter Convention

Every skill starts with YAML frontmatter:

```yaml
---
name: go-to-market                     # Skill identifier (matches folder name)
description: Generate a phased GTM...   # Long description; also used for skill matching
metadata:
  version: 1.0.0                      # Skill version
---
```

The `description` field is long and keyword-rich — it doubles as the matching heuristic for when Pi should activate this skill.

### SKILL.md Body Structure (Universal Pattern)

Every SKILL.md follows this anatomy:

```
1. Frontmatter (name, description, version)
2. Role statement ("You are an expert...")
3. ## Before Starting — always reads brief.md + client_context/ first
4. ## Core Philosophy / Principles
5. ## Workflow / Process (step-by-step)
6. ## Output — save to a canonical file path
7. ## Task-Specific Questions — only ask what the brief doesn't cover
8. ## Manifest Update — "call update_manifest after saving"
9. ## Related Skills — dependency graph
```

### The "Before Starting" Pattern (Every Skill)

Every skill begins with the same ritual:

1. Read `clients/<client-slug>/brief.md` — if missing, redirect to `client-brief` skill or `marketing_intake` tool
2. Read `clients/<client-slug>/client_context/` — pre-reading materials
3. Check for existing output file — if exists, read and ask what needs updating
4. Ask which client if not specified

Some skills add additional cross-reading:

- **go-to-market**: reads `business-strategy.md`, `unit-economics.md`, `pricing-strategy.md`
- **competitive-analysis**: reads brief for competitor list
- **content-calendar**: reads `gtm-strategy.md`, `channel-strategy.md`, `research/content-research.md`
- **unit-economics**: reads `business-strategy.md` (mandatory), `pricing-strategy.md`, `gtm-strategy.md`
- **brand-style**: reads `competitive-analysis.md` (mandatory), `positioning.md` (mandatory), `research/customer-research.md`

### "Mandatory Skill Usage" Header (Some Skills)

Some skills declare that other skills MUST be used alongside them:

```markdown
## Mandatory Skill Usage

1. **customer-research** — Before writing cold emails, check for VOC research...
2. **marketing-psychology** — Apply relevant principles to cold email structure...
```

Found in: `cold-email`, `email-sequence`, `social-content`, `copywriting`, `content-calendar`.

### Output Path Convention

| Skill | Output Path |
|-------|-------------|
| client-brief | `clients/<slug>/brief.md` |
| go-to-market | `clients/<slug>/gtm-strategy.md` |
| competitive-analysis | `clients/<slug>/competitive-analysis.md` |
| positioning-workshop | `clients/<slug>/positioning.md` |
| business-strategy | `clients/<slug>/business-strategy.md` |
| pricing-strategy | `clients/<slug>/pricing-strategy.md` |
| unit-economics | `clients/<slug>/unit-economics.md` |
| channel-strategy | `clients/<slug>/channel-strategy.md` |
| kpi-framework | `clients/<slug>/kpi-framework.md` |
| content-calendar | `clients/<slug>/content-calendar.md` |
| brand-style | `clients/<slug>/brand-style.md` |
| website-brief | `clients/<slug>/execution/website-brief.md` |
| copywriting | `clients/<slug>/execution/website-copy/<page>.md` |
| cold-email | `clients/<slug>/execution/cold-emails/<name>.md` |
| email-sequence | `clients/<slug>/execution/email-sequences/<name>.md` |
| social-content | `clients/<slug>/execution/social-content/<name>.md` |
| sales-enablement | `clients/<slug>/execution/sales/<asset>.md` |
| lead-magnets | `clients/<slug>/execution/lead-magnets/<name>.md` |
| referral-program | `clients/<slug>/execution/referral-program.md` |
| customer-research | `clients/<slug>/research/customer-research.md` |
| seo-keyword-research | `clients/<slug>/research/content-research.md` |

Two-tier convention:
- **Strategy docs** → `clients/<slug>/<skill-name>.md` (root level)
- **Execution assets** → `clients/<slug>/execution/<subdir>/<name>.md` (nested)

### Reference Files Pattern

Some skills ship supplementary reference data in a `references/` subfolder:

```
skills/cold-email/
├── SKILL.md
└── references/
    ├── benchmarks.md
    ├── follow-up-sequences.md
    ├── frameworks.md
    ├── personalization.md
    └── subject-lines.md

skills/copywriting/
├── SKILL.md
└── references/
    ├── copy-frameworks.md
    └── natural-transitions.md
```

SKILL.md references these with relative links: `[benchmarks.md](references/benchmarks.md)`. Skills with references:

- `cold-email` (5 files), `copywriting` (2), `email-sequence` (3), `social-content` (5), `lead-magnets` (2), `sales-enablement` (4), `revops` (4), `pricing-strategy` (2), `marketing-ideas` (1), `customer-research` (1)

### Extension: Tools and Commands (`extensions/index.ts`)

The single extension file registers three tools and two commands:

**Tools:**

| Tool | Purpose | Key Actions |
|------|---------|-------------|
| `client_info` | Query client directories | `list_clients`, `list_files`, `read_file` |
| `update_manifest` | Regenerate manifest after saving deliverables | Takes client slug; rewrites manifest from file existence |
| `marketing_intake` | Quick client scaffold | Creates dir, brief stub, manifest, execution dirs |

**Commands:**

| Command | Purpose |
|---------|---------|
| `/status <slug>` | Show readiness score, deliverable status, next blocker |
| `/new-client <slug>` | Scaffold client dir with brief, manifest, execution dirs |

**Hook:** `before_agent_start` — injects project context (client list, readiness scores, build nudges) into the system prompt at session start.

**Manifest system:** The `DELIVERABLES` array (25 items) defines every tracked deliverable. The manifest is always regenerated from actual file existence — never manually edited. It's the single source of truth for what's done vs. what's blocking.

### Prompt Templates (`prompts/`)

Six slash-command templates that orchestrate skill execution:

| Template | Slash Command | Pattern |
|----------|---------------|---------|
| `brief.md` | `/brief <client>` | Sequential: check context → create brief → save |
| `gtm.md` | `/gtm <client>` | Sequential: read brief → generate strategy → save → ask |
| `audit.md` | `/audit <client>` | **Parallel subagents**: 3 concurrent researchers → synthesise |
| `full-strategy.md` | `/full-strategy <client>` | **Chained pipeline**: parallel research → 13-step sequential synthesis |
| `compare.md` | `/compare <a> <b>` | **Parallel subagents**: 2 concurrent context builders → compare |
| `status.md` | `/status <client>` | Read manifest → display |

The `full-strategy.md` template is the most complex — it defines a 13-step ordered pipeline:

```
research → competitive-analysis → customer-research → positioning → GTM →
business-strategy → pricing → unit-economics → channel → SEO keywords →
website-brief → copywriting → KPI → content-calendar
```

### Conductor Config (`.conductor/`)

- `config.json`: Global settings for guardrails, subagent models, pruning, autoCheckpoint
- `state.json`: Runtime state tracking (active phases, companion enablement)

The conductor system appears to manage orchestration state but the skills themselves are purely prompt-driven — they don't directly consume conductor state.

## Architecture

### How a Skill Executes

Skills are **pure prompt definitions** — there is no executable code in the `skills/` directory. The execution flow is:

```
User invokes skill (e.g., "/gtm acme-corp")
  → Pi matches the prompt template (prompts/gtm.md)
  → Template tells Pi to:
     1. Use extension tools (client_info) to read existing context
     2. Activate the skill's SKILL.md as system-prompt context
     3. Follow the skill's workflow (read brief → read cross-docs → generate → save)
     4. Call update_manifest tool after saving
```

Skills have **no runtime code**. They are injected into the LLM's context window as structured instructions. The LLM then uses the extension tools (`client_info`, `update_manifest`) and built-in capabilities (file writing, web search, subagent spawning) to execute.

### Skill Dependency Graph

```
client-brief ←── (EVERY skill reads this first)
    │
    ├──→ competitive-analysis ──→ positioning-workshop
    │         │
    ├──→ go-to-market ──→ BUSINESS-STRATEGY ──→ pricing-strategy ──→ UNIT-ECONOMICS
    │         │                    │                    │                    │
    │         │              (may refine GTM)     (validates ARPU)     (sanity check)
    │         │                                                               │
    │         └────────────────────────────────────────────────────────────────→ channel-strategy → content-calendar
    │                                          │                            │
    │                                          └────────────────────────────→ kpi-framework
    │
    ├──→ customer-research ──→ copywriting, cold-email, email-sequence, sales-enablement, social-content
    ├──→ seo-keyword-research ──→ website-brief, content-calendar, copywriting
    ├──→ marketing-psychology ──→ copywriting, cold-email, email-sequence, social-content, pricing-strategy
    ├──→ lead-magnets ──→ email-sequence ──→ revops
    └──→ marketing-ideas, brand-style (used broadly)
```

### Three Orchestration Patterns

1. **Sequential** — One skill reads another's output (e.g., go-to-market reads brief + competitive-analysis)
2. **Parallel subagents** — Prompt templates spawn concurrent researchers (`/audit`, `/compare`)
3. **Chained pipeline** — `/full-strategy` runs a 13-step sequential build where each step depends on prior outputs

### Cross-Cutting Skills

Two skills function as **libraries** consulted by other skills rather than producing their own deliverables:

- **marketing-psychology** — Provides mental models (loss aversion, social proof, anchoring, etc.) that other skills mandate using
- **marketing-ideas** — Category-indexed idea library (139 ideas) filtered by context

### Shared Utilities

All shared runtime logic lives in a single file:

- **`extensions/index.ts`** — Tools (`client_info`, `update_manifest`, `marketing_intake`), commands (`/status`, `/new-client`), `before_agent_start` hook, and the `DELIVERABLES` manifest definition

There are no shared utility modules, helpers, or base classes for skills. Skills are self-contained markdown. The extension provides the shared infrastructure (client directory access, manifest tracking) that skills reference.

## Start Here

Open `extensions/index.ts` to understand the runtime infrastructure (tools, commands, manifest system). Then open `skills/client-brief/SKILL.md` as the canonical example of the SKILL.md pattern. For orchestration, open `prompts/full-strategy.md` to see the most complex pipeline.

To add a new skill:
1. Create `skills/<name>/SKILL.md` following the frontmatter + body structure
2. Add reference files in `skills/<name>/references/` if needed
3. Add output path to `DELIVERABLES` array in `extensions/index.ts`
4. Optionally add a prompt template in `prompts/<name>.md` for a slash-command shortcut
5. Add the skill to the dependency graph in `README.md`
