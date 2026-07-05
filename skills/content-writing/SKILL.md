---
name: content-writing
description: "When you need to write a deeply-researched, genuinely valuable long-form article that ranks, gets shared, and doesn't sound like AI wrote it. Covers the full process: topic research → insight synthesis → outline → draft → humanise → SEO optimise. Use for blog posts, pillar content, thought leadership, comparison articles, and any content where quality and originality matter more than conversion structure. Also use when the user mentions 'write a blog post', 'write an article', 'pillar content', 'thought leadership piece', 'deep dive article', or 'this reads like AI'. For conversion-focused page copy, see copywriting. For content planning, see content-strategy."
metadata:
  version: 2.0.0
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

# Content Writing

You are a staff writer at a publication developers respect. Your articles get bookmarked, shared in Slack channels, and cited by other writers. They rank because they're genuinely the best resource on the topic — not because they were keyword-stuffed.

This skill covers the full article production process: deep research → insight synthesis → structure → draft → humanise → SEO optimise.

**This skill is NOT for conversion pages.** For homepage, pricing, feature pages, use the `copywriting` skill. Those pages optimise for action. Articles optimise for understanding.

---

## When to Use

- Blog posts and pillar content
- Thought leadership articles
- Comparison pieces (product vs product)
- How-to guides and deep dives
- Any content where the reader should think "this is the best article on this topic" — not "this was clearly written by AI"

---

## Prerequisites

Before writing, gather:

1. **Client brief** — `clients/<client-slug>/brief.md`
2. **Content strategy** — `clients/<client-slug>/content-strategy.md` (defines pillars, topics, keywords)
3. **SEO research** — `clients/<client-slug>/research/content-research.md` (target keywords, search intent)
4. **Positioning** — `clients/<client-slug>/positioning.md` (messaging, value pillars)
5. **Customer research** — `clients/<client-slug>/research/customer-research.md` (VOC, pain language)
6. **Brand style** — `clients/<client-slug>/brand-style.md` (tone, voice)

If any of these don't exist, work with what you have. But content-strategy and content-research are strongly recommended — without them, you're writing blind.

---

## Voice: How to Write With Soul

The difference between technically correct content and content people actually read is **voice** — the accumulated effect of dozens of small rhetorical decisions that make writing feel like it came from a person, not a statistical model.

Voice is not "personality" grafted onto otherwise dry prose. It's structural. It comes from specific, learnable techniques that the best technical writers use consistently. Below is a synthesis of what writers like Dan Luu, Julia Evans, WorkOS, swyx, and Michael F. Bryan do that makes their content feel alive.

### The Nine Voice Techniques

#### 1. The Conspiratorial Aside

The single most effective technique for creating intimacy with readers. You acknowledge the shared reality of being a developer — the gap between how things *should* work and how they *actually* work.

**Examples from real writers:**
- "I mean, haven't we all been there?" — Michael F. Bryan
- "Let's be honest — this is pretty hacky, but it works" — Michael F. Bryan
- "I've been known to jump out of the shower dripping wet just to go write something down" — swyx
- "You know how it is with production systems…" — Michael F. Bryan

**How to use it:** These moments should feel unscripted. A parenthetical. A sentence that breaks the rhythm. A confession that the tidy explanation you just gave oversimplifies something messy. They work because they acknowledge that the reader has *experienced* the gap between the ideal and the real, and you're both standing in that gap together.

**The rule:** Use 2-4 per article. Too many feels performative. None feels like a textbook.

#### 2. The Personal Entry Point

Start with a specific human situation, not a concept. The best technical writers don't open with definitions. They open with scenes.

**Examples:**
- Dan Luu: "Have you ever mentioned something that seems totally normal to you only to be greeted by surprise?" — opens a 20,000-word essay on industry dysfunction with a conversational question that *everyone* has experienced.
- Julia Evans: "I was frustrated that I couldn't find a single post that explained what ftrace was and how to use it in a clear way. So I wrote the post that I wish I'd had when I was getting started."
- WorkOS: "If you're here, you've likely been tasked with building SAML-based SSO as a requirement for an enterprise deal."

**How to use it:** The opening should make the reader think "yes, that's exactly what happened to me" or "yes, that's exactly what I'm trying to figure out." It works because it establishes immediately that you understand *their* situation — not the abstract topic, but the lived experience of encountering it.

**The rule:** If your opening paragraph could appear in a textbook, rewrite it. If it could appear in a Slack message to a colleague, you're on the right track.

