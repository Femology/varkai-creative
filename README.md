# Varkai Creative

Original, portable Agent Skill for thoughtful websites from design through production. It does not guarantee perfect UX or certify security.

## Installation

Install using the open Agent Skills CLI (requires its supported Node.js version):
```sh
npx skills add Femology/varkai-creative --skill varkai-creative
```
Pin a reviewed commit for reproducibility. Alternatively, from the extracted repository directory use `npx skills add . --skill varkai-creative`.

Or install the CLI directly from this GitHub repository:

```sh
npm install -D github:Femology/varkai-creative
npx varkai-creative install --agent codex
```

From a local npm tarball:
```sh
npm install -D ./varkai-creative-1.0.0.tgz
npx varkai-creative install --agent codex
npx varkai-creative prompt
```
Explicitly select codex, claude, cursor or antigravity. Project-local install refuses overwrite. If an agent uses a different skill directory, use its documented loader and point it to `skills/varkai-creative/SKILL.md`. No postinstall hooks, network calls or runtime dependencies. The project may require restarting or refreshing its skill discovery according to its documentation.

## Invocation
Use the printed prompt, or ask: "Use varkai-creative to redesign, audit, test and verify this website." The skill routes to reference modules for design, UX, motion, QA, accessibility/performance, SEO and production.
```sh
npx varkai-creative gate init release.json FULL_CANDIDATE_SHA
npx varkai-creative gate check release.json FULL_CANDIDATE_SHA
```
Review actual evidence independently. The checker is a structural preflight only; it cannot assess screenshots or prove security. Keep the release ledger outside publicly served content. Post-release verification is separate.

## Credits
See NOTICE and the bundled sources reference. All included instructional text is original synthesis; no copyrighted book content, client data or copied third-party scripts are bundled. Third-party projects are independent, not affiliated. Full source reading remains pending for some books.

## Development and verification
Run `npm test` from the repository root. The package uses Node.js 18+ and no runtime dependencies. The portable skill is a standalone public guide, not a copy of the private Varkai Lawsofweb repository. Adopt stricter project standards when authorized.
