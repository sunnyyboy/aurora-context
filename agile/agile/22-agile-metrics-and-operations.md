# Agile Metrics and Operations

## How to Fill up DORA Metrics?

---

| Dora Metric | Definition | Formula |
| --- | --- | --- |
| Deployment Frequency (DF) | How many deployments or production changes in a month | - Manual count: Go to Current Sprint Schedule. Manually count the releases dates in the month. Special cases: For API release and Web release, should be count as 1 if they are connected. Platform Ops Deployments are counted as 1, even if they are performed in same time of Product release |
| Lead Time for Changes | The time between a commit and its deployment | - As approved by Sam, we are using the resolution report generator of JIRA: HR, Payroll, Analytics (Since they have different Jira Project, get the Average of the 2 values), The Force, Rouge One, Fintech, Ecosystem. For Infrastructure, Not yet computed, still in talks how to compute SLA for both DBA and Devops |
| Mean Time to Recovery | The time between a failure is detected and its full recovery. This is not only related to failures but to any interruptions | - Difference of Time Developer Started Coding (TDSC) and Time Issue was released (TIR). TIR - TDSC = Mean Time to Recovery. Sample ticket: SPSB-1743. Note: If there is more than 1 Patch releases, get the average hours |
| Change Failure Rate | The rate at which the team's hotfixes or changes lead to failure after code has been deployed. | - Number of Patch Release (NPR) / Deployment frequency (DF). Sample: If HR had 3 releases for the month and they had 1 patch release: (NPR) 1 / (DF) 3 = 33.33% |


## PM x IM Dependency Kanban Board

---

| Version | Editor | Notes | Date |
| --- | --- | --- | --- |
| Version 1 | @@user |  | January 22, 2024 |

Filter used for Kanban Board:
Eng Team Dependencies - `issuetype = Story AND labels = PI-Dependency order by created DESC`

**Use case:**
1. Dependencies is identified prior or during PI Planning
2. Epic → Stories with dependencies are created
3. Label to be placed on Stories identified that has a dependency with other teams. Label to be used: `PI-Dependency`

Item with dependency will automatically be rendered in Engineering Roadmap Dependencies.

**Flow for PM x IM Sync meeting using the Kanban board:**
1. Normal flow as per old PM x IM sync will be used
2. Difference will be that facilitator will use Quick Filters in Jira for the teams to report
3. PMs (IMs, if the PM is not available) to report on a story level regarding the status of the dependency


## PI Planning Preparation and Logistics

---

### PI Planning Documents
| Document | Description | Sample |
|---|---|---|
| PI Planning Main Document | Main document used during PI Planning; contains consolidated links needed during the activities, PI Objectives, etc. | 2023 Q1 PI Planning Main Document |
| PI Planning Details Document | Discussed during the PI Planning Alignment meeting. Contains PI Planning Schedule, Team info, Quarterly manpower, etc. | 2023 Q1 PI Planning Details Document |
| PI Planning Preparation Document | Used during the Agile Team Preparation Meeting as reference. Contains Checklist, Action Items, Previous PI Planning Main Retrospective, Preparation Assignment. | 2023 Q1 PI Planning Preparation Document |

### PI Planning Presentations
| Presentation | Description | Sample |
|---|---|---|
| PI Planning Alignment Meeting Presentation | Used for the PI Planning Alignment meeting. Contains Retrospective Summary, Manpower Section, PI Planning Details, Team breakout groups. | 2023 Q1 PI Planning Alignment Meeting Presentation |
| PI Planning Opening Presentation | Used in Day 1 Opening Presentation. Handled by execom members of Product and Engineering. Covers Architecture Vision, Planning Context, Division stats, PI objectives completion, Reminders, etc. | 2023 Q1 PI Planning Opening Presentation |
| PI Planning Final Activities Presentation | Used in the Final Draft Review and Final Activities. Contains schedule, details, and congratulations slide if applicable. | 2023 Q1 PI Planning Final Activities Presentation |

### Logistics
| Item | Notes |
|---|---|
| Quarterly Manpower | Finalize prior to the PI Planning Alignment meeting |
| Miro Boards | Used as planning boards by teams. Includes Team Miro Boards and Main Board. Requires Sprout Product account. |
| Event Logistics | Coordinate with Engineering admin. Budget allocated for PI Planning Prizes, Innovation Sprint Prize, Venue if needed, and other items. |
| Calendar Invites | Set using sprintcalendar@sprout.ph at least a month before the event. Include product-engineering@sprout.ph and Google Meet links. |
| Email | Send Save the Date to product-engineering@sprout.ph at least a month before. FYI Email to Customer Success Division to set expectations. |

