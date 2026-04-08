## 26. Jira and Ticket Management

### 26.1 Engineering Ticket Management

---

61truedefaultlisttrueThis document outlines the processes and best practices for managing Jira tickets within our product team.

### 26.2 Product Team Jira Boards
| ART | Product Team | Jira Board | 
| --- | --- | --- | 
| Ecosystem | Athena | https://sprouthq.atlassian.net/jira/software/c/projects/SE/boards/283/backlog | 
| Hermes | https://sprouthq.atlassian.net/jira/software/c/projects/SE/boards/323/backlog | 
| Zeus | https://sprouthq.atlassian.net/jira/software/c/projects/SE/boards/282/backlog | 
| FinTech | Liberica | https://sprouthq.atlassian.net/jira/software/c/projects/FT/boards/275/backlog | 
| Robusta | https://sprouthq.atlassian.net/jira/software/c/projects/FT/boards/274/backlog | 
| Human Resources | Nebula | https://sprouthq.atlassian.net/jira/software/c/projects/SHR/boards/278/backlog | 
| Nova | https://sprouthq.atlassian.net/jira/software/c/projects/SHR/boards/272/backlog | 
| Quasar | https://sprouthq.atlassian.net/jira/software/c/projects/SHR/boards/277/backlog | 
| Payroll | Grand Cross | https://sprouthq.atlassian.net/jira/software/c/projects/PR/boards/271/backlog | 
| Meliodas | https://sprouthq.atlassian.net/jira/software/c/projects/PR/boards/273/backlog | 
| Sprout AI Labs | Jarvis | https://sprouthq.atlassian.net/jira/software/c/projects/SAIL/boards/287/backlog | 
| Ultron | https://sprouthq.atlassian.net/jira/software/c/projects/SAIL/boards/288/backlog | 
| Sidekick | https://sprouthq.atlassian.net/jira/software/c/projects/SDK/boards/355 | 
|  | Support Engineering | https://sprouthq.atlassian.net/jira/software/c/projects/EAB/boards/262/backlog | 

### 26.3 Roles and Responsibilities
- Product Manager (PM): Creates and prioritizes the backlog, writes user stories, and accepts completed stories.

- Delivery Manager (DM): Ensures the jira ticket management process runs smoothly.

- Development Team: Picks up tasks from the sprint backlog, updates the status of jira tickets, and provides estimates and feedback.

JIRA Ticket Management Process is a Shared Responsibility
Please remember to keep your JIRA tickets up to date. This includes:
- Updating statuses regularly.

- Adding relevant comments or details.

- Resolving tickets when tasks are complete.

Staying on top of your tickets helps ensure transparency and smooth collaboration across the team.

### 26.4 Jira Ticket Lifecycle

#### Ticket Types
- Epic: Large body of work that can be broken down into a number of smaller tasks (stories, bugs, tasks).

- Story: A user story or a feature.

- Task: A unit of work necessary for project completion.

- Bug: A production problem or error that needs fixing.

- Sub-task: Smaller tasks that are part of a story, task, or bug.

- Defect: Problems found during testing or development.


#### Ticket Creation or Refinement
Create a ticket:
- Navigate to the Jira board.

- Click on "Create" and select the appropriate ticket type.

1. Provide required information: By using below as reference, fill up the mandatory fields depending on ticket type.

