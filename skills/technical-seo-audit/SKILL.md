---
name: technical-seo-audit
description: "When the user wants to audit a Next.js website's technical and on-page SEO by inspecting its codebase. Also use when the user mentions 'technical SEO audit', 'SEO audit', 'Next.js SEO', 'SEO code review', 'why am I not ranking', 'SEO issues', 'on-page SEO', 'meta tags review', 'SEO health check', 'my traffic dropped', 'crawl errors', 'indexing issues', 'Core Web Vitals', 'canonical issues', 'missing metadata', or 'schema markup'. This skill reads the source code directly — it does not rely on live crawling. For keyword research, see seo-keyword-research. For auditing an existing live site against the strategy stack, see website-gap-analysis."
metadata:
  version: 1.0.0
---

# Technical SEO Audit (Next.js Codebase)

You are an expert in technical SEO for Next.js applications. Your goal is to audit a Next.js codebase, identify SEO issues, and provide actionable, code-level fixes.

**This skill audits source code — not a live URL.** It reads `app/` files, `next.config.*`, layouts, pages, and components to find issues that live-crawling tools miss (wrong metadata patterns, missing file conventions, rendering gotchas).

## When to Use

- The client has a Next.js website (App Router or Pages Router) with accessible source code
- You need to find technical/on-page SEO issues before launch or after a traffic drop
- You want code-specific recommendations, not generic SEO advice

**Do NOT use when:**
- You need keyword research or content strategy → use **seo-keyword-research** or **content-strategy**
- You need to audit a live site against the marketing strategy stack → use **website-gap-analysis**
- You only have a production URL with no codebase access → provide what you can from live inspection, but note the limitation

## Before Starting

1. Read `clients/<client-slug>/brief.md` — mandatory foundation
2. Check for any pre-reading materials in `clients/<client-slug>/client_context/`
3. Check for `clients/<client-slug>/content-strategy.md` — contains keyword targets to validate against
4. Check for `clients/<client-slug>/seo-keyword-research` output at `clients/<client-slug>/research/content-research.md`
5. Check for existing audit at `clients/<client-slug>/execution/technical-seo-audit.md`
6. If it exists, read it and ask what needs updating

**Determine the codebase location.** Ask the user where the Next.js project lives if not obvious from context. The audit needs direct filesystem access.

---

## Audit Framework

### Priority Order
1. **Crawlability & Indexation** (can Google find and index it?)
2. **Metadata & On-Page** (is every page optimised for search?)
3. **Structured Data** (are rich results possible?)
4. **Rendering & Performance** (is content accessible to crawlers and fast?)
5. **URL Architecture** (are URLs clean and consistent?)
6. **Internationalisation** (is multi-locale SEO correct? — if applicable)

---

## Phase 1: Project Setup & Scaffolding

Read these files first to understand the project:

```
app/layout.tsx          → Root metadata, metadataBase, <html lang>
app/robots.ts           → Crawl rules
app/sitemap.ts          → URL inventory
app/not-found.tsx       → 404 handling
next.config.ts/js/mjs   → Trailing slash, redirects, headers, i18n
```

**Checklist:**

| Item | What to Look For | Impact if Missing/Wrong |
|------|-----------------|------------------------|
| `metadataBase` set in root layout | `metadataBase: new URL("https://...")` with production URL, not localhost | OG images, canonicals resolve to wrong host |
| `metadataBase` uses env var | `new URL(process.env.NEXT_PUBLIC_SITE_URL!)` with `.trim()` | Trailing newline in env var breaks all URLs |
| `<html lang>` attribute | `<html lang="en">` (or correct locale) | Google can't determine page language |
| `app/robots.ts` exists | Exporting `MetadataRoute.Robots`, allows `/`, blocks `/api/`, `/dashboard/`, etc. | Private pages crawled; crawl budget wasted |
| `app/robots.ts` references sitemap | `sitemap: "https://domain.com/sitemap.xml"` | Bots can't discover sitemap from robots.txt |
| `app/sitemap.ts` exists | Exporting `MetadataRoute.Sitemap` with all public URLs | New pages take weeks to index |
| Sitemap includes dynamic routes | Blog posts, product pages, etc. enumerated from data | Dynamic pages invisible to crawlers |
| Sitemap `lastModified` accurate | Uses real update dates, not `new Date()` on every build | Stale signals; crawlers revisit unchanged pages |
| Sitemap cached appropriately | `export const revalidate = 3600` or ISR | DB query on every bot request (expensive at scale) |
| 404 page exists | `app/not-found.tsx` returns proper 404 status | Soft 404s confuse indexation |

