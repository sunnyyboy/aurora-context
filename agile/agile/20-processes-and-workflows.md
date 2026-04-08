# Processes and Workflows

---

## 1. Defect Management Workflow

| Status | Definition | Assignee |
|---|---|---|
| **NEW** | Newly added defect in the sprint; no development in progress | Developer |
| **IN PROGRESS** | Currently under development | Developer |
| **RE-TEST** | Development done (include Root Cause Analysis); currently on QA confirmation | QA |
| **CLOSED** | Done in re-testing; defect is closed | — |
| **RE-OPEN** | Issue is still happening; waiting for development | Developer |
| **REJECT** | Defect is not related to the ticket (include RCA); on QA confirmation | QA |
| **BACKLOG** | Pending issue in production; existing in live; replicated in Production; leave comment for Product | Iteration Manager |
| **DEFERRED** | Priority defect but not scoped in current sprint; not existing in live; leave comment for Product | Iteration Manager |
| **CANCEL** | Defect is invalid (wrong expectation, wrong data); leave comment for explanation | — |
| **CANCELLED** | Not included in testing (issue in Insight Tool, Azure server); out of scope; leave comment | — |

**Other Ticket Types:**

| Type | Definition |
|---|---|
| **Backlog (Jira Sprint)** | Known issue in Production; no related parent ticket in current sprint; assigned to IM; leave comment for Product |
| **Filler Tasks** | Jira tickets not included in Sprint (for Investigation or Dev Tasks with code change) |
| **Feature** | Enhancement reported by CS, Product, Fintech; Product-initiative Jira ticket |
| **Bugs** | Support tickets reported by clients; expected result approved/confirmed by Product Team |
| **Technical Debt** | Enhancement or bug ticket reported by Head of Architect (optimization, logging of errors, database schema) |
| **Engineering Request** | Database support |

---

## 2. Defect Workflow V2

*Effective: Starting Sprint 3 of Q3 2021*

| Status | Definition | Assignee |
|---|---|---|
| **NEW** | Newly added defect in the sprint; no development in progress | Developer |
| **IN PROGRESS** | Currently under development | Developer |
| **RE-TEST** | Development done (include Root Cause Analysis); QA confirming if issue is fixed | QA |
| **CLOSED** | Done in re-testing; defect is closed | — |
| **RE-OPEN** | Issue is still happening; defect open, waiting for development | Developer |
| **REJECTED** | Defect not related to ticket (include RCA); QA confirming if issue is not related | QA |
| **BACKLOG** | Existing issue in production; deferred or deprioritized; needs confirmation from PM | Iteration Manager |
| **BLOCKED** | Issue has another blocker or obstacle before it can be started or completed; blocker Jira ticket required | — |
| **DUPLICATED** | Issue already has a record in Jira; second record marked as Duplicate and linked to original | — |
| **CANNOT REPRODUCED** | Issue cannot be replicated | — |

---

## 3. Severity and Priority

### What is Severity?

Bug Severity is the degree of impact a bug or defect has on the software application under test. A higher effect on system functionality leads to a higher severity level.

| Severity | Definition |
|---|---|
| **Critical** | Blocks testing of the product/feature; no workaround. System crashes, hangs, or causes loss of data. |
| **Major** | Any major feature not meeting its requirements/use cases and behaving differently than expected |
| **Minor** | Major feature not meeting requirements but without major impact on the application |
| **Low** | Cosmetic defects (spelling mistakes, alignment issues, font casing); almost no functional impact |

> QA Engineer determines the severity level. **Mandatory field.**

### What is Priority?

Priority is the order in which a defect should be fixed. Higher priority = sooner resolution needed.

| Priority | Definition |
|---|---|
| **P1** | This problem will block progress |
| **P2** | Serious problem that could block progress |
| **P3** | Has the potential to affect progress |
| **P4** | Minor problem or easily worked around |

> Product Manager assesses and decides on priority. Currently **not a mandatory field.**

---

## 4. Sprout Development Workflow

### States