:green_circle:1f7e2🟢#F4F5F7### Story
| Fields | Expected Output | Field Type | 
| --- | --- | --- | 
| Team | Use to indicate specific product sub team working on the ticket. | Dropdown | 
| Sprint | Applicable for Scrum and Kanban teams.Note: Kanban teams will use scrum boards to utilize this. | Dropdown | 
| Labels | Required labels per ticket. Refer here. | Text | 
| Problem | Clear documentation of problem or request. | Text | 
| Expected Solution | Technical details of the expected solution of a problem or request. | Text | 
| User Acceptance Criteria | List of expected result / behavior.Standard Format: As a [type of user], I want [a goal or need] so that [a benefit or reason]. | Text | 
| Features in / out (Scope) | Features In (Scope): These are functionalities or tasks that have been agreed upon and prioritized for inclusion in the ticket.Features Out (Scope)... | Text | 
| Attachments | Available screenshots, recordings, or other reference document. [File Attachments] | Attachment | 
| Linked Issues | Available related tickets. This can be any available support, defect, platform ops ticket, etc. | URL | 
| Assignee | Member responsible for the accomplishment of the ticket. | Dropdown | 
| Parent | Epic Link | URL | 
| Story Points | Team estimate of complexity or effort in order to accomplish work based on the specified User Acceptance Criteria. Refer here. | Number | 
| Fix Version | Indicates the specific release or version in which the issue or feature is expected to be completed and delivered.Format: <2 letter abbreviation of...
ex. PR [WEB] 1.1.1, HR [API] 1.1.1, HR [MBE] 1.1.1Format Guideline:HR [API] 1.1.1, HR [MFE] 1.1.1, HR [MBE] 1.1.1PR [API] 1.1.1, PR [WEB] 1.1.1FIN-RW [WFE] 1.1.1, FIN-RW [WBE] 1.1.1, FIN-RW [MFE] 1.1.1FIN-RC [WFE] 1.1.1, FIN-RC [WBE] 1.1.1, FIN-RC [MFE] 1.1.1ECO [API] 1.1.1, ECO [FE] 1.1.1IDP 1.1.0API OPS 1.1.0- For proper version number format refer to Sprint Patch Versioning for Azure DevOps Releases
- For Fix Version description format, follow below standard.
ex. [2024Q4PI1] Sprint 18 Production Deployment
[2024Q4PI1] Sprint 18 Patch Deployment | Dropdown |
| Ticket Type | Advance Work / Unplanned Work | Dropdown | 
| Priority | Ticket priority (P1, P2, P3, P4) | Dropdown | 
| DPA & Security Check | - Security quality gate description
- Risks and other ISO-related matter that should be accounted for | Text |
:red_circle:1f534🔴#F4F5F7### Bug
| Fields | Expected Output | Field Type | 
| --- | --- | --- | 
| Team | Use to indicate specific product sub team working on the ticket. | Dropdown | 
| Sprint | Applicable for Scrum and Kanban teams.Note: Kanban teams will use scrum boards to utilize this. | Dropdown | 
| Labels | Required labels per ticket. Refer here. | Text | 
| Problem | Clear documentation of problem or request. | Text | 
| Expected Solution | Technical details of the expected solution of a problem or request. | Text | 
| User Acceptance Criteria | List of expected result / behavior.Standard Format: As a [type of user], I want [a goal or need] so that [a benefit or reason]. | Text | 
| Features in / out (Scope) | Features In (Scope): These are functionalities or tasks that have been agreed upon and prioritized for inclusion in the ticket.Features Out (Scope)... | Text | 
| Steps to Recreate | List of steps to replicate the issue. | Text | 
| Attachments | Available screenshots, recordings, or other reference document. [File Attachments] | Attachment | 
| Linked Issues | Available related tickets. This can be any available support, defect, platform ops ticket, etc. | URL | 
| Assignee | Member responsible for the accomplishment of the ticket. | Dropdown | 
| Parent | Epic Link | URL | 
| Story Points | Team estimate of complexity or effort in order to accomplish work based on the specified User Acceptance Criteria. Refer here. | Number | 
| Fix Version | Indicates the specific release or version in which the issue or feature is expected to be completed and delivered.Format: <2 letter abbreviation of...
ex. PR [WEB] 1.1.1, HR [API] 1.1.1, HR [MBE] 1.1.1Format Guideline:HR [API] 1.1.1, HR [MFE] 1.1.1, HR [MBE] 1.1.1PR [API] 1.1.1, PR [WEB] 1.1.1FIN-RW [WFE] 1.1.1, FIN-RW [WBE] 1.1.1, FIN-RW [MFE] 1.1.1FIN-RC [WFE] 1.1.1, FIN-RC [WBE] 1.1.1, FIN-RC [MFE] 1.1.1ECO [WBE] 1.1.1, ECO [WFE] 1.1.1- For proper version number format refer to Sprint Patch Versioning for Azure DevOps Releases
- For Fix Version description format, follow below standard.
ex. [2024Q4PI1] Sprint 18 Production Deployment
[2024Q4PI1] Sprint 18 Patch Deployment | Dropdown |
| Ticket Type | Advance Work / Unplanned Work | Dropdown | 
| Priority | Ticket priority (P1, P2, P3, P4) | Dropdown | 
| DPA & Security Check | - Security quality gate description
- Risks and other ISO-related matter that should be accounted for | Text |
:orange_circle:1f7e0🟠#F4F5F7### Defect
| Fields | Expected Output | 
| --- | --- | 
| Problem | Clear documentation of problem or request. | 
| Steps to recreate | List of steps to replicate the issue. | 
| Expected Solution | Technical details of a user story | 
| Attachments | [Attachments] | 
| Parent Ticket | Parent Story or Bug ticket where defect orginated from. | 
| Developer of Parent Ticket | Developer in charge of providing fix for the defect. | 
| Assignee | Member responsible for the accomplishment of the ticket. | 
| Severity | critical, etc. | 
| Reason for Defect (RCA) | Helps understand why a defect occurred and identifies gaps in development processes | 
| Defect Category | Helps segregate defects into categories relevant to the platform for better trend analysis and focused resolutions | 

