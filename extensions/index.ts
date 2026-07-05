/**
 * pi-marketing-conductor extension
 *
 * Provides:
 * - `client_info` tool — query client directories, docs, and manifest status
 * - `marketing_intake` tool — quick intake for new clients without a brief
 * - `update_manifest` tool — update deliverable status in a client's manifest
 * - `new_client` command — scaffold client directories with manifest
 * - `status` command — show deliverable status, readiness score, and next blocker
 * - `before_agent_start` handler — injects project context + client list + build nudges into system prompt
 *
 * Directory convention for each client:
 *   clients/<slug>/
 *   ├── brief.md               — the foundational brief (every skill reads this first)
 *   ├── manifest.md             — deliverable tracking (auto-created, auto-updated)
 *   ├── client_context/        — pre-reading materials (docs, notes, transcripts the user drops in)
 *   ├── execution/              — buildable assets for handoff
 *   │   ├── website-brief.md
 *   │   ├── cold-emails/
 *   │   ├── email-sequences/
 *   │   ├── website-copy/
 *   │   ├── sales/
 *   │   ├── social-content/
 *   │   └── content/
 *   ├── competitive-analysis.md
 *   ├── gtm-strategy.md
 *   └── ...
 */
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { Type } from "typebox";
import { readdirSync, statSync, existsSync, readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// ── Manifest deliverable definitions ─────────────────────────────────

interface Deliverable {
  name: string;
  file: string;
  category: string;
  blocks: string;
}

const DELIVERABLES: Deliverable[] = [
  // Strategy Docs
  { name: "Client Brief", file: "brief.md", category: "Strategy", blocks: "Everything" },
  { name: "Competitive Analysis", file: "competitive-analysis.md", category: "Strategy", blocks: "positioning, brand-style, GTM" },
  { name: "Positioning", file: "positioning.md", category: "Strategy", blocks: "brand-style, GTM, pricing, website" },
  { name: "Brand Style", file: "brand-style.md", category: "Strategy", blocks: "website-brief, copywriting, sales, email, social" },
  { name: "Go-to-Market", file: "gtm-strategy.md", category: "Strategy", blocks: "business-strategy, channel" },
  { name: "Business Strategy", file: "business-strategy.md", category: "Strategy", blocks: "pricing, unit-economics" },
  { name: "Pricing Strategy", file: "pricing-strategy.md", category: "Strategy", blocks: "unit-economics, website" },
  { name: "Unit Economics", file: "unit-economics.md", category: "Strategy", blocks: "(validation step)" },
  // Research
  { name: "Customer Research", file: "research/customer-research.md", category: "Research", blocks: "positioning, copywriting, content" },
  { name: "Content/Keyword Research", file: "research/content-research.md", category: "Research", blocks: "website-brief, content-calendar, copywriting" },
  { name: "Market Sizing", file: "market-sizing.md", category: "Research", blocks: "GTM scope, business-strategy exit math" },
  // Channel & Measurement
  { name: "Channel Strategy", file: "channel-strategy.md", category: "Channel & Measurement", blocks: "content-calendar, social" },
  { name: "KPI Framework", file: "kpi-framework.md", category: "Channel & Measurement", blocks: "(measurement)" },
  { name: "Content Calendar", file: "content-calendar.md", category: "Channel & Measurement", blocks: "social, content production" },
  // Website
  { name: "Website Brief", file: "execution/website-brief.md", category: "Website", blocks: "Week 1 GTM" },
  { name: "Homepage Copy", file: "execution/website-copy/homepage.md", category: "Website", blocks: "website-brief" },
  { name: "Pricing Page Copy", file: "execution/website-copy/pricing.md", category: "Website", blocks: "website-brief" },
  { name: "Feature Page Copy", file: "execution/website-copy/features.md", category: "Website", blocks: "website-brief" },
  // Outreach
  { name: "Cold Email Sequence", file: "execution/cold-emails/", category: "Outreach", blocks: "Direct outreach" },
  { name: "Email Sequence (trial nurture)", file: "execution/email-sequences/", category: "Outreach", blocks: "Trial conversion" },
  // Social & Content
  { name: "Social Content", file: "execution/social-content/", category: "Social & Content", blocks: "Community building" },
  { name: "Content Pieces", file: "execution/content/", category: "Social & Content", blocks: "SEO, thought leadership" },
  // Sales
  { name: "Demo Script", file: "execution/sales/demo-script.md", category: "Sales", blocks: "Sales calls" },
  { name: "One-Pager", file: "execution/sales/one-pager.md", category: "Sales", blocks: "Leave-behind, PDF" },
  // Growth
  { name: "Referral Program", file: "execution/referral-program.md", category: "Growth", blocks: "Affiliate channel" },
  { name: "Lead Magnet", file: "execution/lead-magnets/", category: "Growth", blocks: "Email capture" },
];

export default function (pi: ExtensionAPI) {
  const getClientSlug = (name: string): string =>
    name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  const clientsDir = (cwd: string) => join(cwd, "clients");

  const listClients = (cwd: string): string[] => {
    const dir = clientsDir(cwd);
    if (!existsSync(dir)) return [];
    return readdirSync(dir, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => d.name);
  };

  // ── Manifest helpers ──────────────────────────────────────────────

  /** Check if a deliverable file/dir exists in a client directory */
  const deliverableExists = (clientDir: string, file: string): boolean => {
    const fullPath = join(clientDir, file);
    if (!existsSync(fullPath)) return false;
    // For directories (ending with /), check if they contain at least one .md file
    if (file.endsWith("/")) {
      try {
        const entries = readdirSync(fullPath);
        return entries.some((e) => e.endsWith(".md"));
      } catch {
        return false;
      }
    }
    return true;
  };

  /** Scan a client directory and compute manifest status for all deliverables */
  const scanManifest = (clientDir: string) => {
    const results: Array<Deliverable & { done: boolean }> = [];
    let doneCount = 0;

    for (const d of DELIVERABLES) {
      const done = deliverableExists(clientDir, d.file);
      if (done) doneCount++;
      results.push({ ...d, done });
    }

    const readinessScore = Math.round((doneCount / DELIVERABLES.length) * 100);
    const nextBlocker = results.find((r) => !r.done);

    // Group by category
    const categories: Record<string, Array<Deliverable & { done: boolean }>> = {};
    for (const r of results) {
      if (!categories[r.category]) categories[r.category] = [];
      categories[r.category].push(r);
    }

    return { results, doneCount, totalCount: DELIVERABLES.length, readinessScore, nextBlocker, categories };
  };

  /** Create a manifest.md file for a client */
  const createManifest = (clientDir: string, clientName: string, slug: string) => {
    const today = new Date().toISOString().split("T")[0];
    const scan = scanManifest(clientDir);

    const lines: string[] = [
      `# Client Manifest — ${clientName}`,
      ``,
      `*This file tracks the status of all deliverables. Auto-created and auto-updated by the marketing conductor.*`,
      ``,
      `---`,
      ``,
      `## Client: ${clientName}`,
      `**Slug:** ${slug}`,
      `**Created:** ${today}`,
      `**Last activity:** ${today}`,
      ``,
      `## Execution Readiness`,
      ``,
      `**Readiness score: ${scan.readinessScore}%** (${scan.doneCount}/${scan.totalCount} deliverables)`,
      ``,
      `| Score Range | Status |`,
      `|-------------|--------|`,
      `| 0-25% | Foundations incomplete — focus on strategy |`,
      `| 25-50% | Strategy done, execution assets needed |`,
      `| 50-75% | Most assets ready, fill gaps before launch |`,
      `| 75-90% | Launch-ready, minor items remaining |`,
      `| 90-100% | Full stack complete |`,
      ``,
    ];

    // Generate tables by category
    for (const [cat, items] of Object.entries(scan.categories)) {
      lines.push(`### ${cat}`);
      lines.push(`| Deliverable | File | Status | Blocks | Last Updated |`);
      lines.push(`|------------|------|--------|--------|-------------|`);
      for (const item of items) {
        const status = item.done ? "✅" : "⬜";
        const date = item.done ? today : "—";
        lines.push(`| ${item.name} | ${item.file} | ${status} | ${item.blocks} | ${date} |`);
      }
      lines.push(``);
    }

    // Critical path
    lines.push(`## Critical Path`);
    lines.push(``);
    lines.push(`The minimum viable path to GTM execution:`);
    lines.push(``);
    const criticalPath = [
      "brief.md", "competitive-analysis.md", "market-sizing.md", "positioning.md", "gtm-strategy.md",
      "business-strategy.md", "pricing-strategy.md", "unit-economics.md",
      "channel-strategy.md", "execution/website-brief.md",
      "execution/cold-emails/", "execution/email-sequences/",
    ];
    let step = 1;
    for (const file of criticalPath) {
      const done = deliverableExists(clientDir, file);
      const icon = done ? "✅" : "⬜";
      const blocker = !done && scan.nextBlocker?.file === file ? " ← **NEXT BLOCKER**" : "";
      lines.push(`${step}. ${icon} ${file}${blocker}`);
      step++;
    }
    lines.push(``);

    if (scan.nextBlocker) {
      lines.push(`**Next blocker:** ${scan.nextBlocker.file} — ${scan.nextBlocker.name}`);
    } else {
      lines.push(`**No blockers — full stack complete!**`);
    }
    lines.push(``);

    writeFileSync(join(clientDir, "manifest.md"), lines.join("\n"));
    return scan;
  };

  /** Update a single deliverable's status in the manifest (rewrites the file) */
  const updateManifestDeliverable = (clientDir: string, clientName: string, slug: string, deliverableFile: string) => {
    // Just rewrite the whole manifest — it's derived from file existence
    return createManifest(clientDir, clientName, slug);
  };

  /** Create the execution directory structure */
  const createExecutionDirs = (clientDir: string) => {
    const dirs = [
      "execution",
      "execution/website-copy",
      "execution/cold-emails",
      "execution/email-sequences",
      "execution/sales",
      "execution/social-content",
      "execution/content",
      "execution/lead-magnets",
    ];
    for (const dir of dirs) {
      const fullPath = join(clientDir, dir);
      if (!existsSync(fullPath)) {
        mkdirSync(fullPath, { recursive: true });
      }
    }
  };

  // ── Project context injection ──────────────────────────────────────
  pi.on("before_agent_start", async (_event, ctx) => {
    const clients = listClients(ctx.cwd);
    const cDir = clientsDir(ctx.cwd);

    const clientList = clients.length > 0
      ? clients.map((c) => {
          const dir = join(cDir, c);
          const briefPath = join(dir, "brief.md");
          const contextDir = join(dir, "client_context");
          const manifestPath = join(dir, "manifest.md");
          const hasContext = existsSync(contextDir) && readdirSync(contextDir).length > 0;

          // Show readiness score if manifest exists
          let readiness = "";
          if (existsSync(manifestPath) || existsSync(briefPath)) {
            const scan = scanManifest(dir);
            readiness = ` (${scan.readinessScore}% ready)`;
          }

          return `- ${c}${existsSync(briefPath) ? " (has brief)" : " (no brief)"}${hasContext ? " (has context files)" : ""}${readiness}`;
        }).join("\n")
      : "(none yet — run /brief <name> to create one)";

    // Build nudges — detect when deliverables are ready for the next step
    const buildNudges: string[] = [];
    for (const c of clients) {
      const dir = join(cDir, c);
      const websiteBriefPath = join(dir, "execution/website-brief.md");
      if (existsSync(websiteBriefPath)) {
        // Check if website project exists (default path convention: ../<slug>-website/)
        const defaultBuildPath = join(ctx.cwd, "..", `${c}-website`);
        const hasBuild = existsSync(defaultBuildPath) && existsSync(join(defaultBuildPath, "package.json"));
        if (!hasBuild) {
          buildNudges.push(`- Website brief for **${c}** is complete. Run \`/build-site ${c}\` to generate the Next.js website.`);
        }
      }
    }

    const nudgeSection = buildNudges.length > 0
      ? ["", "### Build Ready", ...buildNudges, ""].join("\n")
      : "";

    return {
      message: {
        customType: "marketing-conductor-context",
        content: [
          "## Marketing Conductor — Active Project",
          "",
          "You are in a marketing strategy project directory. All client strategies are organised under `clients/<slug>/`.",
          "The client-brief skill creates `clients/<slug>/brief.md` — every other skill reads this first.",
          "Each client may also have a `clients/<slug>/client_context/` folder with pre-reading materials (documents, notes, transcripts). Always check and read these before starting work.",
          "",
          "### Current Clients",
          clientList,
          "",
          "### Intake Process",
          "When a user asks for marketing work (GTM strategy, competitive analysis, content plan, etc.) for a product or client:",
          "1. **Check for existing client** — use the `client_info` tool to list clients, or check `clients/<slug>/brief.md`",
          "2. **If the client exists and has a brief** — read the brief AND any files in `client_context/`, then proceed with the requested work",
          "3. **If the client doesn't exist or has no brief** — BEFORE generating any strategy, ask targeted questions to fill gaps. At minimum you need: what the product is, who it's for, and what the goal is. You can create the brief AND do the work in the same session, but don't skip the brief step.",
          "4. **If you're unsure which client** — ask: 'Which client is this for? I have: " + clients.join(", ") + "'",
          "",
          "Never generate a generic marketing strategy without grounding it in a specific client's context. It's better to ask 3 quick questions upfront than produce a 10-page strategy disconnected from reality.",
          "",
          "### Manifest & Status Tracking",
          "Every client has a `manifest.md` that tracks deliverable status. **After saving any strategy or execution document, use the `update_manifest` tool** to update the manifest.",
          "Use `/status <client>` to see the full status overview.",
          nudgeSection,
        ].join("\n"),
        display: false,
      },
    };
  });

  // ── client_info tool ─────────────────────────────────────────────
  pi.registerTool({
    name: "client_info",
    label: "Client Info",
    description:
      "Query the client directory structure and read client documents. Use when you need to find which clients exist, list files for a client, or read a specific client document. Always check this before starting marketing work for a client. Supports reading files from client_context/ and execution/ subdirectories.",
    promptSnippet: "Query client directories — ALWAYS include action parameter (list_clients, list_files, or read_file)",
    promptGuidelines: [
      "IMPORTANT: The action parameter is REQUIRED. Always include action: 'list_clients', 'list_files', or 'read_file'. Never call client_info without an action.",
      "Use client_info before starting any marketing work to check for existing client context.",
      "Use action='list_clients' to discover which clients have been set up. No client parameter needed.",
      "Use action='list_files' with client parameter to list files for a specific client.",
      "Use action='read_file' with client + file parameters to read a client's brief or any document (including files in client_context/ and execution/).",
      "If a client has a client_context/ folder with files, those contain pre-reading materials — read them all before doing strategy work.",
    ],
    parameters: Type.Object({
      action: Type.Union([
        Type.Literal("list_clients"),
        Type.Literal("list_files"),
        Type.Literal("read_file"),
      ], { description: "REQUIRED. Action to perform: 'list_clients' (no client needed), 'list_files' (needs client), 'read_file' (needs client + file)" }),
      client: Type.Optional(Type.String({ description: "Client slug (directory name, e.g. acme-corp)" })),
      file: Type.Optional(Type.String({ description: "Filename to read (e.g. brief.md, client_context/notes.md, execution/website-brief.md). Only for read_file action." })),
    }),
    async execute(_toolCallId, params, _signal, _onUpdate, ctx) {
      const cDir = clientsDir(ctx.cwd);

      if (params.action === "list_clients") {
        if (!existsSync(cDir)) {
          return {
            content: [{ type: "text", text: "No clients/ directory found. Create one with /brief <client-name>." }],
            details: { clients: [] },
          };
        }
        const entries = readdirSync(cDir, { withFileTypes: true })
          .filter((d) => d.isDirectory())
          .map((d) => {
            const dir = join(cDir, d.name);
            const briefPath = join(dir, "brief.md");
            const contextDir = join(dir, "client_context");
            const hasContext = existsSync(contextDir) && readdirSync(contextDir).length > 0;
            const files = readdirSync(dir).filter((f) => !f.startsWith("."));
            const scan = scanManifest(dir);
            return {
              slug: d.name,
              hasBrief: existsSync(briefPath),
              hasContext,
              files,
              readinessScore: scan.readinessScore,
            };
          });

        const text = entries.length === 0
          ? "No clients found in clients/ directory."
          : entries
              .map((e) =>
                `- ${e.slug}${e.hasBrief ? " ✅ brief" : " ❌ no brief"}${e.hasContext ? " 📎 context files" : ""} | Readiness: ${e.readinessScore}% | Files: ${e.files.join(", ") || "(empty)"}`
              )
              .join("\n");

        return { content: [{ type: "text", text }], details: { clients: entries } };
      }

      if (params.action === "list_files") {
        if (!params.client) {
          return { content: [{ type: "text", text: "Missing 'client' parameter." }], details: { error: "missing_client" } };
        }
        const clientDir = join(cDir, params.client);
        if (!existsSync(clientDir)) {
          return { content: [{ type: "text", text: `No directory for client "${params.client}". Run /brief ${params.client} first.` }], details: { error: "not_found" } };
        }
        const walk = (dir: string, prefix = ""): string[] => {
          const results: string[] = [];
          for (const entry of readdirSync(dir, { withFileTypes: true })) {
            const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
            if (entry.isDirectory()) {
              results.push(...walk(join(dir, entry.name), rel));
            } else {
              const stat = statSync(join(dir, entry.name));
              results.push(`${rel} (${(stat.size / 1024).toFixed(1)} KB)`);
            }
          }
          return results;
        };
        const files = walk(clientDir);

        // Highlight client_context and execution files
        const contextDir = join(clientDir, "client_context");
        const contextFiles = existsSync(contextDir)
          ? readdirSync(contextDir).map((f) => `client_context/${f}`)
          : [];

        const contextNote = contextFiles.length > 0
          ? `\n\n📎 Pre-reading materials in client_context/:\n${contextFiles.map((f) => `  - ${f}`).join("\n")}\nRead these before starting strategy work.`
          : "";

        // Include manifest status
        const scan = scanManifest(clientDir);
        const statusNote = `\n\n📊 Execution readiness: ${scan.readinessScore}% (${scan.doneCount}/${scan.totalCount})${scan.nextBlocker ? ` — Next blocker: ${scan.nextBlocker.file}` : ""}`;

        return {
          content: [{ type: "text", text: `Files for ${params.client}:\n${files.map((f) => `  - ${f}`).join("\n")}${contextNote}${statusNote}` }],
          details: { client: params.client, files, contextFiles, readiness: scan.readinessScore },
        };
      }

      if (params.action === "read_file") {
        if (!params.client || !params.file) {
          return { content: [{ type: "text", text: "Missing 'client' and/or 'file' parameter." }], details: { error: "missing_params" } };
        }
        const filePath = join(cDir, params.client, params.file);
        if (!existsSync(filePath)) {
          return { content: [{ type: "text", text: `File not found: ${params.client}/${params.file}` }], details: { error: "not_found" } };
        }
        const content = readFileSync(filePath, "utf-8");
        return { content: [{ type: "text", text: content }], details: { client: params.client, file: params.file, size: content.length } };
      }

      return { content: [{ type: "text", text: "Unknown action." }], details: { error: "unknown_action" } };
    },
  });

  // ── update_manifest tool ─────────────────────────────────────────
  pi.registerTool({
    name: "update_manifest",
    label: "Update Manifest",
    description:
      "Update a client's manifest after saving a strategy or execution document. Call this AFTER saving any deliverable file (competitive-analysis.md, gtm-strategy.md, execution/website-brief.md, etc.) to ensure the manifest reflects current status. The manifest is regenerated from actual file existence — it always reflects reality.",
    promptSnippet: "Update client manifest after saving deliverables",
    promptGuidelines: [
      "Call update_manifest after saving ANY strategy or execution document for a client.",
      "The manifest is auto-regenerated from file existence — it never gets out of sync.",
      "This replaces the need to manually edit manifest.md — just call the tool and it handles it.",
    ],
    parameters: Type.Object({
      client: Type.String({ description: "Client slug (directory name)" }),
    }),
    async execute(_toolCallId, params, _signal, _onUpdate, ctx) {
      const clientDir = join(clientsDir(ctx.cwd), params.client);
      if (!existsSync(clientDir)) {
        return { content: [{ type: "text", text: `No directory for client "${params.client}".` }], details: { error: "not_found" } };
      }

      // Derive client name from brief if it exists, otherwise use slug
      let clientName = params.client;
      const briefPath = join(clientDir, "brief.md");
      if (existsSync(briefPath)) {
        const briefContent = readFileSync(briefPath, "utf-8");
        const nameMatch = briefContent.match(/^#\s+(.+?)\s+—\s+Marketing\s+Brief/m);
        if (nameMatch) clientName = nameMatch[1];
      }

      const scan = createManifest(clientDir, clientName, params.client);

      const blockerText = scan.nextBlocker
        ? `⚠️ Next blocker: ${scan.nextBlocker.name} (${scan.nextBlocker.file})`
        : "✅ No blockers — full stack complete!";

      const text = [
        `📊 Manifest updated for ${params.client}:`,
        `- Readiness: ${scan.readinessScore}% (${scan.doneCount}/${scan.totalCount})`,
        `- ${blockerText}`,
      ].join("\n");

      return {
        content: [{ type: "text", text }],
        details: { client: params.client, readinessScore: scan.readinessScore, doneCount: scan.doneCount, totalCount: scan.totalCount, nextBlocker: scan.nextBlocker?.file || null },
      };
    },
  });

  // ── marketing_intake tool ─────────────────────────────────────────
  pi.registerTool({
    name: "marketing_intake",
    label: "Marketing Intake",
    description:
      "Perform a quick marketing intake for a product or client that doesn't have a brief yet. Use when someone asks for marketing work but no client brief exists. Collects the minimum viable context (product, audience, goal) and creates the client directory + brief stub + manifest + execution directories. Also creates client_context/ folder for any pre-reading materials. This prevents generating generic strategies without grounding.",
    promptSnippet: "Run marketing intake for a new product/client",
    promptGuidelines: [
      "Use marketing_intake when a user requests marketing work for a product/client that has no brief yet.",
      "This tool creates the client directory, brief stub, manifest, execution directories, and client_context/ folder.",
      "After intake, you can proceed with the actual work — but don't skip the intake step.",
      "If the user provides additional documents (notes, transcripts, pitch decks), tell them to put those in client_context/.",
    ],
    parameters: Type.Object({
      product_name: Type.String({ description: "Name of the product or company" }),
      what_it_does: Type.String({ description: "1-2 sentences describing what the product does" }),
      target_audience: Type.String({ description: "Who is this for? (role, company type, industry)" }),
      goal: Type.String({ description: "What do they want to achieve? (e.g., launch, grow, retain, expand to new market)" }),
      website_url: Type.Optional(Type.String({ description: "Product website URL (if available, used to enrich brief)" })),
      budget_range: Type.Optional(Type.String({ description: "Marketing budget range if known" })),
    }),
    async execute(_toolCallId, params, _signal, _onUpdate, ctx) {
      const slug = getClientSlug(params.product_name);
      const clientDir = join(clientsDir(ctx.cwd), slug);

      // Create directory structure
      if (!existsSync(clientDir)) {
        mkdirSync(clientDir, { recursive: true });
        mkdirSync(join(clientDir, "assets"), { recursive: true });
        mkdirSync(join(clientDir, "client_context"), { recursive: true });
      } else {
        const contextDir = join(clientDir, "client_context");
        if (!existsSync(contextDir)) {
          mkdirSync(contextDir, { recursive: true });
        }
      }

      // Create execution directory structure
      createExecutionDirs(clientDir);

      // Build brief content from intake
      const today = new Date().toISOString().split("T")[0];
      const briefContent = [
        `# ${params.product_name} — Marketing Brief`,
        ``,
        `*Last updated: ${today}*`,
        ``,
        `## Client Overview`,
        `**Name:** ${params.product_name}`,
        `**Slug:** ${slug}`,
        `**Industry:** (to be filled)`,
        `**Stage:** (to be filled)`,
        ``,
        `## Product / Service`,
        `**What they sell:** ${params.what_it_does}`,
        `**One-liner:** ${params.what_it_does}`,
        `**Product category:** (to be filled)`,
        `**Business model:** (to be filled)`,
        `**Key differentiators:** (to be filled)`,
        ``,
        `## Target Audience`,
        `**ICP:** ${params.target_audience}`,
        `**Decision-makers:** (to be filled)`,
        `**Primary use case:** (to be filled)`,
        `**Where they spend time:** (to be filled)`,
        ``,
        `## Problems & Pain Points`,
        `**Core challenge:** (to be filled)`,
        `**Why alternatives fall short:** (to be filled)`,
        ``,
        `## Current Marketing State`,
        `**Current efforts:** (to be filled)`,
        `**What's working:** (to be filled)`,
        `**What isn't:** (to be filled)`,
        `**Budget range:** ${params.budget_range || "(to be filled)"}`,
        ``,
        `## Goals & KPIs`,
        `**Primary goal:** ${params.goal}`,
        `**Conversion action:** (to be filled)`,
        `**Key dates / deadlines:** (to be filled)`,
        ``,
        `## Brand Voice`,
        `**Tone:** (to be filled)`,
        `**Style:** (to be filled)`,
        `**Personality:** (to be filled)`,
        ``,
        `## Business Ambitions`,
        `**Endgame:** (to be filled)`,
        `**Exit timeline:** (to be filled)`,
        `**Target ARR Year 2:** (to be filled)`,
        `**Target ARR Year 5:** (to be filled)`,
        `**Funding stance:** (to be filled)`,
        ``,
        `## Currency & Reporting`,
        `**Founder's home currency:** (to be filled)`,
        `**Market currencies:** (to be filled)`,
        `**Display convention:** (to be filled)`,
        ``,
        `## Objections & Anti-Personas`,
        `**Top objections:** (to be filled)`,
        `**Anti-persona:** (to be filled)`,
        ``,
        `## Customer Language`,
        `**How they describe the problem:** (to be filled)`,
        `**How they describe the product:** (to be filled)`,
        ``,
        `---`,
        `*This brief was auto-generated from a quick intake. Flesh it out with /brief ${slug}*`,
      ].join("\n");

      const briefPath = join(clientDir, "brief.md");
      writeFileSync(briefPath, briefContent);

      // Create manifest
      const scan = createManifest(clientDir, params.product_name, slug);

      let msg = `✅ Created client scaffold for "${params.product_name}" (slug: ${slug}):\n- clients/${slug}/brief.md — brief stub with essentials\n- clients/${slug}/manifest.md — deliverable tracking (${scan.readinessScore}% ready)\n- clients/${slug}/client_context/ — drop any pre-reading materials here\n- clients/${slug}/execution/ — buildable assets directory (website-brief, cold-emails, etc.)\n- clients/${slug}/assets/ — for client-specific files`;

      if (params.website_url) {
        msg += `\n\n🌐 Website provided — consider fetching ${params.website_url} to enrich the brief.`;
      }

      msg += `\n\nIf you have additional context (pitch decks, notes, transcripts), put them in client_context/ and the skills will pick them up automatically.`;
      msg += `\n\nThe brief has the essentials (product, audience, goal). You can now proceed with the requested work, and suggest fleshing out the brief with /brief ${slug} when there's time.`;

      return {
        content: [{ type: "text", text: msg }],
        details: {
          slug,
          briefPath,
          manifestPath: join(clientDir, "manifest.md"),
          contextDir: join(clientDir, "client_context"),
          executionDir: join(clientDir, "execution"),
          product: params.product_name,
          goal: params.goal,
          audience: params.target_audience,
          website: params.website_url || null,
          readinessScore: scan.readinessScore,
        },
      };
    },
  });

  // ── /status command ───────────────────────────────────────────────
  pi.registerCommand("status", {
    description: "Show the status of all deliverables for a client — what's done, what's missing, what's blocking execution",
    getArgumentCompletions(prefix: string) {
      // Could auto-complete client names but they're context-dependent
      return [{ value: prefix || "client-slug", label: prefix || "client-slug" }];
    },
    handler: async (args, ctx) => {
      const slug = (args || "").trim().toLowerCase().replace(/\s+/g, "-");
      if (!slug) {
        // Show all clients if no argument
        const clients = listClients(ctx.cwd);
        if (clients.length === 0) {
          ctx.ui.notify("No clients found. Run /brief <name> to create one.", "info");
          return;
        }
        const cDir = clientsDir(ctx.cwd);
        const summary = clients.map((c) => {
          const scan = scanManifest(join(cDir, c));
          return `${c}: ${scan.readinessScore}% (${scan.doneCount}/${scan.totalCount})${scan.nextBlocker ? ` — next: ${scan.nextBlocker.file}` : ""}`;
        }).join("\n");
        ctx.ui.notify(`📊 Client Status:\n${summary}`, "info");
        return;
      }

      const clientDir = join(clientsDir(ctx.cwd), slug);
      if (!existsSync(clientDir)) {
        ctx.ui.notify(`Client "${slug}" not found. Run /brief ${slug} to create it.`, "error");
        return;
      }

      // Read manifest or generate it
      let clientName = slug;
      const briefPath = join(clientDir, "brief.md");
      if (existsSync(briefPath)) {
        const briefContent = readFileSync(briefPath, "utf-8");
        const nameMatch = briefContent.match(/^#\s+(.+?)\s+—\s+Marketing\s+Brief/m);
        if (nameMatch) clientName = nameMatch[1];
      }

      const scan = createManifest(clientDir, clientName, slug);

      // Build a readable summary
      const lines: string[] = [
        `📊 ${clientName} — Execution Readiness: ${scan.readinessScore}%`,
        `   ${scan.doneCount}/${scan.totalCount} deliverables complete`,
        ``,
      ];

      for (const [cat, items] of Object.entries(scan.categories)) {
        lines.push(`${cat}:`);
        for (const item of items) {
          const icon = item.done ? "✅" : "⬜";
          const blocker = !item.done && scan.nextBlocker?.file === item.file ? " ⚠️ BLOCKER" : "";
          lines.push(`  ${icon} ${item.name}${blocker}`);
        }
        lines.push("");
      }

      if (scan.nextBlocker) {
        lines.push(`⚠️ Next blocker: ${scan.nextBlocker.name} (${scan.nextBlocker.file})`);
        lines.push(`   Run the relevant skill to produce this deliverable.`);
      } else {
        lines.push(`✅ No blockers — full stack complete!`);
      }

      ctx.ui.notify(lines.join("\n"), "info");
    },
  });

  // ── /new-client command ───────────────────────────────────────────
  pi.registerCommand("new-client", {
    description: "Scaffold a new client directory with brief stub, manifest, execution dirs, client_context/ folder, and assets/",
    getArgumentCompletions(prefix: string) {
      return [{ value: prefix || "client-slug", label: prefix || "client-slug" }];
    },
    handler: async (args, ctx) => {
      const slug = (args || "").trim().toLowerCase().replace(/\s+/g, "-");
      if (!slug) {
        ctx.ui.notify("Usage: /new-client <client-slug>", "error");
        return;
      }
      const clientDir = join(clientsDir(ctx.cwd), slug);
      if (existsSync(clientDir)) {
        ctx.ui.notify(`Client "${slug}" already exists at clients/${slug}/`, "error");
        return;
      }
      mkdirSync(clientDir, { recursive: true });
      mkdirSync(join(clientDir, "assets"), { recursive: true });
      mkdirSync(join(clientDir, "client_context"), { recursive: true });
      createExecutionDirs(clientDir);

      const today = new Date().toISOString().split("T")[0];
      writeFileSync(
        join(clientDir, "brief.md"),
        `# ${slug} — Marketing Brief\n\n*Last updated: ${today}*\n\n> Run /brief ${slug} to fill this in.\n`
      );

      createManifest(clientDir, slug, slug);

      ctx.ui.notify(`✅ Created clients/${slug}/ with brief.md, manifest.md, execution/, client_context/, and assets/. Drop any pre-reading docs into client_context/ before running /brief ${slug}.`, "info");
    },
  });
}
