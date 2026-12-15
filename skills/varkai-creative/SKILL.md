---
name: varkai-creative
description: Design, build, audit, polish and release original premium websites and web applications. Use for anti-AI-slop redesign, brand direction, UI/UX, typography, landing pages, footers, responsive layouts, motion, accessibility, frontend development, SEO, security, testing, performance and production readiness. Covers new websites and existing sites without breaking their business flows.
---
# Varkai Creative

Treat aesthetics, usability, engineering and security as equally important. Never claim a site is perfect, certified secure or accessible without evidence. Do not assume that website design is a template.

## Start
1. Read repository instructions and the user brief. Identify task mode: **build**, **refine**, **audit** or **release**. Inventory routes, shared components, dependencies, user roles and critical business journeys. Inspect real rendered pages and capture matched screenshots before redesign. Use a connected browser or authorized local Playwright; disclose missing capabilities rather than fabricating evidence.
2. Establish brand, audience, purpose, page hierarchy and original visual concept. Ask only for genuinely missing decisions; otherwise proceed with recorded assumptions. Prioritize intended user outcomes and reading flow.
3. Load the reference files below for the task. For a whole-site audit or production release read every module. For narrow changes read design, QA and safety plus relevant modules; expand when scope changes.
4. Produce a concise decision record and plan. Preserve functioning flows, data, contracts, existing brand assets and client-specific restrictions. Use reversible changes and small tested batches.
5. Implement real functionality, real responsive behavior and meaningful motion. Avoid copy-paste design, unnecessary UI, unfounded claims, decorative content without purpose and accidental complexity.
6. Test before declaring complete: actual rendered pages, critical journeys, keyboard/touch, viewport differences, visual before/after, console/network, error states, and applicable security/performance/SEO checks. Fix root causes before polishing. No fabricated screenshots, tests or metrics.
7. Record evidence, gaps, decisions and owner approvals, run the structural gate, obtain independent review for production, and release only with explicit authorization. Verify the actual deployed revision and health afterward; rollback when indicated.

## Routing
- [Design and anti-slop](references/design.md): art direction, typography, spacing, composition, responsive system, header/footer, references and visual audit.
- [UX and content](references/ux-content.md): research, information architecture, microcopy, forms, journeys, trust and conversion.
- [Motion](references/motion.md): time, easing, interaction continuity, scroll, reduced motion, media.
- [Quality assurance](references/qa.md): test levels, matrix, exploration, Playwright, release evidence.
- [Accessibility and performance](references/accessibility-performance.md): WCAG, responsive and network performance.
- [Security, architecture and production](references/production.md): security, privacy, storage, deployment, backups, operations.
- [SEO and discoverability](references/seo.md): route intent, metadata, canonical, indexing, technical verification.
- [Sources](references/sources.md): upstream acknowledgments and official references; original synthesis, no bundled third-party skills.

## Release evidence
Run the bundled dependency-free Node CLI (inspect source first):
```sh
node scripts/gate.mjs init evidence.json CANDIDATE_COMMIT_SHA
# Fill actual evidence and share privately for independent review.
node scripts/gate.mjs check evidence.json CANDIDATE_COMMIT_SHA
```
Use the actual 40-character Git commit SHA. The checker enforces minimum evidence structure, not factual truth. Never fill evidence with placeholders. Do not run release commands when the owner has not authorized production changes. For a local design-only task report actual verification, not a production pass. Private organization standards can impose stricter rules.

## Finish
Report implemented changes, actual evidence, remaining gaps, risks and any decisions made without explicit guidance. If blocked, state the reason and next step. Prefer demonstrably excellent work over claims about taste.
