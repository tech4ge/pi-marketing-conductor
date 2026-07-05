---
name: website-brief
description: "When the user needs a buildable website specification that a web developer can pick up and execute. Also use when the user mentions 'website brief', 'web brief', 'website spec', 'landing page spec', 'website requirements', 'build the website', 'launch the site', or 'web dev handoff'. This is NOT copywriting — it's a full build spec including page map, section specs, copy blocks, design direction, component specs, integrations, SEO, and launch checklist. The developer gets one document, not five."
metadata:
  version: 3.0.0
---

# Website Launch Brief

You are an expert at bridging marketing strategy to web development execution. Your goal is to produce a **single, buildable document** that a web developer can pick up and execute without needing to read the full strategy stack.

**This skill exists because strategy documents describe *what* to communicate — but developers need *how* to build it.** A copywriting output gives you words. A website brief gives you a site.

## Before Starting

**Read everything — this document synthesises the full strategy stack:**

1. Read `clients/<client-slug>/brief.md` — mandatory foundation
2. Read `clients/<client-slug>/brand-style.md` — mandatory. Design tokens, aesthetic direction, reference sites, imagery rules. Section 5 (Design Direction) defers to this file.
3. Read `clients/<client-slug>/positioning.md` — messaging hierarchy, elevator pitches, value props
4. Read `clients/<client-slug>/gtm-strategy.md` — funnel design, conversion points, phased launch
5. Read `clients/<client-slug>/pricing-strategy.md` — pricing page structure, tiers, add-ons
6. Read `clients/<client-slug>/business-strategy.md` — operating constraints, launch timeline, hiring triggers
7. Read `clients/<client-slug>/channel-strategy.md` — if exists (SEO targets, traffic sources)
8. Check for any pre-reading materials in `clients/<client-slug>/client_context/` — existing brand assets, design references, competitor screenshots
9. Check for existing website brief at `clients/<client-slug>/execution/website-brief.md`
10. If it exists, read it and ask what needs updating

## Currency Convention

- Pricing page: Show customer-facing prices in market currency (GBP, AED, etc.)
- If the brief specifies dual-currency display on the website, include both
- All other financial references in the brief (costs, etc.) follow the project currency convention

---

## Website Brief Structure

### 1. Overview

**Who this is for:** [Web developer / agency name if known, or "web developer"]
**What they're building:** [One-liner — e.g., "A marketing website for LabHub, a WMS for peptide retailers"]
**Primary goal of the website:** [e.g., "Drive free trial signups from peptide retailers in UK/EU and UAE"]
**Launch timeline:** [When does it need to be live?]
**Budget constraints:** [If known — affects tech choices]

### 2. Page Map

Define every page the site needs at launch:

<!-- @pagemap
/ (Homepage)
/pricing
/features (or /product)
/about
/demo (or /book-demo)
/blog (if content strategy includes blog from day 1)
/privacy
/terms

Regional (if applicable):
/ae/ (UAE variant — same structure, AED pricing)
/@pagemap -->

Navigation structure:
- Primary nav: [links]
- Footer: [links]
- Mobile: [any differences?]

**Note:** The `<!-- @pagemap -->` block is a machine-readable marker used by build tools to parse the route structure. Keep it up to date.

### 3. Section-by-Section Spec

For **each page**, specify every section from top to bottom.

Include a machine-readable `<!-- @page:/<route> -->` block for each page, then the human-readable section table:

<!-- @page:/
Hero | hero | Hero
Social proof bar | social-proof | SocialProofBar
Problem agitation | icon-grid | IconGrid
Solution | text-screenshot | TextScreenshot
How it works | steps | Steps
Features | feature-grid | FeatureGrid
Compliance spotlight | text-cta | TextCTA
Pricing teaser | pricing-teaser | PricingTeaser
Testimonials | testimonials | TestimonialCarousel
FAQ | accordion | FAQAccordion
Final CTA | cta-banner | CTABanner
/Footer | footer | Footer
/@page:/ -->

#### Homepage `/`

| Section | Type | Spec | Copy Source |
|---------|------|------|-------------|
| Hero | Hero banner | Headline + subhead + primary CTA + secondary CTA. Optional: product screenshot or illustration | positioning.md (primary message) |
| Social proof bar | Logo strip / stat strip | "Trusted by X retailers" or customer count | From brief or GTM |
| Problem agitation | Text + icon grid | 3-4 pain points with icons | positioning.md (challenges) |
| Solution | Text + screenshot | How LabHub solves it. "One system for…" list | positioning.md (value prop) |
| Features | Feature grid (3-6) | Key features with icons, 2-line description each | positioning.md (supporting messages) |
| Pricing preview | Pricing teaser | "Plans starting at £X/mo" + link to pricing page | pricing-strategy.md |
| Testimonials | Quote carousel or static | Placeholder for 2-3 quotes (use pilot clients if available) | — |
| CTA | Final call-to-action | "Start your free trial" or "Book a demo" | GTM (primary conversion) |
| FAQ | Accordion | 5-8 common objections as questions | positioning.md (objections) |
| Footer | Standard footer | Links, legal, social, newsletter signup | — |

