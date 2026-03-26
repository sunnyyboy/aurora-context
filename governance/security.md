# Security Rules & DPA Compliance

> Sources:
> - "Engineering Ticket Management" (2025-12-15) — DPA & Security Check field definition
> - "Issue Severity Definition and SLAs" (2025-06-25) — P1 security/privacy triggers
> - "Introduction to Software Practices" (2024-10-25) — DevOps and quality principles
> - Sprout Perform wf-perf-eval agent rules — security reviewer standards
>
> **Conflict resolution:** Most recent page governs. Sprout Perform security rules apply to
> that project specifically; general rules below apply platform-wide.

---

## Every Ticket — Mandatory Security Gate

Every Story and Bug must complete the **DPA & Security Check** field before moving to Done.

This field must document:
- Any risks related to **data privacy** (DPA — Data Privacy Act compliance)
- Any **ISO-related** matters or security concerns introduced by the change
- If no risk: explicitly state `No DPA/security impact identified` — do not leave blank

---

## P1 Security Triggers (always escalate immediately)

Any of the following auto-classifies as **P1**:
- Complete or partial loss of data privacy (data exposed to wrong users/tenants)
- Security breach or suspected breach in Production
- Authentication/authorization bypass discovered in Production
- Any issue where **JWT claims are not being used as the authority** for access decisions
- Multi-tenant data leak (one tenant seeing another tenant's data)

---

## Platform-Wide Security Rules

### Authentication & Authorization
- JWT claims are the **authority** for all access decisions — never query parameters or URL segments.
- `HREmployeeId` claim from JWT (not `sub`) identifies the employee.
- `tenant_id` must be enforced at the **service layer** — not just the API layer.
- IDOR (Insecure Direct Object Reference): query params are hints, not authorization.

### Multi-Tenancy
- Every database query must be scoped to `tenant_id`.
- `tenant_id` must be the **first field in all indexes** (MongoDB) or the first partition key.
- `TenantContext` (or equivalent) must only be resolved in the API/controller layer — never passed down as a parameter.

### Data Privacy (DPA — Philippines)
- Personal data (name, employee ID, salary, biometrics) must never appear in logs.
- Data access must be role-scoped — no over-fetching of records beyond what the role requires.
- Any feature touching personal data requires DPA documentation in the ticket.

### API Security
- Never expose internal IDs directly without authorization checks.
- API Gateway (Production) access issues are always **P1**.
- Sandbox API issues affecting a client's development timeline are **P2**.

### Code Review Security Checklist (for agents reviewing PRs)
- [ ] No secrets or credentials in source code or config files
- [ ] Input validation at all external boundaries
- [ ] JWT claims used for authorization (not query params)
- [ ] tenant_id scoping on all data queries
- [ ] No `v-html` (Vue) or `dangerouslySetInnerHTML` (React) without explicit sanitization
- [ ] No sensitive data in client-side state (localStorage, sessionStorage, Pinia) beyond session tokens
- [ ] No IDOR vulnerabilities — object references checked against user claims
- [ ] DPA field completed on the Jira ticket

---

## DevOps & CI/CD Security Gates

The following are non-negotiable CI/CD gates (enforced in GitHub Actions):
- **Spotless / linting** — code style must pass before merge
- **80%+ test coverage** — gate on both backend (JUnit) and frontend (Vitest)
- **OWASP dependency check** — flags known CVEs in dependencies
- **SonarQube** — static analysis for security hotspots and code smells
- **Nightly CVE scan** — container image vulnerability monitoring

A PR must not merge if any of these gates fail. No `--no-verify` bypasses without explicit engineering lead sign-off.

---

## ISO Compliance Notes
- All Story and Bug tickets must assess ISO-related risks in the DPA & Security Check field.
- ISO concerns must be surfaced to the DM and PM — they do not block the ticket but must be tracked.
- "No ISO impact" is a valid and required explicit statement.

---

## Rules for Agents

1. **Flag immediately** any ticket moving to Done with a blank DPA & Security Check field.
2. **Escalate to P1** any production incident where data privacy or security is mentioned.
3. **Block PRs** that access user data without JWT claim authorization.
4. **Never suggest** storing tenant context in a shared mutable variable — it must be request-scoped.
5. When generating code, always include tenant_id scoping on data queries — no exceptions.
6. Secrets (API keys, passwords, tokens) must never appear in source code. Flag and halt if found.
