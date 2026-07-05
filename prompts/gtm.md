---
description: Generate a full go-to-market strategy for a client
argument-hint: "<client-name>"
---

Generate a comprehensive go-to-market strategy for "$@". 

**Step 1: Context check**
- Use `client_info(action: "read_file", client: "$1", file: "brief.md")` to read the brief
- If missing, say "Let's create a brief for $1 first" and offer to run `marketing_intake` or `/brief $1`
- Also check for `competitive-analysis.md` and `positioning.md` for additional context

**Step 2: Generate the strategy**
Use the `go-to-market` skill to produce a phased GTM plan that is:
- Specific to THIS client's product, audience, and situation
- Grounded in data from the brief and competitive analysis
- Includes a phased execution timeline with weekly activities and clear milestones

**Step 3: Save**
Save to `clients/$1/gtm-strategy.md`

**Step 4: Ask**
"Does this align with your timeline and budget? What needs adjusting?"
