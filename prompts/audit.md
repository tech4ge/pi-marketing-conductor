---
description: Run a competitive analysis using parallel researcher subagents
argument-hint: "<client-name>"
---

Run a competitive analysis for "$@". This uses parallel subagent research for speed.

**Step 1: Context check**
- Use `client_info(action: "list_clients")` to verify the client exists
- If the client has no brief, ask if they want to run a quick intake first with `marketing_intake`, or use `/brief $1`

**Step 2: Identify competitors**
- Read `clients/$1/brief.md` to find listed competitors
- If no competitors listed, use web search to find 3-5 direct competitors

**Step 3: Parallel research**
Launch parallel researcher subagents to profile competitors simultaneously:

```
subagent({
  tasks: [
    { agent: "researcher", task: "Research competitor [A] for [$1]. Visit their website, find their pricing, positioning, key features, strengths, weaknesses, and channel focus. Return a structured profile.", output: "clients/$1/research/competitor-a.md", outputMode: "file-only" },
    { agent: "researcher", task: "Research competitor [B] for [$1]. Visit their website, find their pricing, positioning, key features, strengths, weaknesses, and channel focus. Return a structured profile.", output: "clients/$1/research/competitor-b.md", outputMode: "file-only" },
    { agent: "researcher", task: "Research competitor [C] for [$1]. Visit their website, find their pricing, positioning, key features, strengths, weaknesses, and channel focus. Return a structured profile.", output: "clients/$1/research/competitor-c.md", outputMode: "file-only" }
  ],
  concurrency: 3,
  context: "fresh"
})
```

**Step 4: Synthesise**
After all researchers complete, read their outputs and synthesise into a unified competitive analysis following the `competitive-analysis` skill format.

**Step 5: Save and present**
Save to `clients/$1/competitive-analysis.md` and present the key findings.
