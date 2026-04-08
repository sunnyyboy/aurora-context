## 32. Security, Scalability and Cross-Product

### 32.1 Security and Compliance

---

This policy is established to specify the security practices during information system acquisition,
development and maintenance, in order to ensure sufficient security in all information systems, and
prevent errors, loss, unauthorized modification or misuse of information in the Information systems
of Sprout Solutions Phil., Inc. (SSPI).| Topic | Last Updated | Owner |
| Asset Management Policy | ##### 6/14/2023 | ##### Bryan Inocencio | 
| User Access Management Policy | ##### 6/14/2023 | ##### Bryan Inocencio | 
| Capacity Management Policy | ##### 6/14/2023 | ##### Bryan Inocencio | 
| Change Management Policy | ##### 6/14/2023 | ##### Bryan Inocencio | 
| Communication Security Policy | ##### 6/15/2023 | ##### Bryan Inocencio | 
| Data Retention Policy for Churned Clients | ##### 6/16/2023 | ##### Jayster Guce | 
| Data Retention Policy for On-Hold Clients | ##### 6/16/2023 | ##### Jayster Guce | 
| Encryption Policy | ##### 6/14/2023 | ##### Bryan Inocencio | 
| Information Security Incident Management Policy | ##### 6/14/2023 | ##### Bryan Inocencio | 
| Information Security Management Systems Charter | ##### 5/2/2023 | ##### Bryan Inocencio | 
| Mobile Device Policy | ##### 6/14/2023 | ##### Bryan Inocencio | 
| Operations Security Policy | ##### 6/16/2023 | ##### Bryan Inocencio | 
| Operations Security-Backup and Restoration Policy | ##### 6/14/2023 | ##### Bryan Inocencio | 
| System Acquisition, Development, and Maintenance Policy | ##### 6/23/2023 | ##### Dexter Santos | 
| Technical Vulnerability Management Policy | ##### 6/6/2023 | ##### Bryan Inocencio | 
| Data Retention Policy for Azure Storage Lifecycle | ##### 6/14/2023 | ##### 6/14/2023 | 
| Acceptable Use Policy | ##### 6/14/2023 | ##### Bryan Inocencio | 
| SaaS Management | ##### 6/14/2023 | ##### Bryan Inocencio | 
reference:
- https://docs.google.com/spreadsheets/d/1YlxkRWLHHflJWtCo9x5O8QOEAjkKzb8PIv3bCF3Jee8/edit?usp=sharing

- https://drive.google.com/file/d/1mnG_deXsRdrd0KZYF34BclYPDdER_iUd/view


### 32.2 Sprout Payroll

---


### 32.9 Scalability
| Name | Scalable | Vertical | Horizontal | Auto Scale | 
| --- | --- | --- | --- | --- | 
| Payroll Legacy Application | Yes | Yes | No | No | 
| Public API | Yes | Yes | Yes | Yes | 
| Internal API v1 | Yes | Yes | Yes | Yes | 
| Internal API v2 | Yes | Yes | Yes | Yes | 
| Internal API v2 - Palawan | Yes | Yes | Yes | Yes | 
| PR .Net Core Functions | Yes | Yes | Yes | Yes | 
| PR .Net Framework Functions | Yes | Yes | Yes | Yes | 
| SMS Function | Yes | Yes | Yes | Yes | 


### 32.4 Sprout InstaWage

---


### 32.9 Scalability
| Name | Scalable | Vertical | Horizontal | Auto Scale | 
| --- | --- | --- | --- | --- | 
| Advances API | Yes | Yes | Yes | Yes | 
| Advance Creation Consumer | Yes | Yes | Yes | Yes | 
| Advance Computation Consumer | Yes | Yes | Yes | Yes | 


### 32.6 Sprout InstaCash

---


### 32.9 Scalability
| Name | Scalable | Vertical | Horizontal | Auto Scale | 
| --- | --- | --- | --- | --- | 
| InstaCash Clients | Yes | Yes | Yes | Yes | 
| InstaCash API Gateway | Yes | Yes | Yes | Yes | 
| Loan Request Processor | Yes | Yes | Yes | Yes | 
| Loan Update Processor | Yes | Yes | Yes | Yes | 
| Advance API | Yes | Yes | Yes | Yes | 
| Netbank API | Yes | Yes | Yes | Yes | 
| Qlo API | Yes | Yes | Yes | Yes | 
| Payment Processor | Yes | Yes | Yes | Yes | 


### 32.8 Single Sign On

---