| State | Definition | Assignee |
|---|---|---|
| **To Do** | Cards not yet being developed; if in sprint, should be done | None |
| **In Progress** | Cards currently being developed | Developer |
| **For Code Review** | Cards ready for peer/code review | Developer doing code review |
| **For Integration** | Cards that passed code review and ready to be integrated in test environment | Development Leads assigned to deployments |
| **For Testing** | Cards ready and currently in testing | QA |
| **For Demo** | Cards ready to be presented to Product Owner/Managers for approval | Product Owner / Manager |
| **For Regression** | Cards ready for regression phase | QA |
| **Done** | Code Reviewed, QA Passed, and Product Approved | — |

### Transitions

| Transition | Path | Definition | Required |
|---|---|---|---|
| **Start Coding** | To Do → In Progress | Developer started coding | Assignee: Developer; Comment: note that development started |
| **Created Pull Request** | In Progress → For Code Review | Development done; pull request created | Assignee: Developer doing code review; Comment: PR link |
| **Stop Development** | In Progress → To Do | Development stopped for any reason | Comment: reason why development is stopped |
| **Merged Pull Request** | For Code Review → For Integration | Code review passed; ready for integration | Assignee: Dev Lead for deployments; Comment: what needs to be integrated |
| **Commented on Pull Request** | For Code Review → To Do | PR has comments; needs to return to developer | Assignee: original developer; Comment: reason PR is rejected |
| **Release to Test Environment** | For Integration → For Testing | Code deployed in test environment for QA | Assignee: QA; Comment: instructions for testing |
| **Defect Found** | For Testing → To Do | Defects found during QA testing | Assignee: Developer; Comment: defect link |
| **QA Passed** | For Testing → For Demo | Card passed QA testing; ready for demo | Assignee: Product Owner; Comment: notable things to check in demo |
| **Comment by Product** | For Demo → For Testing | Product Owner noticed something needing checking | Assignee: QA; Comment: what is not aligned with product vision |
| **Product Approved** | For Demo → For Regression | Product approved the Engineering output | Comment: notable things to record |
| **Regression Complete** | For Regression → Done | Item passed regression phase | Comment: notable things to record |
| **Reopen** | Done → To Do | Issues found; need to reopen the ticket | Comment: reason for reopening |

---

## 5. Support - Engineering Workflow

### Objective
Using Jira, provide visibility on the progress of support tasks between Support and Engineering teams.

### Support Types

| Type | Description |
|---|---|
| **Investigation** | Support escalations that need Engineering team for investigation |
| **Task** | Support tasks that need help from Engineering |
| **Incident Report** | Requests for Incident Report from Engineering |

### Reporting Workflow

1. Support files the ticket in the respective Jira Project
2. Support assigns the ticket to the Iteration Manager
3. The ticket follows the Jira support workflow

### Jira Workflow for Support Tickets

| State | Definition | Assignee |
|---|---|---|
| **To Do** | Tickets not yet assigned to an Engineering team member | Iteration Manager |
| **In Progress** | Tickets currently being done by Engineering team | Engineering Team |
| **For Checking** | Tickets passed to Support team for checking | Support Team |
| **Done** | Tickets already confirmed finished | — |

### Transitions

| Transition | Path | Definition | Required |
|---|---|---|---|
| **Assign to Engineering** | To Do → In Progress | IM assigned task to Engineering team member | Assignee: Engineering member; Comment: notes or instructions |
| **Engineering Task Done** | In Progress → For Checking | Engineering done; assign to Support for checking | Assignee: Support member; Comment: notes or instructions |
| **Return to Engineering** | For Checking → To Do | Support has inquiries about the ticket | Assignee: Engineering member; Comment: notes or instructions |
| **Verified by Support** | For Checking → Done | Support verifies the ticket is complete | Comment: any notes |

> **Screen Templates:** Investigation → Sprout Investigation Screen | Task & Incident Report → Sprout Task Screen

> **Note:** Every month, all "Done" tickets will be released as a basis for monthly reports.

---

## 6. P1 Incident Management Process

### Overview

| Step | Activity |
|---|---|
| **Step 1** | Incident Logging |
| **Step 2** | Incident Assignment of Roles |
| **Step 3** | Incident Response (Initial Diagnosis → Escalation → Investigation → Resolution) |
| **Step 4** | Incident Closure (including Post-Incident Review / RCA) |