#### Ticket Labeling
To facilitate easy filtering of tickets for review and reporting purposes, the following labels should be applied in accordance with the provided guidelines.
| Label | Expected Output | Field Type | 
| --- | --- | --- | 
| Dependency | Use to tag dependency tickets requested by external product teams or ART.Format: <year><quarter><pi>-Dependencyex. 2024Q1PI1-Dependency | Label | 
| Keycloak | Use to tag keycloak related tickets.Format: "keycloak" | Label | 
| OlympusStarterOlympusEnterprise | Ticket Management: Project Olympus | Label | 

#### Ticket Naming Format
To simplify the identification and understanding of tickets created or added to the backlog, a standardized naming format should be adhered to.
| Ticket Type | Format | 
| --- | --- | 
| Stories, Bug, Task | <Module Impacted> | <Summary of Ticket>Example:
User Authentication | Enable Two-Factor Authentication for Enhanced Security |
| Sub-task | Developer Subtask: Development [BE], Development [FE], Peer ReviewQA Subtask: Testing, Test Case CreationUI/UX Subtask: DQA | 
| Defect | <TeamName> | <SprintName> | <Module Impacted> - <Summary of Issues> | 

#### Ticket Workflow
:green_circle:1f7e2🟢#F4F5F7### Story, Bug, Task
Backlog:
- New tickets are created and added to the backlog.

- The PO prioritizes and refines tickets during backlog grooming sessions.

To Do:
- The team selects tickets for the upcoming sprint based on priority and capacity.

In Progress:
- Developers move tickets from the sprint backlog to "In Progress" when they start working on them.

Ready for QA:
- After development is completed, the ticket is transitioned to "Ready for QA," signifying that it is now prepared for QA testing.

Testing:
- When QA begins the testing process, the ticket is transitioned to "Testing."

- QA perform testing to ensure the functionality works as expected.

Ready for Staging:
- After verifying changes in Test environment, when QA is now ready to start the testing process in the Staging environment, the ticket is then transitioned to "Ready for Staging."

Done:
- After completing all necessary testing, the ticket will meet the team's Definition of Done and be ready for production deployment.

:orange_circle:1f7e0🟠#F4F5F7### Defect
1. New: The ticket is newly created and awaiting triage or assignment.

2. In Progress: The assigned developer has started working on the ticket.

3. Re-Test: The issue is resolved and returned to QA for validation.

4. Re-Open: If the fix does not pass testing, the ticket is reopened for further action.

5. Closed: The issue is resolved, validated by QA, and confirmed as complete.

6. Backlog: The ticket has been reviewed and will be prioritized to future sprints or cycles as agreed with PM.

7. Rejected: The ticket has been reviewed and determined to be invalid, out of scope, or not actionable.


#### Ticket Breakdown
For user stories requiring contributions from multiple developers and testers, the work should be divided into multiple subtasks under the parent user story ticket.
This approach ensures clear task ownership, better tracking of individual contributions, and improved coordination among team members.
Additionally, it makes it easier to estimate progress, allocate resources effectively, and address potential blockers promptly, ultimately leading to a more efficient and organized development process.
Each parent ticket must have at least 1 subtask created under it.

#### Ticket Estimation
Ticket estimation should follow these guidelines:
1. Parent Ticket Estimation: The parent ticket must include an overall story point estimate, reflecting the total effort required to complete the user story.

2. Subtask Estimation: Each subtask must have its own story point estimate, representing the effort required for its specific task.

3. Estimation Formula: The overall story point estimate for the parent ticket is calculated by summing the story point estimates of all its subtasks.

This approach ensures accurate effort estimation, better resource allocation, and improved tracking of work progress.

### 26.5 Managing Jira Tickets in a Sprint or Kanban Cycle

#### Creating Custom Filter
1. Navigate to Filters: Go to Jira and select Filters > View All Filters from the top navigation bar.