### 32.9 Scalability
| Name | Scalable | Vertical | Horizontal | Auto Scale | 
| --- | --- | --- | --- | --- | 
| app-sso-reverseproxy-production | Yes | Yes | Yes | Yes | 
| app-sprout-idp-prd-instance1-10 | Yes | Yes | Yes | Yes | 


### 32.10 Ecosystem Dashboard

---

| Resource | Horizontal Scale | Vertical Scale | 
| --- | --- | --- | 
| eco-main-webapp-prod (frontend) | Yes | Yes (manual) | 
| eco-payroll-report-prod (frontend) | Yes | Yes (manual) | 
| AKS ecosystem-backend | Yes | Yes (manual) | 
| linnia-sonarqube-cluster | Yes | Yes (manual) | 


### 32.11 Documentation and Knowledge Sharing

---

2024 Brownbag and Knowledge Sharing
|  |  | ##### Date of Presentation | 
| --- | --- | --- | 
| ##### HR Brownbag 2024 | ##### HR Devs knowledge sharing done every Friday.

###### Reference:

###### HR KT & Brownbag Initiative for 2024 | ##### Q2 2024 |
| ##### HR BuildMaster Brownbag session | ##### HR BuildMaster Brownbag session

###### Presented by Justin
https://drive.google.com/file/d/1uqEwJVCCPVsWAkKpwBgjyPnaQZg9_S0X/view | ##### Ocober 18,2024 |
| ##### Agile Kanban Brownbag | #####  Video Recording:
https://drive.google.com/file/d/1LE6Koxx8YsN82EwfCNF1GhK-BzWIpvwW/view?usp=drive_web##### | ##### January 16, 2024 |
| ##### Brownbag: New Engineering Tools: Figma Dev Mode and GitHub CoPilot | ##### Front End Dev Initiative to discuss and introduce the tools that all FEs will be using

###### Video Recording:
https://drive.google.com/open?id=1DB9dlUZMCZ6pMzIA5OEWavMnYHjVeEQu##### | ##### March 18, 2024 |
| ##### Brownbag Session: Integration Testing | #####  A part of the Release on Demand Initiative. Archi presented Integration Testing for the engineering devs.

###### Video Recording:
https://drive.google.com/open?id=1zmOeOI4e54AyF-fIw_crFpRXytBT85r2##### | ##### March 20, 2024 |
| ##### Brownbag Session: 1st Principles Thinking | ##### Prod Eng Brownbag Initiative, presented by Kevin Sebastian to discuss the principles of thinking.

###### Video Recording:
https://drive.google.com/file/d/14eW0z76LsY-2htMRjFg4i9Fxeozblmx2/view?usp=drive_web##### | ##### March 25, 2024 |
| ##### HR Kanban Overview | ##### Kanban Overview that will be implemented in HR

###### Video Recording:
https://drive.google.com/file/d/1TuFMKgNmeqMSzi3WJ2VU8WxZ41NpH0k2/view?usp=sharing##### Slide Presentation : https://docs.google.com/presentation/d/1gllk3ciOJZX4IgVPWdMXzN9lcfajjwHWClA8cF8Vt0c/edit?usp=sharing | ##### April 4, 2024 |
| ##### Prod. Eng. Brownbag Session: The Sprout Leadership |  | ##### April 26, 2024 | 
| ##### Brownbag Session: Balancing Aesthetic & Functionality | #####  Video Recording:
https://drive.google.com/file/d/1O0gTcAZI9WypRT-pKuARbuosZcrbqqL-/view?usp=drive_web##### | ##### April 23, 204 |
| ##### Prod. Eng. Brownbag Session: The Elite Team | ##### Leads presented what is an Elite Team.

###### Video Recording:
https://drive.google.com/file/d/1WGzYFAfTkGn9VFK1mNXckKLNU-4fl_5-/view?usp=drive_web##### | ##### May 17, 2024 |
| ##### Prod. Eng. Brownbag Session: Principles of Management |  | ##### May 8, 2024 | 
| ##### Brownbag on Agile Frameworks | #####  Video Recording: (Request access from Pau)
https://drive.google.com/file/d/17X6_XPBG3R9cnj4crcf3yfh6DxyUW3Vq/view?usp=drive_web##### | ##### May 10, 2024 |


### 32.12 Cross Product Integration Guidebook

---

The engineering department consists of multiple Agile Release Trains (ARTs) and teams that operate independently.

###### Please note that this will be a living document and all are welcome to add or update this document. Any changes should be communicated to all ARTs.
1. General Rule and Guidelines:
Defined Ticket Details: The ticket details should be clearly outlined to enable the team to effectively refine and estimate the work.