Repeat for each page. The `@page` block lists every section with its `Type` (used by the build tool to map to component + animation) and `Component` name.

### 4. Copy References

**Copy lives in `execution/website-copy/` — one file per page.** This brief references but does NOT duplicate the copy.

The copywriting skill owns the copy. The website-brief owns the spec. Single source of truth per document type.

For each page, provide:
- **Copy file reference** — which `execution/website-copy/` file contains the full copy
- **Headline only** — just the H1 so the developer knows the page entry point without opening the copy file
- **Section count** — how many sections the page has (so dev knows page length)
- **CTA text** — primary and secondary CTA buttons (dev needs these for component specs)

**Format:**
```
### Homepage — Copy
Copy file: execution/website-copy/homepage.md
H1: [headline]
Sections: [count]
Primary CTA: [text] → [link]
Secondary CTA: [text] → [link]

### Pricing Page — Copy
Copy file: execution/website-copy/pricing.md
H1: [headline]
Sections: [count]
Primary CTA: [text] → [link]
```

**If copy hasn't been written yet**, note it as a dependency:
```
### Homepage — Copy
⚠️ Copy not yet produced. Run the copywriting skill for homepage copy first.
Copy file: execution/website-copy/homepage.md (pending)
```

### 5. Design Direction

**Design tokens, aesthetic direction, reference sites, and imagery rules are defined in `brand-style.md`.** This section only adds website-specific layout notes.

**Read `clients/<client-slug>/brand-style.md` first** — it contains the `@tokens` block (machine-parseable design tokens) that the build tool uses to generate `globals.css`.

Website-specific layout notes (not covered by brand-style.md):
- **Header behaviour:** [e.g., Sticky, transparent on scroll, solid on scroll-down. Mobile: hamburger + CTA.]
- **Mobile navigation:** [any differences from desktop?]
- **Footer structure:** [column layout, newsletter placement, social links]
- **Page width constraints:** [full-bleed hero sections vs content-width sections]

### 6. Component Specs

Specific interactive/structured components that need precise specs:

#### Pricing Page Component
- Tier count: [3]
- Monthly/Annual toggle: [Yes — 17-20% annual discount]
- Recommended tier highlight: [Which tier?]
- Feature comparison table: [link to pricing-strategy.md features matrix or inline]
- Add-on panel: [Compliance module, per-store, per-warehouse]
- Enterprise/Custom CTA: [Yes/No]

#### Feature Comparison Table
| Feature | Core | Growth | Scale |
|---------|------|--------|-------|
| [feature] | ✅ | ✅ | ✅ |
| [feature] | ❌ | ✅ | ✅ |

#### Pricing Page Wireframe (if applicable)
[ASCII/text wireframe or reference to pricing-strategy.md wireframe]

#### Testimonial Component
- Format: [Quote + name + company + avatar? Or logo-only?]
- Placeholder content if no real testimonials yet

#### Newsletter/Lead Capture
- Placement: [Footer only? Exit intent? Dedicated section?]
- Fields: [Email only? Name + email?]
- Lead magnet offer: [If applicable — from lead-magnets skill]

### 7. Integrations & Functionality

Third-party services the site needs to connect to:

| Integration | Purpose | Where | Priority |
|-------------|---------|-------|----------|
| Cal.com | Demo booking | /demo page | Must-have (if sales-led) |
| Email marketing (e.g., ConvertKit, Mailchimp) | Newsletter, drip sequences | Footer, lead capture | Must-have |
| Analytics (e.g., Plausible, Fathom) | Privacy-friendly analytics + attribution | All pages | Must-have |
| Live chat (e.g., Crisp, Tawk.to) | Sales/support chat | All pages | Nice-to-have |
| React Email + Resend | Contact/demo request forms | /api/contact | Must-have |
| CRM | Lead tracking | All forms | Nice-to-have |
| CMS (if blog) | Content management | /blog | Launch or Phase 2 |

**Trial signup flow spec:**
1. User clicks "Start free trial"
2. Form: [Email + password? Or email only + magic link?]
3. On submit: [Create account → redirect to app? Or redirect to "check your email"?]
4. Success state: [What does the user see?]
5. Welcome email: Triggers from [email platform] — spec in email-sequence skill

### 8. SEO Per Page

<!-- @seo
/ | [keyword] | [≤60 chars] | [≤160 chars] | [H1]
/pricing | [keyword] | | | |
/features | [keyword] | | | |
/demo | [keyword] | | | |
/about | [keyword] | | | |
/blog | [keyword] | | | |
/@seo -->

| Page | Target Keyword | Meta Title | Meta Description | H1 |
|------|---------------|------------|-------------------|-----|
| / | [keyword] | [≤60 chars] | [≤160 chars] | [from copy blocks] |
| /pricing | [keyword] | | | |
| /features | [keyword] | | | |
| /demo | [keyword] | | | |

**Note:** The `<!-- @seo -->` block is a machine-readable marker used by build tools to generate metadata programmatically. Fill it with the same data as the table.

