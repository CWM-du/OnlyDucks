# Incident Response

## Severity and first response

1. Record the incident ID, timestamp (UTC), environment, affected route/service and user-visible impact.
2. Notify the project manager and the responsible technical owner through the agreed escalation channel.
3. Protect users and data first: disable the affected preview feature, restrict access or stop rollout when safe.
4. Preserve relevant non-sensitive logs, request IDs, deployment SHA and timestamps. Never paste secrets, tokens, session cookies or personal data into GitHub.
5. Identify the affected boundary: frontend, authentication, analytics, feed/RSS, agent mock, database, storage or hosting.
6. Apply the smallest reversible mitigation; do not change production data or rotate credentials without the provider/owner process.
7. Confirm recovery with approved health checks and critical user journeys.
8. Record root cause, remediation, owner and follow-up work.

## Operational signals

Monitor and alert on:
- HTTP 5xx rate and route-level error rate.
- Request latency and timeout rate.
- Authentication failures and unexpected session churn.
- Database connection saturation, failed queries and migration errors.
- Feed fetch failures, stale content and fallback activation.
- Agent adapter errors and unexpected attempts to reach unavailable external services.
- Build/deployment failures and readiness failures.

Alerts must route to an explicitly assigned owner. Do not create alert destinations or paid monitoring services without approval.

## Security incidents

- Restrict affected access and preserve evidence.
- Rotate compromised credentials through the owning provider; never commit replacement credentials.
- Assess potential exposure of personal data and follow the organization's notification/legal process.
- Avoid destructive cleanup until evidence preservation and incident ownership are established.
- Document affected environments, time window, scope, mitigation and follow-up controls.

## Recovery and post-incident

- Verify recovery with non-destructive smoke tests.
- Confirm the running artifact SHA and environment.
- Review logs/metrics during the agreed observation window.
- Write a blameless summary with timeline, impact, root cause, remediation and prevention actions.
- Track each follow-up to an owner and acceptance criterion.