2. Anticipate Impact: As rule of thumb, The core team (Eco, HR and Payroll) should always anticipate that changes may impact other products.

3. Environment Setup Alignment: Ensure consistency across environments.

4. Addressing Dependency Blockers: Addressing blockers that affect multiple ARTs or teams.

5. Document Agreed Decisions: Document all agreed decisions and agreements in ticket.

6. Communication: Set up or use a group chat to communicate any changes or concerns.

Identify Changes that may affect other ARTs:
Product Changes in Code:
- Core Configurations: Changes such as token expiration, URL changes, etc.

- SSO Configurations: Any modifications in Single Sign-On settings & Keycloak configuration.

- Version Upgrades: Updates to frameworks, APIs, or operating systems.

- Authentication Framework: Changes in authentication methods or behaviors.

- Inter-team Features: Any feature or change that may affect other teams or ARTs.

- Core/Internal APIs: Modifications in core or internal APIs.
TODO: Get Core API from Tech Leads or Archis

1. Parameter Changes: Changes in API or function parameters (e.g., adding/removing, making optional parameters required).

2. Changes in Error Messages: Any required changes in error messages or front-end display

3. Event Driven Changes: Receiver may be from other teams (Zeus & Heimdall)

Product Changes in Database:
- Field or Mapping Changes: Adjustments in database fields or mapping.

- Repointing of Database: Changes in the database pointers or connections.

- Data Type Changes: Modifications in data types or properties.

- New Tables: Creation of new tables

Product Changes in Configurations.
- Version Upgrades: Updates to frameworks, APIs, or operating systems.

- SSO Configurations: Modifications in Single Sign-On settings.

- Core Configurations: Changes such as token expiration, URL changes, etc.

- Repointing of Database: Changes in the database pointers or connections.

- Keyvault Migration: Any changes related to keyvault migration.

Changes in Behavior or Process Flow.
- TODO: Identify the behavior basing on inter team features

- Login/Logout Behavior: Changes in login/logout processes

Once a dependency across ART has been Identified, each team affected should align the following:
1. Ideation and Discovery: Completing the ideation and discovery phases for product changes.

2. Development and Testing Scope: Define the scope for development and testing.

3. Development and Testing Timings: Coordinate the timing for development and testing.

4. Resource and Capacity: Ensuring adequate resources and capacity are aligned.

5. Deployment Timings: Coordination of deployment timings to meet dependency requirements.

6. Documented approval of architects.

To help the team, below is a checklist we can use. Please copy and paste this into the ticket:
| Parent Dependency Ticket: | [ticket link] | 
| Development Scope: | Testing Scope: | Dev & QA Estimate: | Development Target Date: | Testing Target Date: | Release Target Date: | Architect Approvals: | Support Person (Dev/QA): 4. RACI Matrix of Engineering Development Team
- R - Responsible: This person or group is responsible for doing the work or task.

- A - Accountable: This individual is ultimately accountable for the task or decision.

- C - Consulted: These individuals or groups provide input and advice based on their expertise.

- I - Informed: These people are kept up-to-date on progress and decisions.

|  | PM | Architect | Developer | QA | UI/UX | IM | 
| --- | --- | --- | --- | --- | --- | --- | 
| ##### UAC | ###### R/A | ###### A/C | ###### A/C | ###### A/C | ###### A/C | ###### I | 
| ##### Architecture Design | ###### C | ###### R/A | ###### C/A/R | ###### C/I | ###### C/I | ###### I | 
| ##### Technical Requirement | ###### C | ###### R/A | ###### A | ###### C | ###### C | ###### I | 
| ##### Testing Scope | ###### C | ###### I/C | ###### C | ###### R/A | ###### C/I | ###### I | 
| ##### Product Dependency

###### (Client, Finance, Marketing & Legal) | ###### R/A | ###### I/C | ###### I/C | ###### I/C | ###### I | ###### I |
| ##### Technical Dependency Identification | ###### C/I | ###### R/A/C/I | ###### R/A/C/I | ###### C/I | ###### I | ###### I | 
| ##### Testing Dependency Identification | ###### C/I | ###### C/I | ###### C/I | ###### R/A/C/I | ###### I | ###### I | 
| ##### Cross ART Dependency Coordination | ###### R/A/C/I | ###### R/A/C/I | ###### R/A/C/I | ###### R/A/C/I | ###### C/I | ###### R/A/C/I | 
| ##### Product Delivery | ###### A/C/I | ###### A/C/I | ###### A/C/I | ###### A/C/I | ###### I | ###### R/A/C/I | 
Links for Reference
- PI Planning Document: https://docs.google.com/spreadsheets/d/19HKYW3SOVPyjTKvonrc3bqKkvp8qlfcExRroR-6rJ_4/edit?usp=sharing
List of team, IM and PMs and Quarterly PI Objectives

