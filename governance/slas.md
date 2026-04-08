# Issue Severity Definitions & SLAs

> Source: Sprout Engineering Guidebook — "Issue Severity Definition and SLAs" (last updated 2025-06-25)
> Authority: Most recent version governs. When conflicts exist with older pages, this file takes precedence.

## Priority Levels

### P1 — Critical
**Definition:** Complete loss of service, system inaccessibility, data privacy/security breach, post-release issue with no workaround.

Specific P1 triggers:
- HR/Payroll: Admin/processor access loss; payout/payroll generation failure; massive calculation discrepancies
- ReadyCash/ReadyWage: Error preventing submission for multiple users; double deduction; no deduction; deduction of failed transactions
- Insight: Inaccurate data, inaccessibility of reports
- API: Users cannot connect to API Gateway (Production)

| Layer | Acknowledgement | Resolution |
|---|---|---|
| Customer Advocacy | Within 30 min | — |
| Support Engineering | Within 15 min | Max 4 hours |
| Dev Team | Immediately upon receipt | Immediately upon receipt |

---

### P2 — Major
**Definition:** Major functionality unavailable or severely impaired; affects significant number of users; workaround may exist but is not optimal.

Specific P2 triggers:
- HR/Payroll: Logs not registering; missing sub-company in Payroll dropdown
- ReadyCash/ReadyWage: Issues affecting 1–2 clients/employees
- Insight: Reports not updated timely
- API: Sandbox connectivity issues impacting client dev timelines

| Layer | Acknowledgement | Escalation | Resolution |
|---|---|---|---|
| Customer Advocacy | T1–T3: 2hr / T4–T5,ST: 3hr | After 2hr if unresolved | — |
| Support Engineering | Within 1 business day | After 4hr if unresolved | Within 2 business days |
| Dev Team | Within 4 hours | Upon receipt | Within 2 business days |

CRF (Change Request Forms): Filed before 11AM → resolved same day. Filed after 11AM → resolved next day.

---

### P3 — Minor
**Definition:** Non-critical functionality affected; workaround usually available; does not block user tasks.

Examples: Password reset emails not received, investigation tickets, new account creation, floating adjustments, non-access API queries.

| Layer | Acknowledgement | Escalation | Resolution |
|---|---|---|---|
| Customer Advocacy | 1 business day | After 4hr if unresolved | — |
| Support Engineering | Within 2 business days | After 1 business day | Within 3 business days |
| Dev Team | Within 1 business day | — | Quick-fix: 3 days / Long-term: 1 cycle |

---

### P4 — Low
**Definition:** FAQs, isolated minor bugs, UI issues, no urgency; can enter standard cycle process.

| Layer | Acknowledgement | Resolution |
|---|---|---|
| Customer Advocacy | 1 business day | — |
| Support Engineering | Within 2 business days | Within 5 business days |
| Dev Team | Within 1 day | Quick-fix: 5 days / Long-term: 2 cycles |

---

## Rules for Agents

1. **P1 always escalates immediately** — no waiting, no queueing.
2. **Security or data privacy issues are always P1** regardless of scope.
3. **Payroll processing blockers are P1 or P2** — never lower without explicit PM sign-off.
4. **Hyper Care clients** — P1 and P2 tickets from these clients must be prioritized urgently.
5. **Post-release issues** start as P1 and are subject to re-classification after investigation.
6. SLA clock starts when the ticket is **assigned to a specific developer**, not when it is created.