2. Create New Filter: Click Create Filter or select Advanced Issue Search.

3. Set Criteria:
Use the basic or advanced search to define your filter criteria (e.g., project, status, assignee).

4. In Basic, select options from the dropdowns.

5. In Advanced, use JQL (Jira Query Language) for more precise filtering.

Sample JQL: project IN ("Sprout Payroll", "Engineering Anxiety Board") AND "Product Team[Dropdown]"="[Payroll] Meliodas" order by created DESC
1. Test the Filter: Review the search results to ensure the filter meets your needs.

2. Save the Filter: Click Save As, enter a name and optional description, then click Save.

The naming of each filter will adhere to the specified format based on its intended use (Board or Workplan).
1. Share the Filter (Optional): Adjust sharing settings to make it private or share it with teams, projects, or groups.

2. Use the Filter: Access it via Filters > Your Filters or embed it in dashboards and boards.


#### Creating a Jira Board
1. Create a custom filter by following steps here.

Filter Name Format: <team name> Scrum Board or <team name> Kanban Board
ex. Meliodas Scrum Board, Meliodas Kanban Board
1. Create board.
Go to Boards: In Jira, select Boards > View All Boards from the top menu.

2. Create a New Board: Click Create Board.

3. Choose Board Type: Select Scrum Board, Kanban Board, or another available type based on your workflow.

Select Data Source:
- Choose to create the board from an existing project or filter.

- Link it to the appropriate project or saved filter.

4. Name the Board: Enter a name and optionally, a description.

Format: <team name> Scrum or <team name> Kanban
ex. Meliodas Scrum, Meliodas Kanban
1. Configure Board (Optional): Customize columns, swimlanes, or quick filters based on your team's needs.
Save and Access: Click Create to finalize and access the new board.


#### Creating a Sprint
Create a sprint:
- Navigate to the Jira board.

- Click on "Create sprint".

1. Provide required information: By using below as reference, update the following information below.

| Fields | Expected Output | 
| --- | --- | 
| Sprint Name | Format: [<year><quarter><pi>] <team name>: <sprint name>ex. [2024Q4PI1] Meliodas: Sprint 1 | 
| Start and End Date | Indicates the scheduled start and target end date of the sprint. | 
| Sprint Goals | Must be assigned to PM to provide a clear goal of the planned sprint.Format: Toâ€¦.Must be aligned to committed or uncommitted objectives iden... | 

#### Creating a Workplan

##### Prerequisites
Before creating a plan in Jira, ensure the following:

###### 1. A Sprint Exists
- A sprint is a predefined period during which a set of work (issues) is completed.
How to create a Sprint


###### 2. A Saved Filter Exists
- A saved filter is a customized Jira search that allows you to reuse specific queries to retrieve issues.
How to create a Saved Filter

- Format: [<year><quarter><pi>] <team name>: <sprint name>
ex. [2024Q4PI1] Meliodas: Sprint 1


##### Creating a Plan in Jira Using a Saved Filter

###### Step 1: Navigate to the Advanced Roadmaps (if using Jira Software Premium or Jira Align)
- In your Jira dashboard, go to Plans in the top navigation menu.

- Select Create Plan from the dropdown.


###### Step 2: Name Your Plan
- Enter a name for your plan in the Plan Name field.
Format: [<year><quarter><pi>] <team name>: <sprint name>
ex. [2024Q4PI1] Meliodas: Sprint 1

Optionally, you can add a description to help team members understand the scope or purpose of this plan.

###### Step 3: Select a Source for Your Plan
- Under Source, choose Saved Filter.

- In the next dropdown, select the saved filter you previously created.


###### Step 4: Configure the Plan
- Issue Sources: Ensure that the correct filter and Jira board are selected.

- Timeline & View: Configure your plan's timeline view (e.g., by sprint, by epic, by assignee).

- Team Settings: Assign team members or roles to the plan as needed.


###### Step 5: Adjust Plan Settings (Optional)
- You can configure additional settings like Teams, Release Dates, and Sprint details to further customize your plan.

- Visibility: Select whether the plan should be visible to everyone in your organization or only certain team members.


###### Step 6: Click Create to Generate Your Plan
- Once you've configured your plan and verified that the saved filter is correct, click Create to generate the plan.


### 26.6 Jira Automation: Log Work Start
For metrics purposes, due to the current limitations in available fields and the use of multiple subfields when using the Jira for Google Sheets extension, we need to implement Jira automation to capture the date and time when development starts for each committed ticket using the Logwork field.
Here are the steps to set this up:
1. Go to Jira > Project Settings > Automation.