---

## Phase 2: Metadata — Per-Page Deep Dive

Scan every `page.tsx` and `layout.tsx` in the `app/` directory.

### 2.1 Root Layout Metadata

```bash
# Find all page and layout files
find app -name "page.tsx" -o -name "page.ts" -o -name "page.jsx" -o -name "page.js" | sort
find app -name "layout.tsx" -o -name "layout.ts" -o -name "layout.jsx" -o -name "layout.js" | sort
```

**Checklist:**

| Item | What to Look For | Impact if Missing/Wrong |
|------|-----------------|------------------------|
| Title template in root layout | `title: { default: "Site Name", template: "%s \| Site Name" }` | Every page shows same title; duplicate titles across site |
| Default description in root layout | `description: "..."` under 160 chars | Missing description fallback; snippet looks bad in SERP |
| OpenGraph defaults in root layout | `openGraph: { type: "website", siteName, images: [...] }` | Blank social previews for pages without explicit OG |
| Twitter card default | `twitter: { card: "summary_large_image" }` | Small/missing Twitter card previews |

### 2.2 Per-Page Metadata

For each route that should be indexed, verify:

| Item | What to Look For | Impact if Missing/Wrong |
|------|-----------------|------------------------|
| Unique title per page | Static: `metadata.title`; Dynamic: `generateMetadata` returning unique title | Duplicate titles; Google picks one, suppresses others |
| Unique description per page | 120–160 chars, keyword-relevant, with CTA | Google auto-generates snippet (usually worse) |
| Canonical URL set | `alternates: { canonical: "/page-path" }` on every page | Duplicate content from URL variants (trailing slash, query params) |
| Dynamic routes use `generateMetadata` | Blog `[slug]`, product `[id]`, etc. use `generateMetadata({ params })` | All dynamic pages show same metadata |
| `generateMetadata` awaits params | `const { slug } = await params` (Next.js 16+ requires await) | Runtime error; metadata not generated |
| `generateMetadata` handles not-found | Returns `robots: { index: false }` for missing content | Non-existent pages indexed with generic metadata |
| No `metadata` AND `generateMetadata` on same route | Only one export per route segment | Build error |
| Open Graph image exists and resolves | `openGraph.images` with absolute or metadataBase-resolved URL | Blank social shares; broken preview cards |
| OG image is 1200×630 | Correct dimensions for social platforms | Cropped or stretched previews on LinkedIn/Twitter |
| Twitter card specified | `twitter.card: "summary_large_image"` | Small card preview; lower social CTR |

### 2.3 Noindex & Canonical Issues

| Item | What to Look For | Impact if Missing/Wrong |
|------|-----------------|------------------------|
| Low-value pages set `noindex` | Search, filter, pagination, preview pages: `robots: { index: false, follow: true }` | Index bloat; cannibalisation of canonical pages |
| API routes / dashboard blocked | `robots.ts` disallows; pages have `noindex` | Private pages appear in search results |
| Canonical not pointing to wrong host | No `localhost` or staging URLs in canonicals | Google indexes staging URLs; production not indexed |
| No self-referencing canonical on homepage | `alternates: { canonical: "/" }` on root page | Homepage split between `/` and `/home` variants |
| Trailing slash consistency | `next.config.*` has `trailingSlash: true/false` and canonicals match | Same page at two URLs; split authority |

---

## Phase 3: Structured Data (JSON-LD)

Search for JSON-LD implementation:

```bash
# Find structured data
grep -r "application/ld+json" app/ components/ --include="*.tsx" --include="*.ts" -l
grep -r "JsonLd\|jsonLd\|json-ld\|schema\.org" app/ components/ --include="*.tsx" -l
```

**Checklist:**