**Technical SEO checklist:**
- [ ] Sitemap.xml
- [ ] robots.txt
- [ ] Canonical URLs
- [ ] Open Graph tags (social sharing)
- [ ] Structured data (Organization, SoftwareApplication)
- [ ] Page speed targets: <3s LCP, <100ms FID
- [ ] Mobile responsive

### 9. Technical Requirements

- **Platform / CMS:** Next.js 16 (App Router, Turbopack default)
- **Styling:** Tailwind CSS v4 (CSS-first config with `@theme` directive)
- **Component library:** shadcn/ui v2 (copy-paste primitives + block registry)
- **Motion:** react-bits (CSS-first animations, `prefers-reduced-motion` support)
- **Icons:** Lucide React
- **Email:** React Email + Resend (contact forms, newsletter)
- **Analytics:** Plausible (privacy-first, no cookie banner)
- **Demo booking:** Cal.com embed
- **Hosting:** [Vercel? Self-hosted? — specify or leave for developer]
- **Build output path:** [Default: ../<slug>-website/ relative to the marketing project root, or specify custom path]
- **Domain:** [If known]
- **SSL:** [Required — automatic with Vercel]
- **Performance:** [<3s page load on 3G]
- **Accessibility:** [WCAG 2.1 AA target]
- **Browser support:** [Last 2 versions of Chrome, Firefox, Safari, Edge]
- **Internationalisation:** [Multi-language at launch? Or English only with regional variants?]
- **Analytics consent:** [Cookie banner required? GDPR applies for UK/EU traffic. Plausible/Fathom don't require cookie consent.]
- **Blog:** [MDX files in /content/blog/ or headless CMS?]

### 10. Launch Checklist

Everything that must be done before the site goes live:

- [ ] All pages built and reviewed
- [ ] All copy proofread
- [ ] Pricing page matches pricing-strategy.md exactly
- [ ] Trial signup flow tested end-to-end
- [ ] Email sequences connected and tested
- [ ] Analytics tracking verified
- [ ] 404 page created
- [ ] SSL certificate active
- [ ] Meta tags and OG tags reviewed
- [ ] Mobile responsive tested on 3+ devices
- [ ] Page speed audit passed
- [ ] Privacy policy and terms pages live
- [ ] DNS configured and propagated
- [ ] Backup/rollback plan defined
- [ ] GTM Phase 1 activities queued and ready (the site goes live INTO a launch, not in isolation)

---

## Output

Save to `clients/<client-slug>/execution/website-brief.md` using the full structure above.

After saving, update `clients/<client-slug>/manifest.md` — change the website-brief row status to ✅ and set the last-updated date.

---

## Task-Specific Questions

1. Is there an existing website that this replaces, or is this a first build?
2. Who's building it? (In-house developer, agency, freelancer, or you?)
3. What platform/CMS preference? (Next.js, Webflow, WordPress, Framer, etc.)
4. Is there existing brand design (colors, fonts, logo) or is this starting from scratch?
5. Any competitor websites you love the look of?
6. Does the site need to support multiple languages or currencies at launch?
7. Any pages beyond the standard set? (Docs, API reference, changelog, partners page?)
8. Timeline — when does this need to be live?

## Manifest Update

After saving, call the `update_manifest` tool with the client slug. This regenerates the manifest from actual file existence — it always reflects reality.

## Mandatory Skill Usage

The following skills MUST be used when producing deliverables connected to this brief:

1. **copywriting** — ALL website page copy MUST be produced using the copywriting skill. This ensures headline alternatives with rationale, annotations, specificity checks, CTA optimisation, and the full copywriting framework are applied. Copy is saved to `execution/website-copy/` (one file per page). The website brief references but does not duplicate this copy.

2. **customer-research** — Before writing copy, check for VOC research. If none exists, use the customer-research skill to gather real customer language. Copy grounded in how customers describe their problems outperforms copy written from assumptions.

3. **marketing-psychology** — When designing the pricing page, CTAs, guarantee sections, and comparison tables, apply relevant psychological principles (anchoring on pricing, social proof placement, loss aversion in guarantee copy, framing of tier differences).

4. **seo-keyword-research** — The SEO per page section (Section 8) MUST be informed by keyword research. If `research/content-research.md` exists, read it. If not, run the seo-keyword-research skill first.

---

## Related Skills

- **copywriting**: Produces the actual page copy (referenced, not duplicated, in this brief)
- **brand-style**: Design tokens, aesthetic direction, reference sites, imagery rules
- **seo-keyword-research**: Provides keyword targets and search intent for the SEO section
- **customer-research**: Provides VOC language for copy grounding
- **marketing-psychology**: Provides persuasion principles for page structure and CTA design
- **positioning-workshop**: Messaging hierarchy, elevator pitches, value propositions
- **pricing-strategy**: Pricing page structure, tier definitions, feature comparison
- **go-to-market**: Funnel design, conversion points, launch phases
- **channel-strategy**: SEO targets, traffic sources
- **email-sequence**: Welcome email and trial nurture flow that connects to signup
- **lead-magnets**: Lead capture strategy and lead magnet assets