2. Click Create Rule.

3. Configure the rule as outlined below.


### 26.7 Jira Automation: Subtasks Creation
To reduce the manual effort involved in creating required subtasks, you can leverage Jira automation.

Here are the steps to set this up:
1. Go to Jira > Project Settings > Automation.

2. Click Create Rule.

3. Configure the rule as outlined below.


### 26.8 Jira Automation: Story Points from Subtasks
To reduce the manual effort involved in updating parent story points,  configure Jira Automation to automatically sum story points from its subtasks as shown below.

Here are the steps to set this up:
1. Go to Jira > Project Settings > Automation.

2. Click Create Rule.

3. Configure the rule as outlined below.


### 26.9 Jira Automation: Update Parent Ticket to Done When All Subtasks are Done
To reduce the manual effort involved in updating parent status,  configure Jira Automation to automatically set its status to Done when all availabble subtasks status are set to Done.

Here are the steps to set this up:
1. Go to Jira > Project Settings > Automation.

2. Click Create Rule.

3. Configure the rule as outlined below.


### 26.10 Jira Automation: Transition Main Issue to In Progress when Subtask is In Progress
To reduce the manual effort involved in updating parent status, automatically transition the main issue (story, task, bug) to In Progress when any of its subtasks is moved to In Progress.

Here are the steps to set this up:
1. Go to Jira > Project Settings > Automation.

2. Click Create Rule.

3. Configure the rule as outlined below.


### 26.11 Ticket Management Integration
1. Engineering Dashboard (Agile and Operational Metrics)

2. Dev Velocity

3. DORA Metrics

4. Support Engineering Metrics

5. Other Engineering Projects
Dependecy Board

6. Keycloak Engineering

7. Engineering Anxiety Board


### 26.12 Best Practices
- Clear and Concise Descriptions: Ensure that all tickets have clear and detailed descriptions to avoid ambiguity.

- Regular Updates: Keep the ticket status updated regularly to reflect the current state of work.

- Acceptance Criteria: Define clear acceptance criteria for stories to ensure they meet the expected requirements.

- Estimation: Provide time or story point estimates for tickets during backlog refinement or sprint planning.

- Linking Issues: Link related tickets (e.g., tasks and sub-tasks, bugs to stories) to maintain traceability.

- Ticket Preparedness: Make sure tickets are readily available prior sprint planning to make sure there will be enough time to prepare a workplan.

- Dependency tickets: Tickets must always be created in the Jira project of the team responsible for fulfilling the requirement.

- Integrations: Please ensure JIRA tickets are accurately updated, as these directly integrate into several reports used for tracking progress, resource planning, and decision-making.


### 30.18 Version History
| Version | Author | Date | 
| --- | --- | --- | 
| v2.0 | Jonabel Villarete | 2025/12/12 | 


### 26.14 JIRA Ticket Management

---

The following labels must be added to each ticket in the team's Product Backlog.
| Label | Use | Issue Type | 
| --- | --- | --- | 
| HR- nova
- nebula
- astral
- heimdall
- ultimates
Payroll- grandcross
- meliodas
Ecosystem- Zeus, Eco-Zeus
- Athena, Eco-Athena
Data- RogueOne
- Padawan
Fintech- liberica
- robusta
Platform Ops- cod
Automation Shared Services- autobots
SAIL- Jarvis
- Ultron | To identify the specific subteam within the ART that will own the ticket.
| sprint or cycle label[Product_Team][Year][Quarter][PI][Cycle/Sprint]ex: Meliodas2024Q3PI1C22 | To identify which sprint or cycle the ticket was worked on. | storybugtaskinvestigation | 
| unplanned | To identify tickets that was included mid sprint or cycle in the backlog. | storybugtaskinvestigation | 
| investigation | To identify investigation support tickets the developers worked on. | taskinvestigation | 
| hotfix | To identify patch deployed tickets. | storybug | 
| Field | Use | Issue Type | 
| --- | --- | --- | 
| Ticket Type > Advance Work | To identify advance work tickets. | storybugtask | 
| Fix Version | To identify tickets for release in production. | storybugtask | 
| Story Points
HR - dev estimate, qa estimate
Fintech - story points, qa estimate | To identify the estimate of the tickets. | storybugtask |


### 26.15 Ticket Management: Keycloak Engineering Project

---

