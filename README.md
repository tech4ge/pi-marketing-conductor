# pi-marketing-conductor

Marketing and go-to-market skills, prompt templates, and tools for [Pi](https://pi.dev). Organise strategies by client with structured briefs, GTM plans, competitive analysis, and more.

## Install

```bash
# Project-local (recommended — only loads in your marketing directory)
pi install -l ./path/to/pi-marketing-conductor

# Global
pi install ./path/to/pi-marketing-conductor
```

## Quick Start

### 1. Scaffold a client

```
/new-client acme-corp
```

### 2. Create the brief

```
/brief acme-corp
```

This walks you through a structured interview (or auto-drafts from a URL) and saves `clients/acme-corp/brief.md`. **Every other skill reads this file first.**

### 3. Build strategy

```
/audit acme-corp          # Parallel competitive research
/gtm acme-corp            # Go-to-market strategy
/full-strategy acme-corp  # Full pipeline: research → strategy → calendar → KPIs
/compare acme-corp startup-xyz  # Compare two clients
```

## Skills (24 total)

### Foundation
| Skill | Purpose |
|-------|---------|
| **client-brief** | Create/update a client's foundational brief (do this first) |

### Research
| Skill | Purpose |
|-------|---------|
| **customer-research** | Customer research synthesis, personas, VOC mining |
| **market-sizing** | Market size estimation (TAM/SAM/SOM) using free public data |
| **seo-keyword-research** | Keyword research, search intent analysis, content gap analysis |

### Strategy
| Skill | Purpose |
|-------|---------|
| **go-to-market** | Phased GTM strategy with execution timeline |
| **competitive-analysis** | Competitor profiles, comparison matrix, positioning map |
| **channel-strategy** | Channel mix, budget allocation, kill criteria |
| **positioning-workshop** | Positioning stack, messaging hierarchy, elevator pitches |
| **pricing-strategy** | Pricing decisions, packaging, monetisation |
| **business-strategy** | Exit strategy, hiring roadmap, operating plan, revenue model |
| **unit-economics** | Stress-test assumptions, scenario modelling, NRR analysis, exit valuation |
| **website-brief** | Buildable website spec for web developer handoff |
| **kpi-framework** | KPIs, measurement framework, reporting cadence |
| **marketing-ideas** | 139 marketing ideas filtered by stage and budget |
| **marketing-psychology** | Psychological principles and mental models for marketing |

### Content & Copy
| Skill | Purpose |
|-------|---------|
| **content-calendar** | Content plan, publishing schedule, topic backlog |
| **copywriting** | Marketing copy for any page type |
| **social-content** | Social media content, repurposing, short-form video |

### Outreach & Email
| Skill | Purpose |
|-------|---------|
| **cold-email** | B2B cold emails and follow-up sequences |
| **email-sequence** | Lifecycle email sequences (welcome, nurture, onboarding) |

### Growth & Retention
| Skill | Purpose |
|-------|---------|
| **lead-magnets** | Lead magnet strategy and format selection |
| **referral-program** | Referral and affiliate program design |
| **customer-research** | Customer research synthesis, personas, VOC mining |

### Operations
| Skill | Purpose |
|-------|---------|
| **sales-enablement** | Sales collateral, pitch decks, one-pagers, demo scripts |
| **revops** | Lead lifecycle, scoring, routing, marketing-to-sales handoff |

## Prompt Templates

| Command | Purpose |
|---------|---------|
| `/brief <client>` | Create or update a client brief |
| `/gtm <client>` | Generate a GTM strategy |
| `/audit <client>` | Run competitive analysis (parallel research) |
| `/compare <a> <b>` | Compare two clients side by side |
| `/full-strategy <client>` | Full strategy pipeline (chain with parallel research) |
| `/status <client>` | Show deliverable status, readiness score, and next blocker |
| `/new-client <slug>` | Scaffold a new client directory |

## Extension Tools

### `client_info` tool

The LLM can query client folders directly:

```
client_info(action: "list_clients")      # Show all clients + their files
client_info(action: "list_files", client: "acme-corp")  # List a client's files
client_info(action: "read_file", client: "acme-corp", file: "brief.md")  # Read a file
```

### `/new-client <slug>` command

Scaffolds a new client directory with a placeholder brief and assets folder.

## Directory Convention

```
your-marketing-project/
├── clients/
│   └── acme-corp/
│       ├── brief.md               # Foundation (start here)
│       ├── client_context/        # Pre-reading materials (notes, docs, transcripts)
│       ├── competitive-analysis.md
│       ├── market-sizing.md
│       ├── business-strategy.md    # Exit strategy, hiring, operating plan
│       ├── unit-economics.md       # Assumption stress-test, scenario models
│       ├── execution/              # Buildable assets for handoff
│       │   ├── website-brief.md    # Web developer handoff spec
│       │   ├── cold-emails/        # Outreach sequences
│       │   ├── email-sequences/     # Lifecycle email flows
│       │   ├── website-copy/       # Per-page copy files
│       │   ├── sales/             # Demo scripts, one-pagers, pitch decks
│       │   ├── social-content/     # Social posts and content
│       │   ├── content/            # Blog posts, guides (one file per piece)
│       │   ├── lead-magnets/       # Lead magnet assets
│       │   └── referral-program.md # Referral/affiliate design
│       ├── gtm-strategy.md
│       ├── channel-strategy.md
│       ├── content-calendar.md
│       ├── kpi-framework.md
│       ├── positioning.md
│       ├── assets/                # Client-specific files
│       └── research/              # Raw research data (competitive, content, customer)
├── templates/
└── .pi/settings.json              # Package install
```

### The `client_context/` Folder

Each client directory includes a `client_context/` folder. **Drop any pre-reading materials there before running `/brief` or other skills** — pitch decks, meeting notes, call transcripts, competitor research, internal docs, etc. Skills will automatically read all files in this folder before asking questions, making the brief richer and avoiding repetitive questions.

The more you put in `client_context/`, the less the skills need to ask you.

## How Skills Relate

```
client-brief ←── (every skill reads this first)
    │
    ├──→ competitive-analysis ──→ market-sizing ──→ positioning-workshop
    │         │                       │
    │         └───────────────────────┼──────────────────────────────────────────→ channel-strategy → content-calendar
    │                                 │                            │
    │                                 └────────────────────────────→ kpi-framework
    │
    ├──→ customer-research ──→ copywriting, cold-email, sales-enablement
    ├──→ seo-keyword-research ──→ website-brief, content-calendar, copywriting
    ├──→ marketing-psychology ──→ copywriting, cold-email, pricing-strategy
    ├──→ lead-magnets ──→ email-sequence ──→ revops
    └──→ marketing-ideas, marketing-psychology (used broadly)
```

## Saying "I need a GTM strat for X"

If you just say "I need a GTM strategy for X product," Pi will:

1. **Check for existing context** — look for `clients/<x>/brief.md` or ask the `client_info` tool
2. **If no brief exists** — ask you targeted questions about X product (what it does, for whom, with what budget) before generating anything
3. **If a brief exists** — read it and proceed directly to strategy generation
4. **Ask which client** — if X isn't a known client, Pi will offer to create one first

The intake process is: **brief first, strategy second.** This prevents the #1 failure mode (generic strategies disconnected from actual context).

## Chain & Parallel Usage

The `/audit` and `/full-strategy` templates use Pi's subagent system for concurrent work:

- **`/audit <client>`** launches 3 parallel `researcher` subagents to profile competitors simultaneously
- **`/full-strategy <client>`** runs a chain: parallel research → sequential synthesis → summary

This dramatically speeds up research-heavy tasks.

## Credits

Skills adapted from [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) by Corey Haines — an excellent collection of marketing skills for AI agents. Our versions are adapted to Pi's client-folder convention and subagent capabilities.

## License

Skills adapted from the original repo retain its MIT license. Original package code is MIT.

---

Built and used in production by [Tech4ge](https://tech4ge.au) — managed agentic systems for Australian mid-market businesses. We run our own company on these tools.

