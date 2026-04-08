# Jira and Ticket Management

## Engineering Ticket Management

---

This document outlines the processes and best practices for managing Jira tickets within our product team.

## Product Team Jira Boards

| ART | Product Team | Jira Board |
| --- | --- | --- |
| Ecosystem | Athena | https://sprouthq.atlassian.net/jira/software/c/projects/SE/boards/283/backlog |
| Ecosystem | Hermes | https://sprouthq.atlassian.net/jira/software/c/projects/SE/boards/323/backlog |
| Ecosystem | Zeus | https://sprouthq.atlassian.net/jira/software/c/projects/SE/boards/282/backlog |
| FinTech | Liberica | https://sprouthq.atlassian.net/jira/software/c/projects/FT/boards/275/backlog |
| FinTech | Robusta | https://sprouthq.atlassian.net/jira/software/c/projects/FT/boards/274/backlog |
| Human Resources | Nebula | https://sprouthq.atlassian.net/jira/software/c/projects/SHR/boards/278/backlog |
| Human Resources | Nova | https://sprouthq.atlassian.net/jira/software/c/projects/SHR/boards/272/backlog |
| Human Resources | Quasar | https://sprouthq.atlassian.net/jira/software/c/projects/SHR/boards/277/backlog |
| Payroll | Grand Cross | https://sprouthq.atlassian.net/jira/software/c/projects/PR/boards/271/backlog |
| Payroll | Meliodas | https://sprouthq.atlassian.net/jira/software/c/projects/PR/boards/273/backlog |
| Sprout AI Labs | Jarvis | https://sprouthq.atlassian.net/jira/software/c/projects/SAIL/boards/287/backlog |
| Sprout AI Labs | Ultron | https://sprouthq.atlassian.net/jira/software/c/projects/SAIL/boards/288/backlog |
| Sprout AI Labs | Sidekick | https://sprouthq.atlassian.net/jira/software/c/projects/SDK/boards/355 |
| Support Engineering | Support Engineering | https://sprouthq.atlassian.net/jira/software/c/projects/EAB/boards/262/backlog |

## Roles and Responsibilities

- **Product Manager (PM):** Creates and prioritizes the backlog, writes user stories, and accepts completed stories.
- **Delivery Manager (DM):** Ensures the Jira ticket management process runs smoothly.
- **Development Team:** Picks up tasks from the sprint backlog, updates the status of Jira tickets, and provides estimates and feedback.

> JIRA Ticket Management Process is a Shared Responsibility. Please remember to keep your JIRA tickets up to date — updating statuses regularly, adding relevant comments or details, and resolving tickets when tasks are complete.

## Jira Ticket Lifecycle

### Ticket Types
- **Epic:** Large body of work that can be broken down into a number of smaller tasks (stories, bugs, tasks).
- **Story:** A user story or a feature.
- **Task:** A unit of work necessary for project completion.
- **Bug:** A production problem or error that needs fixing.
- **Sub-task:** Smaller tasks that are part of a story, task, or bug.
- **Defect:** Problems found during testing or development.

### Ticket Creation or Refinement

**Story Fields:**
| Fields | Expected Output | Field Type |
| --- | --- | --- |
| Team | Specific product sub team working on the ticket | Dropdown |
| Sprint | Applicable for Scrum and Kanban teams | Dropdown |
| Labels | Required labels per ticket | Text |
| Problem | Clear documentation of problem or request | Text |
| Expected Solution | Technical details of the expected solution | Text |
| User Acceptance Criteria | List of expected results/behavior. Format: As a [type of user], I want [a goal] so that [a benefit]. | Text |
| Features in / out (Scope) | Features In/Out scope | Text |
| Attachments | Screenshots, recordings, or other reference documents | Attachment |
| Linked Issues | Available related tickets | URL |
| Assignee | Member responsible for the ticket | Dropdown |
| Parent | Epic Link | URL |
| Story Points | Team estimate of complexity or effort | Number |
| Fix Version | Specific release or version. Format: `HR [API] 1.1.1`, `HR [MFE] 1.1.1`, `PR [API] 1.1.1`, `PR [WEB] 1.1.1` | Dropdown |
| Ticket Type | Advance Work / Unplanned Work | Dropdown |
| Priority | Ticket priority (P1, P2, P3, P4) | Dropdown |
| DPA & Security Check | Security quality gate description, Risks and ISO-related matters | Text |