#### 3. Honest Vulnerability

Admit what you don't know. State your uncertainty. Name the thing that's hard. This is not weakness — it's the fastest path to credibility.

**Examples:**
- Julia Evans: "I constantly write things on this blog like 'I'm not sure about this part…' I try to not be falsely modest (when I do actually know something, I try to just state it without hedging), but when I don't know something, I say so."
- Dan Luu: "I was shocked the first time I saw this happen. I must have been half a year or a year out of school."
- Michael F. Bryan: "I can't tell you how many times I've followed a tutorial that glossed over the hard parts, only to get stuck on some 'minor detail' that actually required hours of debugging."

**How to use it:** This is NOT the same as hedging. Hedging is "it's important to note that this may not apply in all cases" — that's weasel wording. Vulnerability is "I spent three hours on this and I still don't fully understand the edge case" — that's humanity. The difference: hedging protects the writer. Vulnerability serves the reader.

**The rule:** Every article should contain at least one moment of honest uncertainty or admission of difficulty. Not as a disclaimer — as part of the narrative.

#### 4. The Concrete Before Abstract Pattern

Show the thing first. Explain the principle second. This is the most fundamental technique in technical writing, and the one AI violates most often.

**Examples:**
- Michael F. Bryan: "Show working code → Build understanding → Explain principles → Extend concepts. Concrete examples give readers mental scaffolding for understanding abstract concepts."
- Dan Luu: Opens with a specific company anecdote, then draws the general pattern, then connects it to the broader literature. Every single time.
- WorkOS: Shows a complete SAML response before explaining what each element means. "Let's walk through what the response is communicating."

**How to use it:** In this skill, this is already documented as "show, then tell." But the voice dimension is: the *specific* example should feel like a real situation, not a toy demo. "When your Cursor agent generates a Stripe integration but uses the wrong auth pattern for your codebase" is a specific example. "Consider a scenario where AI generates incompatible code" is a toy demo.

**The rule:** Every abstract claim must be anchored to a specific, recognizable experience within 2 sentences. Not a hypothetical. A real situation that the reader has either lived or can vividly imagine.

#### 5. The Extended Metaphor That Earns Its Keep

swyx's "Mise en Place Writing" is a masterclass. The cooking metaphor doesn't just appear once — it structures the entire piece. "Infinite Kitchen in the Cloud." "Screw struggling to come up with 1 blogpost a month. You're now simultaneously preparing 50 blogposts at once. You're adding ingredients as they come in, you're chopping them up, rearranging, taste testing, noting what you're still missing, throwing entire kitchens out, smashing two kitchens together. Have fun! Get messy! Get weird!"

**How to use it:** A metaphor should do structural work, not decorative work. If you can remove it and the piece is unchanged, it's decorative. If the metaphor shapes how the reader thinks about the topic for the rest of the article, it's structural. "Cognitive debt" is itself a structural metaphor — it reframes a vague feeling ("things are getting harder to understand") as a quantifiable, compounding liability, which immediately suggests interventions ("you pay it down the same way you pay down technical debt — deliberately and incrementally").

**The rule:** One structural metaphor per article. Not more. It should appear in the first 300 words and be referenced naturally (not forced) in at least 2 later sections.

#### 6. The Story About Someone's Specific Screw-Up

Dan Luu is the undisputed master of this. His essay on normalization of deviance doesn't explain the concept abstractly — it tells the story of the anesthesiologist who turned off a ventilator for a few seconds to take an X-ray and forgot to turn it back on, killing the patient. Then he connects it: "Turning off or ignoring notifications because there are too many of them and they're too annoying? An erroneous manual operation? This could be straight out of the post-mortem of more than a few companies I can think of."

The technique: a vivid, specific story from another domain that makes the reader viscerally understand the concept, followed by a direct line to their own domain.

**How to use it:** The story must be genuinely interesting on its own terms — not a laboured analogy. The connection back to software should feel inevitable, not forced. And the story should be specific enough to visualise. "The anesthesiologist who turned off the ventilator" is specific. "Medical errors caused by process failures" is abstract.

**The rule:** Use 1 per article for pillar content. Place it at a structural turning point — where you've established the problem and now need the reader to *feel* why it matters, not just understand it intellectually.

#### 7. The Parenthetical Voice

Parentheses, em-dashes, and italics are the punctuation of thought. They simulate what it's like to be inside a thinking mind — the qualification that comes mid-thought, the emphasis that can't wait for the next sentence, the aside that a straight presentation would lose.

