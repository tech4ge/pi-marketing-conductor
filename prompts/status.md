---
description: Show the status of all deliverables for a client — what's done, what's missing, what's blocking execution
argument-hint: "<client-name>"
---

Show the full strategy and execution status for "$@".

1. Read `clients/$1/manifest.md` — this is the source of truth
2. If no manifest exists, tell the user to run `/brief $1` first (the manifest is created automatically)
3. Display the manifest in a clean format:
   - Group by category (Strategy → Channel → Website → Outreach → Social → Sales → Growth)
   - Show status icons: ✅ Done, ⬜ Not started, 🔄 In progress
   - Highlight the **next blocker** — the first incomplete item on the critical path
   - Calculate and show the **execution readiness score** (completed / total)
4. If any deliverable is on the critical path and not done, list it as "⚠️ Blocker"
5. Suggest the next skill to run based on what's incomplete and on the critical path