**Bug Fields:** (same as Story plus)
| Fields | Expected Output | Field Type |
| --- | --- | --- |
| Steps to Recreate | List of steps to replicate the issue | Text |

**Defect Fields:**
| Fields | Expected Output |
| --- | --- |
| Problem | Clear documentation of problem or request |
| Steps to recreate | List of steps to replicate the issue |
| Expected Solution | Technical details |
| Attachments | [Attachments] |
| Parent Ticket | Parent Story or Bug ticket where defect originated from |
| Developer of Parent Ticket | Developer in charge of providing fix for the defect |
| Assignee | Member responsible for the accomplishment of the ticket |
| Severity | critical, etc. |
| Reason for Defect (RCA) | Helps understand why a defect occurred and identifies gaps in development processes |
| Defect Category | Helps segregate defects into categories relevant to the platform for better trend analysis |

### Ticket Labeling

| Label | Expected Output | Field Type |
| --- | --- | --- |
| Dependency | Use to tag dependency tickets requested by external product teams or ART. Format: `<year><quarter><pi>-Dependency` ex. `2024Q1PI1-Dependency` | Label |
| Keycloak | Use to tag keycloak related tickets. Format: "keycloak" | Label |
| OlympusStarter / OlympusEnterprise | Use to tag Project Olympus tickets | Label |

### Ticket Naming Format

| Ticket Type | Format |
| --- | --- |
| Stories, Bug, Task | `<Module Impacted> \| <Summary of Ticket>` Example: `User Authentication \| Enable Two-Factor Authentication for Enhanced Security` |
| Sub-task | Developer Subtask: Development [BE], Development [FE], Peer Review; QA Subtask: Testing, Test Case Creation; UI/UX Subtask: DQA |
| Defect | `<TeamName> \| <SprintName> \| <Module Impacted> - <Summary of Issues>` |

### Ticket Workflow

**Story, Bug, Task:**
1. **Backlog** — New tickets are created and added to the backlog. The PO prioritizes and refines tickets during backlog grooming sessions.
2. **To Do** — The team selects tickets for the upcoming sprint based on priority and capacity.
3. **In Progress** — Developers move tickets from the sprint backlog to "In Progress" when they start working on them.
4. **Ready for QA** — After development is completed, the ticket is transitioned to "Ready for QA."
5. **Testing** — When QA begins the testing process, the ticket is transitioned to "Testing."
6. **Ready for Staging** — After verifying changes in Test environment, when QA is ready to start testing in the Staging environment.
7. **Done** — After completing all necessary testing, the ticket meets the team's Definition of Done and is ready for production deployment.

**Defect:**
1. **New:** Newly created and awaiting triage or assignment.
2. **In Progress:** The assigned developer has started working on the ticket.
3. **Re-Test:** The issue is resolved and returned to QA for validation.
4. **Re-Open:** If the fix does not pass testing, the ticket is reopened for further action.
5. **Closed:** The issue is resolved, validated by QA, and confirmed as complete.
6. **Backlog:** The ticket has been reviewed and will be prioritized to future sprints or cycles as agreed with PM.
7. **Rejected:** The ticket has been reviewed and determined to be invalid, out of scope, or not actionable.

### Ticket Breakdown
For user stories requiring contributions from multiple developers and testers, the work should be divided into multiple subtasks under the parent user story ticket. Each parent ticket must have at least 1 subtask created under it.

### Ticket Estimation
1. **Parent Ticket Estimation:** The parent ticket must include an overall story point estimate, reflecting the total effort required.
2. **Subtask Estimation:** Each subtask must have its own story point estimate.
3. **Estimation Formula:** The overall story point estimate for the parent ticket is calculated by summing the story point estimates of all its subtasks.

---

## Managing Jira Tickets in a Sprint or Kanban Cycle

