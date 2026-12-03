# Deployment

OnlyDucks is a separately runnable Next.js service. Production hosting and integration ownership must be agreed with the infrastructure owner before provisioning. This document is operational guidance, not deployment authorization.

## Environment boundaries

- **Local:** Docker Compose is for local PostgreSQL development only.
- **Preview:** isolated, non-production validation. Mock/RSS preview content may be enabled only through the explicit preview feature gate.
- **Staging:** production-like environment with non-production accounts and data; use it for provider smoke tests and rollback rehearsals.
- **Production:** blocked until the release-readiness checklist is satisfied and an authorized approver explicitly approves deployment.

Never use local Compose defaults, demo-user scripts, preview credentials or sample data in production.

## Release procedure

1. Select and record an immutable source SHA.
2. Require CI, dependency/security review and critical browser acceptance for that SHA.
3. Build one immutable artifact and record its digest and provenance.
4. Confirm the target environment, secret set, database and migration owner.
5. Verify backup/restore readiness and rehearse migrations against a production-like copy.
6. Deploy to staging and run health, authentication, authorization, feed and critical journey smoke checks.
7. Obtain explicit production approval; no approval is implied by a merged PR or READY preview.
8. Deploy progressively with health gates and a stop/rollback condition.
9. Run non-destructive smoke checks and monitor errors, latency, resource saturation and dependency health.
10. Record the deployed SHA, artifact digest, migration ID, approver, checks and outcome.

## Rollback

- Roll back to the previous immutable artifact when the schema remains backward-compatible.
- Stop rollout on failed readiness, elevated server errors/latency, authentication failures, database saturation or data-integrity concerns.
- Never run destructive database resets or unreviewed down-migrations in production.
- For incompatible schema changes, use a rehearsed forward-fix or point-in-time recovery with explicit incident approval and data-loss assessment.

## Current boundary

The repository's Docker Compose file is for local PostgreSQL development only. No production server, DNS, reverse proxy, database, secret store or external integration is changed by repository preparation. See [production release readiness](./production-release-readiness.md) and [environment configuration](./environment-configuration.md).