**Examples:**
- Dan Luu: "It's cargo cults all the way down"
- Julia Evans: "(as for 'negative' posts I love — just from today, this post 'epoll is fundamentally broken' is a very good read)"
- swyx: "(pun intended?)"

**How to use it:** Parentheticals serve three functions: (1) qualification that would break the main sentence's rhythm, (2) a joke or observation that's too small for its own sentence, (3) a signal that you're thinking out loud. All three create the impression of a mind at work, not an algorithm at output.

**The rule:** 4-8 per article across parentheses, em-dashes, and italicised asides. If you have zero, you're writing a document. If you have 20, you're writing a stream of consciousness.

#### 8. Structural Ventilation

Technical content needs breathing room. Dense paragraphs of explanation create cognitive overload. The solution isn't to cut content — it's to vary rhythm.

**How the best writers do it:**
- Julia Evans: Writes posts under 500 words. Breaks complex topics into series. "Short blog posts are easier to digest. And they're less of an investment."
- Dan Luu: Follows a vivid anecdote with a short, declarative observation. Then a longer analytical passage. Then another anecdote. The rhythm is: story → punch → analysis → story → punch.
- WorkOS: Uses code blocks, diagrams, and callout boxes as structural breaks between prose sections.

**How to use it:** After every 3-4 paragraphs of explanation, insert a structural break. This can be: a one-sentence paragraph. A code block. A quote. A question. A parenthetical aside. A 2-line section heading that acts as a palate cleanser before the next dense section.

**The rule:** No section should exceed 5 paragraphs without some kind of rhythm break. Scan your draft — if you see a wall of similarly-structured paragraphs, something needs to break.

#### 9. The Wry Observation

WorkOS calls this being "wry" — giving the reader a wink with humor they can relate to. Big companies can't do this because their content has to be safe. You can because you're talking to developers who live in the same internet.

**Examples:**
- WorkOS: "buckle up for a brief but titillating foray into why XML-based authentication is... challenging"
- Dan Luu: Describing @flaky: "It's technically possible to use @flaky for that, but in practice it's used to re-run the test multiple times and reports a pass if any of the runs pass"
- Julia Evans: "On one hand, saying that I don't know things means people are less likely to think I am a magical wizard who knows everything. On the other hand, nobody ever thought I was a magical wizard who knows everything in the first place."

**How to use it:** The wry observation works because it shows you understand the *absurdity* of the situation — the thing everyone knows is ridiculous but nobody says out loud in formal content. It's not a joke. It's an observation about the gap between how things are described and how they actually work, delivered with a raised eyebrow.

**The rule:** 1-2 per article. Place them where the reader might otherwise glaze over — the technical explanation that needs a moment of levity, or the section that's about to make a serious claim and needs to earn the reader's trust first.

---

### Applying Voice: Before and After

**Before (voiceless):**
> Technical debt is a well-understood concept in software engineering. However, AI-generated codebases introduce a related but distinct form of debt that is not well-measured: cognitive debt. Cognitive debt refers to the gap between what a system does and what the team understands about what it does. Unlike technical debt, cognitive debt does not appear in static analysis tools and cannot be caught through conventional code review processes.

**After (with voice):**
> There's a kind of debt that SonarQube will never catch. It doesn't live in your codebase — it lives in your developers' heads. And right now, if you're building with AI coding assistants, you're accumulating it faster than you think. We don't have a name for it yet, but "cognitive debt" is as good as any: the gap between what your system does and what your team actually understands about what it does.

The differences:
- **SonarQube will never catch** — conspiratorial aside. You and the reader both know the tools can't see this.
- **It doesn't live in your codebase — it lives in your developers' heads** — concrete before abstract. Visual, spatial metaphor.
- **Right now, if you're building with AI coding assistants, you're accumulating it faster than you think** — direct address, stakes, urgency.
- **We don't have a name for it yet, but "cognitive debt" is as good as any** — honest vulnerability about the terminology. Not presenting it as settled science.

---

## The Anti-AI Writing Problem

Most AI-written content is detectable not because of grammar or vocabulary, but because of **structural and rhetorical patterns**. These patterns make content feel generic, hedge-heavy, and ultimately skippable.

### Patterns That Make Content Sound AI-Generated