This document aims to serve as a quick guide for managing tickets in the Keycloak Engineering JIRA Project.

##### Jira Project: https://sprouthq.atlassian.net/jira/software/c/projects/KE/boards/256

##### Purpose:
To act as the primary project for managing all SSO-related tickets.


###### Board Type: Kanban
Actual Board:

###### Board Filter:

###### Labels:
| Label | Purpose | 
| --- | --- | 
| keycloak | Will automatically detect and gather all Keycloak engineering-related tickets and display them within the project. | 

###### Swimlane:
| Name | Purpose | 
| --- | --- | 
| HR ART | helps in identifying all tickets on the HR side. | 
| PR ART | helps in identifying all tickets on the Payroll side. | 
| ECOSYSTEM ART | helps in identifying all tickets on the Ecosystem side. | 

###### Workflow:
| Status | Use | 
| --- | --- | 
| Backlog | Initial status of all newly created ticket. | 
| To Do | Once a ticket is committed for work in the cycle, this status will enable it to be displayed on the active Kanban board. | 
| In Progress | Indicates that work on the ticket is already underway. | 
| Done | Completed ticket based on the team's Definition of Done. | 


### 26.16 Ticket Management: Engineering Anxiety Project

---

This document aims to serve as a quick guide for managing tickets in the Keycloak Engineering JIRA Project.

##### Jira Project: https://sprouthq.atlassian.net/jira/software/c/projects/EAB/boards/262/backlog

##### Purpose:
To act as the primary project for managing all support tickets that requires investigation effort from Engineering teams.

###### Available Boards:
| Name | Type | Purpose | 
| --- | --- | --- | 
| EAB Board | Kanban | To filter all tickets related to issue investigations or other requests | 
| EAB Board - Development | Kanban | To filter all tickets identified as bugs or enhancements that may need additional prioritization, refinement, and planning to be completed. | 

###### Actual Board:
EAB Board
EAB Board - Development

###### Board Filter:

###### EAB Board
EAB Board - Development

###### Required Fields:
| Label | Purpose | 
| --- | --- | 
| Issue Type | Specifies the nature of the issue (e.g., Investigation, Bug, Task, Story). | 
| Summary | A brief overview or title of the issue. | 
| Priority Level | Indicates the urgency of the issue (e.g., P1, P2, P3, P4). | 
| Initial Investigation | Notes or findings from the first assessment of the issue. | 
| Affected product | Identifies the product or component impacted by the issue. | 
| Assignee | The team member responsible for addressing the issue. | 

###### Swimlane:

###### Workflow:
| Status | Use | 
| --- | --- | 
| Backlog | Initial status of all newly created ticket. | 
| To Do | Once a ticket is committed for work in the cycle, this status will enable it to be displayed on the active Kanban board. | 
| In Progress | Indicates that work on the ticket is already underway. | 
| Done | Completed ticket based on the team's Definition of Done. | 

##### How to reflect tickets in subteam boards for tracking:
1. Add EAB project in Jira board filter.

1. Depending on your board filter condition, update ticket as needed.


### 26.17 Ticket Management: Autobots Automation Project

---

This document aims to serve as a quick guide for managing tickets in the Autobots Automation JIRA Project.

##### Jira Project: https://sprouthq.atlassian.net/jira/software/c/projects/AA/boards/251

##### Purpose:
This JIRA project serves as the primary platform for managing all tasks and activities of the Autobots team.

###### Board Type: Kanban

###### Actual Board:
(Autobots Board)
(Autobots Requests)
(Autobots Issues)
| Board Name | Purpose | 
| --- | --- | 
| Autobots Board | Jira board where automation tasks assigned to the Autobots team are being managed. | 
| Autobots Requests | Jira board where automation tasks assigned to the Autobots team specifically for Performance testing requests are being managed. | 
| Autobots Issues | Jira board used by the Autobots team to track product-specific issues that require developer intervention. | 

###### Board Filter:
(Autobots Board)
(Autobots Requests)
(Autobots Issues)

###### Swimlane:

