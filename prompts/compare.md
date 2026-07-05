---
description: Compare two clients' strategies side by side using parallel context building
argument-hint: "<client-a> <client-b>"
---

Compare the marketing strategies of two clients: "$@"

**Step 1: Read both clients' contexts in parallel**
Use `client_info` to read both clients' briefs and strategy documents. For large clients, use parallel subagents:

```
subagent({
  tasks: [
    { agent: "context-builder", task: "Build a comprehensive context summary for client [$1]. Read their brief, GTM strategy, channel strategy, competitive analysis, and any other documents in clients/$1/. Return a structured summary covering: ICP, positioning, channel mix, budget, KPIs, strengths, and gaps.", output: "clients/$1-research-context.md", outputMode: "file-only" },
    { agent: "context-builder", task: "Build a comprehensive context summary for client [$2]. Read their brief, GTM strategy, channel strategy, competitive analysis, and any other documents in clients/$2/. Return a structured summary covering: ICP, positioning, channel mix, budget, KPIs, strengths, and gaps.", output: "clients/$2-research-context.md", outputMode: "file-only" }
  ],
  concurrency: 2,
  context: "fresh"
})
```

**Step 2: Compare**

After reading both contexts, create a side-by-side comparison covering:
- **ICP overlap**: Same audience? How do their ICPs differ?
- **Positioning**: How does each position themselves? What territories does each claim?
- **Channel mix**: What channels does each prioritise and why?
- **Content approach**: Content types and topics for each?
- **Budget and scale**: Budgets and team sizes compared
- **Strengths and gaps**: What each does well that the other doesn't?

**Step 3: Identify**

- **Cross-pollination opportunities**: Tactics working for one that the other could adopt
- **Conflicts**: Audience or positioning overlap that creates tension
- **Shared learnings**: What insights from one apply to the other?

Save the comparison to `clients/$1-vs-$2-comparison.md`.
