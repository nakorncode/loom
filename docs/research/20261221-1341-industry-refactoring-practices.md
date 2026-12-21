---
id: 20261221-1341-industry-refactoring-practices
created: 2026-12-21T13:41:00+07:00
work_item: 20261221-1341-loom-improve
status: current
superseded_by: none
---

# Which techniques for improving code structure are used in industry, and how strong is the evidence?

## Question

Which techniques should `loom-improve` rest on?

## Answer

Most are widely practised and supported by company reports or authors' opinion. Few are measured, mostly in
Google's work and in studies by the makers of CodeScene. Gathered by one research agent; many pages were
seen only as search snippets, so "verified" below means a primary source was found, not read in full.
Microsoft and Shopify practice was not researched.

## Findings

| Finding | State | Source |
|---|---|---|
| Google and Meta run large-scale changes with codemod tooling; company reports | verified | https://abseil.io/resources/swe-book/html/ch22.html, https://engineering.fb.com/2023/10/24/data-infrastructure/automating-dead-code-cleanup/ |
| Review of small changes at Google is studied; it is valued for consistency and knowledge more than bug finding | unverified | https://research.google/pubs/modern-code-review-a-case-study-at-google/, snippet only |
| Google uses mutation testing on changed lines in review; company measurements | unverified | https://research.google/pubs/state-of-mutation-testing-at-google/, snippet only |
| Strangler Fig, Branch by Abstraction and Parallel Change are authors' and vendors' guidance, no controlled study found | unverified | https://www.martinfowler.com/bliki/ParallelChange.html, https://docs.aws.amazon.com/prescriptive-guidance/latest/modernization-decomposing-monoliths/branch-by-abstraction.html |
| Ranking by change frequency and complexity has a study of 39 codebases by its tool's makers | unverified | https://ar5iv.labs.arxiv.org/html/2203.04374, snippet only |
| Architecture rules as automated checks are practitioner advice, no measured study found | unverified | https://thoughtworks.com/radar/tools/archunit |
| Characterization tests come from Feathers; the book was not opened | unverified | https://www.oreilly.com/library/view/working-effectively-with/0131177052/gloss.html |
| Spotify reports golden paths and templates; no figures found | unverified | https://engineering.atspotify.com/2020/8/how-we-use-golden-paths-to-solve-fragmentation-in-our-software-ecosystem |
| No empirical evidence was found for SOLID or CUPID | unverified | absence in one search |

## Sources

- https://abseil.io/resources/swe-book/html/ch22.html
- https://engineering.fb.com/2023/10/24/data-infrastructure/automating-dead-code-cleanup/
