---
description: Create a full client brief for a new or existing client
argument-hint: "<client-name>"
---

Create a comprehensive marketing brief for the client "$@". 

**Step 1: Check for existing context**
- Use `client_info(action: "list_clients")` to see if the client already exists
- If `clients/$1/brief.md` exists, read it and ask what needs updating
- If the client doesn't exist, proceed to creation

**Step 2: Create the brief**
Use the `client-brief` skill to guide the process:
- If the client has a website, use `fetch_content` or `web_search` to auto-draft sections
- Otherwise, walk through each section conversationally
- Be thorough but pragmatic — a good brief today beats a perfect brief next month

**Step 3: Save**
Create `clients/$1/` directory and save as `brief.md`

The brief is the foundation for all other marketing work. Every other skill reads this first.