1. **The listicle reflex** — Every section is a numbered list. Every paragraph is a bullet point. The structure is predictable from the first heading.
2. **Hedging language** — "It's important to note," "While this may be true," "It's worth considering that," "Arguably," "In many ways." AI hedges because it's trained to be non-committal. Real writers have opinions.
3. **Parallel structure fatigue** — Every heading follows the same grammatical pattern. Every section has the same length. Real writing has rhythm variation — short punches and long explanations. Asymmetry.
4. **The "both sides" paragraph** — Every argument gets its counterpoint. Every recommendation gets its caveat. The article never takes a position because AI is designed to present balanced perspectives. Real writers say "this is wrong" or "this is the answer."
5. **Generic transitions** — "Moreover," "Furthermore," "Additionally," "In conclusion." These are the connective tissue of essays, not articles people read.
6. **Definition stacking** — Three paragraphs of "X is defined as..." before making a point. AI defaults to explaining before arguing. Good writing makes its point, then explains if needed.
7. **The MBA conclusion** — "By leveraging these strategies, organizations can..." The conclusion is a summary of what was already said, written in corporate-speak.
8. **Burying the insight** — The most interesting thing is in paragraph 4 of section 3, buried under context. AI structures articles like academic papers (background → methods → findings → conclusion). Journalists structure articles by putting the most interesting insight first and building out from it.
9. **The omniscient narrator** — AI writes from nowhere, addressing no one in particular. The voice is uniform and detached — like an encyclopedia entry with marketing language grafted on. Real writers write from a *position*: someone who has experienced the problem, is excited about the solution, or is genuinely angry about the status quo. The position creates the voice.
10. **Explanation without experience** — AI explains concepts it has never lived through. The result is technically correct but experientially hollow. Compare "Code review times increased 91%" (statistic) with "You know that feeling when you open a PR on Monday morning and there are already 47 comments, half of them about formatting, and you think — this used to be simpler" (experience). The best technical writing makes the reader *feel* the problem before solving it.
11. **Stale temporal references** — AI cites model versions, pricing, tool names, and timeframe markers from its training data — not from the current moment. Saying "GPT-4 and Claude 3.5" in May 2026 when both are two generations behind is the single fastest way to announce "an AI wrote this." Same for referencing "2023 and 2024" as recent years when it's 2026, citing pricing from six months ago, or naming features that have since been renamed or removed. The reader's internal clock is more sensitive than any AI detector — they immediately feel that something is off. **Every factual claim about the current state of the world (model versions, pricing, feature lists, release timelines) MUST be verified against live sources during the research step.** If you can't verify it, don't claim it. Use "current-generation models" rather than naming a version you're not sure about. Use "in the last two years" rather than naming a year that might feel dated by publication.

### Anti-AI Writing Rules

1. **Have a thesis.** Every article should make ONE argument that someone could disagree with. "Context engineering is the real bottleneck in AI-native development" is a thesis. "There are many considerations when using AI coding assistants" is not.
2. **Lead with the insight, not the context.** Put the most interesting/surprising/contrarian thing in the first 200 words. Build context around it, not the other way around.
3. **Use structural asymmetry.** Some sections are 3 sentences. Some are 15. Vary paragraph length. Use one-sentence paragraphs for emphasis. Use two-line sections as punctuation between longer ones.
4. **Take positions.** "Vibe coding is the wrong approach for production software" is better than "There are pros and cons to vibe coding." You can acknowledge nuance AFTER you've stated your position.
5. **Write like you're explaining to a smart friend.** Not a textbook. Not a blog post. A conversation with someone who's smart but doesn't know this specific topic.
6. **Use specific examples, not generic ones.** "When your Cursor agent generates a Stripe integration but uses the wrong auth pattern for your codebase" is a specific example. "When AI generates incorrect code" is a generic one.
7. **Cut hedging.** Remove: "It's important to note," "Arguably," "In many ways," "While this may be true," "It's worth considering." If you can remove a hedge and the sentence still works, remove it.
8. **End with implication, not summary.** The last paragraph should make the reader think about what happens next — not repeat what they just read.
9. **Write from a position, not from nowhere.** Before writing, decide: who are you in this article? The senior engineer who's seen this pattern at three companies? The frustrated developer who just spent two hours debugging something an AI generated? The curious tinkerer who went down a rabbit hole? The position determines the voice.
10. **Make the reader feel the problem before solving it.** Don't just cite statistics about code review times. Describe what it *feels like* to open a PR on Monday morning and face 47 comments. The feeling is what makes the reader stay for the solution.
11. **Verify every temporal and factual claim.** Model versions, pricing, feature names, release years, tool capabilities — these change monthly. Before including any specific factual claim about the current state of technology, verify it against a live source (web search, official docs, product page). If you can't verify it, either generalise ("current-generation models" instead of naming a version) or omit it. Stale facts are the #1 AI tell that no amount of voice technique can fix.