### Meetings
| Meeting | Description |
|---|---|
| Agile Team Preparation Meeting | Kickoff planning stage for the Agile team for PI Planning. Participants: Iteration Managers |
| PI Planning Alignment Meeting | Align Product and Engineering team leads for a smooth PI Planning. Participants: Product Managers, Architects, QA Head, Design Team Lead |
| Opening Presentation Alignment Meeting | Align presenters for PI Planning Opening Presentation. Participants: Agile, QA, and Developer Representatives |


## P1 Support Monitoring Board Guide

---

| Version | Editor | Notes | Date |
| --- | --- | --- | --- |
| Version 1 | @@user | Initial Draft | March 11, 2024 |
| Version 1.1 | @@user | Added What's Next? and Swimlane details; Added Process Template | March 13, 2024 |
| Version 1.2 | @@user | Added Reports - Raw Data Extraction; List of client reported P1s in looker studio | May 22, 2024 |

This board was created to monitor all incoming, active and outstanding Priority Level 1 Support Tickets (excluded development P1).

- Board Link: https://sprouthq.atlassian.net/jira/software/c/projects/P1M/boards/240
- Filter: https://sprouthq.atlassian.net/issues/?filter=10924

**Related Projects:**
- https://sprouthq.atlassian.net/browse/ETS
- https://sprouthq.atlassian.net/browse/SHSB
- https://sprouthq.atlassian.net/browse/SHB
- https://sprouthq.atlassian.net/browse/SPSB
- https://sprouthq.atlassian.net/browse/MTS
- https://sprouthq.atlassian.net/browse/ITS


## P1 Swimlanes

Details regarding all swimlanes in the board:

- **New P1 Ticket** — Shows all newly created P1 Tickets.
- **Weekly Active P1** — Shows all active tickets during the current week.
- **Monthly Active P1** — Shows all active tickets during the current month.
- **2024 Outstanding P1** — Shows all active tickets during the current year.
- **Outstanding Tickets** — Shows all tickets that have not been closed from the beginning.

### Reports

**Raw Data Extraction:** Raw data can be found in the [2024] Agile Metrics in the tab "Client Reported P1". This is the extraction used to get the raw data for all of the P1 from all ART Level Support Projects in Jira.

**Client Reported P1s:** Data displayed is all of the P1 tickets that has been reported in the current week. This report is inside the Engineering Delivery Dashboard.

### P1 Discussion Process (Draft)

**Support Chat Template for Reporting P1:**
- What is the issue?
- How many clients affected (better to have list of the clients)?
- How long has it been happening?
- Sample data or user for testing
- Steps taken to encounter the error / How to replicate the issue
- SSO or Non SSO Clients?
- Affected Apps: Mobile and Web?
- Screenshots

**Operation Response Template:**
- Current Issue: what is the client experiencing
- Findings: what is really happening behind the infra or codes
- Root Cause: what caused the issue (e.g., incorrect code, misconfig, azure maintenance, cpu usage)
- Current Action by ART Name: e.g., Applying Hot fix to Production
- Next Update: (time) Min of 15 minutes and max of 30 minutes
- Status: e.g., for client checking, investigation in progress, hotfix in progress, Issue Fixed/Done


## Google Chat Integration

Jira Automation Google Chat Rule — automates notifications to Google Chat based on Jira events.


## What's Next?

### Automation
- Integrate to Google Chat (notify IMs/DEVOPS/SECOPS/PM/Archi/…)
  - Newly created tickets will inform in Google Chat
  - Comments will be created as a thread response in Google Chat or vice versa
- Autocreation of RCA in Confluence / Docs

### Reports
- Update / improve current Looker Studio with the new board in mind
- Add list of client reported P1s in Looker Studio
- Add additional reports for prediction monitoring
  - Check days/week in the month that always has P1
  - Check which month of the year always has P1
- Report for cycle times

### Tickets
*(Needs support from all board admins to change settings/fields/workflow)*
- Streamline fields and workflows
- Create labels for easier report creation
- Add review workflow that includes creation of RCA before moving to Done (may not apply because some support tickets do not require RCA)


## COD Metrics

---

**Sheets:**
1. **COD Planned:** Jira Query — gets all Assigned COD by all members or all Assignees with COD members.
2. **Ticket Data:** Created an app script automation to fill this sheet.
   - Script: https://script.google.com/u/0/home/projects/1ywS0b-NpqqNsk3d0PXFOw1frqZHYA3-dCXGdeTdh53SyFKTeTGf1NTy8/edit
3. **Weekly Summary:** Data for summary reports.