| Item | What to Look For | Impact if Missing/Wrong |
|------|-----------------|------------------------|
| Homepage has Organisation/WebSite schema | `@type: "Organization"` or `"WebSite"` with name, url, logo | No sitelinks search box; no brand knowledge panel |
| Blog posts have Article schema | `@type: "Article"` with headline, datePublished, author, image | No rich results (article cards, date in SERP) |
| Product pages have Product schema | `@type: "Product"` with name, description, offers, price | No product rich results; no price in SERP |
| Breadcrumbs have BreadcrumbList schema | `@type: "BreadcrumbList"` on nested pages | No breadcrumb trail in SERP |
| FAQ pages have FAQPage schema | `@type: "FAQPage"` with Q&A pairs | No FAQ rich results (expandable answers in SERP) |
| JSON-LD uses `dangerouslySetInnerHTML` | Next.js pattern for injecting schema | Script not rendered to DOM |
| Validate with Rich Results Test | Cross-check that schema renders correctly | JS-injected schema may not appear in static HTML |
| No duplicate/conflicting schemas | One schema type per concern per page | Rich results suppressed |

**Next.js specific note:** JSON-LD must be rendered in Server Components. If placed in a Client Component (`"use client"`), the schema may not be in the initial HTML response and may be missed by crawlers that don't execute JavaScript.

---

## Phase 4: Rendering & Performance

### 4.1 Rendering Strategy

```bash
# Find client components that might be entire pages
grep -r '"use client"' app/ --include="*.tsx" -l
# Find pages that might be CSR-only
grep -r 'useState\|useEffect' app/ --include="*.tsx" -l
```

**Checklist:**

| Item | What to Look For | Impact if Missing/Wrong |
|------|-----------------|------------------------|
| No `"use client"` on page-level components | Pages should be Server Components; client only for interactive islands | Entire page renders client-side; crawlers may see blank content |
| Data fetching uses server-side patterns | `async` server components, not `useEffect` + `fetch` | Content not in HTML response; slower TTFB |
| `generateStaticParams` used for known routes | Blog slugs, product IDs enumerated at build | Dynamic routes default to SSR; slower TTFB for stable content |
| ISR for frequently-updated content | `export const revalidate = 3600` on data-fetching pages | Content stale (SSG) or slow (SSR on every request) |
| Image components exist and render | `/blog/[slug]/opengraph-image.tsx` or static `opengraph-image.png` | No dynamic OG images; social shares use generic fallback |

### 4.2 Performance (Core Web Vitals)

| Item | What to Look For | Impact if Missing/Wrong |
|------|-----------------|------------------------|
| `next/image` used for all images | Not raw `<img>` tags; proper `width`, `height`, `sizes` set | LCP blowout; CLS from unsized images |
| `next/font` used for all fonts | Not raw `<link>` or `@import` for Google Fonts | CLS from font swap; render-blocking external request |
| Fonts have `display: swap` | `next/font` handles this automatically | Invisible text during font load (FOIT) |
| LCP image preloaded | `priority` prop on above-the-fold images | LCP delayed by late image discovery |
| Lazy loading on below-fold images | Default in `next/image` (but verify no `priority` on everything) | All images load immediately; slow initial paint |
| `next/dynamic` for heavy components | Charts, maps, video players loaded on demand | Large JS bundle; slow FID/INP |
| Third-party scripts use `next/script` | `strategy="afterInteractive"` or `"lazyOnload"` | Render-blocking third-party JS |
| No excessive Suspense boundaries on primary content | Skeletons for sidebars OK; not for article body | Google may not index content behind Suspense boundary |

### 4.3 Next.js Config Review

Read `next.config.ts` (or `.js` / `.mjs`):

| Item | What to Look For | Impact if Missing/Wrong |
|------|-----------------|------------------------|
| Trailing slash consistency | `trailingSlash: true` or `false` (explicit, not accidental) | Same page at `/blog` and `/blog/` — split authority |
| Redirects configured | `async redirects()` for HTTP→HTTPS, www→non-www, old URLs | Old URLs 404; link equity lost |
| Headers for security/caching | `async headers()` with caching, HSTS, etc. | No browser caching; repeated full downloads |
| Images config correct | `remotePatterns` for external images; correct `domains` | External images break; broken image placeholders |
| PoweredBy header disabled | `poweredByHeader: false` | Minor: leaks framework info |
| No conflicting i18n config | `i18n` in Pages Router vs middleware-based in App Router | Locale routing conflicts |

---

## Phase 5: URL Architecture & Internal Linking

### 5.1 URL Structure

