# Independent Work Execution Plan

**Scope:** work that OnlyDucks can complete without Oscar, client credentials, external API contracts, production access, or production data.
**Baseline:** `develop` at the start of this work.
**Guardrails:** no production deployment, no production data changes, no new paid services, and no fabricated integration behavior.

## Phase 1 — Frontend quality

- [x] Establish separate JSON locale catalogs for Spanish, English, French, Italian and German; Spanish remains the default.
- [x] Persist locale selection, update the document language, and retain the selection across navigation/reload.
- [x] Add browser coverage for locale persistence across Welcome and Roadmap and profile avatar save/reload.
- [x] Run responsive browser acceptance at 390, 768 and 1280 px in light and dark themes (PR #69).
- [ ] Complete route-by-route visual and interaction acceptance for homepage, feed, welcome, explore, learn, mentors, mentor details, profile, agent, demo, roadmap and sandbox.
- [ ] Finish independent portions of UX issue #55: shared navigation/footer, keyboard/focus behavior, onboarding skip/finish/replay and homepage comprehension.
- [ ] Review remaining hard-coded authored interface copy on every route. Preserve user-generated content and original external article titles/source text unless an approved translation workflow exists.

## Phase 2 — Independent functionality

- [ ] Profile: validate field lengths and uploaded image type/size, provide clear validation and storage-failure feedback, and make browser-only persistence boundaries explicit.
- [ ] Feed: expose loading, filtered, empty, stale, RSS-failure and mock-fallback states. Clearly label sample content and external sources; do not imply preview content is live.
- [ ] Agent: keep the local deterministic adapter clearly identified as a mock; support composing, submitting, refining, reset, pending/empty/error states and keyboard/screen-reader operation.
- [ ] Keep all profile, feed and agent preview behavior local or mock-backed until approved production services are available.

## Phase 3 — Security and engineering quality

- [x] Analytics route enforces authenticated identity, rejects client-supplied identity, scopes event reads to the authenticated user and fails closed for global reports without an admin permission contract (PR #35).
- [ ] Maintain regression coverage for unauthenticated requests, invalid origins, identity spoofing, cross-user reads, global-report authorization, payload validation and rate limits.
- [ ] Review direct and transitive dependencies, runtime engine compatibility, vulnerability findings and lockfile reproducibility.
- [ ] Keep automated unit, integration, build and browser checks in CI; do not mark a check complete unless its result is available for the candidate SHA.
- [ ] Add route-level accessibility checks for landmarks, accessible names, keyboard navigation, focus visibility and live status announcements.

## Phase 4 — Operational readiness documentation

- [x] Document environment configuration without committing credentials.
- [x] Document deployment controls, rollback boundaries and production approval requirements.
- [x] Document monitoring expectations and incident response.
- [ ] Confirm real provider values, ownership, access controls and operational contacts with the responsible infrastructure owner before provisioning.
- [ ] Rehearse restore, rollback and incident procedures in a non-production environment.

## External dependencies deliberately excluded

This plan does not implement SSO, Oscar API connectivity, approved production feed sources, production avatar storage, legal/jurisdictional advice configuration, or client acceptance. Those require client/provider decisions and are tracked separately.

## Delivery policy

Work is delivered through a reviewable branch and pull request. CI and browser evidence must be reported accurately; a documentation change, preview, or merged PR is not production acceptance. Production deployment remains blocked pending the documented release gates and explicit approval.