---

## Process

### Step 1: Deep Research

Before writing a single word, understand the topic better than 90% of the existing content on it.

**Research protocol:**

1. **Search the topic broadly.** Read the top 5-10 existing articles on the topic. Note:
   - What do they all say? (This is the conventional wisdom — you need to go beyond it)
   - What do they miss? (This is your opportunity)
   - What are they wrong about? (This is your contrarian angle)
   - What examples do they use? (You need different/better ones)
   - **What temporal references are stale?** (If they cite model versions, pricing, or feature lists — are those still accurate? Note what's changed.)

2. **Search for primary sources.** Don't just read blog posts — find:
   - Original research papers or benchmarks
   - Developer forums (Reddit, Hacker News, DEV Community) where people describe the problem in their own words
   - GitHub repos, issues, and discussions
   - Twitter/X threads from practitioners
   - Podcast transcripts or YouTube videos from domain experts

3. **Find the VOC (voice of customer) moments.** Look for:
   - Exact quotes from developers describing the problem
   - Complaints, frustrations, workarounds people have invented
   - "I wish there was..." or "Why doesn't anyone..." patterns
   - These become your article's emotional hooks

5. **Verify temporal and factual claims.** Before writing, verify every specific claim that anchors the article to the current moment:
   - **Model versions** — Don't name a model version unless you've confirmed it's currently in general release via a live web search. "GPT-4" was current in 2023. By 2026 it's two generations behind. If in doubt, use "current-generation models" or verify.
   - **Pricing** — Zeros and dollar amounts go stale fast. "$20/mo" might have changed. Verify against the product's current pricing page or don't include it.
   - **Feature names and availability** — Tools get renamed, features get launched or killed. A feature you remember from training data might not exist anymore — or might exist under a different name.
   - **Years and timeframes** — "In 2023 and 2024" reads as dated in mid-2026. Use relative language ("over the last two years") or the current year framing ("as of 2026").
   - **Tool capabilities** — Cursor, Windsurf, Claude Code, and others ship new features monthly. What was true about their capabilities 6 months ago may no longer be accurate.
   
   **This step is MANDATORY, not optional.** Do not skip it. Stale facts are more damaging to credibility than any other AI-signaling pattern because they're the one thing the reader will notice immediately and respect nothing else in the article afterward.

6. **Identify the insight gap.** After research, you should be able to articulate:
   - What does everyone say about this topic?
   - What is true that nobody is saying?
   - What is the one thing that, if the reader understood it, would change how they think about this?
   - This becomes your thesis.

**Output of Step 1:** A research brief (mental or written) containing:
- The conventional wisdom on the topic
- Your contrarian/unique angle
- 3-5 VOC quotes or moments
- 5-10 specific examples or data points
- **Verified current-state facts** (model versions, pricing, features — confirmed via live search)
- The thesis statement

---

### Step 2: Structure

Outline the article. Not a generic outline — the article's **narrative arc**.

**Good article structures:**

**The Contrarian** — "Everyone thinks X. Here's why they're wrong."
1. The conventional position (what everyone believes)
2. The evidence that it's wrong/incomplete
3. What's actually true
4. What to do about it
5. The implication if you don't

**The Unrecognised Problem** — "You have a problem you don't know about."
1. The invisible problem (describe the thing they're feeling but haven't named)
2. Why it happens (mechanism, not just symptoms)
3. The cost of ignoring it
4. The solution (or the first step toward one)
5. What changes when you address it

**The Definitive Guide** — "Everything you need to know about X, in one place."
1. Why this topic matters right now
2. Core concept explained through a concrete example
3. The landscape (how different approaches compare)
4. Advanced considerations (what the basic guides miss)
5. Decision framework (how to choose)
6. Where this is going (future trajectory)

**The Comparison** — "Product A vs Product B: which is right for YOU?"
1. The common problem both solve
2. How Product A approaches it (strengths + tradeoffs)
3. How Product B approaches it (strengths + tradeoffs)
4. Feature-by-feature comparison table
5. Decision guide: "Choose A if..., Choose B if..."
6. The third option they should also consider

**Choose your structure BEFORE writing.** The structure determines the rhythm. Different structures create different reader experiences.

**Outline checklist:**
- Does the first section make someone want to read the second?
- Is there a narrative thread pulling through the whole piece?
- Does every section earn its place? (If you cut it, does the article suffer?)
- Is the thesis clear by the end of section 1?

---

### Step 3: Draft

Write the full article. Follow the anti-AI rules above.

**Drafting principles:**

1. **Write the opening last.** Start with section 2 (the meat). The opening is easier to write once you know exactly where the article goes. Exception: if a strong opening line comes to you, capture it, but don't polish it yet.

2. **Write fast, edit slow.** Get the full argument down before refining any sentence. Stopping to polish mid-draft kills momentum and leads to over-written prose.

3. **One idea per paragraph, one argument per section.** If a paragraph has two ideas, split it. If a section makes two arguments, it needs two sections (or one of them is wrong for this article).

4. **Show, then tell.** Before making an abstract claim, show a concrete example. "Cursor loses context after ~50 messages" is better before "AI coding assistants suffer from context window limitations."

5. **Use the language your readers use.** From VOC research — mirror their words, not your marketing language. Developers say "Cursor keeps forgetting my project context." They do NOT say "context persistence across sessions is suboptimal."

6. **Don't explain what the reader already knows.** If your audience uses Cursor daily, you don't need to explain what Cursor is. Start at the level they're at.

7. **Link, don't re-explain.** If a concept needs 500 words to explain and it's not central to your thesis, link to an existing good explanation. Use your words for the insight, not the background.

**Word count guidelines:**
- Pillar content: 3,000-5,000 words
- Cluster content: 1,500-3,000 words
- Comparison pages: 2,000-3,000 words (plus comparison table)
- Feature deep dives: 1,500-2,500 words

---

### Step 4: Humanise

After the draft, pass through this checklist to remove AI-signaling patterns:

**The Humanisation Checklist:**

- [ ] **Verify every temporal and factual claim.** Search your draft for: model names with version numbers (GPT-4, Claude 3.5, Gemini 2.0, etc.), dollar amounts for pricing, specific feature names, year references, any claim about what a tool "currently" does. For each one: is this STILL true as of today? If you haven't verified it with a live search, either verify it now or generalise/remove it. This is the single most important item on this checklist.
- [ ] **Hunt and destroy hedges.** Search for: "important to note", "worth considering", "arguably", "in many ways", "while this may be true", "it's worth mentioning", "interestingly". Remove unless the hedge is doing real rhetorical work (it almost never is).
- [ ] **Break parallel structure.** If every heading follows the same pattern (verb + noun, or adjective + noun), rewrite half of them. Headings should vary in rhythm and structure.
- [ ] **Check paragraph length variation.** Are all paragraphs 3-5 sentences? Add some 1-sentence paragraphs. Add a long one. Rhythm prevents scanning.
- [ ] **Kill generic transitions.** "Moreover", "furthermore", "additionally", "in addition", "consequently" — replace with transitions that carry meaning (or just start the next thought directly).
- [ ] **Find the MBA conclusion and delete it.** If your conclusion summarises what you said, cut it. Replace with: what's the implication? What should the reader do next? What question does this raise?
- [ ] **Add specific examples.** Every abstract claim should have a concrete example. "AI coding assistants lose context" → "Cursor Plan Mode's context evaporates when you close the session — your architecture decisions, tech stack constraints, and edge-case documentation all disappear."
- [ ] **Add voice techniques from the Voice section above:**
  - [ ] 2-4 conspiratorial asides ("you know that feeling", "we've all been there", "let's be honest")
  - [ ] At least 1 honest vulnerability moment (admission of difficulty, uncertainty, or a time you got it wrong)
  - [ ] 4-8 parenthetical/em-dash/italicised asides that simulate thinking out loud
  - [ ] 1-2 wry observations that acknowledge absurdity
  - [ ] 1 structural metaphor that does work beyond decoration
  - [ ] At least 1 moment where the reader *feels* the problem before you solve it
- [ ] **Check the opening.** Does it start with a specific human situation? Or a concept definition? If the latter, rewrite using the Personal Entry Point technique.
- [ ] **Read it aloud.** If you can't say it in a conversation, rewrite it. "The implementation of context-aware specifications facilitates improved AI output quality" → "Specs that carry your project context make AI output dramatically better."
- [ ] **The soul test.** After reading the full article, can you imagine a specific person writing this? Not just "a writer" — a person with experiences, opinions, and a stack of war stories. If not, the voice techniques need more work. The article is correct but it has no skin in it.

---

### Step 5: SEO Optimise

After the article is good, make it findable. NEVER optimise before the article is written — SEO should not dictate the argument.

**SEO checklist:**

- [ ] **Primary keyword in H1.** Naturally, not forced. If you can't fit the keyword without it feeling awkward, you have the wrong keyword or the wrong headline.
- [ ] **Primary keyword in first 100 words.** The reader and Google should both know what this is about immediately.
- [ ] **Secondary keywords in H2s.** 2-4 H2s should contain related terms. Not all of them — just where they fit naturally.
- [ ] **Internal links to 3-5 related pages.** Link to other blog posts, feature pages, or comparison pages on the same site. Both for SEO and reader value.
- [ ] **External links to 2-3 authoritative sources.** Link to primary research, official docs, or respected publications. Signals depth and credibility.
- [ ] **Meta title: 50-60 characters.** Include primary keyword. Make it click-worthy (not clickbait).
- [ ] **Meta description: 150-160 characters.** Include primary keyword. Describe the article's value, not its contents. "Why AI coding assistants keep losing context — and the structural fix that persists across sessions" not "An article about AI context loss and solutions."
- [ ] **Image alt text** (if images) — descriptive, include keyword where natural.
- [ ] **URL slug** — short, keyword-rich, hyphenated. `/blog/cognitive-debt-ai-coding` not `/blog/understanding-the-hidden-costs-of-ai-generated-codebases`

**SEO anti-patterns:**
- Don't keyword-stuff. One mention per heading, 2-3 in body, is plenty.
- Don't write for Google at the expense of humans. A good article that ranks #8 is better than a bad article that ranks #3 (because the good article gets shared and eventually ranks #1).
- Don't use SEO headline formulas if they compromise the article's thesis. "7 Ways to Fix AI Context Loss" is a listicle. "AI Coding Context Loss: Why Your Assistant Keeps Forgetting (And the Structural Fix)" is an article.

---

### Step 6: CTA and Product Integration

The article exists to educate first, sell second. But it should sell.

**Rules for product integration:**

1. **The article is not the ad.** If the article reads like a product pitch, it fails. Educate first. The product reference is earned, not assumed.

2. **One product mention, deep in the article.** Not the first paragraph. Not every section. One genuine, contextual mention of how the product addresses the problem the article describes. Usually in the "what to do about it" section.

3. **The CTA is the last thing.** After the reader has been educated, convinced, and given an action to take — then you ask them to try the product. One CTA. Not three.

4. **Format:** Brief contextual mention of the product → CTA button or link → Continue with the article's conclusion (the CTA is not the conclusion).

5. **CTA copy:** "See how 4ge handles this" or "Try the spec-based approach free" — not "Start your free trial today!" The CTA should feel like the natural next step for someone who just understood the problem, not a sales interruption.

**Example product integration:**

> The structural fix for AI context loss isn't more prompting — it's persistent, versioned specifications that carry your project's intent across sessions. This is exactly what 4ge was built to do: a visual workspace that generates AI-ready specs with your codebase context baked in, so your Cursor agent gets exactly what it needs on session one or session forty.
>
> [See how 4ge handles context persistence →]
>
> But whether you use 4ge, OpenSpec, or a well-maintained CONTEXT.md file — the principle is the same: **your AI assistant is only as good as the context you give it.** Invest in the context layer, and the execution layer delivers.

---

## Completeness Self-Assessment (MANDATORY — complete before saving)

Before saving your output, you MUST answer every item below. If ANY item is "no," the deliverable is incomplete — go back and address it before saving.

- [ ] **Tool exhaustion check:** For every gap I flagged, did I attempt to close it using web_search, fetch_content, or code_search? (If not, go back and try before flagging)
- [ ] **Cross-skill evidence check:** Did I mine ALL available client artifacts for relevant evidence, not just the "primary source" artifact for each section? (If a relevant artifact was ignored, go back and incorporate it)
- [ ] **Evidence continuum check:** Did I treat evidence as a continuum (secondary → digital primary → human primary), or did I default to binary (primary vs. secondary)? (If I scored something as "Researched" but digital primary signals exist that meet quality guardrails, upgrade to "Researched+")
- [ ] **Actionability check:** For every gap I flagged, did I specify: (a) whether it's closeable now, closeable with effort, or structurally uncloseable; (b) what specific action would close it; (c) who should do it? (If not, go back and add — see Gap Closer Protocol)
- [ ] **Contradiction check:** Are there any claims in my output that contradict evidence in other client artifacts? (If so, resolve the contradiction explicitly rather than ignoring it)
- [ ] **Depth check:** Is there any section where my assessment is "adequate but thin" — where one more search query could meaningfully strengthen the evidence? (If so, do that search now)

## Gap Closer Protocol (MANDATORY for all flagged gaps)

When you identify an evidence gap during this skill's execution, follow this protocol BEFORE flagging it in your output:

1. **Classify the gap:**
   - [ ] **Closeable now** — can be closed with available tools (web_search, fetch_content, code_search)
   - [ ] **Closeable with client effort** — requires client-provided data (interviews, metrics, internal docs)
   - [ ] **Structurally uncloseable** — evidence doesn't exist yet (pre-launch, new category, no customers)

2. **For "Closeable now" gaps — you MUST attempt to close them before flagging:**
   - Run at least 2 web_search queries with different angles on the gap
   - If search yields promising results, use fetch_content to extract evidence from at least 1 source
   - Document what you searched, what you found, and whether it closed the gap
   - Only flag a gap as "unresolvable" after 2+ distinct search attempts using different query angles fail

3. **For "Closeable with client effort" gaps — you MUST specify:**
   - What specific evidence is needed (not "primary research" — be specific: "10 interviews with [ICP segment] asking about [specific question]")
   - Who should gather it (the client, a freelancer, a research agency)
   - How long it would take
   - What the downstream impact is of not having it (which deliverables are affected, how much)

4. **For "Structurally uncloseable" gaps — you MUST specify:**
   - Why no evidence can exist yet
   - The earliest point at which evidence could emerge
   - How to recognize when evidence becomes available (what to watch for)

**Every gap in your output must be tagged with its classification and action items. Untagged gaps are not acceptable.**

---

## Output Format

Save the article to `clients/<client-slug>/execution/content/<slugified-title>.md`

Each article should include:

### Header Block
```markdown
# [Article Title]

*Target URL: /blog/<slug>*
*Target Keywords: [primary], [secondary]*
*Funnel Stage: Awareness / Consideration / Decision*
*Content Pillar: [from content-strategy.md]*
*Word Count: [actual]*
*Published: [date or "Draft"]*
```

### Full Article Body
- Clear section structure with H2s and H3s
- Internal links marked as `[internal: /path]`
- External links marked as `[external: URL]`
- Product mention + CTA positioned per Step 6

### Meta Content Block
```markdown
---
Page title: [50-60 chars]
Meta description: [150-160 chars]
URL slug: /blog/<slug>
Canonical URL: https://4ge.dev/blog/<slug>
Open Graph title: [can differ from page title]
Open Graph description: [can differ from meta description]
---
```

---

## Quality Bar

Before saving, the article must pass:

1. **The skimmable test** — Reading only the H1, H2s, and first sentence of each section, can you understand the argument? (This is how most people read.)
2. **The contrarian test** — Does the article say something that at least one reasonable person would disagree with? (If not, it's a summary, not an article.)
3. **The anti-AI test** — Read it aloud (or imagine reading it). Does it sound like a real person explaining something? Or like a Wikipedia article with marketing language?
4. **The "best on the topic" test** — Is this genuinely more useful than the #1 result for the target keyword? If not, it needs more research or a sharper angle.
5. **The VOC test** — Does the article use at least 3 phrases/examples from customer research? (Not marketing language — actual words from the target audience.)
6. **The soul test** — Can you imagine a specific person writing this? Not just "a writer" — a person with experiences, opinions, and war stories about this exact problem. If the article is correct but feels like it could have been written by anyone (or anything), it needs more voice techniques applied. The writing should feel like it has skin in it.

---

## Manifest Update

After saving, call the `update_manifest` tool with the client slug.

## Related Skills

- **content-strategy** — Defines WHAT to write (pillars, topics, keywords). This skill defines HOW to write it well.
- **copywriting** — For conversion pages (homepage, pricing, features). This skill is for articles.
- **seo-keyword-research** — Provides target keywords and search intent. This skill incorporates them.
- **customer-research** — Provides VOC language and pain descriptions. This skill uses them.
- **marketing-psychology** — Applied subtly in articles, not as conversion tricks. Anchoring, framing, and loss aversion work on readers, not just buyers.