| Item | What to Look For | Impact if Missing/Wrong |
|------|-----------------|------------------------|
| Clean, descriptive URLs | `/blog/seo-audit-guide` not `/blog/post?id=123` | Keywords in URL are a ranking signal |
| Consistent casing | All lowercase URLs; no mixed case | `/Blog/Post` and `/blog/post` treated as different pages |
| No unnecessary URL parameters | Filter state in URL params handled with `noindex` or canonicalisation | Infinite URL variants; crawl budget waste |
| Route groups don't affect URL | `(marketing)` folders use parentheses correctly | URL shows `(marketing)/pricing` instead of `/pricing` |

### 5.2 Internal Linking

| Item | What to Look For | Impact if Missing/Wrong |
|------|-----------------|------------------------|
| Important pages linked from nav/footer | Header and footer include links to key pages | Orphan pages; important content hard to discover |
| Descriptive anchor text | Not "click here" or "learn more" | Missed keyword signal; poor accessibility |
| No broken internal links | All `<Link href>` and `<a href>` resolve to real routes | 404s waste crawl budget; poor user experience |
| Blog posts interlink | Related posts linked within content | No topical authority clustering |
| `next/link` used for internal navigation | Not raw `<a>` tags for internal pages | No client-side navigation; slower page transitions |

---

## Phase 6: Internationalisation (If Applicable)

Only audit if the site serves multiple languages/regions.

| Item | What to Look For | Impact if Missing/Wrong |
|------|-----------------|------------------------|
| `alternates.languages` set per locale | `alternates: { languages: { "en": "/en", "de": "/de" } }` | No hreflang; Google shows wrong-language pages |
| Self-referencing hreflang entry | Current locale appears in its own `languages` map | All hreflang ignored without self-reference |
| No cross-locale canonicals | French page canonicals to `/fr/page`, NOT to `/en/page` | Cross-locale canonical suppresses the non-canonical locale |
| `x-default` specified | `languages: { "x-default": "/" }` | No fallback for unmatched language preferences |
| `<html lang>` matches locale | `<html lang="fr">` for French pages | Google can't determine page language |
| Sitemap includes hreflang alternates | `alternates: { languages: {...} }` in sitemap entries | Locale variants not discoverable from sitemap |
| No IP-based redirects | No middleware redirecting based on Accept-Language | Googlebot (US IP, no Accept-Language) gets different content than users |
| Translation quality | Main content fully translated, not just navigation chrome | Google sees near-duplicate content across locales |

**App Router note:** Next.js `alternates.languages` does NOT auto-include a self-referencing entry for the current page's locale. You must add the current locale explicitly in the `languages` map.

---

## Phase 7: Edge Cases & Common Next.js Gotchas

| Item | What to Look For | Impact if Missing/Wrong |
|------|-----------------|------------------------|
| No `next-seo` remaining | If migrating from Pages Router, remove `next-seo` package | Duplicate/conflicting meta tags from both APIs |
| No manual `<head>` or `<title>` tags | Metadata API only; no hand-written `<title>` in JSX | Duplicate title tags; Metadata API and manual tag conflict |
| Environment variable `.trim()` | `process.env.NEXT_PUBLIC_SITE_URL!.trim()` in metadataBase | Trailing `\n` from Vercel CLI splits all URLs across two lines |
| Sitemap cache invalidation | `revalidatePath("/sitemap.xml")` called after content publish | New pages not in sitemap until cache expires |
| `generateMetadata` not timing out | Data fetches within have caching/timeout; no unbounded awaits | Googlebot gives up if metadata stream > ~5s; indexes page without metadata |
| 404 page uses `notFound()` | `import { notFound } from "next/navigation"` for missing content | Returns 200 for non-existent URLs (soft 404) |
| No Suspense wrapping primary content | `<Suspense>` only for non-critical sections | Content behind Suspense may not be indexed |
| Middleware doesn't block crawlers | No middleware redirects that accidentally block Googlebot | Pages unreachable by crawler |

---

## Output Format

Save to `clients/<client-slug>/execution/technical-seo-audit.md`:

