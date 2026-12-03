# Dependency and Vulnerability Review

## Current dependency baseline

The application uses Next.js 15, React 19, Prisma 6 and Zod 4 at runtime. Development tooling includes TypeScript, ESLint, Prettier, Playwright, Vitest and Prisma CLI. Exact resolved versions are recorded in `package-lock.json`.

Dependency remediation already integrated through PR #36 and ported through PR #38 included the Vitest update and targeted transitive overrides for PostCSS, minimatch and deepmerge-ts. These changes are historical remediation, not proof that the current dependency tree is vulnerability-free.

## Review procedure

For each release candidate:

1. Record the candidate SHA and Node version from `.nvmrc`.
2. Run `npm ci` from a clean checkout.
3. Run `npm audit --json` and retain the report as a CI artifact.
4. Triage direct and transitive findings by severity, reachability, exploitability and whether the affected package is present in the production bundle.
5. Update direct dependencies intentionally; regenerate and commit the lockfile with the supported Node/npm version.
6. Re-run lint, typecheck, unit/integration tests, production build and critical browser tests.
7. Document accepted residual findings with owner, rationale and expiry date. Do not silently suppress advisories.
8. Review Docker base image and OS packages separately; npm audit does not scan the container image.

## Guardrails

- Do not use `npm audit fix --force` as an unattended remediation strategy.
- Do not introduce a paid scanning provider without approval.
- Never commit audit output containing private registry URLs, credentials or other secrets.
- Do not describe a dependency tree as secure or vulnerability-free unless a dated scan against the exact candidate SHA supports that statement.
- The current PM instruction did not request verification, so no audit or dependency scan was executed as part of this work.