### Step 1: Incident Logging

A P1 incident can be notified via:
1. Client-reported
2. Email Alerts

An incident is P1 if **any** of the following apply:
- Products are inaccessible for all / large number of clients and no workarounds can be provided
- It is a post-release issue affecting payroll computation with no workarounds
- Email alert is still open after 15 minutes AND more than 5 clients have already reported

If no Jira ticket exists, either Support or Product Engineering creates one in the respective bug support project.

### Step 2: Incident Assignment of Roles

| Role | Responsibilities |
|---|---|
| **Incident Manager** | Main Point of Contact for internal stakeholders; coordinates updates; records events; creates and updates incident documentation; oversees incident handling process. *Recommended: Iteration Manager, Product Manager, or Team Coach* |
| **Technical Manager** | Directs technical team on investigation and resolution; decides technical approach; coordinates with Incident Manager on client-impacting decisions; reaches out to third parties if needed. *Recommended: Architects or Technical Leads* |
| **Initial Technical Team** | Executes investigation and resolution as instructed by Technical Manager; additional members may be added. *Recommended: Dev Leads or assigned Post-Release team* |

### Step 3: Incident Response

| Phase | Description |
|---|---|
| **Initial Diagnosis** | Meeting initiated by Incident Manager with Technical Manager and Initial Technical Team; Technical Manager leads investigation to diagnose root cause and possible fix |
| **Incident Escalation** | If Initial Diagnosis doesn't yield a solution, relevant persons are brought in |
| **Investigation** | Continue investigation; minimize people involved to maintain regular work support and ample backup for post-resolution issues |
| **Resolution and Recovery** | Action Items formulated by Technical Manager and team; Incident Manager cascades results and action items to necessary stakeholders |

### Step 4: Incident Closure

An **RCA (Root Cause Analysis)** will be created to further understand the incident and the corrective actions to prevent recurrence.

---

## 7. Agile Metrics for Operational Teams

**Objective:** A new set of Agile Metrics designed for Operational Teams (e.g., Call of Duty, Analytics Team, Technical Writers).

| Old Agile Metrics | New Agile Metrics |
|---|---|
| % Planned Development Done (Weekly) | % Planned Development Done (Weekly) |
| Added Tickets (Weekly) | No. of Post-Operational Issues |
| Dropped Planned Tickets (Weekly) | Additional Operational Tickets (Weekly) |
| Hotfix (Weekly) | Dropped Planned Tickets (Weekly) |
| Velocity (End of Sprint) | Velocity (End of Sprint) |
| Planned Sprint Completion (End of Sprint) | Planned Sprint Completion (End of Sprint) |
| Planned vs Unplanned (End of Sprint) | Planned vs Operational (End of Sprint) |
| Change of Release Sched (End of Sprint) | Actual Downtime for Every Operations (PROD) |
| Actual Downtime for Every Release (Sprint/Hotfix) | — |

### Metric Definitions

| Metric | Definition |
|---|---|
| **% Planned Development Done (Weekly)** | Accumulative completed Story Points (CSP) / Total Committed Story Points (TCSP) × 100 for the sprint. CSP calculated as of last Sunday. |
| **No. of Post-Operational Issues** | Number of issues caused by an operation activity made in Production Environment |
| **Additional Operational Tickets (Weekly)** | Number of additional Operational Tickets from last week (last Monday to last Sunday) |
| **Dropped Planned Tickets (Weekly)** | Number of Planned (Sprint) Tickets dropped from last week (last Monday to last Sunday) |
| **Velocity (End of Sprint)** | Total Story Points (Planned + Operational) completed at end of sprint. Formula: SP(Planned) + SP(Ops) |
| **Planned Sprint Completion (End of Sprint)** | Total number of Planned Story Points completed at end of sprint |
| **Planned vs Operational (End of Sprint)** | Percentage of Planned Tickets Completion (PTC) / Operational Tickets Completion (OTC) × 100% |
| **Actual Downtime for Every Operations (PROD)** | Total minutes of downtime during an Operation, including all projects affected |