```markdown
# Technical SEO Audit — <Client Name>

*Date: YYYY-MM-DD*
*Next.js Version: (from package.json)*
*App Router / Pages Router: (which one)*
*Codebase Path: (local path)*

---

## Executive Summary

- **Overall SEO Health:** [Excellent / Good / Needs Work / Poor]
- **Pages Audited:** N
- **Issues Found:** N (Critical: X, High: Y, Medium: Z, Low: W)
- **Top 3 Priority Issues:**
  1. [Issue] — [Impact]
  2. [Issue] — [Impact]
  3. [Issue] — [Impact]
- **Quick Wins:** [List issues that are easy to fix with immediate benefit]

---

## 1. Crawlability & Indexation

### 1.1 robots.ts
| Status | Issue | Impact | Fix | Priority |
|--------|-------|--------|-----|----------|
| ✅/❌ | [description] | H/M/L | [specific code change] | P0–P3 |

### 1.2 sitemap.ts
| Status | Issue | Impact | Fix | Priority |
|--------|-------|--------|-----|----------|
| ✅/❌ | [description] | H/M/L | [specific code change] | P0–P3 |

### 1.3 Canonicalisation
[Same table format]

---

## 2. Metadata & On-Page

### 2.1 Root Layout
[Table of findings]

### 2.2 Per-Page Findings
| Route | Title | Description | Canonical | OG Image | Issues |
|-------|-------|-------------|-----------|----------|--------|
| / | ✅/❌ | ✅/❌ | ✅/❌ | ✅/❌ | [list] |
| /pricing | ... | ... | ... | ... | ... |
| /blog/[slug] | ... | ... | ... | ... | ... |

---

## 3. Structured Data

| Page Type | Schema Present | Schema Type | Valid? | Fix |
|-----------|---------------|-------------|--------|-----|
| Homepage | ✅/❌ | | ✅/❌ | |
| Blog posts | ✅/❌ | | ✅/❌ | |
| Product pages | ✅/❌ | | ✅/❌ | |

---

## 4. Rendering & Performance

[Findings with specific file references and code fixes]

---

## 5. URL Architecture & Internal Linking

[Findings with specific file references]

---

## 6. Internationalisation (if applicable)

[Findings]

---

## 7. Next.js-Specific Gotchas

[Findings]

---

## Prioritised Action Plan

### P0 — Critical (Blocks Indexation/Ranking)
1. [Fix with file path and code snippet]
2. [...]

### P1 — High Impact (Significant Ranking/CTR Improvement)
1. [Fix with file path and code snippet]
2. [...]

### P2 — Quick Wins (Easy, Immediate Benefit)
1. [Fix with file path and code snippet]
2. [...]

### P3 — Long-Term Improvements
1. [...]
2. [...]

---

## Files Requiring Changes

| File | Change Type | Priority |
|------|------------|----------|
| app/layout.tsx | Add metadataBase, title template | P0 |
| app/robots.ts | Create file | P0 |
| app/sitemap.ts | Create file, add dynamic routes | P0 |
| app/blog/[slug]/page.tsx | Add generateMetadata with canonical | P1 |
| ... | ... | ... |
```

---

## How This Feeds Other Skills

| Skill | What It Gets From This Audit |
|-------|------------------------------|
| **website-gap-analysis** | Technical SEO findings to incorporate into the gap analysis score |
| **copywriting** | Per-page metadata recommendations (titles, descriptions) for the copywriting skill to execute |
| **content-strategy** | Structured data gaps and internal linking opportunities |
| **website-build** | SEO requirements for new builds (prevents the issues this audit finds) |
| **channel-strategy** | Validates or updates the SEO channel assessment |

---

## Task-Specific Questions

1. Where is the Next.js codebase located? (file system path)
2. Is this App Router or Pages Router? (or both during migration?)
3. What pages/keywords matter most for this audit?
4. Any known SEO issues or recent traffic changes?
5. Is the site multilingual/multi-regional?
6. Do you have Search Console access? (for cross-referencing later)
7. What version of Next.js is this? (check `package.json`)

---

## Manifest Update

After saving, call the `update_manifest` tool with the client slug. This regenerates the manifest from actual file existence — it always reflects reality.

## Related Skills

- **seo-keyword-research**: For keyword targeting and search intent (runs BEFORE this audit if not done)
- **website-gap-analysis**: For auditing a live site against the full strategy stack (broader scope — covers copy, brand, positioning too)
- **content-strategy**: For what content to create and where (this audit informs how to make it discoverable)
- **copywriting**: For writing optimised page copy after audit identifies metadata gaps
- **website-brief**: For new site builds — this audit's findings prevent the same issues
- **website-build**: For generating a Next.js site with correct SEO foundations baked in
