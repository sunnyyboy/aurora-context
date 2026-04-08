# Delivery Process

> Sources:
> - "Engineering Ticket Management" (2025-12-15) — most recent, authoritative
> - "Transforming from Agile to Agile Delivery Management" (2025-01-10)
> - "Production Support Ticket Management" (2025-10-14)
> - Aurora Delivery Hub — cycle flow and agent registry
>
> **Transition note:** Documentation still references SAFe, Scrum, sprints, and ARTs.
> Current operating model is **Kanban with weekly cycles (HR) or 2-week cycles (Regional)**.
> PI Planning still occurs quarterly. Agents should interpret "sprint" as "cycle."

---

## Roles

| Role | Responsibility |
|---|---|
| **Product Manager (PM)** | Creates and prioritizes backlog; writes user stories; accepts completed work |
| **Delivery Manager (DM)** | Owns ticket hygiene, triage, escalation, stakeholder communication, flow metrics |
| **Development Team** | Picks up tickets from cycle backlog; updates statuses; provides estimates |
| **QA** | Tests in Test and Staging environments; manages defect lifecycle |

Jira is a **shared responsibility** — everyone keeps their tickets current. Stale tickets break reporting.

---

## Ticket Types

| Type | Use |
|---|---|
| **Epic** | Large body of work broken into stories/bugs/tasks |
| **Story** | User-facing feature or behaviour |
| **Task** | Unit of work for project completion |
| **Bug** | Production error needing a fix |
| **Defect** | Problem found during QA/testing (not yet in production) |
| **Sub-task** | Smallest unit of work under a parent ticket |

---

## Ticket Lifecycle

### Story / Bug / Task
```
Backlog → To Do → In Progress → Ready for QA → Testing → Ready for Staging → Done
```

### Defect
```
New → In Progress → Re-Test → [Re-Open if failed] → Closed
                                                   → Backlog (deferred)
                                                   → Rejected (invalid)
```

---

## Required Ticket Fields

### Story (minimum)
- **Problem** — clear problem or request description
- **Expected Solution** — technical detail of expected solution
- **User Acceptance Criteria** — format: _As a [user], I want [goal] so that [benefit]_
- **Features In / Out** — explicit scope boundary
- **Story Points** — team estimate; parent = sum of subtask estimates
- **Fix Version** — format: `HR [API] 1.1.1`, `PR [WEB] 1.1.1`
- **Priority** — P1–P4
- **DPA & Security Check** — mandatory security quality gate description (see `security.md`)
- **Labels** — dependency, keycloak, Olympus tier, etc.
- **Assignee** + **Parent Epic**

### Ticket Naming Format
```
<Module Impacted> | <Summary>
Example: User Authentication | Enable Two-Factor Authentication
```

### Fix Version Format
```
<Team> [<Layer>] <major.minor.patch>
Examples: HR [API] 1.1.1 / PR [WEB] 1.1.1 / FIN-RW [WFE] 1.1.1
```
Fix Version description: `[2025Q1PI1] Cycle 3 Production Deployment`

---

## Ticket Breakdown Rules
- Every parent ticket must have **at least 1 subtask**.
- Subtask types: Development [BE], Development [FE], Peer Review, QA Testing, Test Case Creation, UI/UX DQA.
- Parent story points = **sum of all subtask story points** (enforced via Jira automation).

---

## Cycle Management

### Kanban WIP Limits
- HR squads: 1-week cycles
- Regional squads: 2-week cycles
- WIP limits are enforced — escalate to DM when a squad is at limit

### Planning Cadence
1. **Refinement Async** — PMs prepare and circulate tickets for async review
2. **Refinement Sync** — team reviews, estimates, and accepts tickets into ready state
3. **Replenishment** — DM + PM pull top backlog items into cycle based on WIP and GIST priority
4. **Monitoring / Standups** — daily; use BLUF format; flag blockers immediately
5. **Release** — DM coordinates with QA, Support, and stakeholders on timing
6. **Retrospective** — once per month; driven by Health Check data

### PI Planning (Quarterly)
- Still in use for quarterly alignment
- PI Objectives set at squad and tribe level
- Cycle goals must align to current PI Objectives

---

## Jira Board Reference

| ART | Team | Project |
|---|---|---|
| Ecosystem | Athena, Hermes, Zeus | SE |
| FinTech | Liberica, Robusta | FT |
| Human Resources | Nebula, Nova, Quasar | SHR |
| Payroll | Grand Cross, Meliodas | PR |
| Sprout AI Labs | Jarvis, Ultron | SAIL |
| Support Engineering | — | EAB |

---

## Definition of Done

A ticket is **Done** when:
1. All subtasks are Done (Jira automation updates parent automatically)
2. QA verified in Test environment
3. QA verified in Staging environment
4. Fix Version assigned
5. DPA & Security Check field completed

---

## Rules for Agents

1. Never move a ticket to Done without a completed DPA & Security Check field.
2. Tickets without story points must not enter a cycle — flag during backlog grooming.
3. Urgent P1/P2 fixes must surface in the current cycle's replenishment even if mid-cycle.
4. All dependency tickets must be created in the **fulfilling team's** Jira project, not the requesting team's.
5. Sprint/cycle goals must be assigned to PM — DM does not set goals unilaterally.
6. Fix Version must be set before a ticket moves to Ready for QA.