###### Required Fields:
| Field | Purpose | 
| --- | --- | 
| Issue Type | Specifies the nature of the issue. Refer to issue type guideline here. | 
| Summary | A brief overview or title of the issue. | 
| Label | Additional field to identify autobots tickets and its purpose. | 
| Assignee | The team member responsible for addressing the issue. | 
| User Acceptance Criteria | Specific, predefined conditions that a product or feature must meet to be accepted by the end user or client. These criteria outline the expected f... | 
| Kanban Cycle | Indicates the specific Kanban cycle in which the ticket was committed. | 
| Test Run Type | Indicates whether the associated requirement was tested manually or through automation. | 
| Test Case Count | Total number of available test cases. | 
| Story Points | Estimated effort required to complete a task or user story. | 
| Unplanned Work | [Yes/No] Tracks all the tasks the team has undertaken following the replenishment meeting. | 
| Affected product | Identifies the product or component impacted by the issue. | 
| API Details | [Performance Testing] Affected endpoints. | 
| Zephyr URL | [Performance Testing] Links to available test cases. | 
| Target Execution Date | [Performance Testing] Target date to perform requested performance testing. | 

###### Required Labels:
| Label | Purpose | 
| --- | --- | 
| autobots | Identifies all Autobots team tickets. This is automatically added by Jira automation upon creation of new tickets. | 
| AutobotsPerf | The team member responsible for addressing the issue. | 

###### Issue Type:
| Issue Type | Use | 
| --- | --- | 
| Automation Items | Autobots automation tasks or performance testing requests. | 
| Tasks | Product specific issue investigation tasks. | 
| Bug | Confirmed bugs for product team prioritization. | 
| Story | Confirmed for enhancements for product team prioritization. | 

###### Workflow:
| Status | Use | 
| --- | --- | 
| Backlog | Initial status of all newly created ticket. | 
| To Do | Once a ticket is committed for work in the cycle, this status will enable it to be displayed on the active Kanban board. | 
| In Progress | Indicates that work on the ticket is already underway. | 
| For PR | Ticket is now ready for PR review. | 
| Done | Completed ticket based on the team's Definition of Done. | 


### 26.18 Ticket Management: Payroll Engineering Project

---

This document aims to serve as a quick guide for managing tickets in the Autobots Automation JIRA Project.

##### Jira Project: https://sprouthq.atlassian.net/jira/software/c/projects/SP/boards/5/backlog

#### Purpose:
This JIRA project serves as the primary platform for managing all tasks and activities of the Payroll Celestial team.

##### Board Type: Scrum, Kanban

##### Actual Boards:
Grand Cross (Scrum)
Grand Cross (Kanban)
Meliodas (Scrum)
Meliodas (Kanban)

###### Board Filter:

###### Required Fields:
| Field | Purpose | 
| --- | --- | 
| Issue Type | Specifies the nature of the issue (e.g., Investigation, Bug, Task, Story). | 
| Summary | A brief overview or title of the issue. | 
| Label | Additional field to identify autobots tickets and its purpose. | 
| Assignee | The team member responsible for addressing the issue. | 
| User Acceptance Criteria | Specific, predefined conditions that a product or feature must meet to be accepted by the end user or client. These criteria outline the expected f... | 
| Problem | To provide clear context and background on the specific problem that needs to be addressed. | 
| Solution / Expected Results | To define the goal or resolution for the problem, helping align expectations for all involved parties. | 
| Computation Matrix / General Formula | Formula or computations. | 
| Story Points | Estimated effort required to complete a task or user story. | 
| API Details | New API or existing endpoint details. | 
| Ticket Type | Identifies if ticket is an advance work. | 
| Fix Version | Identifies all tickets for production release. | 
| Parent | Epic link | 
| Sprint / Kanban Cycle | Identifies which sprint or kanban cycle the ticket was worked in. | 
| QA Story Points | Estimated effort for QA only. | 

###### Required Labels:
| Label | Purpose | 
| --- | --- | 
| meliodas OR grandcross | Identifies tickets per subteam. | 
| sprint or cycle label (ex. Meliodas2024Q1PI1C1, GrandCross2024Q1PI1S1, Camelot2024Q1PI1C1) | To identify which sprint or cycle the ticket was worked on. | 
| unplanned | To identify tickets that was included mid sprint or cycle in the backlog. | 
| investigation | To identify investigation support tickets the developers worked on. | 
| hotfix | To identify patch deployed tickets. | 

###### Swimlanes:

###### Ticket Workflow:
| Status | Use | 
| --- | --- | 
| Backlog | Initial status of all newly created ticket. | 
| To Do | Once a ticket is committed for work in the sprint/cycle. | 
| In Progress | Indicates that development work on the ticket is already underway. | 
| PR Review | Ticket is now ready for PR review. | 
| For Testing | Ticket is ready for QA testing. | 
| Clean Pass | Ticket is now ready to be tested in the Staging environment. | 
| Done | Completed ticket based on the team's Definition of Done. | 