### Creating Custom Filter
1. Navigate to Filters: Go to Jira and select Filters > View All Filters from the top navigation bar.
2. Create New Filter: Click Create Filter or select Advanced Issue Search.
3. Set Criteria: Use the basic or advanced search to define your filter criteria (e.g., project, status, assignee).
   - In Basic, select options from the dropdowns.
   - In Advanced, use JQL (Jira Query Language) for more precise filtering.
   - Sample JQL: `project IN ("Sprout Payroll", "Engineering Anxiety Board") AND "Product Team[Dropdown]"="[Payroll] Meliodas" order by created DESC`
4. Test the Filter: Review the search results to ensure the filter meets your needs.
5. Save the Filter: Click Save As, enter a name and optional description, then click Save.
6. Share the Filter (Optional): Adjust sharing settings to make it private or share it with teams, projects, or groups.

Filter naming format based on intended use (Board or Workplan).

### Creating a Jira Board
1. Create a custom filter (see above). Filter Name Format: `<team name> Scrum Board` or `<team name> Kanban Board`
2. Go to Boards: In Jira, select Boards > View All Boards from the top menu.
3. Create a New Board: Click Create Board.
4. Choose Board Type: Select Scrum Board, Kanban Board, or another available type.
5. Select Data Source: Choose to create the board from an existing project or filter.
6. Name the Board: Format: `<team name> Scrum` or `<team name> Kanban`
7. Configure Board (Optional): Customize columns, swimlanes, or quick filters.
8. Save and Access: Click Create to finalize and access the new board.

### Creating a Sprint

| Fields | Expected Output |
| --- | --- |
| Sprint Name | Format: `[<year><quarter><pi>] <team name>: <sprint name>` ex. `[2024Q4PI1] Meliodas: Sprint 1` |
| Start and End Date | Indicates the scheduled start and target end date of the sprint. |
| Sprint Goals | Must be assigned to PM to provide a clear goal of the planned sprint. Format: To…. Must be aligned to committed or uncommitted objectives. |

### Creating a Workplan

**Prerequisites:**
1. A Sprint Exists (see Creating a Sprint above)
2. A Saved Filter Exists. Format: `[<year><quarter><pi>] <team name>: <sprint name>`

**Steps:**
1. Navigate to Plans in the top navigation menu and select Create Plan.
2. Enter a name for your plan. Format: `[<year><quarter><pi>] <team name>: <sprint name>`
3. Under Source, choose Saved Filter and select the saved filter you previously created.
4. Configure the Plan: Set Issue Sources, Timeline & View, and Team Settings.
5. Adjust Plan Settings (Optional): Configure Teams, Release Dates, and Sprint details.
6. Click Create to generate your plan.

---

## Jira Automation: Log Work Start

For metrics purposes, due to current limitations in available fields and the use of multiple subfields when using the Jira for Google Sheets extension, Jira automation is used to capture the date and time when development starts for each committed ticket using the Logwork field.

**Steps:**
1. Go to Jira > Project Settings > Automation.
2. Click Create Rule.
3. Configure the rule to trigger on status transition and log the start timestamp.

---

## Jira Automation: Subtasks Creation

To reduce the manual effort involved in creating required subtasks, leverage Jira automation.

**Steps:**
1. Go to Jira > Project Settings > Automation.
2. Click Create Rule.
3. Configure the rule to automatically create subtasks when a parent ticket is created or transitions to a specific status.

---

## Jira Automation: Story Points from Subtasks

To reduce the manual effort involved in updating parent story points, configure Jira Automation to automatically sum story points from its subtasks.

**Steps:**
1. Go to Jira > Project Settings > Automation.
2. Click Create Rule.
3. Configure the rule to sum subtask story points and update the parent ticket.

---

## Jira Automation: Update Parent Ticket to Done When All Subtasks are Done

To reduce manual effort, configure Jira Automation to automatically set the parent ticket status to Done when all available subtask statuses are set to Done.

**Steps:**
1. Go to Jira > Project Settings > Automation.
2. Click Create Rule.
3. Configure the rule as a trigger on subtask status change.

---

## Jira Automation: Transition Main Issue to In Progress when Subtask is In Progress

To reduce manual effort, automatically transition the main issue (story, task, bug) to In Progress when any of its subtasks is moved to In Progress.

**Steps:**
1. Go to Jira > Project Settings > Automation.
2. Click Create Rule.
3. Configure the rule accordingly.

---

## Ticket Management Integration

