# QA and production readiness

Quality belongs to all contributors from requirements to maintenance. Map each requirement and critical risk to positive, negative and failure tests. Select tests at the lowest suitable level, plus business-facing journeys, exploratory critique and nonfunctional checks.

| Category | Required review |
|---|---|
| Smoke | Core journeys after deployment, independently of preflight |
| Sanity | Focused verification of changed behavior |
| Unit | Observable logic, boundary/invalid inputs, deterministic isolation |
| Integration | Component, database and service contracts, failure handling |
| End-to-end | Complete real user journeys with synthetic data |
| Regression | Preserve accepted behavior beyond edited area |
| Visual regression | Matched baselines, intentional changes reviewed |
| Responsive | Reflow, touch, target viewport sizes and zoom |
| Cross-browser | Supported engines and actual device constraints |
| Accessibility | Keyboard, assistive tech, contrast and manual + automated tests |
| Negative | Invalid inputs, empty, timeout, access denied, recovery |
| Security | Authorized defensive verification, never unsolicited scanning |
| Load | Expected workload and agreed performance thresholds |
| Stress | Beyond normal only in bounded authorized staging, with stop criteria |
| Recovery | Source/config restoration or isolated data restore, rollback |
| User acceptance | Actual stakeholder acceptance of requirements |

- Create risk-based cases with equivalence partitions, boundaries, decision tables, state transitions and failure scenarios. For unit tests arrange inputs, perform action, assert outcome. Avoid testing private implementation; use doubles for necessary external dependencies and test integration where doubles cannot prove contracts.
- Use Playwright or the project's existing equivalent. Prefer roles/labels/test IDs as stable user-facing locators; auto-wait for meaningful conditions, avoid fixed sleeps, isolate contexts and seed synthetic fixtures, do not depend on live external third parties. Run Chromium plus other supported engines for material cross-browser risks. Capture trace on failures, not sensitive data.
- Exploratory sessions: charter, target risks, time box, environment, data, steps/observations, reproducible defect and next questions. Test beyond scripted happy paths; inspect actual rendered behavior.
- Visual tests: same browser, viewport, fonts, data and stabilized motion; review screenshot diff intentionally. Baselines cannot be blindly accepted after a failure.
- Set performance/load scenarios, request rates, duration, latency/error thresholds and stop conditions with owner. Do not load-test production without explicit scope and protection.
- Declare every category pass/fail/not applicable/untested with evidence and rationale. Retest defects and nearby cases; flaky/skipped are not pass. Maintain traceability to exact candidate SHA. Independent reviewer verifies actual evidence and stakeholder acceptance.
- Record post-release smoke and health separately. A structural checker or automated test suite is not a security, accessibility or legal certificate.