### 26.19 Ticket Management: Project Olympus

---

none## 1. Jira Ticket Types
- Initiative â€“ High-level strategic objective representing major business goals or projects.

- Epic â€“ A large body of work that can be broken down into smaller tasks (stories).

- Story â€“ A specific piece of functionality or feature expressed from an end-user perspective.

- Bug â€“ A defect or issue that needs fixing to restore expected behavior.

- Task â€“ Any work that doesn't fit neatly as a story or bug (e.g., configuration, analysis).


#### 2. Hierarchy of Tickets
The recommended hierarchy ensures alignment from strategic goals down to actionable tasks:
Initiatives â€“ Represent key business objectives or major modules of a project.
Example: In Project Olympus, an initiative could be User Onboarding Module.Epics â€“ Break down an initiative into submodules or major features.
Example: Within User Onboarding Module, there could be epics like Registration Flow or Email Verification.Stories â€“ Decompose each epic into user stories that describe specific functionalities, like
"As a user, I can reset my password."1.

2. Bugs â€“ Can be linked to the relevant story or epic to ensure fixes are traceable.

This hierarchy helps ensure strategic objectives translate into clearly trackable and actionable work items.

#### 3. Standard Ticket Summary Format
A consistent summary (title) format makes tickets easily understood at a glance and aids in searching, reporting, and prioritization.
Recommended format:
[Module/Initiative] - [Epic/Submodule] - [Action/Feature/Issue]Examples:
- Olympus - User Onboarding - Registration Flow Enhancement

- Olympus - Payments - Fix double charge bug

- Olympus - Analytics - Add daily active user metric

Why this is important:
- Clarity â€“ Everyone quickly understands the scope and context.

- Searchability â€“ Easy to find related tickets using keywords.

- Traceability â€“ Immediate linkage back to initiative and epic.


#### 4. Labeling for Reporting and Filtering
To make it easy to filter and report on all Project Olympus tickets, establish a consistent labeling scheme:
Required Labels:
- OlympusStarter â€“ Applied when the ticket is specifically for the Starter version.

- OlympusEnterprise â€“ Applied when the ticket is specifically for the Enterprise version.

This enables powerful filtering and reporting. For example:
- View all Olympus tickets: search labels = Olympus*.

- View only Starter tickets: search labels = olympus AND labels = OlympusStarter.

- View only Enterprise tickets: search labels = olympus AND labels = OlympusEnterprise.

Benefits:
- Easy Reporting â€“ Quickly generate dashboards and progress reports per edition.

- Clear Segmentation â€“ Ensures accurate tracking of work across different product tiers.

- Scalability â€“ Supports future additions (e.g., OlympusPro) without changing existing structure.


### 26.20 Google Calendar Invites Template

---


#### Sprint Planning or Replenishment Meetings
| Section | Format | 
| --- | --- | 
| Event Title | <Subteam>: Sprint Planning - <Sprint Name><Subteam>: Replenishment Meeting - <Cycle Name>Ex. Meliodas: Sprint Planning - Sprint 1 | 
| Event Description | Quarter: <quarter><pi>Sprint Start: <mm/dd/yyyy>Sprint End: <mm/dd/yyyy>Ex.Quarter: Q1PI1
Sprint Start: 01/13/2025
Sprint End: 01/24/2025 |
| Event Host | Engineering Calendar | 

#### Production Deployment or Patch Deployment
| Section | Format | 
| --- | --- | 
| Event Title | <ART Name>: Production Deployment (<Sprint Name>) (<Patch>)Ex.PR Celestial: Production Deployment (Sprint 1)PR Celestial: Production Deployment (Sp... | 
| Event Description | Time: <Target time start of the activity.>
Downtime: <Total affected product downtime duration in minutes of the activity.>
Affected Products: <Specific Sprout products impacted by the changes.>
Affected Clients: <Specific clients impacted by the changes.>Affected Services: <Specific product services included in the activity.Deployment Type: <Preventive Maintenance or Post Release>
Summary: <A brief summary of the improvements or issue resolutions included in the deployment.>
Ex.Time: 10:00 PM
Downtime: 0 minutes
Affected Products: PR API only
Affected Clients: ALLAffected Services: Web Back EndDeployment Type: Preventive Maintenance
Summary:
Provide quick fix for the download issue of 2316 from Sprout HR web and Mobile |
| Event Host | Production Activity Calendar |