1. Engineering Dashboard (Agile and Operational Metrics)
2. Dev Velocity
3. DORA Metrics
4. Support Engineering Metrics
5. Other Engineering Projects: Dependency Board, Keycloak Engineering, Engineering Anxiety Board

---

## Best Practices

- **Clear and Concise Descriptions:** Ensure that all tickets have clear and detailed descriptions to avoid ambiguity.
- **Regular Updates:** Keep the ticket status updated regularly to reflect the current state of work.
- **Acceptance Criteria:** Define clear acceptance criteria for stories to ensure they meet the expected requirements.
- **Estimation:** Provide time or story point estimates for tickets during backlog refinement or sprint planning.
- **Linking Issues:** Link related tickets (e.g., tasks and sub-tasks, bugs to stories) to maintain traceability.
- **Ticket Preparedness:** Make sure tickets are readily available prior to sprint planning to ensure enough time to prepare a workplan.
- **Dependency tickets:** Tickets must always be created in the Jira project of the team responsible for fulfilling the requirement.
- **Integrations:** Please ensure JIRA tickets are accurately updated, as these directly integrate into several reports used for tracking progress, resource planning, and decision-making.

---

## JIRA Ticket Management — Labels and Fields Reference

The following labels must be added to each ticket in the team's Product Backlog.

| Label | Use | Issue Type |
| --- | --- | --- |
| HR (nova, nebula, astral, heimdall, ultimates) | To identify the specific subteam within the ART | All |
| Payroll (grandcross, meliodas) | To identify the specific subteam within the ART | All |
| Ecosystem (Zeus, Athena) | To identify the specific subteam within the ART | All |
| Data (RogueOne, Padawan) | To identify the specific subteam within the ART | All |
| Fintech (liberica, robusta) | To identify the specific subteam within the ART | All |
| Platform Ops (cod) | To identify the specific subteam within the ART | All |
| Automation Shared Services (autobots) | To identify the specific subteam within the ART | All |
| SAIL (Jarvis, Ultron) | To identify the specific subteam within the ART | All |
| sprint or cycle label (ex. `Meliodas2024Q3PI1C22`) | To identify which sprint or cycle the ticket was worked on | story, bug, task, investigation |
| unplanned | To identify tickets included mid sprint or cycle in the backlog | story, bug, task, investigation |
| investigation | To identify investigation support tickets the developers worked on | task, investigation |
| hotfix | To identify patch deployed tickets | story, bug |

| Field | Use | Issue Type |
| --- | --- | --- |
| Ticket Type > Advance Work | To identify advance work tickets | story, bug, task |
| Fix Version | To identify tickets for release in production | story, bug, task |
| Story Points | To identify the estimate of the tickets | story, bug, task |

---

## Ticket Management: Keycloak Engineering Project

---

**Jira Project:** https://sprouthq.atlassian.net/jira/software/c/projects/KE/boards/256

**Purpose:** To act as the primary project for managing all SSO-related tickets.

**Board Type:** Kanban

**Labels:**
| Label | Purpose |
| --- | --- |
| keycloak | Will automatically detect and gather all Keycloak engineering-related tickets and display them within the project. |

**Swimlanes:**
| Name | Purpose |
| --- | --- |
| HR ART | Helps in identifying all tickets on the HR side. |
| PR ART | Helps in identifying all tickets on the Payroll side. |
| ECOSYSTEM ART | Helps in identifying all tickets on the Ecosystem side. |

**Workflow:**
| Status | Use |
| --- | --- |
| Backlog | Initial status of all newly created tickets. |
| To Do | Once a ticket is committed for work in the cycle, this status enables it to be displayed on the active Kanban board. |
| In Progress | Indicates that work on the ticket is already underway. |
| Done | Completed ticket based on the team's Definition of Done. |

---

## Ticket Management: Engineering Anxiety Project

---

**Jira Project:** https://sprouthq.atlassian.net/jira/software/c/projects/EAB/boards/262/backlog

**Purpose:** To act as the primary project for managing all support tickets that require investigation effort from Engineering teams.

**Available Boards:**
| Name | Type | Purpose |
| --- | --- | --- |
| EAB Board | Kanban | To filter all tickets related to issue investigations or other requests |
| EAB Board - Development | Kanban | To filter all tickets identified as bugs or enhancements that may need additional prioritization, refinement, and planning to be completed. |

