# Cross-Product Integration Guidebook

The engineering department consists of multiple Agile Release Trains (ARTs) and teams that operate independently. This is a living document — all are welcome to add or update it. Changes should be communicated to all ARTs.

## General Rules and Guidelines

1. **Defined Ticket Details** — Ticket details must be clearly outlined to enable effective refinement and estimation.
2. **Anticipate Impact** — Core teams (Eco, HR, Payroll) should always anticipate that changes may impact other products.
3. **Environment Setup Alignment** — Ensure consistency across environments.
4. **Addressing Dependency Blockers** — Promptly address blockers affecting multiple ARTs or teams.
5. **Document Agreed Decisions** — Record all agreed decisions in tickets.
6. **Communication** — Set up or use a group chat to communicate any changes or concerns.

---

## Changes That May Affect Other ARTs

### Product Changes in Code
- **Core Configurations** — token expiration, URL changes, etc.
- **SSO Configurations** — modifications in SSO settings and Keycloak configuration
- **Version Upgrades** — frameworks, APIs, or operating systems
- **Authentication Framework** — changes in authentication methods or behaviors
- **Inter-team Features** — any feature or change affecting other teams or ARTs
- **Core/Internal APIs** — modifications in core or internal APIs:
  - Parameter changes (adding/removing, making optional parameters required)
  - Changes in error messages or front-end display
  - Event-driven changes (receiver may be from other teams — Zeus & Heimdall)

### Product Changes in Database
- Field or mapping changes
- Repointing of database
- Data type changes
- New tables

### Product Changes in Configurations
- Version upgrades
- SSO configurations
- Core configurations (token expiration, URL changes)
- Repointing of database
- Keyvault migration

### Changes in Behavior or Process Flow
- Login/Logout behavior changes
- Inter-team feature behavior (to be identified)

---

## Cross-ART Dependency Alignment Checklist

Once a dependency is identified, each affected team must align on:

1. Ideation and Discovery phases
2. Development and Testing Scope
3. Development and Testing Timings
4. Resource and Capacity
5. Deployment Timings
6. Documented approval of architects

### Dependency Ticket Checklist Template

Copy and paste into the Jira ticket:

| Field | Value |
| --- | --- |
| Parent Dependency Ticket | [ticket link] |
| Development Scope | |
| Testing Scope | |
| Dev & QA Estimate | |
| Development Target Date | |
| Testing Target Date | |
| Release Target Date | |
| Architect Approvals | |
| Support Person (Dev/QA) | |

---

## RACI Matrix — Engineering Development Team

- **R** — Responsible: does the work
- **A** — Accountable: ultimately accountable
- **C** — Consulted: provides input/advice
- **I** — Informed: kept up to date

| Activity | PM | Architect | Developer | QA | UI/UX | IM |
| --- | --- | --- | --- | --- | --- | --- |
| UAC | R/A | A/C | A/C | A/C | A/C | I |
| Architecture Design | C | R/A | C/A/R | C/I | C/I | I |
| Technical Requirement | C | R/A | A | C | C | I |
| Testing Scope | C | I/C | C | R/A | C/I | I |
| Product Dependency (Client, Finance, Marketing & Legal) | R/A | I/C | I/C | I/C | I | I |
| Technical Dependency Identification | C/I | R/A/C/I | R/A/C/I | C/I | I | I |
| Testing Dependency Identification | C/I | C/I | C/I | R/A/C/I | I | I |
| Cross ART Dependency Coordination | R/A/C/I | R/A/C/I | R/A/C/I | R/A/C/I | C/I | R/A/C/I |
| Product Delivery | A/C/I | A/C/I | A/C/I | A/C/I | I | R/A/C/I |

---

## References
- PI Planning Document: https://docs.google.com/spreadsheets/d/19HKYW3SOVPyjTKvonrc3bqKkvp8qlfcExRroR-6rJ_4/edit?usp=sharing
- Dependency Board: https://sprouthq.atlassian.net/jira/software/c/projects/ERD/boards/235

---

## Tagging of Advance Work

**Advance Work** — development work completed in one sprint, with testing and release scheduled for a following or later sprint.

### Process
1. Identify the ticket as advance work.
2. Add an advance work label on the ticket.
3. Update the ticket type to "Advance Work."

### Label Format by ART/Team

| ART/Team | Format | Remarks |
| --- | --- | --- |
| HR ART (Astral, Heimdall, Nebula, Nova) | `[team].Q[Quarter][Year].[Sprint#]_AdvWork` (e.g., Astral.Q224.S6_AdvWork) | Ticket type changes to "For Release" once ready for testing/release in the following sprint |
| Payroll ART | Ticket type = "Advance Work" | |
| ECO ART | | |