- Dependency Board: https://sprouthq.atlassian.net/jira/software/c/projects/ERD/boards/235?label=Q2PI1-Dependency&quickFilter=550
Jira ticket status and dependency

- Presentation Slide: https://www.canva.com/design/DAGKbjlFVhc/2z3lpYd6JV8PYahsR0vphw/edit?utm_content=DAGKbjlFVhc&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton
**In Progress**


#### Feedback & Action Items
| --- | 
| - Architect di naguusap , need someone to break the ice
- None backwards compatible change - a tool to check on this?
**Changes in DB - possible masira insight kailangan iloop kay Raffy dahil may binagong datatypeEvents - parang bible na dapat kita ng lahat- Event should be maintained and properly documented
QA within products - pwede kaya magcarve out ng capacity for integration test cases** If automation from other ARTs or Core team na madugtungan at mareuse**We need the devs and tech leads to identify the dependencies-
Technology RoadmapTiff not aware sa client credentialsLead Architect that could manage architect - capacity of architect is kulangTODO: Ask Justin KT for Devs from SMEs |


### 32.13 Tagging of Advance Work

---

:note:atlassian-note#DEEBFF##### Advance Work is defined as development work completed in one sprint, with testing and release scheduled for the following or a later sprint.
Below is the standard process on tagging advanced works.
Once the ticket has been identified as advance work, add an advance work label on the ticket and update the ticket type to "Advance Work"
Below are the list of label format used for each ART/Team:
| ART/Team | Format | Remarks | 
| --- | --- | --- | 
| HR ART- Astral
- Heimdall
- Nebula
- Nova | [team].Q224.[Sprint#]_AdvworkSample:- Astral.Q224.S6_AdvWork
- Heimdall.Q224.S7_AdvWork
- Nebula.Q224.S8_AdvWork
- Nova.Q224.S9_AdvWork | Ticket type is changed to "For Release" once it is ready for testing and release in the following sprint.
| PAYROLL ART | Tickettype = "Advance Work" | ECO ART

### 32.14 HR Build Master Guide

---

noteThis document is based from BuildMaster Guide


##### Roles of a BuildMaster
Build Master (BM) - Main point person for every environment
- Updates the build version of the HR Application (HRIS Single App\HRIS\Properties\AssemblyInfo.cs)

- Release the latest branch to test sites. Default hours are 1:00 PM and 7:00 PM.

- Main contact person if needed support for anything.

- Updates database for all test site (how to link)

- Consolidated all scripts for all teams and create a pull request to the DBA repository.

- Merges develop branch to master after the successful release.

- When you are the next BM you are also the current Post Release BM

- For next BM you should tap devops team for pipeline version update after RC creation.

- Gives update in morning meetings


##### Pre-requsites
- Should be included in all p1 channel

- Should have access in all production app insight

- Should have access in TEST, SANDBOX, PROD VM

- Should have personal db access in TEST (multi db included) DB

- BM DB Update for test environment


##### Things to lookout for
PR should look like this
Announcement should be


### 32.15 Delivery Manager Forecasting & Anticipation Guide

---

Welcome to this training guide. The goal is to help you, as a Delivery Manager, strengthen your ability to
plan ahead, anticipate risks, manage delivery proactively, and make better forecasts.
most critical differentiators between reactive delivery management and strong, stable leadership.

#### The Mindset Shift
Old Mindset: - "I manage what happens inside the sprint."
New Mindset: - "I manage the entire delivery system, from backlog to release, always looking several steps ahead."

##### The Core Skills You Need:
Forecasting and scenario planning: Being able to estimate and adjust based on data.
Early risk detection: Spot issues while they are still small.
Capacity modeling: Balancing scope with real team availability.
Option thinking: Finding alternate paths when blockers happen.
Data-driven decisions: Using velocity, trends, and signals to guide planning.

##### Your Habits to Practice:
Always look 2-3 sprints ahead.
Treat any unrefined work as a risk.
Build buffers into your plans.
Raise risks early, before they grow.
Adjust constantly as new data comes in.

#### Situational Coaching Questions You Can

##### Practice
In each delivery scenario, you can start asking yourself these challenge questions to train your anticipatory thinking:

##### PI Planning (Capacity Issues)
What parts of this work can be moved to later?
Can we deliver a smaller version that still adds value?
Which resource is the constraint? Can we rebalance work?
Are any dependencies at risk?
What lower-priority work can we defer?
Is any scope nice-to-have and removable?

##### Sprint Planning (Overcommitment Risks)
How stable is our past velocity?
What surprises might come up this sprint?
Are we leaving enough room for unplanned bugs/support?
What if one story takes longer than expected?
Which stories carry the most unknowns?

##### Mid-Sprint (Late Blockers Appear)
When did we first know about this blocker?
Could we have identified it earlier?
Can we continue with other work in parallel?
Can we escalate or fast-track the dependency?
What is our fallback plan if this gets worse?

##### Grooming (Poorly Defined Stories)
What unknowns remain for this story?
Is this fully ready to be committed into the sprint?
Can we refine this more before commitment?
Should we delay this work until ready?
How confident are we in sizing it accurately?

##### Dependencies (Blocked by Other Teams)
Have we aligned on integration points and timelines?
What if the other team slips?
Can we start any parallel work while waiting?
Can we align earlier to reduce risk?
Should we escalate this dependency risk now?

##### Retros (Recurring Issues)
What types of unplanned work keep happening?
Can we better predict these unplanned work items?
Are our buffers sufficient?
Are upstream quality issues causing this?
How can we surface these issues earlier next time?

#### Weekly Forecasting Habit
You should install this as a weekly rhythm:
Every Monday or Weekly alignments:
1. Review the committed scope for the current sprint.
2. Check the team's velocity trend (average of last 3 sprints).
3. Compare scope vs velocity to catch overcommitment.
4. Look ahead 2-3 sprints
â€” is the backlog refined and ready?
5. List any new or growing risks:
Unrefined work
Dependencies
Resource conflicts
Spikes or unknowns
6. Assign a forecast signal:
Green (safe)
Yellow (watch)
Red (at risk)
7. Log all assumptions for transparency.

#### Live Coaching Prompts (You Can Self-Ask or Use in Teams)
Sprint Planning: - "What would make us miss this sprint?" - "Where is our biggest uncertainty?"
Grooming: - "What's the confidence level for this story?" - "What unknowns remain here?"
Daily Standup: - "What risks are emerging today?"
1:1 or Self-Reflection: - "What risks do I see for 2 sprints from now?" - "What blockers might emerge next?"
Retro: - "When could we have spotted this earlier?" - "How do we change our process to catch it sooner?"

#### Key Metrics You Should Monitor
% of stories refined 1 sprint ahead
Number of new blockers each sprint
Number of dependencies surfaced before sprint start
Average time tickets stay unassigned
Rollover rate (how many stories move between sprints)
Velocity stability (how much your velocity varies)
Forecast vs actual delivery variance

#### Standard Practices To Build Your Habits
Always maintain a rolling 4-sprint plan (PI Plan)
Conduct a weekly forecasting review.
Keep an updated risk log.
Always plan buffers (10-15% capacity for unplanned work).
Regularly check cross-team dependencies.

#### How To Maintain a Rolling 4-Sprint Plan
The Goal: You should always have visibility of upcoming work across 4 sprints.

###### Step 1: Build Initial 4-Sprint Draft (During PI or Quarterly Planning)
Fill upcoming 4 sprints with prioritized work.
Include business priorities, feature commitments, and delivery milestones.
Identify dependencies early.

###### Step 2: Weekly Update (Every Monday)
Review current sprint progress.
Check backlog refinement for upcoming sprints.
Flag any unrefined stories or dependencies.
Update scope estimates based on new data.

###### Step 3: Capacity Check
Review team capacity per sprint.
Adjust for leaves, holidays, or other impacts.
Ensure work fits available capacity.

###### Step 4: Risk Register Update
Log new risks as they arise.
Mark risks as mitigated, active, or closed.
Use risk trends for planning adjustments.

###### Step 5: Share With Stakeholders

###### Regularly update leadership and cross-teams.
Use the plan as the source of truth in planning conversations.

###### Key Principle:
The plan always rolls forward. As each sprint finishes, shift the window forward and keep
updating the next 4 sprints.

#### Summary Reminder:
Forecasting is not about perfection. It's about constantly improving visibility and managing risks before
they happen. The more you practice looking ahead, scenario planning, and risk identification, the stronger
you will become as a Delivery Manager.
End of Training Guide