**Required Fields:**
| Label | Purpose |
| --- | --- |
| Issue Type | Specifies the nature of the issue (e.g., Investigation, Bug, Task, Story). |
| Summary | A brief overview or title of the issue. |
| Priority Level | Indicates the urgency of the issue (e.g., P1, P2, P3, P4). |
| Initial Investigation | Notes or findings from the first assessment of the issue. |
| Affected product | Identifies the product or component impacted by the issue. |
| Assignee | The team member responsible for addressing the issue. |

**Workflow:**
| Status | Use |
| --- | --- |
| Backlog | Initial status of all newly created tickets. |
| To Do | Once a ticket is committed for work in the cycle. |
| In Progress | Indicates that work on the ticket is already underway. |
| Done | Completed ticket based on the team's Definition of Done. |

**How to reflect tickets in subteam boards for tracking:**
1. Add EAB project in Jira board filter.
2. Depending on your board filter condition, update ticket as needed.

---

## Ticket Management: Autobots Automation Project

---

**Jira Project:** https://sprouthq.atlassian.net/jira/software/c/projects/AA/boards/251

**Purpose:** This JIRA project serves as the primary platform for managing all tasks and activities of the Autobots team.

**Board Type:** Kanban

**Boards:**
| Board Name | Purpose |
| --- | --- |
| Autobots Board | Jira board where automation tasks assigned to the Autobots team are managed. |
| Autobots Requests | Jira board where automation tasks for Performance testing requests are managed. |
| Autobots Issues | Jira board used by the Autobots team to track product-specific issues that require developer intervention. |

**Required Fields:**
| Field | Purpose |
| --- | --- |
| Issue Type | Specifies the nature of the issue. |
| Summary | A brief overview or title of the issue. |
| Label | Additional field to identify autobots tickets and their purpose. |
| Assignee | The team member responsible for addressing the issue. |
| User Acceptance Criteria | Specific conditions that a product or feature must meet to be accepted. |
| Kanban Cycle | Indicates the specific Kanban cycle in which the ticket was committed. |
| Test Run Type | Indicates whether the requirement was tested manually or through automation. |
| Test Case Count | Total number of available test cases. |
| Story Points | Estimated effort required to complete a task or user story. |
| Unplanned Work | [Yes/No] Tracks all tasks the team has undertaken following the replenishment meeting. |
| Affected product | Identifies the product or component impacted by the issue. |

**Required Labels:**
| Label | Purpose |
| --- | --- |
| autobots | Identifies all Autobots team tickets. Automatically added by Jira automation upon creation. |
| AutobotsPerf | Identifies performance testing tickets. |

**Issue Types:**
| Issue Type | Use |
| --- | --- |
| Automation Items | Autobots automation tasks or performance testing requests. |
| Tasks | Product specific issue investigation tasks. |
| Bug | Confirmed bugs for product team prioritization. |
| Story | Confirmed enhancements for product team prioritization. |

**Workflow:**
| Status | Use |
| --- | --- |
| Backlog | Initial status of all newly created tickets. |
| To Do | Once a ticket is committed for work in the cycle. |
| In Progress | Indicates that work on the ticket is already underway. |
| For PR | Ticket is now ready for PR review. |
| Done | Completed ticket based on the team's Definition of Done. |

---

## Ticket Management: Payroll Engineering Project

---

**Jira Project:** https://sprouthq.atlassian.net/jira/software/c/projects/SP/boards/5/backlog

**Purpose:** This JIRA project serves as the primary platform for managing all tasks and activities of the Payroll Celestial team.

**Board Types:** Scrum, Kanban

**Boards:** Grand Cross (Scrum), Grand Cross (Kanban), Meliodas (Scrum), Meliodas (Kanban)

**Required Fields:**
| Field | Purpose |
| --- | --- |
| Issue Type | Specifies the nature of the issue |
| Summary | A brief overview or title of the issue |
| Label | Additional field to identify autobots tickets and their purpose |
| Assignee | The team member responsible for addressing the issue |
| User Acceptance Criteria | Specific conditions that a product or feature must meet to be accepted |
| Problem | Clear context and background on the specific problem |
| Solution / Expected Results | The goal or resolution for the problem |
| Computation Matrix / General Formula | Formula or computations |
| Story Points | Estimated effort required to complete a task or user story |
| API Details | New API or existing endpoint details |
| Ticket Type | Identifies if ticket is an advance work |
| Fix Version | Identifies all tickets for production release |
| Parent | Epic link |
| Sprint / Kanban Cycle | Identifies which sprint or kanban cycle the ticket was worked in |
| QA Story Points | Estimated effort for QA only |

