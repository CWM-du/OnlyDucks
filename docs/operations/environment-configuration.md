# Environment Configuration

This document describes configuration ownership and safe handling. It does not supply production values or authorize provisioning.

## Rules

- Commit placeholders and examples only. Never commit credentials, private keys, tokens, production connection strings or personal data.
- Keep local, preview, staging and production values separate.
- Store deployed secrets in the hosting platform's secret manager; do not pass them as build-time public variables.
- Use least-privilege credentials and rotate them through the owning provider.
- Do not enable a feature merely because its environment variable exists; use explicit environment-specific feature gates.
- Do not expose server secrets through `NEXT_PUBLIC_*` variables.

## Current variables

| Variable | Purpose | Handling |
|---|---|---|
| `NODE_ENV` | Runtime mode | Platform-managed in deployed environments |
| `APP_BASE_URL` | Canonical application origin | Set separately per environment |
| `DATABASE_URL` | PostgreSQL connection | Secret; TLS and pooling settings must match provider |
| `CONTENT_PREVIEW_ENABLED` | Enables the mock/RSS preview route in development or Vercel Preview | Keep disabled in production |
| `OSCAR_API_BASE_URL` | Future Oscar service origin | Leave unset until contract and endpoint are approved |
| `OSCAR_API_KEY` | Future Oscar API credential | Secret; never add to client bundle |
| `AUTH_ISSUER_URL` | Identity provider issuer | Configure only after provider selection |
| `AUTH_CLIENT_ID` | OAuth/OIDC client identifier | Environment-specific |
| `AUTH_CLIENT_SECRET` | OAuth/OIDC client secret | Secret |
| `AUTH_CALLBACK_URL` | Registered callback URL | Must exactly match provider registration |
| `S3_ENDPOINT` | Optional object storage endpoint | Environment-specific |
| `S3_BUCKET` | Optional avatar/object bucket | Environment-specific |
| `S3_ACCESS_KEY_ID` | Object storage access key | Secret or workload identity |
| `S3_SECRET_ACCESS_KEY` | Object storage secret | Secret |

## Before adding a variable

1. Identify the code path that consumes it and validate it at startup.
2. Define whether it is required, optional, preview-only or production-only.
3. Define its owner, rotation procedure and expected format.
4. Add only a non-sensitive placeholder to `.env.example`.
5. Add configuration tests for missing, malformed and production-incompatible values.
6. Ensure logs redact the value and error messages never echo it.

## Environment promotion

Promote the same immutable artifact between environments. Inject environment-specific configuration at runtime where possible. Do not copy preview secrets into staging or production. Database migrations must run as a controlled release step, not independently on each web replica.
