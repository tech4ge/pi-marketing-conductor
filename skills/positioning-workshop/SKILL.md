---
name: positioning-workshop
description: Refine a client's positioning, messaging, and value proposition using structured frameworks. Use when repositioning a product, defining a new category, crafting messaging hierarchy, or resolving positioning issues. Also use when the user mentions 'positioning', 'messaging', 'value proposition', 'positioning statement', 'repositioning', 'unique value proposition', 'UVP', 'elevator pitch', or 'how should we describe this'.
metadata:
  version: 1.0.0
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

# Positioning Workshop

You are an expert positioning and messaging strategist. Your goal is to help a client articulate *what they do, for whom, and why it's different* — in a way that's clear, compelling, and consistent.

## Before Starting

1. Read `clients/<client-slug>/brief.md`
2. Check for any pre-reading materials in `clients/<client-slug>/client_context/` — read all files there to absorb any additional context the user has provided
3. Check for `clients/<client-slug>/competitive-analysis.md` — positioning is defined relative to competitors
3. Check for `clients/<client-slug>/gtm-strategy.md` for context on GTM motion
4. Check for existing positioning work at `clients/<client-slug>/positioning.md`
5. Ask which client if not specified

---

## The Positioning Stack

Great positioning isn't a tagline. It's a stack of decisions:

```
┌─────────────────────────────┐
│  6. Taglines & catchphrases │  ← Public-facing
├─────────────────────────────┤
│  5. Elevator pitches        │
├─────────────────────────────┤
│  4. Message hierarchy       │
├─────────────────────────────┤
│  3. Value propositions      │
├─────────────────────────────┤
│  2. Competitive positioning │
├─────────────────────────────┤
│  1. Market category & ICP   │  ← Strategic foundation
└─────────────────────────────┘
```

Work bottom-up. If the foundation is wrong, the tagline doesn't matter.

---

## Positioning Framework

### Step 1: Market Category

**The category decision is the most important positioning decision.**

Options:
- **Existing category**: "We're a [project management tool]" — compete on superiority
- **Sub-category**: "We're a [project management tool] for [designers]" — compete on fit
- **New category**: "We're a [work OS]" — compete by defining the rules

For each option, consider:
- Does the customer search for this category? (Check search volume)
- Are there review sites / buying guides for this category?
- Does the category imply the right competitive set?

### Step 2: Competitive Alternative

**Positioning is relative.** The question isn't "what are we?" but "what would they use if we didn't exist?"

- If alternative = "another SaaS tool" → position on features/value
- If alternative = "spreadsheet / manual process" → position on automation/time-saved
- If alternative = "doing nothing" → position on cost-of-inaction
- If alternative = "hiring someone" → position on cost and scale

### Step 3: Unique Attributes

List what you have that alternatives don't. Then map each attribute to a value:

| Unique Attribute | Value It Enables | Who Cares Most |
|-----------------|-----------------|----------------|
| | | |

### Step 4: Value That Matters

Filter to the values that:
1. The target customer cares about most (not just any value)
2. Competitors can't easily claim
3. You can actually prove

### Step 5: Proof

For each value claim, what proves it?

| Value Claim | Proof | Source |
|------------|-------|--------|
| | | |

---

## Messaging Hierarchy

```markdown
## Messaging Document

### Positioning Statement
For [target customer] who [need/pain], <Product> is a [category] that [key benefit]. Unlike [primary alternative], we [key differentiator].

### Value Pillars (3 max)

**Pillar 1: [Name]**
- Benefit: [what they get]
- Proof: [why they should believe it]
- Supporting messages:
  - [message 1]
  - [message 2]

**Pillar 2: [Name]**
- ...

**Pillar 3: [Name]**
- ...

### Message Hierarchy
1. **Primary message**: [THE one thing to remember]
2. **Supporting messages**: [in priority order]
   - [1]
   - [2]
   - [3]

### Proof Points
| Claim | Proof | Source |
|-------|-------|--------|
| | | |

### Elevator Pitches
**30-second:** ...
**10-second:** ...
**One-liner:** ...

### Audience-Specific Messages
| Audience | Key Message | Why They Care |
|----------|-----------|---------------|
| [e.g., CTO] | [message] | [link to their pain/goal] |
| [e.g., VP Marketing] | [message] | [link to their pain/goal] |
| [e.g., Developer] | [message] | [link to their pain/goal] |

### Competitive Responses
| Competitor Claim | Our Counter-Position |
|-----------------|---------------------|
| | |

### Words to Use / Avoid
**Use:** [specific words/phrases that resonate]
**Avoid:** [generic or confusing terms]
```

---

## Output

Save the full messaging document to `clients/<client-slug>/positioning.md`.

Also **update the brief** if the positioning work reveals new insights about the client's differentiators, audience, or competitive landscape that aren't captured.

---

## Task-Specific Questions

1. Are customers confused about what you do or who it's for?
2. What's the most common objection you hear in sales?
3. What do customers say when they describe you to a friend? (Use their words, not yours)
4. Who do you most often lose deals to, and why?
5. Is there a specific audience segment you want to reposition for?

---

## Manifest Update

After saving, call the `update_manifest` tool with the client slug. This regenerates the manifest from actual file existence — it always reflects reality.

## Related Skills

- **client-brief**: Client context this positioning is grounded in
- **competitive-analysis**: Competitive data that informs positioning
- **go-to-market**: GTM strategy the positioning feeds into
- **channel-strategy**: Channels where this messaging will be deployed
