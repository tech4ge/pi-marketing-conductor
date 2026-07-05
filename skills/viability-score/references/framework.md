# Viability Score Framework — Evidence Grading Scale & Dimension Criteria

## Evidence Grading Scale

Each criterion is scored 0-4 based on evidence confidence:

| Score | Label | Meaning | Example |
|-------|-------|---------|---------|
| 0 | **Absent** | No evidence this exists | No customer research done |
| 1 | **Claimed** | Founder claims it; no external validation | "We think the market is $10B" |
| 2 | **Researched** | Backed by secondary research | Market report says $8B TAM; competitor analysis shows gap |
| 2.5 | **Researched+** | Backed by secondary research + digital primary signals (Reddit VOC mining, G2/Capterra review analysis, forum demand signals, community activity data). This tier applies when the customer-research skill was used in digital watering hole mode and findings meet its quality guardrails (3+ independent sources, consistent across segments, within recency window). Also applies when cross-skill evidence synthesis produces convergent signals from 3+ independent artifact sources. | 30 Reddit threads across 3 subreddits consistently complain about the same pain; G2 reviews for 5 competitors all cite the same missing feature; cross-skill synthesis of competitive-analysis + customer-research + feature-gap-analysis converges on the same unmet need |
| 3 | **Validated** | Backed by primary research | 30+ customer interviews confirm the pain; VOC mining validates demand |
| 4 | **Proven** | Backed by market evidence | Paying customers; retention data; growth metrics |

### Researched+ Usage Rules

- A dimension whose highest evidence level is "Researched+" may score criteria at 2.5 (round up to 3 for weighted calculation purposes) ONLY if the digital evidence meets the customer-research skill's confidence guardrails (High confidence = 3+ independent sources, unprompted mentions, cross-segment consistency).
- "Researched+" is NOT automatic — it requires explicitly documenting: (a) what digital primary sources were used, (b) how many independent sources confirmed the finding, (c) whether the finding was consistent across segments.
- "Researched+" prevents inflation while acknowledging that 30 Reddit threads complaining about the same pain are not the same as one industry report citing it — they're better.
- The intent: don't let strong digital evidence get lumped with weak secondary research. The jump from "we found a report" to "we interviewed people" is too large — digital primary bridges it.