**Required Labels:**
| Label | Purpose |
| --- | --- |
| meliodas OR grandcross | Identifies tickets per subteam |
| sprint or cycle label (ex. `Meliodas2024Q1PI1C1`) | To identify which sprint or cycle the ticket was worked on |
| unplanned | To identify tickets included mid sprint or cycle in the backlog |
| investigation | To identify investigation support tickets the developers worked on |
| hotfix | To identify patch deployed tickets |

**Ticket Workflow:**
| Status | Use |
| --- | --- |
| Backlog | Initial status of all newly created tickets |
| To Do | Once a ticket is committed for work in the sprint/cycle |
| In Progress | Indicates that development work on the ticket is already underway |
| PR Review | Ticket is now ready for PR review |
| For Testing | Ticket is ready for QA testing |
| Clean Pass | Ticket is now ready to be tested in the Staging environment |
| Done | Completed ticket based on the team's Definition of Done |

---

## Ticket Management: Project Olympus

---

### 1. Jira Ticket Types
- **Initiative** — High-level strategic objective representing major business goals or projects.
- **Epic** — A large body of work that can be broken down into smaller tasks (stories).
- **Story** — A specific piece of functionality or feature expressed from an end-user perspective.
- **Bug** — A defect or issue that needs fixing to restore expected behavior.
- **Task** — Any work that doesn't fit neatly as a story or bug (e.g., configuration, analysis).

### 2. Hierarchy of Tickets
- **Initiatives** — Represent key business objectives or major modules of a project. Example: `User Onboarding Module`
- **Epics** — Break down an initiative into submodules or major features. Example: `Registration Flow` or `Email Verification`
- **Stories** — Decompose each epic into user stories that describe specific functionalities. Example: "As a user, I can reset my password."
- **Bugs** — Can be linked to the relevant story or epic to ensure fixes are traceable.

### 3. Standard Ticket Summary Format
Recommended format: `[Module/Initiative] - [Epic/Submodule] - [Action/Feature/Issue]`

Examples:
- `Olympus - User Onboarding - Registration Flow Enhancement`
- `Olympus - Payments - Fix double charge bug`
- `Olympus - Analytics - Add daily active user metric`

### 4. Labeling for Reporting and Filtering
Required Labels:
- **OlympusStarter** — Applied when the ticket is specifically for the Starter version.
- **OlympusEnterprise** — Applied when the ticket is specifically for the Enterprise version.

Filtering examples:
- View all Olympus tickets: `labels = Olympus*`
- View only Starter tickets: `labels = olympus AND labels = OlympusStarter`
- View only Enterprise tickets: `labels = olympus AND labels = OlympusEnterprise`

---

## Google Calendar Invites Template

---

### Sprint Planning or Replenishment Meetings

| Section | Format |
| --- | --- |
| Event Title | `<Subteam>: Sprint Planning - <Sprint Name>` or `<Subteam>: Replenishment Meeting - <Cycle Name>`. Ex: `Meliodas: Sprint Planning - Sprint 1` |
| Event Description | Quarter: `<quarter><pi>`, Sprint Start: `<mm/dd/yyyy>`, Sprint End: `<mm/dd/yyyy>`. Ex: Quarter: Q1PI1, Sprint Start: 01/13/2025, Sprint End: 01/24/2025 |
| Event Host | Engineering Calendar |

### Production Deployment or Patch Deployment

| Section | Format |
| --- | --- |
| Event Title | `<ART Name>: Production Deployment (<Sprint Name>) (<Patch>)`. Ex: `PR Celestial: Production Deployment (Sprint 1)` |
| Event Description | Time, Downtime (minutes), Affected Products, Affected Clients, Affected Services, Deployment Type (Preventive Maintenance or Post Release), Summary |
| Event Host | Production Activity Calendar |
