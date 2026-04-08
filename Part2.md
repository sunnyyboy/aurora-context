
# How to Fill up DORA Metrics?

---

 | Dora Metric | Definition | Formula | 
 | --- | --- | --- | 
 | Deployment Frequency (DF) | How many deployments or production changes in a month | - Manual countGo to Current Sprint Schedule
- Manually count the releases dates in the month
- Special cases:For API release and Web release, should be count as 1 if they are connected.
- Platform Ops Deployments are counted as 1, even if they are performed in same time of Product release |
 | Lead Time for Changes | The time between a commit and its deployment | - As approved by Sam, we are using the resolution report generator of JIRAHR
- Payroll
- Analytics (Since they have different Jira Project, get the Average of the 2 values)The Force
- Rouge One
FintechEcosystemFor Infrastructure, Not yet computed, still in talks how to compute SLA for both DBA and Devops |
 | Mean Time to Recovery | The time between a failure is detected and its full recovery. This is not only related to failures but to any interruptions | - Difference of Time Developer Started Coding (TDSC) and Time Issue was released (TIR)
- TIR - TDSC = Mean Time to Recovery
- Sample ticket: SPSB-1743Time Developer Started Coding (TDSC) is October 27, 2023 12:46pm
Time Issue was released (TIR) is October 31, 2023 11:00pm-
Result is 106 hours- Date Time Calculator
Note: If there is more than 1 Patch releases, get the average hours |
 | Change Failure Rate | The rate at which the team's hotfixes or changes lead to failure after code has been deployed. | - Number of Patch Release (NPR) / Deployment frequency (DF)Remember, Deployment frequency is one of the DORA Metric, look at the top of this table
Sample: If HR had 3 releases for the month and they had 1 patch release- (NPR) 1 / (DF) 3
- 33.33% |


# PM x IM Dependency Kanban Board

---

 | Version | Editor | Notes | Date | 
 | --- | --- | --- | --- | 
 | Version 1 | @@user |  | January 22, 2024 | 
Filter used for Kanban Board:
Eng Team Dependencies- issuetype = Story AND labels = PI-Dependency order by created DESC

noteUse case:
1. Dependencies is identified prior or during PI Planning

2. Epic → Stories with dependencies are created

3. Label to be placed on Stories identified that has a dependency with other teams
Label to be used: PI-Dependency

Item with dependency will automatically rendered in Engineering Roadmap Dependencies

Use case:
1. Dependencies is identified prior or during PI Planning

2. Epic → Stories with dependencies are created

3. Label to be placed on Stories identified that has a dependency with other teams
Label to be used: PI-Dependency

Item with dependency will automatically rendered in Engineering Roadmap Dependencies

noteFlow for PM x IM Sync meeting using the Kanban board:
1. Normal flow will as per old PM x IM sync will be used

2. Difference will be that facilitator will use Quick Filters in Jira for the teams to report

3. PMs (IMs, if the PM is not available) to report on a story level regarding the status of the dependency

Flow for PM x IM Sync meeting using the Kanban board:
1. Normal flow will as per old PM x IM sync will be used

2. Difference will be that facilitator will use Quick Filters in Jira for the teams to report

3. PMs (IMs, if the PM is not available) to report on a story level regarding the status of the dependency


# PI Planning Preparation and Logistics

---

17## PI Planning Documents
 | #### PI Planning Main Document | This document is the main document being used during the PI Planning, it contains the consolidated links needed during the activities, PI Objective... | 2023 Q1 PI Planning Main Document | 
 | #### PI Planning Details Document | This document is being discussed during the PI Planning Alignment meeting. It contains the following but not limited to:- PI Planning ScheduleTeam ...
Quarterly manpower | 2023 Q1 PI Planning Details Document |
 | #### PI Planning Preparation Document | This document is being used during the Agile Team Preparation Meeting as reference. It contains the following but not limited to:- Checklist
- Action Items
- Previous PI Planning Main RetrospectiveThis is a copy of the items put in the main Retrospective Trello board in the previous PI Planning.
Preparation Assignment | 2023 Q1 PI Planning Preparation Document |

## PI Planning Presentations
 | #### PI Planning Alignment Meeting Presentation | This presentation is used as a material for the PI Planning Alignment meeting. It contains:- Retrospective Summary of the Previous PI PlanningNo ne...
Manpower SectionPI Planning Details- Discussion about the PI Planning schedule dates
- Discussion about the PI Planning Details DocumentTeam breakouts groups
- Concerns with the setup if any
New processesPresentation of the PI Planning Main DocumentAsk / Requests- If there are any asks and requests from the participants | 2023 Q1 PI Planning Alignment Meeting Presentation |
 | #### PI Planning Opening Presentation | This presentation is used in the Day 1 Opening Presentation of PI Planning. The contents are being discussed in the Opening presentation alignment ...
- This is being handled by the execom members of Product and Engineering (Currently it is the VP of Engineering and the Chief Product Officer)
Architecture Vision and Development Practices- This section discusses the new things in the technical aspect of Product Engineering.
- This is being handled by the Engineering Leads (Currently it is being handled by the Head of QA and one of the Engineering Leads for Software)
Planning Context- This section discusses the following:Division stats from the recent quarter
- PI objectives completion of the recently concluded quarter
- Reminders about PI Planning (SMART, ROAM, etc.)
- PI Planning Schedule and Details
- Upcoming Quarter details
- Other relevant announcement
This is being handled by the Agile team (Currently is is being handled by the Head of Agile) | 2023 Q1 PI Planning Opening Presentation |
 | #### PI Planning Final Activities Presentation | This presentation is being used in the Final Draft Review and Final Activities part of the PI Planning as a guide. It contains:- Schedule and detai...
- If any, congratulations slide for people that got promoted in the recently ended quarter | 2023 Q1 PI Planning Final Activities Presentation |

## Logistics
 | #### Quarterly Manpower | This is the manpower for the upcoming quarter. It is highly recommended to finalize this prior to the PI Planning Alignment meeting (which is norma... | 
 | #### Miro Boards | Miro Boards are being used as the planning boards by the teams.- Team Miro Boards:This is the one being used by each teams in their respective team...
Main Board- This is the one being used in the Final Plan Review where dependency strings are also placed.
You need to have Sprout Product account for you to copy and create board in Miro.
 | #### Event Logistics | For this, the coordination with the food can be done with the Engineering admin (currently Alfia Sansano). For 2023, Budget is already allocated fo...
- PI Planning Prizes
- Innovation Sprint Prize
- Venue (if location is not in the office)
- Others (ex. Screen rental) |
 | #### Calendar Invites | The calendar invites for the PI Planning should be set using the sprintcalendar@sprout.ph account at least a month before the event. Before setting...
- kindly check also as some members are not yet included in the email group (product-engineering@sprout.ph) and might be needed to added manually
Google meet should be added[Qx PI Planning] Team Breakouts- Guest lists:product-engineering@sprout.ph
- kindly check also as some members are not yet included in the email group (product-engineering@sprout.ph) and might be needed to added manually
[Qx PI Planning] Draft Plan Review- Guest lists:product-engineering@sprout.ph
- kindly check also as some members are not yet included in the email group (product-engineering@sprout.ph) and might be needed to added manually
Google meet should be added[Qx PI Planning] Team Retrospective- Guest lists:product-engineering@sprout.ph
- kindly check also as some members are not yet included in the email group (product-engineering@sprout.ph) and might be needed to added manually
[Qx PI Planning] Final Plan Review and Final Activities- Guest lists:product-engineering@sprout.ph
- kindly check also as some members are not yet included in the email group (product-engineering@sprout.ph) and might be needed to added manually
Google meet should be added |
 | #### Email | Save the Date- This is being sent to Product and Engineering Division at least a month before the PI Planning for them to be save the PI Planning d...
- Email Recipientsproduct-engineering@sprout.ph
- cc: product-engineering-leads@sprout.ph
Content template:It is advisable to send the content also in the Product and Engineering chat groupFYI Email to Customer Success Division- This email is being sent to Customer Success Division to set expectations that on the date of the PI Planning, the response of the Product Engineering division will have delays and meetings might be declined.
- Email recipients:ca@sprout.ph
- cs@sprout.ph
- cc: agile@sprout.ph
- cc: product-engineering-leads@sprout.ph
- cc: productmanagers@sprout.ph
Content Template:It is also advisable to send a follow up email days before the PI Planning event- |

## Meetings
 | #### Agile Team Preparation Meeting | This meeting is to kick-off the planning stage for the Agile team in terms of PI Planning. The PI Planning Preparation Document is used as a guide ...
Participants:- Iteration Managers |
 | #### PI Planning Alignment Meeting | This meeting is to align the Product and Engineering team leads that are needed for the PI Planning to run as smooth as possible. This is normally ...
- Product Managers
- Architects
- QA Head
- Design Team Lead |
 | #### Opening Presentation Alignment Meeting | This meeting is to align the presenters in the PI Planning Opening Presentation. This is advisable to be done at least week before the PI Planning ...
- Agile Representative / Presenter
- QA Representative / Presenter
- Developer Representative / Presenter |


# P1 Support Monitoring Board Guide

---

 | Version | Editor | Notes | Date | 
 | --- | --- | --- | --- | 
 | Version 1 | @@user | Initial Draft | March  11, 2024 | 
 | Version 1.1 | @@user | Added Whats Next? and Swimlane details

Added Process Template | March  13, 2024 |
 | Version 1.2 | @@user | Added Reports - Raw Data Extraction
- List of client reported P1s in looker studio | May 22, 2024 |
16falsedefaultlistfalse# P1 Board Jira Summary
This board was created to monitor all incoming, active and outstanding Priority Level 1 Support Tickets (excluded development P1)
- Link: https://sprouthq.atlassian.net/jira/software/c/projects/P1M/boards/240

- Filter: https://sprouthq.atlassian.net/issues/?filter=10924

- Related Projects:

Project List- https://sprouthq.atlassian.net/browse/ETS

- https://sprouthq.atlassian.net/browse/SHSB

- https://sprouthq.atlassian.net/browse/SHB

- https://sprouthq.atlassian.net/browse/SPSB

- https://sprouthq.atlassian.net/browse/MTS

- https://sprouthq.atlassian.net/browse/ITS


# P1 Swimlanes
Details regarding all swimlanes in the board

### New P1 Ticket
This swimlane will show all newly created P1 Ticket.
This swimlane will show all active tickets during the current week.### Monthly Active P1
This swimlane will show all active tickets during the current month.### 2024 Outstanding P1
This swimlane will show all active tickets during the current year.### Outstanding Tickets
This swimlane will show all tickets that have not been closed from the beginning.# Reports

### Raw Data Extraction
Raw data can be found in our [2024] Agile Metrics in the tab Client Reported P1
This is the extraction used to get the raw data for  all of the P1 from all Art Level Support Projects in Jira
= "2024/01/01" ORDER BY createdDate DESC]]>### Sample Extraction

### Client Reported P1s
Data displayed is all of the P1 tickets that has been reported that on that current week.
This report is inside our Engineering Delivery Dashboard# P1 Discussion Process (Draft)

### Support Chat Template for Reporting P1
with little information we have the longer the solution will be provided, with this template we can already have some idea where to investigate
This details can be additionally added in the ticket that will be provided.
- What is the issue?

- How many clients affected (better to have list of the clients)?

- How long has it been happening

- Sample data or user for testing

- Steps taken by to encounter the error / How to replicate the issue

- SSO or Non SSO Clients?

- Affected Apps Mobile and Web?

- Screenshots


### Operation Response Template
- Current Issue: what is the client experiencing

- Findings: what is really happening behind the infra or codes

- Root Cause: what cause the issue - eg. incorrect code, misconfig, azure maintenance, cpu usage

- Current Action by Art Name : eg. Applying Hot fix to Production

- Next Update: (time) Min of 15 minutes and max of 30 minutes

- Status: eg. for client checking, investigation inprogress, hotfix inprogress, Issue Fixed/Done


# Google Chat Integration
Jira Automation Google Chat Rule

# Whats Next?

### Automation
- Integrate to Google Chat (notify IMs/DEVOPS/SECOPS/PM/Archi/&hellip;)
Newly created will inform in Google chat

- comments will be created as a thread response in Google chat or vice versa.

Autocreation of RCA in Confluence / Docs

### Reports
- update / improve current looker studio with the new board in mind

- Add list of client reported P1s in looker studio

- Add additional reports for prediction monitoring
Check days/week in the month that always has P1

- Check which month of the year always has P1

report for cycle times

### Tickets
need support from all board admin to change settings/fields/workflow in some of this action items
- Streamline fields and workflows

- create labels for easier report creation

- add review workflow that includes creation of RCA before moving to done
may not apply because some support tickets does not require RCA


# COD Metrics

---

Sheets
1. COD Planned: Jira Query - is to get all Assigned COD by all the members or Get all Assignee with COD members.

Ticket Data: Created an app script automation, to fill this sheet.
https://script.google.com/u/0/home/projects/1ywS0b-NpqqNsk3d0PXFOw1frqZHYA3-dCXGdeTdh53SyFKTeTGf1NTy8/edit 2.

3. Weekly Summary: Data for summary reports


# Introduction to Software Practices

---


### Introduction to Sprout Engineering
Welcome to the Sprout Engineering guidebook. This document aims to provide a comprehensive overview of our engineering practices and methodologies, which include SAFe, Scrum, Kanban, and DevOps.

#### Overview
At Sprout Engineering, we strive for excellence in software development through the integration of various industry-leading frameworks.
1. SAFe (Scaled Agile Framework)

2. Scrum

3. Kanban

4. DevOps


### SAFe (Scaled Agile Framework)
Definition: SAFe is a knowledge base of proven, integrated principles and practices for Lean, Agile, and DevOps.
Key Components:
- Lean-Agile Principles: Fundamental principles that guide Lean and Agile transformations.

- Agile Release Trains (ARTs): Teams of teams that deliver value in increments.

- Program Increment (PI) Planning: Regular planning events that align teams and stakeholders.

Benefits:
- Aligns complex organizations towards common goals.

- Enhances collaboration and reduces silos.

- Facilitates continuous delivery and improvement.


### Scrum
Definition: Scrum is an Agile framework for developing, delivering, and sustaining complex products through iterative and incremental practices.
Key Components:
- Roles: Product Owner, Scrum Master, Development Team.

- Artifacts: Product Backlog, Sprint Backlog, Increment.

- Events: Sprint Planning, Daily Scrum, Sprint Review, Sprint Retrospective.

Benefits:
- Provides clear structure and roles.

- Encourages regular inspection and adaptation.

- Promotes a focus on delivering value incrementally.


### Kanban
Definition: Kanban is a visual workflow management method for defining, managing, and improving services that deliver knowledge work.
Key Components:
- Visual Workflow: Using boards and cards to represent tasks and their status.

- Work In Progress (WIP) Limits: Restricting the number of tasks in progress to prevent overload.

- Continuous Delivery: Releasing small, incremental changes regularly.

Benefits:
- Improves process visibility.

- Reduces bottlenecks and increases flow efficiency.

- Adapts easily to changing priorities.


### DevOps
Definition: DevOps is a set of practices that combines software development (Dev) and IT operations (Ops) aimed at shortening the development life cycle and providing continuous delivery with high software quality.
Key Components:
- Continuous Integration (CI): Regularly merging code changes into a central repository.

- Continuous Deployment (CD): Automating the release of code to production.

- Monitoring and Logging: Continuously tracking system performance and behavior.

Benefits:
- Enhances collaboration between development and operations.

- Increases deployment frequency and reliability.

- Improves recovery times and reduces failure rates.


### Integrated Approach
By integrating SAFe, Scrum, Kanban, and DevOps, we create a cohesive system that maximizes the strengths of each framework.
1. SAFe provides the overarching structure for scaling Agile practices across the organization.

2. Scrum teams operate within the SAFe framework to manage work in iterative sprints.

3. Kanban boards are used to visualize workflows and manage tasks, especially in operations and support teams.

4. DevOps practices ensure continuous integration, deployment, and monitoring, bridging the gap between development and operations.


### Workflow Diagram
Below is a diagram illustrating how these frameworks integrate within Sprout Engineering:

### Conclusion
Adopting and integrating SAFe, Scrum, Kanban, and DevOps frameworks enables Sprout Engineering to deliver high-quality software efficiently and effectively.
We encourage all team members to familiarize themselves with these frameworks and actively participate in refining our processes.
This guide serves as an introduction to our engineering practices.
test on updates based on version


# The Sprout Ecosystem of Products Architecture

---


### Introduction to Sprout Engineering: Current System Architecture
Welcome to the Sprout Engineering guidebook. This section provides an in-depth overview of our current system architecture, illustrating how various components and services interact within our ecosystem.

### Overview of the System Architecture
The diagram provides a comprehensive view of Sprout&rsquo;s system architecture as of 02/28/2020.

### Key Components and Their Interactions

#### 1. Payroll App
- Technology: ASP .Net Web Forms (Net Framework 4.5)

- Function: Processes payroll data, adjusts loan-related data, and communicates with the Payroll Service Bus.

- Database Interaction:
Reads from and writes to the Payroll SQL database.

- Pushes adjustments related to loans to the Payroll Service Bus.


#### 2. Payroll Service Bus
- Function: Handles messages related to payroll adjustments, facilitating communication between the Payroll App and other services.


#### 3. Payroll Web API
- Technology: .Net Core 2.0

- Function: Provides endpoints for accessing pay slips, bank details, and other payroll-related data.


#### 4. HR App
- Technology: ASP .Net Web Forms (Net Framework 4.5)

- Function: Manages HR-related functionalities, integrates with the Insight system, and handles employee sync operations.

- Database Interaction:
Reads from and writes to the HR SQL database.

- Communicates with the HR Replica for read-only operations needed by Insight.


#### 5. HR/Mobile Web API
- Technology: .Net Core 2.0

- Function: Provides endpoints for employee login/logout and retrieving employee data.

- Interaction: Used by the HR Mobile App for clock in/out functionalities.


#### 6. HR Mobile App
- Technology: Xamarin Forms

- Function: Mobile interface for HR functionalities like clocking in and out.


#### 7. Auth Web API
- Technology: .Net Core 2.2

- Function: Generates JWT tokens for accessing various APIs (HR, Loans, Payroll).


#### 8. Recruit App and API
- Technology: ReactJS SPA running on ASP .Net MVC (Net Framework 4.6)

- Function: Manages recruitment functionalities.

- API Technology: .Net Core 1.0

- Function: Provides endpoints for recruitment-related data.


#### 9. Loans UI and API
- UI Technology: ReactJS SPA

- API Technology: .Net Core 2.2

- Function: Manages loan eligibility, existing loans, and loan applications.

- Interaction: Integrated within the HR dashboard.


#### 10. Insight
- Function: Generates attendance reports and other insights by integrating data from various sources.


#### 11. Admin Tool
- Technology: React SPA front end running on .Net Core 3.0 MVC

- Function: Administrative interface for managing various backend operations.


### Detailed Interactions and Data Flow
Data Flow Directions:
- HTTP (Solid Lines): Standard HTTP communication between services.

- Database Read/Write (Dashed Lines): Interactions where services read from or write to databases.

- Service Bus Push (Dotted Lines): Messages pushed to the service bus.

- Service Bus Subscribe (Dotted and Dashed Lines): Services subscribing to the service bus for specific messages.


#### Payroll Service Bus Interaction
- Payroll App pushes loan adjustment messages to the Payroll Service Bus, ensuring that any payroll-related changes are communicated to the Loans API.


#### Employee Data Management
- HR App integrates with the HR/Mobile Web API for managing employee data, which is crucial for functionalities like clock in/out in the HR Mobile App.

- Auth Web API handles authentication, ensuring secure access to the HR, Loans, and Payroll APIs.


#### Recruitment and Loans Management
- The Recruit App and Loans UI are integrated within the HR dashboard, providing seamless access to recruitment and loan management functionalities.

- The Recruit API and Loans API handle backend operations for these services, ensuring data consistency and integrity.


#### Insight and Reporting
- Insight utilizes data from the HR App and other sources to generate comprehensive reports, aiding in decision-making and strategic planning.


### Conclusion
This architecture overview illustrates how Sprout Engineering&rsquo;s various components work together to provide a robust and scalable system.
Diagram Reference
This visual representation complements the detailed breakdown, offering a clear and concise view of our system architecture.
This knowledge page serves as an introduction to our current system architecture, fostering a shared understanding among team members and ensuring alignment with our engineering practices.


# Agile Workflow in Sprout Engineering -

---


# Agile Manifesto

---

The Agile Manifesto is a foundational document for the Agile software development movement.

### The Agile Manifesto

#### Values
The Agile Manifesto emphasizes four core values:
Individuals and Interactions over Processes and Tools
- Focus on the importance of people and their interactions, rather than relying too heavily on processes and tools.

Working Software over Comprehensive Documentation
- Prioritize delivering functional software that provides value to the customer.

Customer Collaboration over Contract Negotiation
- Foster a cooperative relationship with customers, engaging them throughout the development process to ensure the product meets their needs.

Responding to Change over Following a Plan
- Embrace change and adapt to new information or shifting requirements, rather than rigidly adhering to a predefined plan.


#### Principles
The Agile Manifesto is supported by twelve principles that provide further guidance on how to apply these values:
Customer Satisfaction through Early and Continuous Delivery of Valuable Software
- Deliver working software frequently, with a preference for shorter timescales.

Welcome Changing Requirements, Even Late in Development
- Agile processes harness change for the customer's competitive advantage.

Deliver Working Software Frequently
- Deliver functional software frequently, ranging from a couple of weeks to a couple of months, with a preference for shorter timescales.

Business People and Developers Must Work Together Daily throughout the Project
- Close, daily cooperation between business stakeholders and developers ensures alignment and better decision-making.

Build Projects around Motivated Individuals
- Give them the environment and support they need, and trust them to get the job done.

Face-to-Face Conversation Is the Most Efficient and Effective Method of Conveying Information
- Communication is more effective when team members interact in person.

Working Software Is the Primary Measure of Progress
- Progress is measured by the amount of working software delivered.

Agile Processes Promote Sustainable Development
- Teams should be able to maintain a constant pace indefinitely, avoiding burnout and ensuring long-term productivity.

Continuous Attention to Technical Excellence and Good Design Enhances Agility
- Focus on technical excellence and good design to maintain flexibility and responsiveness.

Simplicity&mdash;the Art of Maximizing the Amount of Work Not Done&mdash;is Essential
- Focus on simplicity and eliminating unnecessary work to maximize efficiency.

The Best Architectures, Requirements, and Designs Emerge from Self-Organizing Teams
- Empower teams to organize themselves and make decisions about how to best achieve their goals.

At Regular Intervals, the Team Reflects on How to Become More Effective, Then Tunes and Adjusts Its Behavior Accordingly
- Teams should regularly reflect on their performance and make adjustments to improve their processes and outcomes.


### Conclusion
The Agile Manifesto provides a philosophical foundation for agile methodologies, promoting values and principles that prioritize customer satisfaction, collaboration, flexibility, and continuous improvement.


# Scrum Team -

---

In Scaled Agile, a Scrum Team operates within the broader context of an Agile Release Train (ART).

### Scrum Team in Scaled Agile

#### Team Structure
A typical Scrum Team in Scaled Agile is composed of:
- Product Owner (PO): Responsible for defining stories and prioritizing the team backlog to streamline the execution of program priorities while maintaining the conceptual and technical integrity of the features or components.

- Scrum Master: Facilitates the Scrum process, helps the team remove impediments, ensures that Agile practices are followed, and supports continuous improvement.

- Development Team Members: A cross-functional group of professionals who work together to deliver increments of value.


#### Key Roles and Responsibilities
- Product Owner (PO):
Prioritizes the team backlog.

- Defines user stories and acceptance criteria.

- Collaborates with other POs to manage dependencies.

- Represents the customer&rsquo;s interests.

Scrum Master:
- Facilitates Scrum ceremonies (Sprint Planning, Daily Stand-up, Sprint Review, and Sprint Retrospective).

- Coaches the team on Agile principles and practices.

- Helps remove impediments to the team&rsquo;s progress.

- Ensures team adherence to Agile processes and principles.

Development Team:
- Collaborates to deliver potentially shippable increments of product at the end of each Sprint.

- Participates in planning, estimation, and execution of work.

- Maintains high standards of technical excellence.

Scrum Teams in Scaled Agile operate similarly to traditional Scrum teams but are integrated into a larger structure to manage and deliver complex, large-scale projects.


# Manpower Movement Process

---

This document serves as a guide for managing manpower transitions between various teams or ARTs.

## Expectation
For each manpower transition between teams or ARTs, the Immediate Supervisor is responsible for determining which personnel should be assigned to which team and scheduling their onboarding.

## Different Types of Movement
1. Newly Onboarding Resource:  A newly hired employee will be joining the current product engineering team.

2. Existing Resource: A current team member from the product engineering team will be transferring to another team as an additional resource.


## RACI for Manpower Movement
- Responsible (R): The person who performs the task or ensures it gets done.

- Accountable (A): The person who is ultimately accountable for the correct and thorough completion of the task.

- Consulted (C): The person(s) who provides input or expertise.

- Informed (I): The person(s) who needs to be kept updated on progress or decisions.

 |  | Immediate Supervisor | Product Manager | Iteration Manager | Product Team | 
 | --- | --- | --- | --- | --- | 
 | Identify personnel to be moved or onboarded | R | I | I | I | 
 | Determine the timing of the transition | R | I | I | I | 
 | Communicate transition details to team members | A | I | R | I | 
 | Update team structure and roles | A | I | RA | I | 
 | Facilitate onboarding process | I | I | R | I | 
 | Assign new tasks or responsibilities | I | R | A | I | 
 | Monitor integration and performance | A | I | R | I | 


# Shared Services: Autobots Request Process

---

This step-by-step guide ensures clear communication and efficient handling of testing requests for the Autobots team.

# Steps for Submitting and Managing Testing Requests
Create a JIRA Ticket
- Submit your testing request by creating a JIRA ticket here.

- For detailed instructions on how to properly create ticket requests, refer to the Ticket Management documentation.

Forward JIRA Ticket for Prioritization
- The requestor&rsquo;s assigned IM must forward the ticket request to the Autobots IM.

- The Autobots IM will review the ticket to ensure all required details (as outlined in the Ticket Management Documentation) are provided.

Assess and Prioritize the Request
- If the ticket meets the Definition of Ready, the Autobots team, under the guidance of the Technical PM, will refine the request and assess the effort required to complete the work.

- If the team&rsquo;s capacity cannot accommodate the request, it will remain in the backlog and be reassessed during the next Kanban cycle.

Urgency and Priority Negotiation
- If the requestor&rsquo;s product team considers their request more urgent than others, they can initiate a negotiation.

- The Product Team's QA Lead will help guide the teams in determining priorities.

- The final decision will be communicated to the Autobots IM/Tech PM.


# Shared Services: Autobots Product Issue Management

---

This step-by-step guide ensures clear communication and efficient handling of product issues by the Autobots team.

# Steps for Managing Product Issues (Investigation)
Create an Investigation JIRA Ticket
- If the Autobots team identifies an issue with any supported product (e.g., HR, Payroll, Ecosystem), they must create an investigation ticket.

- Refer to the Ticket Management Documentation for detailed instructions on creating issue tickets.

Assign the Investigation Ticket to the IM Team
- The affected product team&rsquo;s Iteration Manager (IM) should triage the ticket based on its severity level (P1, P2, P3, P4).

- After triaging, the IM must assign the ticket to the appropriate development support team for further investigation.

Developer Investigation and Root Cause Analysis
- The assigned developer must analyze the issue and provide the following details:
Root Cause: What is causing the issue?

- Issue Categorization: Is it:
A confirmed bug?

- Functioning as designed but needs enhancement?

- Functioning as designed with no enhancement needed?

1. Proposed Solution: What is the recommended fix?

2. Workaround: Is there an alternative solution available in the meantime?

For issues that can be fixed easily, created investigation task ticket can include effort for the actual fixing.
For this scenario, ticket can be re-assigned to Autobots team for re-testing and confirmation of fix.
For documentation purposes, root cause and applied fix will suffice as the investigation result but must be provided before tagging ticket as Done.
Close the Investigation Ticket
- Once the investigation is complete and all required details are provided, the ticket can be marked as Done.


# Steps for Managing Product Issues (Bugs, Enhancements)
Create a Ticket in the Autobots JIRA Board
- For confirmed bugs, create a Bug ticket.

- For confirmed enhancement needs, create a Story ticket.

- Alternatively, clone the existing investigation ticket if applicable.

Assign the Ticket to the Product Team&rsquo;s PM
- Assign the ticket to the Product Manager (PM) of the affected product team for review and prioritization.

Prioritize and Refine Based on Urgency
- The product team should assess the ticket's urgency, prioritize it accordingly, and refine the details as needed.


# 🚦 Team Health Check: Guide & Documentation

---


## 1. Overview & Purpose
The Team Health Check is a self-assessment tool designed to provide a "temperature check" of the squad&rsquo;s environment, processes, and morale.
Why we do this:
- Identify Friction Early: Spot "Red Lights" (blockers) before they impact delivery or cause burnout.

- Empower the Team: It gives every member a voice to shape how the team works.

- Data-Driven Retrospectives: Instead of guessing what to talk about, we use actual team sentiment to drive our improvement actions.

- Psychological Safety: By keeping the survey anonymous, we ensure that everyone feels safe to be 100% honest without fear of judgment.


### 🔒 Privacy Reminder
This survey is anonymous. Individual responses are not tracked.

## 2. When to Use the Survey
Consistency is key to tracking trends. We use this survey in two primary scenarios:
1. Standard Cadence: Every Sprint.

On-Demand (Ad-hoc): The Scrum Master (DM) or any team member can request a health check if:
- There is a significant change in team composition (new members).

- The team has just come off a particularly stressful release or "crunch."

- Morale or velocity seems to be dipping unexpectedly.


## 3. How to Get the Results
Since you are using Google Forms, following these steps will allow you to present the data:
1. Open your Form: Go to your Google Form Link.

2. Click "Responses": At the top of the editor, click the Responses tab.

3. View Summary: Google automatically generates pie charts and bar graphs.

4. Export to Sheets (Optional): Click the green Google Sheets icon to see a timestamped spreadsheet of all answers.


## 4. How to Interpret the Results
During the Retrospective, look at the visual charts and categorize them as follows:
 | Result Visualization | Interpretation | Action Required | 
 | Mostly 🟢 Green | Healthy State. The team is satisfied. | Keep doing what we're doing. Don't spend much time here. | 
 | Mostly 🟡 Yellow | Warning State. There are "cracks in the foundation" or minor frustrations. | Investigate. Ask: "What one thing would move this from Yellow to Green?" | 
 | Any 🔴 Red | Critical State. This is an immediate blocker to team success. | Prioritize. This must be the primary topic of the Retrospective. | 
 | Mixed (Red & Green) | Lack of Alignment. Half the team is happy, half is not. | Facilitate. There may be a hidden conflict or different expectations within the team. | 

## 5. Turning Results into Action
A survey without action is just a "venting session." To make this effective:
- Pick the "Shortest Leg": Don't try to fix 5 things.

- Create a "Sprint Improvement" Ticket: Once the team agrees on a solution, create a ticket in your Jira/ADO backlog.

- Follow Up: In the next health check, look specifically at that category to see if the score improved.


# Backlog Refinement

---

In the Scaled Agile, backlog refinement is a crucial process for ensuring that the team has a clear understanding of upcoming work and is prepared for future iterations.

### Objectives of Backlog Refinement
1. Clarify Requirements: Ensure that user stories, features, and enablers are well understood and have clear acceptance criteria.

2. Estimate Effort: Assign effort estimates to backlog items, often using techniques like Planning Poker.

3. Prioritize: Adjust priorities based on the latest information, business needs, and stakeholder feedback.

4. Identify Dependencies: Recognize and address dependencies between teams and other parts of the organization.

5. Prepare for Iteration Planning: Make sure the team has a ready and prioritized backlog to pull from during iteration planning.


### Key Activities in Backlog Refinement
Review and Update Items:
- User Stories: Ensure stories are well-defined, small enough to be completed within an iteration, and have clear acceptance criteria.

- Features: For Program Increment (PI) planning, ensure features are broken down into smaller stories or tasks.

- Enablers: Address technical enablers, spikes, or any infrastructure work that supports future business features.

Estimation:
- Use relative estimation techniques like Planning Poker to ensure a shared understanding of the effort required.

- Re-estimate items as more information becomes available.

Prioritization:
- Use WSJF (Weighted Shortest Job First) to prioritize features and stories based on their business value, time criticality, and risk reduction/opportunity enablement.

- Continuously adjust priorities based on changing business needs and feedback from stakeholders.

Dependency Identification and Management:
- Identify dependencies early to coordinate with other teams and avoid blockers.

- Use tools like the Program Board to visualize and manage dependencies.

Split Large Items:
- Break down larger items into smaller, more manageable pieces that can be completed within a single iteration.


### Roles Involved
1. Product Owner (PO): Leads the backlog refinement process, ensures clarity of requirements, and prioritizes items based on business value.

2. Scrum Master: Facilitates the backlog refinement sessions, ensures that the team follows Agile principles, and removes any impediments.

3. Development Team: Participates actively by providing estimates, identifying technical dependencies, and ensuring stories are clear and actionable.

4. System Architect/Engineering: Provides input on technical enablers and architectural runway, ensuring alignment with the overall system architecture.


### Tools and Techniques
1. User Story Mapping: Visualize the journey of users and break down their activities into stories.

2. Planning Poker: A collaborative estimation technique to achieve consensus on the effort required for each story.

3. Kanban Boards: Visualize the flow of work and track the progress of backlog refinement activities.

4. Program Board: Used during PI Planning to show feature delivery dates, milestones, and dependencies across teams.


### Best Practices
1. Regular Sessions: Schedule regular backlog refinement sessions (e.g., weekly) to keep the backlog up to date.

2. Involvement of the Whole Team: Ensure that the entire team participates to gain diverse perspectives and foster collective ownership.

3. Focus on Readiness: Aim to have the next 1-2 iterations worth of stories in a "ready" state at all times.

4. Continuous Improvement: Regularly review and improve the backlog refinement process based on retrospectives and feedback.


### Conclusion
Effective backlog refinement in Scaled Agile ensures that teams are well-prepared for iteration and PI planning.


# Sprint Planning -

---

Sprint planning in the Scaled Agile is a critical event where teams plan the work for the upcoming iteration.

### Objectives of Sprint Planning
1. Define What Can Be Delivered: Determine the work that can be completed during the iteration based on team capacity and the Definition of Done.

2. Plan How to Achieve It: Break down work into tasks and establish a plan for delivering the iteration goals.

3. Align with Program Objectives: Ensure the team&rsquo;s work aligns with the program&rsquo;s objectives and commitments made during PI planning.


### Key Activities in Sprint Planning
Review Backlog:
- The Product Owner (PO) presents the highest priority items from the team backlog.

- Ensure that backlog items are well-defined, with clear acceptance criteria.

Establish Iteration Goals:
- The team and PO collaborate to define iteration goals that are specific, measurable, achievable, relevant, and time-bound (SMART).

- Iteration goals should reflect both the business value and the technical work needed for the iteration.

Select Stories for the Sprint:
- Based on priority and team capacity, select user stories, enablers, and defects for the iteration.

- Consider dependencies and risks while selecting stories.

Estimate and Break Down Work:
- For each selected story, the team discusses and estimates the effort required.

- Break down stories into smaller tasks that can be completed within a day or less.

- Assign tasks to team members based on skills and availability.

Create a Detailed Plan:
- Develop a detailed plan for how the team will accomplish the iteration goals.

- Identify any dependencies, risks, or impediments that need to be addressed.

- Ensure that the plan includes time for code reviews, testing, and other quality assurance activities.


### Roles Involved
1. Product Owner (PO): Leads the discussion on backlog items, ensures clarity of requirements, and sets priorities.

2. Scrum Master: Facilitates the sprint planning meeting, ensures adherence to Agile principles, and helps remove impediments.

3. Development Team: Participates actively in planning, estimates effort, breaks down stories into tasks, and commits to the iteration goals.

4. System Architect/Engineering: Provides technical guidance and ensures alignment with the overall system architecture and non-functional requirements.


### Tools and Techniques
1. Planning Poker: A collaborative estimation technique to achieve consensus on the effort required for each story.

2. Kanban Boards: Visualize the flow of work and track the progress of tasks within the iteration.

3. Capacity Planning: Calculate team capacity considering available hours and any planned time off.

4. Dependency Management: Identify and manage dependencies between teams using tools like the Program Board.


### Best Practices
1. Preparation: Ensure backlog items are well-refined and prioritized before the sprint planning meeting.

2. Collaboration: Foster a collaborative environment where all team members contribute to the planning process.

3. Focus on Value: Select stories that deliver the highest value to the customer and align with the program&rsquo;s objectives.

4. Adaptability: Be flexible and ready to adjust the plan as new information or challenges arise during the iteration.


### Conclusion
Sprint planning in Scaled Agile is essential for setting the team up for success in each iteration.


# Sprint Review -

---

In the Scaled Agile, the sprint review (also known as the iteration review) is a crucial event where the team demonstrates the work completed during the iteration to stakeholders and receives feedback.

### Objectives of Sprint Review
1. Demonstrate Completed Work: Show the work that was completed during the iteration, including new features, enhancements, and bug fixes.

2. Gather Feedback: Collect feedback from stakeholders to ensure that the delivered work meets their expectations and needs.

3. Inspect and Adapt: Evaluate the progress towards the Program Increment (PI) objectives and make necessary adjustments.

4. Celebrate Successes: Recognize the team&rsquo;s accomplishments and build morale.


### Key Activities in Sprint Review
Preparation for the Review:
- Ensure that all completed work is ready for demonstration, adhering to the Definition of Done.

- Prepare any necessary presentation materials or demo environments.

- Invite relevant stakeholders, including Product Management, Business Owners, and other teams.

Conducting the Review:
- Introduction: The Product Owner (PO) provides an overview of the iteration goals and the work that was planned.

- Demonstration: The development team demonstrates the completed work, showing how it meets the acceptance criteria.

- Feedback Collection: Stakeholders provide feedback on the demonstrated work, discussing what was delivered and any changes needed.

- Review Metrics: Discuss iteration metrics, such as completed story points, velocity, and any issues or impediments encountered.

Discussion and Adaptation:
- Progress Towards PI Objectives: Review progress towards the PI objectives and discuss any necessary adjustments.

- Backlog Refinement: Based on the feedback received, update the backlog with new stories, adjustments, and re-prioritizations.

- Identify Improvements: Discuss any process improvements or changes that could enhance future iterations.


### Roles Involved
1. Product Owner (PO): Facilitates the sprint review, provides context for the demonstrated work, and collects feedback.

2. Scrum Master: Ensures the meeting runs smoothly, facilitates the feedback discussion, and helps the team remain focused.

3. Development Team: Demonstrates the completed work and participates in the feedback discussion.

4. Stakeholders: Provide feedback on the work demonstrated, ensuring it meets their needs and expectations.

5. System Architect/Engineering: Provides technical feedback and ensures alignment with the overall system architecture.


### Tools and Techniques
1. Demo Environment: Use a stable environment to demonstrate the completed work, ensuring it accurately reflects the production setting.

2. Presentation Tools: Utilize presentation tools to showcase work, highlight key features, and illustrate progress.

3. Feedback Mechanisms: Employ various methods to collect feedback, such as surveys, discussion forums, or direct comments during the review.


### Best Practices
1. Regular Reviews: Conduct sprint reviews at the end of each iteration to maintain a regular cadence of feedback and improvement.

2. Engage Stakeholders: Actively involve stakeholders in the review process to ensure their needs are met and to build a sense of collaboration.

3. Focus on Value: Highlight the value delivered during the iteration and how it aligns with the overall program objectives.

4. Iterative Improvement: Use feedback from the review to continuously improve both the product and the development process.


### Conclusion
The sprint review in Scaled Agile is a vital ceremony for demonstrating completed work, gathering feedback, and ensuring alignment with program objectives.


# Shared Services: Autobots Cycle Demo Event Flow

---

This document is intended to provide guidance on how the Autobots team will conduct their cycle demo, with the goal of maximizing the event's effectiveness and enabling stakeholders to recognize the value of the team's output at the end of each Kanban cycle.

## Event Details:
Occurence: Every Monday, on the final day of each Kanban cycle.
Recurring Time: 1:30 PM - 2:30 PM
Time-boxed: 60 minutes
Required Attendees: Autobots team, Engineering QA Leads (Stakeholders)

## Event Flow:

### 1. Introduction & Agenda Overview
- Host: Team representative (Rotational)

- Brief welcome and explanation of the demo's structure.

- Quick reminder of time-boxed nature and encourage stakeholder interaction toward the end.


### 2. Key Metrics & Results
- Presenter: Technical PM

- Share measurable results of the cycle:
Number of tests automated.

- Bugs identified and fixed.

- Performance improvements, reduced manual effort, etc.

Highlight improvements in process or quality resulting from the automation work.

### 3. Demo of Completed Automation Work
- Presenter: Relevant Team Members

- Each presenter will demonstrate key features, scripts, or automation workflows completed during the cycle.

- For each demo item:
Overview: Brief explanation of the problem it solves or the value it adds.

- Demo: Live demonstration or walkthrough of the automation.

- Outcome: Explanation of the business or operational impact (e.g., time saved, reduced errors).

- Stakeholder Questions: Allow 1-2 minutes for questions and clarifications after each demo.

Tips for an effective Demo:
- Avoid using overly technical terms that only a coding SDET would understand.

- Rather than going through the entire code, provide a high-level overview of its functionalities, conditions, and key aspects.


### 4. Upcoming Work and Backlog Preview
- Presenter: Technical PM

- Provide a brief preview of the next set of priorities for the upcoming Kanban cycle.

- Highlight any critical items or strategic shifts that stakeholders should be aware of.


### 5. Q&A and Feedback
- Open the floor to stakeholders for any remaining questions, concerns, or feedback.

- Capture feedback for future improvements to the demo or processes.


# Sprint Retrospective

---

In the Scaled Agile, the sprint retrospective (or iteration retrospective) is a key event focused on continuous improvement.

### Objectives of Sprint Retrospective
1. Reflect on the Iteration: Review the iteration to understand what went well and what could be improved.

2. Identify Improvement Opportunities: Pinpoint specific areas where the team can enhance their processes, collaboration, and overall performance.

3. Develop Actionable Plans: Create concrete action plans to implement improvements in the next iteration.


### Key Activities in Sprint Retrospective
Set the Stage:
- The Scrum Master initiates the retrospective by creating a safe and open environment for discussion.

- The team is encouraged to be honest and constructive in their feedback.

Gather Data:
- What Went Well: Identify positive aspects and successes from the iteration.

- What Didn&rsquo;t Go Well: Highlight challenges, obstacles, and areas of concern.

- Quantitative Data: Review metrics such as velocity, defect rates, and any incidents that impacted the iteration.

Generate Insights:
- Analyze the data gathered to understand underlying causes and patterns.

- Use techniques like the &ldquo;5 Whys&rdquo; to delve deeper into root causes of issues.

Decide What to Do:
- Prioritize the most critical issues or improvement opportunities.

- Develop actionable items and assign owners to ensure accountability.

- Ensure that action items are specific, measurable, achievable, relevant, and time-bound (SMART).

Close the Retrospective:
- Summarize the key takeaways and action items.

- Thank the team for their contributions and reaffirm the commitment to continuous improvement.


### Roles Involved
1. Scrum Master: Facilitates the retrospective, ensures a productive and respectful discussion, and helps the team identify actionable improvements.

2. Development Team: Actively participates in the retrospective, providing feedback, insights, and suggestions for improvement.

3. Product Owner (PO): Participates to provide insights from a product perspective and collaborate on improvement strategies, but the focus remains on team processes and performance.


### Tools and Techniques
1. Retrospective Formats: Various formats can be used to keep retrospectives engaging, such as:
L10: What went well, sprint end metrics, PI review, satisfaction score, action items, what can be improved, rate the meeting.

2. Start, Stop, Continue: Identify behaviors to start, stop, and continue.

3. 4Ls: What the team liked, learned, lacked, and longed for.

4. Sailboat: Visualize the team&rsquo;s journey with wind (positive forces), anchors (impediments), and rocks (risks).

Facilitation Tools: Use tools like whiteboards, sticky notes, or digital collaboration platforms to capture and organize feedback.
Root Cause Analysis: Techniques like the &ldquo;5 Whys&rdquo; or fishbone diagrams to identify the root causes of issues.

### Best Practices
1. Regular Cadence: Conduct retrospectives at the end of each iteration to maintain a regular cadence of reflection and improvement.

2. Psychological Safety: Foster an environment where team members feel safe to speak openly without fear of blame or retribution.

3. Focus on Improvement: Keep the discussion


# Daily Stand-up Meeting

---

The daily standup meeting, also known as the daily scrum, is a core component of the Scaled Agile.

### Objectives of the Daily Standup
1. Synchronize Activities: Ensure all team members are aware of each other&rsquo;s work and can coordinate their efforts.

2. Share Progress: Provide a platform for team members to update on their progress since the last meeting.

3. Identify Impediments: Highlight any blockers or issues that could hinder progress and require attention.

4. Plan the Day: Help the team plan their activities for the day and make necessary adjustments to stay on track with iteration goals.


### Key Activities in the Daily Standup
Daily Questions:
- Each team member answers three key questions:
What did I do yesterday?: Share what was accomplished since the last standup.

- What will I do today?: Outline the tasks and goals for the day.

- Are there any impediments?: Identify any blockers or challenges that need to be addressed.

Review Progress:
- The team reviews the progress on the iteration goals and the sprint backlog.

- Use visual aids like the task board or digital Kanban board to track the status of tasks.

Identify and Address Impediments:
- Any impediments mentioned by team members are noted, and the Scrum Master ensures they are addressed.

- Impediments that cannot be resolved immediately are escalated appropriately.

Update Work Items:
- Update work items on the task board based on the current status.

- Ensure that any changes in priorities or tasks are reflected in the team&rsquo;s plan.


### Roles Involved
1. Development Team: The primary participants who share their updates and collaborate on addressing impediments.

2. Scrum Master: Facilitates the standup, ensures it remains focused and time-boxed, and helps to remove impediments.

3. Product Owner (PO): May attend to stay informed but typically does not participate in the daily updates.


### Tools and Techniques
1. Task Board or Kanban Board: Use a physical or digital board to visualize work items, their status, and any blockers.

2. Time-Boxing: Strictly limit the standup to 15 minutes to ensure it remains focused and efficient.

3. Round-Robin or Walking the Board: Use a round-robin approach where each team member provides their update, or walk the board by discussing items directly on the task board.


### Best Practices
1. Start on Time: Begin the standup at the same time every day to build a routine and respect everyone&rsquo;s time.

2. Stand Up: Encourage participants to stand during the meeting to keep it brief and focused.

3. Stay Focused: Keep the discussion focused on the three key questions and avoid deep dives into problem-solving.

4. Follow-Up: Address any detailed discussions or problem-solving outside the standup to keep the meeting concise.


### Conclusion
The daily standup in Scaled Agile is a vital ceremony for maintaining alignment, transparency, and accountability within the team.


# Agile Artifacts

---

In Agile Scrum, artifacts are the key information and tools used to manage the development process and track progress.

### 1. Product Backlog
The Product Backlog is an ordered list of everything that is known to be needed in the product.

### 2. Sprint Backlog
The Sprint Backlog is a subset of the Product Backlog items that the team commits to completing during a Sprint.

### 3. Increment
The Increment is the sum of all the Product Backlog items completed during a Sprint, combined with the increments of all previous Sprints.
By using these artifacts, Scrum teams can manage their work more effectively, ensuring that they deliver valuable, high-quality products in an iterative and incremental manner.


# Preparation for PI Planning

---

Preparing for Program Increment (PI) Planning in the Scaled Agile is crucial for ensuring a successful planning event.

### Objectives of PI Planning Preparation
1. Align on Vision and Objectives: Ensure all stakeholders have a clear understanding of the business goals and priorities for the upcoming PI.

2. Refine Backlogs: Prepare and prioritize the team and program backlogs with well-defined features and stories.

3. Identify Dependencies and Risks: Surface and address cross-team dependencies and potential risks.

4. Set Up Logistics: Ensure all necessary tools, environments, and resources are ready for the PI Planning event.


### Key Activities in PI Planning Preparation
Business Context and Vision Alignment:
- Executive Briefings: Business Owners and senior executives provide context about the current state of the business, market conditions, and strategic goals.

- Vision and Roadmap Update: Product Management shares updates to the vision and roadmap, outlining key priorities and expected outcomes for the PI.

Backlog Refinement:
- Feature Refinement: Ensure that features are well-defined, have clear acceptance criteria, and are prioritized based on business value.

- Story Readiness: Teams refine their user stories to ensure they are ready for iteration planning, with clear acceptance criteria and estimates.

- Enabler Work: Identify and prioritize any technical enablers or infrastructure work needed to support the features.

Dependency and Risk Management:
- Identify Dependencies: Collaborate with other teams to identify and document dependencies.

- Risk Identification: Conduct risk assessments to identify potential impediments and risks.

Capacity Planning:
- Team Capacity: Estimate the available capacity for each team, taking into account any planned time off, holidays, or other commitments.

- Load Balancing: Ensure that the work is balanced according to the team&rsquo;s capacity and adjust as needed.

Logistics and Tools Setup:
- Event Logistics: Arrange the physical or virtual setup for the PI Planning event, including meeting rooms, video conferencing tools, and collaboration platforms.

- Tool Configuration: Ensure that digital tools (e.g., Jira, Confluence, Miro) are configured and ready for use during the event.

Pre-PI Planning Meeting:
- Agenda Review: Finalize the agenda for the PI Planning event, ensuring all key activities and time boxes are included.

- Roles and Responsibilities: Clarify the roles and responsibilities of all participants, including the Release Train Engineer (RTE), Scrum Masters, Product Owners, and Business Owners.

- Preparation Checklist: Review a checklist to ensure all preparation activities are completed.


### Roles Involved
1. Release Train Engineer (RTE): Facilitates the overall preparation process, ensures readiness, and coordinates with all stakeholders.

2. Product Management: Defines and prioritizes features, updates the vision and roadmap, and ensures alignment with business goals.

3. Product Owners (POs): Refine the team backlog, prioritize stories, and ensure readiness for PI Planning.

4. Scrum Masters: Support teams in preparing for PI Planning, including capacity planning and identifying dependencies.

5. Business Owners: Provide business context, priorities, and participate in the planning event to ensure alignment with strategic goals.

6. System Architect/Engineering: Ensure that technical enablers and architecture considerations are incorporated into the planning.


### Tools and Techniques
1. Program Board: Visual tool to map features, dependencies, and milestones across teams.

2. Digital Collaboration Tools: Platforms like Jira, Trello, or Miro to facilitate planning and collaboration, especially for distributed teams.

3. Risk Management Tools: Use tools and techniques like the ROAM board to identify and manage risks.


### Best Practices
1. Early and Continuous Engagement: Engage stakeholders early and continuously throughout the preparation process to ensure alignment and address any issues promptly.

2. Clear Communication: Maintain clear and open communication channels among all participants to ensure everyone is on the same page.

3. Iterative Refinement: Continuously refine the backlog and planning artifacts to ensure they are up-to-date and ready for the event.

4. Focus on Value: Prioritize work that delivers the highest value to the customer and aligns with strategic goals.


### Conclusion
Effective preparation for PI Planning in Scaled Agile is essential for ensuring a successful and productive planning event.


# Program Increment Alignment

---

Prior to PI Planning, teams can take several steps to ensure they are well-prepared and aligned.

### 1. Review and Understand Business Context and Vision
- Business Context: Teams should review the overall business context, including market conditions, customer feedback, and business priorities.

- Product Vision: Teams should familiarize themselves with the product vision and strategic objectives provided by Product Management.


### 2. Align on Team Goals and Objectives
- Team Objectives: Teams should start thinking about their specific objectives for the PI.

- Alignment Meetings: Conduct pre-PI alignment meetings within the team and with key stakeholders to ensure everyone is on the same page regarding priorities and expectations.


### 3. Dependency Identification
- Inter-Team Dependencies: Teams should identify and document any dependencies on other teams or external stakeholders.

- Resource Planning: Ensure that key resources (e.g., subject matter experts, external vendors) are available and aware of their role in the upcoming increment.

By addressing these areas prior to PI Planning, teams can enter the event with a clear understanding of the business context, well-refined backlogs, and a solid grasp of their capacity and dependencies.


# 2026 Product Engineering PI Planning Flow (Proposal

---


## 1. Tribe-Level Whiteboarding Sessions
Participants: PM, DM, Architects, Squad Leads
Objectives: High-level alignment and assessment- Identify Dependencies

- Product-Level Risks

- Provide High-Level Estimates (T-Shirt sizing)

- Identify Business Value


## 2. Cross-Tribe Whiteboarding Sessions
Participants: PM, DM, Architects, Squad Leads from all Product Engineering Tribes
Objectives: End-to-end alignment and visibility across tribes- Identify Dependencies

- Identify Product-Level Risks

- Provide High-Level Estimates (T-Shirt sizing)

- Identify Business Value


## 3. Pre-PI Planning (Squad Level)
Participants: Squad members within each tribe
Objectives: Preparation and detail refinement- Ticket Refinement

- Identify Squad-Level Risks

- Define PI Objectives
Consolidate objectives into one shared Google Sheet (https://docs.google.com/spreadsheets/d/1GhsXtTf7YkwT_c3nQ3m2C2FDBg1J8XelgjwYMrZCUyA/edit?gid=0#gid=0 )


## 4. Announcement: PI Planning Week Kickoff
Audience: Engineering teams, stakeholders
Purpose: Provide visibility, schedule, expectations## 5. PI Planning Week (Execution Phase)
- Squad Breakouts
Miro Whiteboarding / Visual Mapping (https://miro.com/app/board/uXjVJ8Uekmw=/ )

Daily Checkpoints
- DSM

DM Huddle (with Pao)

## 6. Announcement: End of PI Planning Week
Audience: Engineering teams, stakeholders
Purpose: Share consolidated outputs and next steps- Final Plan Deck
Confirm content with PMs

Share Planning Tools / Links with Stakeholders


# Product Increment Planning

---

Product Increment (PI) Planning is a critical event in the Scaled Agile.

### Objectives of PI Planning
1. Align Teams to a Common Mission and Vision: Ensure all teams understand the overall business objectives and how their work contributes to them.

2. Create a Plan for the Program Increment: Develop a detailed plan for the upcoming PI, including iteration plans and commitment to PI objectives.

3. Identify Dependencies and Risks: Surface and address cross-team dependencies and risks that might impact delivery.

4. Commit to Deliverables: Obtain commitment from teams to the PI objectives and planned deliverables.


### Key Activities in PI Planning
Preparation:
- Pre-PI Planning Meeting: Conduct to align on the agenda, roles, and logistics.

- Readiness Review: Ensure all teams are prepared, with prioritized backlogs and identified dependencies.

- Logistics: Arrange necessary facilities, tools, and technology to support the event.

Agenda for the Two-Day Event:
- Day 1:
Business Context: The Business Owners and stakeholders present the current business context, vision, and top 10 features.

- Product/Solution Vision: Product Management presents the vision, roadmap, and features for the PI.

- Architecture Vision and Development Practices: System Architect/Engineering provides insights into the architectural vision and development practices.

- Team Breakouts: Teams break out to create iteration plans, identify risks, and dependencies, and draft PI objectives.

- Draft Plan Review: Teams present their draft plans, including iteration plans and PI objectives, and get feedback.

Day 2:
- Management Review and Problem Solving: Management reviews the draft plans and addresses any significant issues or adjustments needed.

- Team Breakouts (continued): Teams adjust plans based on feedback and management input, finalize risks, and dependencies.

- Final Plan Review: Teams present their final plans and objectives, including risks and impediments.

- Confidence Vote: Teams vote on their confidence in meeting the PI objectives.

- Planning Retrospective: The event concludes with a retrospective to identify improvements for future PI planning events.


### Roles Involved
1. Business Owners: Provide business context, priorities, and accept the PI objectives.

2. Product Management: Present the product vision, roadmap, and features for the PI.

3. System Architect/Engineering: Provide architectural guidance and ensure technical alignment.

4. Scrum Masters: Facilitate team breakout sessions and ensure effective planning.

5. Development Teams: Create iteration plans, identify dependencies and risks, and commit to PI objectives.

6. Release Train Engineer (RTE): Facilitates the PI planning event, ensuring it runs smoothly and achieves its objectives.


### Tools and Techniques
1. Program Board: Visual tool used to map out features, dependencies, and delivery dates across teams.

2. Digital Collaboration Tools: Platforms like Jira, Trello, or Miro to support distributed teams in planning and collaboration.

3. Risk Management Techniques: Use techniques like ROAM (Resolve, Own, Accept, Mitigate) to manage and track risks.


### Best Practices
1. Effective Preparation: Ensure all teams are well-prepared with refined backlogs, clear priorities, and identified dependencies.

2. Clear Communication: Maintain clear and open communication throughout the event to address issues promptly.

3. Active Participation: Encourage active participation from all team members and stakeholders to ensure comprehensive planning.

4. Iterative Improvement: Use retrospectives to continuously improve the PI planning process.


### Conclusion
PI Planning in Scaled Agile is essential for aligning teams, ensuring commitment to business objectives, and setting a clear path for the next Program Increment.


# L5 Sprint Schedule

---

A consolidated Gantt chart across Agile Release Trains (ARTs) in the Scaled Agile context is a visual project management tool that integrates and displays the schedules, milestones, dependencies, and progress of multiple ARTs in a single, unified view.

### Components of a Consolidated Gantt Chart Across ARTs
Integrated Schedules:
- Timelines: Display the start and end dates for each ART's iterations and Program Increments (PIs).

- Milestones: Highlight key milestones and deliverables for each ART, such as major releases or significant integration points.

Dependencies:
- Inter-ART Dependencies: Show dependencies between different ARTs, indicating tasks that rely on the completion of work from other teams.

- Intra-ART Dependencies: Display dependencies within each ART, helping teams manage their internal workflow.

Progress Tracking:
- Task Completion: Visual representation of the status of tasks and features, often using color codes or progress bars to indicate completion levels.

- Real-Time Updates: Integration with agile tools (like Jira, Rally, etc.) to reflect real-time updates on task progress.

Resource Allocation:
- Resource Planning: Visual representation of resource allocation across ARTs, indicating where resources are committed and where there might be capacity constraints.

- Resource Dependencies: Show which resources are shared among ARTs and any potential bottlenecks.

PI Planning Integration:
- Iteration Planning: Display planned iterations within each PI, showing how each ART plans to deliver their features incrementally.

- Objective Alignment: Highlight PI objectives for each ART and their alignment with overall program goals.


### Benefits of a Consolidated Gantt Chart Across ARTs
Enhanced Visibility and Transparency:
- Provides a comprehensive view of the entire program, helping stakeholders understand the overall progress and status.

Improved Coordination and Alignment:
- Facilitates better coordination between ARTs by clearly showing dependencies and timelines, ensuring that all teams are aligned with the program goals.

Better Risk Management:
- Identifies potential risks related to dependencies and scheduling conflicts, allowing for proactive risk mitigation.

Efficient Resource Management:
- Helps in planning and allocating resources effectively across ARTs, ensuring that critical tasks have the necessary support.

Informed Decision-Making:
- Provides program managers and executives with the necessary information to make strategic decisions about resource allocation, prioritization, and adjustments.

Facilitation of Continuous Improvement:
- Enables teams to review past performance and identify areas for improvement in future PIs.


### Conclusion
A consolidated Gantt chart across ARTs in a Scaled Agile environment is a powerful tool for managing complex, multi-team programs.


# PI Objectives Management Using Jira Product Discovery

---

This document provides an overview of the initial draft setup of Jira Product Discovery to assist in tracking Product Increment Objectives.

# About Jira Product Discovery

## What is Jira Product Discovery?
is a product management tool within the Jira ecosystem designed to help teams capture, prioritize, and refine ideas before development.

## Different Views
In Jira Product Discovery, different view types help teams visualize and manage product ideas effectively.
1. List View &ndash; Displays ideas in a structured table format, allowing sorting and filtering based on fields.

2. Board View &ndash; A Kanban-style board that organizes ideas into columns based on status or custom categories.

3. Timeline View &ndash; A Gantt-like roadmap for visualizing when ideas are planned for implementation.

4. Matrix View &ndash; Helps prioritize ideas by plotting them on a two-axis grid (e.g., impact vs.

5. Gallery View &ndash; Presents ideas as cards, making it easier to scan and explore visually.

Each view offers flexibility in tracking and managing Product Increment Objectives based on team needs.

## Project Access
Access levels determine what users can view and edit within a project.
1. Creators &ndash; Full access to create, edit, and manage ideas, views, and project settings.

2. Contributors &ndash; Can interact with ideas by adding comments, voting, and providing feedback but have limited editing capabilities.

3. Viewers &ndash; Read-only access to view ideas and roadmaps without making any changes.

4. Anonymous Access (if enabled) &ndash; Allows external stakeholders to view and provide feedback without needing a Jira account.

These access levels help maintain control over collaboration while ensuring transparency across teams.

## Sample Product Discovery: https://sprouthq.atlassian.net/jira/polaris/projects/SPPD/ideas/view/6238477

# Objective
To utilize Jira Product Discovery for tracking Product Increment Objectives, ensuring better visibility, prioritization, and alignment of engineering efforts with business goals.

# Pros
✅ Centralized Idea Management &ndash; Streamlines product planning by consolidating ideas, feedback, and objectives in one place.
✅ Improved Prioritization &ndash; Helps teams rank objectives based on impact, effort, or strategic importance.
✅ Seamless Integration &ndash; Connects with Jira Software, enabling smooth transition from planning to execution.
✅ Collaboration & Transparency &ndash; Enhances team alignment with shared roadmaps and clear objectives.# Cons
❌ Learning Curve &ndash; Requires time for teams to adapt to the new workflow.
❌ Limited Customization &ndash; May not offer the same flexibility as traditional Jira Software boards.
❌ Additional Costs &ndash; Might require an extra subscription depending on the team&rsquo;s Jira plan.
❌ Early-Stage Product &ndash; Some features may still be evolving, with occasional limitations in functionality.# Initial Setup for Sprout Engineering

### Project Name:
Sprout Engineering Product Discovery

### Project Sections:
1. Sprout Fintech Excelsa

2. Sprout HR Eternals

3. Sprout Payroll Celestial

4. Sprout Ecosystem Olympus

5. SAIL


### View Name:
2025 PI Planning - Objectives
Name Format: <YYYY> PI Planning - Objectives

### List View for PI Objectives
 | Field | Purpose | Options | 
 | --- | --- | --- | 
 | Product Increment | Category of Ideas. For Sprout, set all available category values to all expected product increments for the year. | Q1PI1, Q1PI2, Q2PI1, Q2PI2, Q3PI1, Q3PI2, Q4PI1 | 
 | Product Team | The teams that are working on each idea. | All available subteams. | 
 | Objective Category | Identify whether the team has committed to or left the objective uncommitted for a specific product increment. | CommittedUncommitted | 
 | Objective Type | Determine the type with which the objective is aligned. | Product, DORA, Team Metrics, Tech Debt, Team Rocks | 
 | Status | The idea's status within the workflow. | Refer to Objective (Idea) Status Workflow. | 
 | Delivery Progress | An estimation of the progress of delivery tickets from Jira (epics, issues) that are linked to the idea. | All related Jira tickets. | 
 | Delivery Status | The status of delivery tickets from Jira (epics, issues) that are linked to the idea. | 
 | Label | Data used to tag or classify ideas. | Olympus, etc. | 
 | Target Completion Date | Once an idea has been selected and prioritized you can plan its delivery. This field represents when delivery work aims to complete. | Date | 
 | Target Start Date | Once an idea has been selected and prioritized you can plan its delivery. This field represents when delivery work starts | Date | 
 | Sprint | When the team plans to work on the idea. | All available sprints for the year. | 

### Objective (Idea) Status Workflow
This workflow ensures that ideas move through well-defined stages from conception to completion.
- Backlog &ndash; Ideas that have been created but are not yet actively being worked on.

- On Hold &ndash; Ideas that are paused or deprioritized for the time being.

- Discovery &ndash; The initial exploration phase where research and validation are conducted.

- Design &ndash; The phase where UX/UI and technical designs are being drafted.

- Refinement &ndash; Ideas are further detailed, scoped, and prepared for development.

- Ready for Development &ndash; The idea is fully defined and prepared to be picked up by engineering.

- Development &ndash; The idea is actively being worked on by the engineering team.

- Ready for Deployment &ndash; The idea has been developed and is awaiting deployment.

- Done &ndash; The idea has been successfully implemented and is completed.

- Deferred &ndash; The idea is postponed indefinitely but may be revisited in the future.


# Basic Operations

### How to Create Views
Creating views in Jira Product Discovery helps teams organize and visualize product ideas effectively.
1. Navigate to the Project &ndash; Open your Jira Product Discovery project.

2. Click on &ldquo;+ Create view&rdquo; &ndash; Located in the left sidebar to add a new view.

3. Choose a View Type &ndash; Select from options like List, Board, Timeline, Matrix, or Gallery based on your needs.

4. Customize Fields & Filters &ndash; Configure columns, filters, and sorting to display relevant information.

5. Save & Share &ndash; Name the view, save it, and share it with your team for collaboration.

Views help teams track ideas, prioritize work, and align on product goals efficiently.

### How to Add New Ideas
Adding ideas in Jira Product Discovery helps teams capture and organize product insights.
1. Open Your Project &ndash; Navigate to your Jira Product Discovery workspace.

2. Click &ldquo;+ Add Idea&rdquo; &ndash; Located at the top or within the view you are using.

3. Enter Idea Details &ndash; Provide a title, description, and any relevant details.

4. Assign Custom Fields (Optional) &ndash; Add tags, priority, impact, or other custom fields to categorize the idea.

5. Save the Idea &ndash; Click &ldquo;Create&rdquo; to add it to your backlog or relevant workflow stage.

New ideas can then be prioritized, refined, and moved through different stages of the discovery process.


# ART Sync

---

In the Scaled Agile, the Agile Release Train (ART) Sync is a critical synchronization event that helps ensure alignment and coordination among the teams within an ART.

### Objectives of ART Sync
1. Coordinate Work Across Teams: Ensure that all teams within the ART are aligned and coordinated in their efforts.

2. Manage Dependencies: Identify and address dependencies between teams to ensure smooth progress.

3. Resolve Issues and Risks: Surface and resolve any impediments, issues, or risks that could impact the ART&rsquo;s progress.

4. Track Progress Towards PI Objectives: Monitor the progress towards the Program Increment (PI) objectives and make adjustments as needed.


### Roles Involved
1. Release Train Engineer (RTE): Facilitates the ART Sync, ensures effective communication, and helps resolve impediments.

2. Scrum Masters: Represent their teams in the Scrum of Scrums, provide updates, and coordinate with other Scrum Masters.

3. Product Owners (POs): Participate in the PO Sync to align on feature priorities and dependencies.

4. Product Management: Provides guidance on priorities and helps resolve product-related issues.

5. System Architect/Engineering: Provides technical guidance and ensures alignment with the overall architecture.


### Tools and Techniques
1. Visual Management Tools: Use tools like digital Kanban boards, program boards, or Jira to visualize progress, dependencies, and risks.

2. Dependency Tracking: Maintain a clear record of dependencies and their status to ensure they are addressed promptly.

3. Risk Management: Use techniques like ROAM (Resolve, Own, Accept, Mitigate) to manage and track risks identified during the ART Sync.


### Best Practices
1. Regular Cadence: Conduct ART Sync meetings at a regular cadence (e.g., twice a week) to maintain continuous alignment.

2. Time-Boxing: Keep the meetings short and focused by strictly adhering to the time-box.

3. Active Participation: Ensure active participation from all relevant roles to make the meetings effective and productive.

4. Clear Action Items: Clearly document action items and follow up on them to ensure issues are resolved.


### Conclusion
The ART Sync in Scaled Agile is essential for maintaining alignment, managing dependencies, and ensuring smooth progress towards PI objectives.


# PM x IM Dependency Board

---

Done every end of week, each team discusses doer assigned ticket dependencies across the ARTs.
An Agile Dependency Board is a visual management tool used in Agile project management methodologies, such as Scrum or Kanban.
The board typically consists of columns representing different stages or statuses of work, such as "To Do," "In Progress," "Blocked," and "Done." Within these columns, cards or sticky notes are used to represent individual tasks or user stories.
By visualizing dependencies on a board, teams can quickly identify potential bottlenecks or areas where work might be delayed due to dependencies on other tasks.
Overall, an Agile Dependency Board enhances transparency, collaboration, and efficiency within Agile teams by providing a clear overview of task dependencies and their impact on project delivery.


# Inspect & Adapt

---

In the Scaled Agile, the Inspect and Adapt (I&A) event is a critical component of the continuous improvement cycle.

### Objectives of Inspect and Adapt
1. Reflect on the PI: Evaluate the results of the PI, including what went well and what didn&rsquo;t.

2. Identify Improvements: Surface systemic issues and improvement opportunities.

3. Develop Action Plans: Create concrete action plans to address identified issues and improve processes.

4. Celebrate Successes: Recognize and celebrate the achievements and successes of the teams.


### Key Activities in Inspect and Adapt
PI System Demo:
- Purpose: Demonstrate the current state of the solution, showcasing the integrated work of all teams within the ART.

- Participants: All ART members, including Business Owners, Product Management, and other stakeholders.

- Format: Teams present the features they completed during the PI, focusing on how they contribute to the overall solution.

Quantitative Measurement:
- Purpose: Review key metrics to assess the performance of the ART.

- Metrics: Examples include business value achieved, PI objectives met, team velocity, quality metrics, and any other relevant KPIs.

- Analysis: Compare actual results against planned objectives to identify gaps and areas for improvement.

Problem-Solving Workshop:
- Purpose: Identify and address the root causes of the most significant problems encountered during the PI.

- Steps:
Identify Issues: Teams identify and prioritize the top issues impacting their performance.

- Root Cause Analysis: Use techniques like the &ldquo;5 Whys&rdquo; or fishbone diagrams to analyze the root causes of the identified issues.

- Develop Action Plans: Create actionable plans to address the root causes and implement improvements.

- Participants: Cross-functional teams, including representatives from all relevant roles (e.g., Scrum Masters, Product Owners, System Architects).


### Roles Involved
1. Release Train Engineer (RTE): Facilitates the I&A event, ensuring it runs smoothly and effectively.

2. Product Management: Provides input on business value, participates in the system demo, and collaborates on identifying improvements.

3. System Architect/Engineering: Ensures technical alignment and participates in problem-solving activities.

4. Scrum Masters: Facilitate team participation and help identify and resolve impediments.

5. Development Teams: Actively participate in the system demo, measurement review, and problem-solving workshop.

6. Business Owners: Provide feedback, validate business value achieved, and participate in the problem-solving workshop.


### Tools and Techniques
1. PI System Demo Environment: Use a stable, production-like environment to demonstrate the integrated solution.

2. Root Cause Analysis Tools: Use tools like the &ldquo;5 Whys&rdquo;, fishbone diagrams, or other problem-solving frameworks to identify root causes.

3. Collaboration Tools: Use digital tools like Miro, Jira, or Confluence for remote or distributed teams to collaborate effectively during the I&A event.


### Best Practices
1. Prepare Thoroughly: Ensure all teams are prepared for the system demo and have reviewed their performance metrics ahead of the event.

2. Engage All Participants: Encourage active participation from all roles to get diverse perspectives and comprehensive insights.

3. Focus on Improvement: Keep the discussion focused on identifying improvements rather than assigning blame.

4. Actionable Outcomes: Ensure that the problem-solving workshop results in clear, actionable plans with assigned ownership and timelines.

5. Follow Up: Regularly follow up on the action items identified during the I&A event to ensure they are implemented and tracked.


### Conclusion
The Inspect and Adapt event in Scaled Agile is essential for fostering a culture of continuous improvement and ensuring that the ART continuously evolves and improves.


# System Demo

---

In the Scaled Agile, the System Demo is a crucial event that provides an integrated view of the new features delivered by all teams within an Agile Release Train (ART) over the iteration or Program Increment (PI).

### Objectives of the System Demo
1. Demonstrate Value: Show the new features and capabilities delivered during the iteration or PI.

2. Ensure Alignment: Validate that the delivered work aligns with the business objectives and stakeholder expectations.

3. Foster Collaboration: Provide a forum for feedback and collaboration among teams, stakeholders, and customers.

4. Promote Continuous Improvement: Identify areas for improvement in both the product and the process.


### Key Activities in the System Demo
Preparation for the Demo:
- Integrate Work: Ensure that the work from all teams is integrated into a single, cohesive system.

- Prepare Demo Environment: Set up the necessary environments, data, and scenarios to effectively demonstrate the features.

- Invite Stakeholders: Ensure that relevant stakeholders, including Business Owners, Product Management, and customers, are invited.

Conducting the Demo:
- Introduction: Provide an overview of the objectives and scope of the demo.

- Feature Demonstrations: Teams take turns demonstrating the features they have completed, highlighting how they add value to the system.

- Feedback Collection: Actively solicit feedback from stakeholders to understand their perspectives and identify any gaps.

- Q&A Session: Allow time for questions and answers to clarify any points and discuss potential improvements.

Post-Demo Activities:
- Consolidate Feedback: Gather and consolidate feedback from all participants.

- Action Items: Identify any action items or changes needed based on the feedback received.

- Retrospective: Conduct a retrospective to reflect on the demo process and identify ways to improve future demos.


### Roles Involved
1. Release Train Engineer (RTE): Facilitates the System Demo, ensuring it runs smoothly and meets its objectives.

2. Product Management: Provides context for the features being demonstrated and aligns them with business objectives.

3. System Architect/Engineering: Ensures the technical integrity of the system and that the integrated work meets architectural standards.

4. Development Teams: Prepare and conduct the demonstrations of their features.

5. Business Owners and Stakeholders: Attend the demo to review progress, provide feedback, and ensure alignment with business goals.


### Tools and Techniques
1. Demo Environment: Use a stable, production-like environment to demonstrate the features effectively.

2. Presentation Tools: Utilize tools like slides or screen-sharing applications to support the demonstration and highlight key points.

3. Feedback Mechanisms: Employ surveys, feedback forms, or digital collaboration tools to collect and consolidate feedback from stakeholders.


### Best Practices
1. Frequent Demos: Conduct system demos at regular intervals, typically at the end of each iteration, to maintain continuous feedback and alignment.

2. Focus on Value: Highlight the value delivered to the customer and how the new features meet their needs.

3. Engage Stakeholders: Actively engage stakeholders throughout the demo to gather meaningful feedback and ensure their needs are met.

4. Iterative Improvement: Use feedback from the demos to continuously improve both the product and the demo process itself.


### Conclusion
The System Demo in Scaled Agile is an essential event for demonstrating the integrated work of all teams within an ART, ensuring alignment with business objectives, and fostering collaboration among stakeholders.


# Inspect and Adapt: Path to Production Format

---

Duration: 1 hour
Target Date: Every end of quarter
Facilitator: Iteration Manager
Attendees: Development/Product Team

## Preparation:
1. Create board where all attendees can access and update real time.

2. Send calendar invite.


## Activity:
1. Identify issues or pain points for any or each of the processes included in the path to production.

2. A representative will give a brief explanation or context of each issues identified.

3. The team should group all related or similar issues.

4. Using a voting system, identify the top 3 issues that the team would like to give priority in resolving.

5. Once priority issues are identified, team will now provide list of action items possible to resolve each specific issue.

6. Again, a representative will give a brief explanation or context of each action items for each issues.

7. The team will group related or similar action items.

8. The team is given time to vote again their top 3 action items and for each, a target date should also be provided.


# Product Team KPI

---

A Product Team Key Performance Indicator (KPI) is a measurable value that reflects how effectively a product team is achieving key business objectives.
 | Metrics | Description | Matrix | Weight % | 
 | --- | --- | --- | --- | 
 | Average Deployment Frequency | This metric measures the number of production deployment completed for the quarter by the product team.Measurement:
DORA level of planned and patch deployments per quarter | Round down direct rating from ART DORA Metricshttps://lookerstudio.google.com/u/0/reporting/58e1956f-a7b9-4c4c-a6c5-d7a0d040fff5/page/p_erqgnqejed?utm_source=google-datastudio&utm_medium=email&utm_campaign=scheduled-report | 20% |
 | Average Cycle Time | This metric measures the average cycle time of done tickets.Measurement:
DORA level of average cycle time per quarter | Round down direct rating from ART DORA Metricshttps://lookerstudio.google.com/u/0/reporting/58e1956f-a7b9-4c4c-a6c5-d7a0d040fff5/page/p_erqgnqejed?utm_source=google-datastudio&utm_medium=email&utm_campaign=scheduled-report |
 | Average Mean Time to Recover | This metric measures the average duration on how fast client reported P1s are addressed from the time it was reported.Measurement:
DORA level of average mean time per quarter | Round down direct rating from ART DORA Metricshttps://lookerstudio.google.com/u/0/reporting/58e1956f-a7b9-4c4c-a6c5-d7a0d040fff5/page/p_erqgnqejed?utm_source=google-datastudio&utm_medium=email&utm_campaign=scheduled-report |
 | Average Change Failure Rate | This metric measures the average change failure rate of an ART per quarter.Measurement:
DORA level of average change failure rate per quarter | Round down direct rating from ART DORA Metricshttps://lookerstudio.google.com/u/0/reporting/58e1956f-a7b9-4c4c-a6c5-d7a0d040fff5/page/p_erqgnqejed?utm_source=google-datastudio&utm_medium=email&utm_campaign=scheduled-report |
 | PI Objective Completion | This metric will measure how the team was able to deliver the planned PI objectives. (Committed, DORA, Team Rocks, Uncommitted)- Reprioritized obje...
Measurement:
Count of undelivered objective / # of Total objectivesPercentage of completed PI objectives per PI.
121%-130% - 3.75
110%-120% - 3.5
100%-110% - 3.25
100% - 3
90%-100% - 2.75
80%-90% - 2.5
70%-80% - 2.25
60%-70% - 2
70% and below - 1.75 | 25% |
 | Kickbacks | This metric measures tickets with still unclear requirements after Sprint Planning. Ticket is not DOR due to Dependencies, AC, Description and Desi...

# of tickets kicked-back/ Total # tickets per Sprint. Measured per Sprint and Ave per QuarterNumber of tickets that are not clear spiling over the Sprint Planning and getting committed to the Sprint.- Tickets with unclear requirements
- Tickets with missed specifications

Measured by the percentage of tickets per sprint backlog that are clear.Team to tag tickets with "Kickback" label | 98.1% to 100% - 4
96.1% to 98% - 3.75
94.1% to 96% - 3.5
92.1% - 94% - 3.25
90.1% to 92% - 3
88.1% to 90% - 2.75
86.1% to 88% - 2.5
84.1% to 86% - 2.25
82.1% to 84% - 2
80.1% to 82% - 1.75 | 10% |
 | Defect Rate | This metric will measure the team's defect management.Measurement:
Closed defects/number of total defects reportedPercent of defect closureDefect Tracker:
https://drive.google.com/drive/folders/1qXf9fbvk48u7C9sX212HDCVMM7GqnFWh | 99% to 100% - 4
98% - 3.75
97% - 3.5
96% - 3.25
95% - 3
94% - 2.75
93% - 2.5
92% - 2.25
91% - 2
90% - 1.75 | 5% |
 | Defect Density | This metric will measure the team's total number defect rate over commited tasksMeasurement:
Total Valid Defect / Total Committed Story Points- Excluding reject status | 0-4% - 4
5%-9% - 3.75
10%-14% - 3.5
15%-19% - 3.25
20%-24% - 3
25%-29% - 2.75
30%-34% - 2.5
35%-39% - 2.25
40%-44% - 2
45% and more - 1.75 | 5% |
 | Compliance to Process | This metric measures the # of penalties made by the team during each SprintMeasurement:
Count of Penalties incurred by the team during the SprintNumber of non compliance to delivery process, can be divided into 2:
Major:- Missed steps in release operations that led to post release issues
- Missed steps in code review or QA processes that led to post release issues
Minor:- Late in meetings
- Non compliance to team documents | 0 major, 0 minor - 4
0 major, 1 minor - 3.75
0 major, 2 minor - 3.5
0 major, 3 minor - 3.25
0 major, 4 minor - 3
1 major, 5 minor - 2.75
1 major, 6 minor - 2.5
2 major, 7 minor - 2.25
2 major, 8 minor - 2
2 major and more - 1.75 | 10% |
 | AI Adaptation | This metrics measures AI adaptation, which refers to how the team integrates, evolves, and optimizes its use of AI technologies to meet changing bu...
Count of AI adaptation impact on current process by the team during the quarterImprovements on strategies, processes, and workforce to leverage AI tools effectively.
7-8 process hit - 3.75
5-6 process hit - 3.5
3-4 process hit - 3.25
1-2 process hit - 3
0 initiatives - 2.75 | 5% |
 | Remaining Unique Metrics for the Team | Team-Specific MetricsThis allows the team to determine their own specific metrics to enhance their progress and effectiveness. | The team can determine how to measure their selected metrics. | 20% | 
These KPIs help product teams make data-driven decisions, prioritize their work, and ultimately enhance the product's success in the market.


# DORA Metrics

---

 | Dora Metric | Definition | Formula | 
 | --- | --- | --- | 
 | Deployment Frequency (DF) | How many deployments or production changes in a month | - Manual countGo to Current Sprint Schedule
- Manually count the releases dates in the month
- Special cases:For API release and Web release, should be count as 1 if they are connected.
- Platform Ops Deployments are counted as 1, even if they are performed in same time of Product release |
 | Lead Time for Changes | The time between a commit and its deployment | - As approved by Sam, we are using the resolution report generator of JIRAHR
- Payroll
- Analytics (Since they have different Jira Project, get the Average of the 2 values)The Force
- Rouge One
FintechEcosystemFor Infrastructure, Not yet computed, still in talks how to compute SLA for both DBA and Devops |
 | Mean Time to Recovery | The time between a failure is detected and its full recovery. This is not only related to failures but to any interruptions | - Difference of Time Developer Started Coding (TDSC) and Time Issue was released (TIR)
- TIR - TDSC = Mean Time to Recovery
- Sample ticket: SPSB-1743Time Developer Started Coding (TDSC) is October 27, 2023 12:46pm
Time Issue was released (TIR) is October 31, 2023 11:00pm-
Result is 106 hours- Date Time Calculator
Note: If there is more than 1 Patch releases, get the average hours |
 | Change Failure Rate | The rate at which the team's hotfixes or changes lead to failure after code has been deployed. | - Number of Patch Release (NPR) / Deployment frequency (DF)Remember, Deployment frequency is one of the DORA Metric, look at the top of this table
Sample: If HR had 3 releases for the month and they had 1 patch release- (NPR) 1 / (DF) 3
- 33.33% |


# Agile Metrics -

---

Agile metrics are used to measure the efficiency, productivity, and overall health of an Agile development process.
1. Performance Measurement: Agile metrics help measure the performance of teams and individuals, providing insights into productivity, quality of work, and the speed of delivering features.

2. Predictability and Planning: Metrics like velocity and burn-down charts help teams predict future performance and plan their sprints more effectively, ensuring they can meet deadlines and deliver on commitments.

3. Process Improvement: By tracking metrics such as cycle time and lead time, teams can identify bottlenecks and inefficiencies in their processes, enabling continuous improvement and optimization.

4. Quality Assurance: Metrics like defect density and escape rate help teams monitor the quality of their products, ensuring that issues are identified and addressed promptly.

5. Stakeholder Communication: Agile metrics provide a transparent way to communicate progress and performance to stakeholders, including customers, management, and other teams.

6. Team Empowerment and Motivation: By providing teams with data on their performance, Agile metrics can empower and motivate team members to take ownership of their work and strive for continuous improvement.

7. Alignment with Business Goals: Metrics such as business value delivered and customer satisfaction help ensure that the work being done aligns with the broader business objectives and delivers value to customers.


# Release Metrics

---

 | Metrics | Definition / Purpose | 
 | --- | --- | 
 | Deployment Date | Actual date of deployment | 
 | #### No. of Downtime | Downtime during a release is often measured in total minutes that a system is unavailable because of changes being released.Number of times the sys... | 
 | #### Release Downtime (in minutes) | Duration of downtime of the product (in minutes) | 
 | #### Duration of Deployment (in minutes) | From downtime / maintenance until testing is done | 
 | #### Total Number of Days Late (in days) | No. of days that the release date was changed /moved | 
 | #### No. of Post Release Issues (Setup and missed process) | No. of issues resulted from:- code post release issue
- missed step in deployment either be it in Azure configuration, database, app settings, that is essential for the increment to work properly |
 | No. of Post Release Issues (Code) | No. of issues resulted from:- code post release issue
- missed step in deployment either be it in Azure configuration, database, app settings, that is essential for the increment to work properly |
 | Jira Release Link | Link to Jira Release consolidating the release items. | 


# Operational Metrics

---

 | Metrics | Definition / Purpose | 
 | --- | --- | 
 | Number of Client Reported P1 | Count of client reported P1 within the week | 
 | #### Patch Releases | Count of patch releases within the week | 
 | Total Pending Investigation Tickets | Count of total pending Investigation tickets for the ART | 


# Sprint End Metrics

---

 | Metrics | Definition / Purpose | 
 | --- | --- | 
 | Velocity (SP) | Total sum of story points completed within the sprint or cycle. (Planned and unplanned) | 
 | Committed Planned SP | Total sum of story points for release tickets committed within the sprint or cycle. (Planned release items) This is identified during sprint planni... | 
 | Planned (Total) (SP) | Total story points of committed release items already DONE. (planned release items) | 
 | Unplanned (Total) (SP) | Total story points of unplanned items already DONE. | 
 | Unplanned - For Release (SP) | Unplanned work breakdown:Total story points of unplanned release tickets already DONE. | 
 | Unplanned - Advanced work (SP) | Unplanned work breakdown:Total story points of unplanned items tagged as advance development work that is already development DONE. | 
 | Number of Tickets Done (CT) | Total no. of tickets completed within the sprint or cycle. (Planned and unplanned) | 
 | Total Dropped Planned Tickets (CT) | Total no. of committed/planned release tickets dropped /deprioritized after the completion of sprint/cycle. | 
 | Total Added Tickets (CT) | Total no. of unplanned tickets added after the sprint/cycle completion | 
 | Average Lead Time (Planned) (Duration) | Average time taken for planned  tickets in a Kanban cycle from the creation of ticket to completion by the team.Metric scope is from ticket creatio... | 
 | Average Lead Time (Unplanned) (Duration) | Average time taken for unplanned  tickets in a Kanban cycle from the creation of ticket to completion by the team.Metric scope is from ticket creat... | 
 | Average Cycle Time (Planned) (Duration) | Average time taken for planned tickets in a Kanban cycle from the start of work to completion by the team.Metric scope is from TO DO until it reach... | 
 | Average Cycle Time (Unplanned) (Duration) | Average time taken for unplanned tickets in a Kanban cycle from the start of work to completion by the team.Metric scope is from TO DO until it rea... | 
 | No. of Devs (CT) | No. of developers available | 
 | No. of QAs (CT) | No. of QAs available | 
 | Team Satisfaction Score | Team's satisfaction score of recently completed/concluded sprint/cycle | 
 | Sprint Extended (Y/N) | Was the sprint/cycle extended from the original planned schedule? | 
 | Planned Sprint Completion (%) | Total percentage of story points for committed/planned release tickets completed within a sprint/cycle. | 
 | Planned vs Unplanned (%) | Total percentage of the sum of story points for done planned tickets (committed planned SP) compared to completed total velocity. | 


# Weekly Agile Metrics

---

 | Metrics | Definition / Purpose | 
 | --- | --- | 
 | Date | Reporting date | 
 | Sprint Number | Please add the sprint number ONLY. ex. "1" | 
 | Sprint Start | Start date of Sprint | 
 | Sprint End | End date of Sprint | 
 | % Planned Development Done (%) | Total percentage of story points for committed/planned release tickets that have reached development completion, regardless of whether the ticket i... | 
 | Added Tickets (CT) | No. of tickets added to the sprint/cycle after sprint planning/replenishment. | 
 | Dropped Planned Tickets (CT) | No. of committed/planned release tickets dropped /deprioritized. | 


# Lean-Agile Center of Excellence -

---

 | Pillar # 1: High Performing Organization | - Communicating the business need, urgency, and vision for change | 
 | Pillar # 2: Transparency | - Establishing the metrics
- Communicating progress
- Implementing Lean-Agile focus days with guest speakers, and presenting internal case studies
- Extending Lean-Agile practices to other areas of the company, including Lean Budgets, Lean Portfolio Management, contracts, and human resources |
 | Pillar # 3: Teams of Excellence | - Developing the implementation plan and managing the transformation backlog
- Facilitating Value Stream Identification Workshops and helping define and launch Agile Release Trains
- Participating in critical, initial events like Program Increment (PI) Planning and Inspect and Adapt (I & A)
- Helping to establish relentless improvement |
 | Pillar # 4: Continuous Education and Innovation | - Conducting or sourcing training for executives, managers and leaders, Agile teams, and specialty roles such as Product Owner, Product Manager, Sc...
- Providing coaching and training to ART stakeholders and teams
- Fostering SAFe Communities of Practice (CoPs)
- Benchmarking and connecting with the external community
- Promoting continuing Lean-Agile education |
from: https://www.scaledagileframework.com/lace/


# Engineering Ticket Management

---

61truedefaultlisttrueThis document outlines the processes and best practices for managing Jira tickets within our product team.

# Product Team Jira Boards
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

# Roles and Responsibilities
- Product Manager (PM): Creates and prioritizes the backlog, writes user stories, and accepts completed stories.

- Delivery Manager (DM): Ensures the jira ticket management process runs smoothly.

- Development Team: Picks up tasks from the sprint backlog, updates the status of jira tickets, and provides estimates and feedback.

JIRA Ticket Management Process is a Shared Responsibility
Please remember to keep your JIRA tickets up to date. This includes:
- Updating statuses regularly.

- Adding relevant comments or details.

- Resolving tickets when tasks are complete.

Staying on top of your tickets helps ensure transparency and smooth collaboration across the team.

# Jira Ticket Lifecycle

## Ticket Types
- Epic: Large body of work that can be broken down into a number of smaller tasks (stories, bugs, tasks).

- Story: A user story or a feature.

- Task: A unit of work necessary for project completion.

- Bug: A production problem or error that needs fixing.

- Sub-task: Smaller tasks that are part of a story, task, or bug.

- Defect: Problems found during testing or development.


## Ticket Creation or Refinement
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

## Ticket Labeling
To facilitate easy filtering of tickets for review and reporting purposes, the following labels should be applied in accordance with the provided guidelines.
 | Label | Expected Output | Field Type | 
 | --- | --- | --- | 
 | Dependency | Use to tag dependency tickets requested by external product teams or ART.Format: <year><quarter><pi>-Dependencyex. 2024Q1PI1-Dependency | Label | 
 | Keycloak | Use to tag keycloak related tickets.Format: &ldquo;keycloak&ldquo; | Label | 
 | OlympusStarterOlympusEnterprise | Ticket Management: Project Olympus | Label | 

## Ticket Naming Format
To simplify the identification and understanding of tickets created or added to the backlog, a standardized naming format should be adhered to.
 | Ticket Type | Format | 
 | --- | --- | 
 | Stories, Bug, Task | <Module Impacted> | <Summary of Ticket>Example:
User Authentication | Enable Two-Factor Authentication for Enhanced Security |
 | Sub-task | Developer Subtask: Development [BE], Development [FE], Peer ReviewQA Subtask: Testing, Test Case CreationUI/UX Subtask: DQA | 
 | Defect | <TeamName> | <SprintName> | <Module Impacted> - <Summary of Issues> | 

## Ticket Workflow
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
- After completing all necessary testing, the ticket will meet the team&rsquo;s Definition of Done and be ready for production deployment.

:orange_circle:1f7e0🟠#F4F5F7### Defect
1. New: The ticket is newly created and awaiting triage or assignment.

2. In Progress: The assigned developer has started working on the ticket.

3. Re-Test: The issue is resolved and returned to QA for validation.

4. Re-Open: If the fix does not pass testing, the ticket is reopened for further action.

5. Closed: The issue is resolved, validated by QA, and confirmed as complete.

6. Backlog: The ticket has been reviewed and will be prioritized to future sprints or cycles as agreed with PM.

7. Rejected: The ticket has been reviewed and determined to be invalid, out of scope, or not actionable.


## Ticket Breakdown
For user stories requiring contributions from multiple developers and testers, the work should be divided into multiple subtasks under the parent user story ticket.
This approach ensures clear task ownership, better tracking of individual contributions, and improved coordination among team members.
Additionally, it makes it easier to estimate progress, allocate resources effectively, and address potential blockers promptly, ultimately leading to a more efficient and organized development process.
Each parent ticket must have at least 1 subtask created under it.

## Ticket Estimation
Ticket estimation should follow these guidelines:
1. Parent Ticket Estimation: The parent ticket must include an overall story point estimate, reflecting the total effort required to complete the user story.

2. Subtask Estimation: Each subtask must have its own story point estimate, representing the effort required for its specific task.

3. Estimation Formula: The overall story point estimate for the parent ticket is calculated by summing the story point estimates of all its subtasks.

This approach ensures accurate effort estimation, better resource allocation, and improved tracking of work progress.

# Managing Jira Tickets in a Sprint or Kanban Cycle

## Creating Custom Filter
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


## Creating a Jira Board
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


## Creating a Sprint
Create a sprint:
- Navigate to the Jira board.

- Click on "Create sprint".

1. Provide required information: By using below as reference, update the following information below.

 | Fields | Expected Output | 
 | --- | --- | 
 | Sprint Name | Format: [<year><quarter><pi>] <team name>: <sprint name>ex. [2024Q4PI1] Meliodas: Sprint 1 | 
 | Start and End Date | Indicates the scheduled start and target end date of the sprint. | 
 | Sprint Goals | Must be assigned to PM to provide a clear goal of the planned sprint.Format: To&hellip;.Must be aligned to committed or uncommitted objectives iden... | 

## Creating a Workplan

### Prerequisites
Before creating a plan in Jira, ensure the following:

#### 1. A Sprint Exists
- A sprint is a predefined period during which a set of work (issues) is completed.
How to create a Sprint


#### 2. A Saved Filter Exists
- A saved filter is a customized Jira search that allows you to reuse specific queries to retrieve issues.
How to create a Saved Filter

- Format: [<year><quarter><pi>] <team name>: <sprint name>
ex. [2024Q4PI1] Meliodas: Sprint 1


### Creating a Plan in Jira Using a Saved Filter

#### Step 1: Navigate to the Advanced Roadmaps (if using Jira Software Premium or Jira Align)
- In your Jira dashboard, go to Plans in the top navigation menu.

- Select Create Plan from the dropdown.


#### Step 2: Name Your Plan
- Enter a name for your plan in the Plan Name field.
Format: [<year><quarter><pi>] <team name>: <sprint name>
ex. [2024Q4PI1] Meliodas: Sprint 1

Optionally, you can add a description to help team members understand the scope or purpose of this plan.

#### Step 3: Select a Source for Your Plan
- Under Source, choose Saved Filter.

- In the next dropdown, select the saved filter you previously created.


#### Step 4: Configure the Plan
- Issue Sources: Ensure that the correct filter and Jira board are selected.

- Timeline & View: Configure your plan&rsquo;s timeline view (e.g., by sprint, by epic, by assignee).

- Team Settings: Assign team members or roles to the plan as needed.


#### Step 5: Adjust Plan Settings (Optional)
- You can configure additional settings like Teams, Release Dates, and Sprint details to further customize your plan.

- Visibility: Select whether the plan should be visible to everyone in your organization or only certain team members.


#### Step 6: Click Create to Generate Your Plan
- Once you've configured your plan and verified that the saved filter is correct, click Create to generate the plan.


# Jira Automation: Log Work Start
For metrics purposes, due to the current limitations in available fields and the use of multiple subfields when using the Jira for Google Sheets extension, we need to implement Jira automation to capture the date and time when development starts for each committed ticket using the Logwork field.
Here are the steps to set this up:
1. Go to Jira > Project Settings > Automation.

2. Click Create Rule.

3. Configure the rule as outlined below.


# Jira Automation: Subtasks Creation
To reduce the manual effort involved in creating required subtasks, you can leverage Jira automation.

Here are the steps to set this up:
1. Go to Jira > Project Settings > Automation.

2. Click Create Rule.

3. Configure the rule as outlined below.


# Jira Automation: Story Points from Subtasks
To reduce the manual effort involved in updating parent story points,  configure Jira Automation to automatically sum story points from its subtasks as shown below.

Here are the steps to set this up:
1. Go to Jira > Project Settings > Automation.

2. Click Create Rule.

3. Configure the rule as outlined below.


# Jira Automation: Update Parent Ticket to Done When All Subtasks are Done
To reduce the manual effort involved in updating parent status,  configure Jira Automation to automatically set its status to Done when all availabble subtasks status are set to Done.

Here are the steps to set this up:
1. Go to Jira > Project Settings > Automation.

2. Click Create Rule.

3. Configure the rule as outlined below.


# Jira Automation: Transition Main Issue to In Progress when Subtask is In Progress
To reduce the manual effort involved in updating parent status, automatically transition the main issue (story, task, bug) to In Progress when any of its subtasks is moved to In Progress.

Here are the steps to set this up:
1. Go to Jira > Project Settings > Automation.

2. Click Create Rule.

3. Configure the rule as outlined below.


# Ticket Management Integration
1. Engineering Dashboard (Agile and Operational Metrics)

2. Dev Velocity

3. DORA Metrics

4. Support Engineering Metrics

5. Other Engineering Projects
Dependecy Board

6. Keycloak Engineering

7. Engineering Anxiety Board


# Best Practices
- Clear and Concise Descriptions: Ensure that all tickets have clear and detailed descriptions to avoid ambiguity.

- Regular Updates: Keep the ticket status updated regularly to reflect the current state of work.

- Acceptance Criteria: Define clear acceptance criteria for stories to ensure they meet the expected requirements.

- Estimation: Provide time or story point estimates for tickets during backlog refinement or sprint planning.

- Linking Issues: Link related tickets (e.g., tasks and sub-tasks, bugs to stories) to maintain traceability.

- Ticket Preparedness: Make sure tickets are readily available prior sprint planning to make sure there will be enough time to prepare a workplan.

- Dependency tickets: Tickets must always be created in the Jira project of the team responsible for fulfilling the requirement.

- Integrations: Please ensure JIRA tickets are accurately updated, as these directly integrate into several reports used for tracking progress, resource planning, and decision-making.


# Version History
 | Version | Author | Date | 
 | --- | --- | --- | 
 | v2.0 | Jonabel Villarete | 2025/12/12 | 


# JIRA Ticket Management

---

The following labels must be added to each ticket in the team&rsquo;s Product Backlog.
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


# Ticket Management: Keycloak Engineering Project

---

This document aims to serve as a quick guide for managing tickets in the Keycloak Engineering JIRA Project.

### Jira Project: https://sprouthq.atlassian.net/jira/software/c/projects/KE/boards/256

### Purpose:
To act as the primary project for managing all SSO-related tickets.


#### Board Type: Kanban
Actual Board:

#### Board Filter:

#### Labels:
 | Label | Purpose | 
 | --- | --- | 
 | keycloak | Will automatically detect and gather all Keycloak engineering-related tickets and display them within the project. | 

#### Swimlane:
 | Name | Purpose | 
 | --- | --- | 
 | HR ART | helps in identifying all tickets on the HR side. | 
 | PR ART | helps in identifying all tickets on the Payroll side. | 
 | ECOSYSTEM ART | helps in identifying all tickets on the Ecosystem side. | 

#### Workflow:
 | Status | Use | 
 | --- | --- | 
 | Backlog | Initial status of all newly created ticket. | 
 | To Do | Once a ticket is committed for work in the cycle, this status will enable it to be displayed on the active Kanban board. | 
 | In Progress | Indicates that work on the ticket is already underway. | 
 | Done | Completed ticket based on the team&rsquo;s Definition of Done. | 


# Ticket Management: Engineering Anxiety Project

---

This document aims to serve as a quick guide for managing tickets in the Keycloak Engineering JIRA Project.

### Jira Project: https://sprouthq.atlassian.net/jira/software/c/projects/EAB/boards/262/backlog

### Purpose:
To act as the primary project for managing all support tickets that requires investigation effort from Engineering teams.

#### Available Boards:
 | Name | Type | Purpose | 
 | --- | --- | --- | 
 | EAB Board | Kanban | To filter all tickets related to issue investigations or other requests | 
 | EAB Board - Development | Kanban | To filter all tickets identified as bugs or enhancements that may need additional prioritization, refinement, and planning to be completed. | 

#### Actual Board:
EAB Board
EAB Board - Development

#### Board Filter:

#### EAB Board
EAB Board - Development

#### Required Fields:
 | Label | Purpose | 
 | --- | --- | 
 | Issue Type | Specifies the nature of the issue (e.g., Investigation, Bug, Task, Story). | 
 | Summary | A brief overview or title of the issue. | 
 | Priority Level | Indicates the urgency of the issue (e.g., P1, P2, P3, P4). | 
 | Initial Investigation | Notes or findings from the first assessment of the issue. | 
 | Affected product | Identifies the product or component impacted by the issue. | 
 | Assignee | The team member responsible for addressing the issue. | 

#### Swimlane:

#### Workflow:
 | Status | Use | 
 | --- | --- | 
 | Backlog | Initial status of all newly created ticket. | 
 | To Do | Once a ticket is committed for work in the cycle, this status will enable it to be displayed on the active Kanban board. | 
 | In Progress | Indicates that work on the ticket is already underway. | 
 | Done | Completed ticket based on the team&rsquo;s Definition of Done. | 

### How to reflect tickets in subteam boards for tracking:
1. Add EAB project in Jira board filter.

1. Depending on your board filter condition, update ticket as needed.


# Ticket Management: Autobots Automation Project

---

This document aims to serve as a quick guide for managing tickets in the Autobots Automation JIRA Project.

### Jira Project: https://sprouthq.atlassian.net/jira/software/c/projects/AA/boards/251

### Purpose:
This JIRA project serves as the primary platform for managing all tasks and activities of the Autobots team.

#### Board Type: Kanban

#### Actual Board:
(Autobots Board)
(Autobots Requests)
(Autobots Issues)
 | Board Name | Purpose | 
 | --- | --- | 
 | Autobots Board | Jira board where automation tasks assigned to the Autobots team are being managed. | 
 | Autobots Requests | Jira board where automation tasks assigned to the Autobots team specifically for Performance testing requests are being managed. | 
 | Autobots Issues | Jira board used by the Autobots team to track product-specific issues that require developer intervention. | 

#### Board Filter:
(Autobots Board)
(Autobots Requests)
(Autobots Issues)

#### Swimlane:

#### Required Fields:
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

#### Required Labels:
 | Label | Purpose | 
 | --- | --- | 
 | autobots | Identifies all Autobots team tickets. This is automatically added by Jira automation upon creation of new tickets. | 
 | AutobotsPerf | The team member responsible for addressing the issue. | 

#### Issue Type:
 | Issue Type | Use | 
 | --- | --- | 
 | Automation Items | Autobots automation tasks or performance testing requests. | 
 | Tasks | Product specific issue investigation tasks. | 
 | Bug | Confirmed bugs for product team prioritization. | 
 | Story | Confirmed for enhancements for product team prioritization. | 

#### Workflow:
 | Status | Use | 
 | --- | --- | 
 | Backlog | Initial status of all newly created ticket. | 
 | To Do | Once a ticket is committed for work in the cycle, this status will enable it to be displayed on the active Kanban board. | 
 | In Progress | Indicates that work on the ticket is already underway. | 
 | For PR | Ticket is now ready for PR review. | 
 | Done | Completed ticket based on the team&rsquo;s Definition of Done. | 


# Ticket Management: Payroll Engineering Project

---

This document aims to serve as a quick guide for managing tickets in the Autobots Automation JIRA Project.

### Jira Project: https://sprouthq.atlassian.net/jira/software/c/projects/SP/boards/5/backlog

## Purpose:
This JIRA project serves as the primary platform for managing all tasks and activities of the Payroll Celestial team.

### Board Type: Scrum, Kanban

### Actual Boards:
Grand Cross (Scrum)
Grand Cross (Kanban)
Meliodas (Scrum)
Meliodas (Kanban)

#### Board Filter:

#### Required Fields:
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

#### Required Labels:
 | Label | Purpose | 
 | --- | --- | 
 | meliodas OR grandcross | Identifies tickets per subteam. | 
 | sprint or cycle label (ex. Meliodas2024Q1PI1C1, GrandCross2024Q1PI1S1, Camelot2024Q1PI1C1) | To identify which sprint or cycle the ticket was worked on. | 
 | unplanned | To identify tickets that was included mid sprint or cycle in the backlog. | 
 | investigation | To identify investigation support tickets the developers worked on. | 
 | hotfix | To identify patch deployed tickets. | 

#### Swimlanes:

#### Ticket Workflow:
 | Status | Use | 
 | --- | --- | 
 | Backlog | Initial status of all newly created ticket. | 
 | To Do | Once a ticket is committed for work in the sprint/cycle. | 
 | In Progress | Indicates that development work on the ticket is already underway. | 
 | PR Review | Ticket is now ready for PR review. | 
 | For Testing | Ticket is ready for QA testing. | 
 | Clean Pass | Ticket is now ready to be tested in the Staging environment. | 
 | Done | Completed ticket based on the team&rsquo;s Definition of Done. | 


# Ticket Management: Project Olympus

---

none## 1. Jira Ticket Types
- Initiative &ndash; High-level strategic objective representing major business goals or projects.

- Epic &ndash; A large body of work that can be broken down into smaller tasks (stories).

- Story &ndash; A specific piece of functionality or feature expressed from an end-user perspective.

- Bug &ndash; A defect or issue that needs fixing to restore expected behavior.

- Task &ndash; Any work that doesn&rsquo;t fit neatly as a story or bug (e.g., configuration, analysis).


## 2. Hierarchy of Tickets
The recommended hierarchy ensures alignment from strategic goals down to actionable tasks:
Initiatives &ndash; Represent key business objectives or major modules of a project.
Example: In Project Olympus, an initiative could be User Onboarding Module.Epics &ndash; Break down an initiative into submodules or major features.
Example: Within User Onboarding Module, there could be epics like Registration Flow or Email Verification.Stories &ndash; Decompose each epic into user stories that describe specific functionalities, like
&ldquo;As a user, I can reset my password.&rdquo;1.

2. Bugs &ndash; Can be linked to the relevant story or epic to ensure fixes are traceable.

This hierarchy helps ensure strategic objectives translate into clearly trackable and actionable work items.

## 3. Standard Ticket Summary Format
A consistent summary (title) format makes tickets easily understood at a glance and aids in searching, reporting, and prioritization.
Recommended format:
[Module/Initiative] - [Epic/Submodule] - [Action/Feature/Issue]Examples:
- Olympus - User Onboarding - Registration Flow Enhancement

- Olympus - Payments - Fix double charge bug

- Olympus - Analytics - Add daily active user metric

Why this is important:
- Clarity &ndash; Everyone quickly understands the scope and context.

- Searchability &ndash; Easy to find related tickets using keywords.

- Traceability &ndash; Immediate linkage back to initiative and epic.


## 4. Labeling for Reporting and Filtering
To make it easy to filter and report on all Project Olympus tickets, establish a consistent labeling scheme:
Required Labels:
- OlympusStarter &ndash; Applied when the ticket is specifically for the Starter version.

- OlympusEnterprise &ndash; Applied when the ticket is specifically for the Enterprise version.

This enables powerful filtering and reporting. For example:
- View all Olympus tickets: search labels = Olympus*.

- View only Starter tickets: search labels = olympus AND labels = OlympusStarter.

- View only Enterprise tickets: search labels = olympus AND labels = OlympusEnterprise.

Benefits:
- Easy Reporting &ndash; Quickly generate dashboards and progress reports per edition.

- Clear Segmentation &ndash; Ensures accurate tracking of work across different product tiers.

- Scalability &ndash; Supports future additions (e.g., OlympusPro) without changing existing structure.


# Google Calendar Invites Template

---

16falsedisclisttrueThis document serves as a reference guide for the standard format of Google team calendar invites sent to the product engineering teams.

## Sprint Planning or Replenishment Meetings
 | Section | Format | 
 | --- | --- | 
 | Event Title | <Subteam>: Sprint Planning - <Sprint Name><Subteam>: Replenishment Meeting - <Cycle Name>Ex. Meliodas: Sprint Planning - Sprint 1 | 
 | Event Description | Quarter: <quarter><pi>Sprint Start: <mm/dd/yyyy>Sprint End: <mm/dd/yyyy>Ex.Quarter: Q1PI1
Sprint Start: 01/13/2025
Sprint End: 01/24/2025 |
 | Event Host | Engineering Calendar | 

## Production Deployment or Patch Deployment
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


# Transforming from Agile to Agile Delivery Management

---

Transforming Agile Delivery Management

### Introduction
The Agile landscape is constantly evolving, and so must our roles, practices, and approaches.

### What is Agile Delivery Management?
Agile Delivery Management ensures the efficient delivery of high-quality products by aligning Agile teams with business goals and customer needs.
- Accountability for Delivery: Ensuring the team meets commitments to deliver value incrementally.

- End-to-End Collaboration: Coordinating across teams, stakeholders, and business units.

- Continuous Improvement: Driving innovation and iterative enhancements to workflows and outcomes.

- Business and Customer Alignment: Linking delivery efforts to organizational and customer objectives.


### Key Roles and Responsibilities of a Delivery Manager
As we transition to Delivery Managers, here are the roles and responsibilities:
Delivery Oversight
- Monitor and track delivery progress.

- Remove delivery blockers and manage risks proactively.

- Ensure adherence to timelines and quality standards.

Team Coaching and Mentorship
- Foster Agile practices and principles within the team.

- Promote self-organization and empowerment.

- Coach teams on iterative planning and incremental delivery.

Stakeholder Communication
- Act as the primary point of contact for stakeholders.

- Align team deliverables with business goals and customer expectations together with the Product Managers.

- Provide transparent reporting on progress, risks, and achievements.

Flow Optimization
- Drive continuous improvement through retrospectives and feedback.

- Implement process enhancements to improve flow and reduce bottlenecks.

- Track and measure team performance using Agile metrics.


### Transforming from Scrum Masters to Delivery Managers

#### Key Differences
 | Aspect | Scrum Master | Delivery Manager | 
 | --- | --- | --- | 
 | Focus | Scrum framework and team dynamics | Delivery outcomes and stakeholder goals | 
 | Accountability | Team performance and process adherence | End-to-end delivery of value | 
 | Stakeholder Management | Limited | Broad, including cross-team alignment | 
 | Risk Management | Facilitation | Proactive management and escalation | 

#### What Changes for You?
- Broader Scope: Shift from coaching individual teams to managing overall delivery.

- Outcome Orientation: Focus on business impact, not just Agile practices.

- Enhanced Communication: Engage deeply with stakeholders to align priorities and manage expectations.

- Metrics-Driven Approach: Use data to track and enhance delivery performance.


### Metrics for Agile Delivery Management (In Progress)
To measure success, we will track the following metrics:

#### Delivery Metrics
- Iteration Completion Rate: Percentage of planned work delivered in an iteration.

- Program Increment Objectives: Achievement rate of PI goals.

- Cycle Time: Time taken to complete a work item from start to finish.


#### Team Health Metrics
- Team Engagement: Measured through surveys and feedback.

- Team Predictability: Variance between committed and delivered work.


#### Stakeholder Metrics
- Stakeholder Satisfaction Score: Feedback from stakeholders on delivery and communication.

- Alignment Score: Degree of alignment between team priorities and business goals.


#### Value Metrics
- Customer Impact: Feedback and adoption rates of delivered features.

- Business Outcomes: Contribution to revenue, user engagement, or other business goals.


### Next Steps for the Team
Training and Upskilling
- Participate in workshops on Delivery Management practices.

- Obtain certifications (e.g., SAFe Release Train Engineer, PMI-ACP).

Adopt New Practices
- Start incorporating delivery metrics into team dashboards.

- Focus on cross-team collaboration and stakeholder engagement.

Transition Plan
- Define clear handovers for Scrum Master-specific duties.

- Align with leadership on new responsibilities and expectations.

Feedback and Continuous Improvement
- Share insights and challenges during retrospectives.

- Iterate on this transformation plan based on team feedback.


### Resources
- SAFe Framework Overview

- Agile Delivery Manager Role Guide

- Best Practices for ART Engineers

This transformation is an exciting opportunity for us to elevate our impact on the organization.
Let&rsquo;s embrace this journey together and make Agile Delivery Management a cornerstone of our success!


# Product & Delivery Managers Collaboration: A RACI-Based Approach

---

:info:atlassian-info#E3FCEFLegend:
- R (Responsible): The person or role who completes the task.

- A (Accountable): The person who ensures the task is completed.

- C (Consulted): Those who provide input or guidance but do not execute the task.

- I (Informed): Those who need to be kept up to date on progress but are not actively involved.

Purpose:
To define and align the roles and responsibilities of Product Managers (PMs) and Delivery Managers (DMs) across key activities using the RACI framework.
 | --- | --- | --- | 
 | Discovery | 
 | Ensures all technical requirements are thoroughly discussed and documented before implementation begins. Facilitates alignment meetings with Soluti... | C, I | R, A | 
 | Provide preliminary team capacity for the scope, timeline, and resource needs of the project roadmap. | R, A | C, I | 
 | Collaborative brainstorming, early-stage meeting to align ideas, clarify goals, and explore solutions. | C, I | R, A | 
 | Tracks delivery metrics such as Agile, DORA and Team KPIs. Set key dates for milestones, Agile ceremonies and release activities. | R, A | C, I | 
 | Planning | 
 | Creates detailed and actionable product tickets which includes clear User Acceptance Criteria, priorities, relevant tags or components, and be link... | C, I | R, A | 
 | Facilitates Agile ceremonies to maintain rhythm and structure in team collaboration. This includes leading sprint planning, backlog refinement, dai... | R, A | C, I | 
 | Work together during refinement and planning to identify both internal and external dependencies. This involves analyzing stories to find tasks tha... | C, I | R, A | 
 | Takes the lead in coordinating dependencies across teams and functions. This involves direct communication with other teams, setting mutual deadlin... | R, A | C, I | 
 | Ensures every ticket slated for a sprint has an estimate. | R, A | C, I | 
 | Identifies risks within the requirements before implementation begins. This includes spotting unclear scope, assumptions that may not hold, or miss... | C, I | R, A | 
 | Assess risks related to delivery feasibility, such as limited team capacity, overlapping project work, or scheduling constraints like holidays or u... | R, A | C, I | 
 | Ensure that any work requiring shared services coordination (e.g., DevOps, SecOps, etc) is planned and communicated well in advance. Creates and as... | R, A | C, I | 
 | Handle client activation request intake from customers. Requests are prioritized and aligned with internal delivery timelines to ensure seamless on... | C, I | R, A | 
 | Once a client activation is scheduled, coordinate the activities required for a successful activation. Monitor progress against the activation plan... | C, I | R, A | 
 | Development & Testing | 
 | Managing and coordinating mid-sprint changes specifically related to patches. It includes facilitating communication among stakeholders, ensuring c... | R, A | C, I | 
 | Approving Defects in to Bugs. Once identified, these bugs are routed for backlog placement and prioritization. | C, I | R, A | 
 | Providing coaching and mentoring to team members. This helps enhance individual skill sets, fosters team collaboration, and supports a culture of c... | R, A | C, I | 
 | Maintains detailed technical documentation, including solution architecture diagrams, comprehensive API documentation, and Swagger files. These doc... | R, A | C, I | 
 | Preparation and upkeep of product documentation. This includes creating Product Requirement Documents (PRDs), user guides, user flow diagrams, and ... | C, I | R, A | 
 | Release | 
 | Preparing internal release documentation to ensure seamless communication and execution during releases. It includes compiling internal release not... | R, A | C, I | 
 | Producing client-facing release notes. These documents summarize new features, improvements, and bug fixes in a way that is easy for clients to und... | C, I | R, A | 
This document outlines distinct responsibilities between PMs and DMs, identifies key decision-makers, and highlights areas requiring consultation or communication, with the goal of improving efficiency and reducing role ambiguity.
Workshop Whiteboard Link: https://miro.com/app/board/uXjVLptSvYM=/


# Mental Frameworks

---

 | Frameworks | Details | Target date for Presentation and Documentation | Status | Assignee | 
 | --- | --- | --- | --- | --- | 
 | Iron Triangle - | 1. Timeline
2. Scope
3. Resource | 10/10/2025 | Ready For PresentationYellow | @@user |
 | People, Process, Tools |  | 8/15/2025 | DoneGreen | @@user | 
 | Path to Production |  |  | TODO | @@user | 
 | 2MB Thinking/ Keep it simpleMindfulnessNever AssumeStop Gap |  | 10/17/2025 | TODO | @@user | 
 | 5 Legacy Drivers |  |  | DoneGreen | Done - Needs but documentation | 
 | Maslow&rsquo;s Heirarchy of Needs |  | 10/10/2025 | Ready For PresentationYellow | @@user | 
 | 5 Whys |  | 10/3/2025 | Ready For PresentationYellow | @@user | 
 | Anticipatory vs Reactive Thinking |  |  |  | RTE - after all are done, RTE to create an exercise for application. | 
 | SCARF and Handling Difficult Conversation |  | 10/10/2025 | TODO | @@user @@user | 
 | BLUF (Reporting) | 1. Key Metrics
2. Highlights
3. Risks & Mitigations
4. Next Actions / Asks |  | TODO | @@user |
 | Elevator Pitch (Presenting) | 1. Start with a Hook (5-10 seconds)
1. Describe the Problem (10-15 seconds)
1. Present Your Solution (10-20 seconds)
1. Show the Value (10-15 seconds)
1. Call to Action or Next Steps (5-10 seconds) | 10/24/2025 | TODO | @@user |
 | Sandwich Method (Giving feedback) | Eisenhower Matrix | 1. Do
2. Schedule
3. Delegate
4. Delete | 10/3/2025 | Ready For PresentationYellow | @@user |
 | Coin Model | 1. Context
2. Observation
3. Impact
4. Next step | 8/8/2025 | DoneGreen | @@user |


# Mastering Feedback: The COIN Model

---


### House Rules
- Give attention and participate


### Enrollment
- Who here has a hard time on providing constructive feedback (We don&rsquo;t call them negative feedback, since we push for improvement)

"The single biggest problem in communication is the illusion that it has taken place."
&mdash; George Bernard Shaw
&ldquo;We are after the outcome. Don&rsquo;t stop until the outcome is served:

### Introduction
Title: "Mastering Feedback: The COIN Model"
&ldquo;Today we&rsquo;re going to learn a simple yet powerful way to give feedback with clarity and care &mdash; the COIN Model.

### Why Feedback Matters
Key Points:
- Feedback drives growth and improvement.

- Poorly given feedback can cause defensiveness or misunderstanding.

&ldquo;Feedback is essential in any team or relationship.

### What is COIN?
Key Points:
C &ndash; Context
O &ndash; Observation
I &ndash; Impact
N &ndash; Next Step&ldquo;COIN is an acronym that stands for Context, Observation, Impact, and Next Step.

### C: Context
Key Points:
- Set the scene: When and where.

- Be specific.
&ldquo;Start by setting the context so the person knows exactly which moment you&rsquo;re talking about.


### O: Observation
Key Points:
- State what you saw or heard.

- Avoid judgment or interpretation.
&ldquo;This is about the facts, not feelings or assumptions.


### I: Impact
Key Points:
- Explain the effect on the team, project, or results.

&ldquo;This helps the other person understand why the feedback matters &mdash; the bigger picture.&rdquo;

### N: Next Step
Key Points:
- Suggest a better approach for the future.

&ldquo;This is where feedback becomes forward-looking and constructive.&rdquo;
Positive and Constructive Feedback Example:
Scenario 1: X and Y discussing another topic mid meeting
C: &ldquo;In last week&rsquo;s L10 meeting&hellip;&rdquo;
O: &ldquo;Discussing another topic. It may be something important&rdquo;
I: &ldquo;But you both missed the learning about prioritization which is one of the hard points you are working on.
N: &ldquo;Next time, what we could do is set a separate discussion and try to compartmentalize the meeting for it&rsquo;s intended purpose&rdquo;
Scenario 2: (From 5 Legacy) A guard not letting the an employee inside
C: &ldquo;This morning, as you arrived at the main entrance&hellip;&rdquo;
O: &ldquo;&hellip;I noticed you were wearing shorts, which is against our company&rsquo;s dress code policy.&rdquo;
I: &ldquo;This means I can&rsquo;t allow you to enter the premises as it would go against security and compliance requirements.
N: &ldquo;If possible, could you change into attire that meets the dress code or speak with the building Admin so they can assist with an exception or guidance?&rdquo;
Let the team answer
Scenario 3: QA silent on refinement while discussing an owned module
C: &ldquo;In yesterday&rsquo;s backlog refinement meeting at 10 a.m., when we were discussing the test plan and strategy&hellip;&rdquo;
O: &ldquo;&hellip;you didn&rsquo;t share any input or comments, even though the stories involved the navigation module you&rsquo;ve been working on.&rdquo;
I: &ldquo;This meant the team didn&rsquo;t benefit from your knowledge, and we might have missed potential technical challenges or better approaches.
N: &ldquo;Next time, can we share your thoughts, especially when the discussion is about areas you have direct experience with.
Scenario 4: A developer pushed code to production without running all the necessary precautions, which caused a bug in the live environment.
C: During yesterday&rsquo;s release deployment for version 3.2 at 3 p.m., right before we pushed the update to production&hellip;&rdquo;
O: &ldquo;&hellip;you skipped a a process on the deployment.&rdquo;
I: &ldquo;This caused a regression bug in the login flow, which resulted in 120 failed login attempts from customers before we rolled back.
N: &ldquo;Next time, please make sure we run through the checklist properly during deployment, even if we&rsquo;re behind schedule.

### Key Takeaways: Why Learn COIN
Key Points:
- Reduces misunderstandings.

- The weight of the impact would provide further context and push for the next step.

- Builds trust and respect when explained properly, shows that you are both on the same team

- Encourages continuous improvement.

- Works for both positive and constructive feedback.

- COIN makes feedback clear, respectful, and actionable.

&ldquo;Learning COIN helps us deliver feedback that people can actually use without feeling attacked.&rdquo;

### 5-5 minute Activity: &ldquo;Feedback Role Play&rdquo;
1. Partner up with the person on your side as a communicator and communicatee

2. One positive and one negative

3. Each person thinks of a real or fictional scenario (e.g., missed deadline, great teamwork).

4. Timer starts now

5. Reverse at 5 minute mark

6. Pick 2 lucky winners to share

7. Group debrief: How did it feel to give/receive COIN feedback?

&ldquo;Now we&rsquo;re going to practice COIN. You&rsquo;ll see how much easier and more comfortable feedback feels when it&rsquo;s structured.&rdquo;
&ldquo;Remember &mdash; feedback is a gift. The COIN model helps make sure that gift is well-wrapped and easy to accept.&rdquo;
Add label


# The Constraint Compass & the Needs Ladder: Iron Triangle of Constraints + Maslow’s Hierarchy of Needs

---


## Iron Triangle: Quick and practical explanation
- What it is: Every delivery balances Scope, Time, and Capacity (people/money).

- How to use:
Time fixed (hard date): cut scope or add capacity. ( Time = Scope x Capacity )

- Scope fixed (must-have features): extend time or add capacity. ( Scope = Time x Capacity )

- Capacity fixed (team can&rsquo;t grow): cut scope or extend time. ( Capacity = Time x Scope )


## Maslow (B-SAFE) &mdash; Quick, practical guide.
Lets make this much more simple by using B-SAFE and relate it to us as leaders
- B &mdash; Body basics (physiological): working tools, stable environments, reasonable hours.

- S &mdash; Security (safety): psychological safety, clear priorities, predictable process.

- A &mdash; Affiliation (belonging): team rituals, pairing, shared wins across Dev/QA.

- F &mdash; Feeling of worth (esteem): recognition, ownership, visible growth paths.

- E &mdash; Expansion (self-actualization): autonomy, stretch work, technical leadership.


## Marrying them: &ldquo;Triangle &times; B-SAFE&rdquo; playbook

## Name the project constraint (Triangle)
1. Pick the fixed edge: Time, Scope, or Capacity.

2. Choose the levers: Which two will flex? (make it explicit)

3. Set the quality floor: what will not be compromised.


## De-risk with a B-SAFE sweep
Ask &ldquo;Which B-SAFE letter is lowest right now?&rdquo; Then pick targeted actions:
 | If this is low&hellip; | You&rsquo;ll see&hellip; | Fix it by&hellip; | 
 | --- | --- | --- | 
 | B (Body basics) | flaky envs, slow laptops, long builds | invest in env stability; cut scope to fund tool time | 
 | S (Security) | silence in standups, risk hiding | publish priorities; write risk/rollback; blameless reviews | 
 | A (Affiliation) | Dev/QA friction, throw-overs | pairing rotation; shared demo; common metrics | 
 | F (Feeling of worth) | disengagement, low ownership | visible recognition; rotate design/docs ownership | 
 | E (Expansion) | plateaued seniors, stagnation | carve stretch items; autonomy with guardrails | 
Rule of thumb:
Fix the leak before you pour more water.
If a basic team need is unmet (B-SAFE), changing Time/Scope/Capacity won&rsquo;t help.
- The Triangle is what you change to hit a date (time, scope, people).

- B-SAFE is whether the team can actually use that plan.

Your plan is only as strong as the lowest B-SAFE letter.

## Quick examples (spot the leak → tiny fix → then move the Triangle)
B &mdash; Body basics low (flaky CI): Adding people (Capacity) won&rsquo;t help if everyone&rsquo;s waiting on red builds.
Tiny fix: stabilize CI or cut scope to fund build work → then adjust time/scope.S &mdash; Security low (fear/unclear priorities): Extending Time won&rsquo;t stop last-minute surprises if folks hide risks.
Tiny fix: publish top-5 priorities + risk/rollback → then decide scope/capacity.A &mdash; Affiliation low (Dev/QA friction): Cutting Scope won&rsquo;t prevent ping-pong bugs.
Tiny fix: joint story kickoff + shared DOD → then pick what ships now vs later.F &mdash; Feeling of worth low (no ownership): Adding Capacity creates more passengers.
Tiny fix: give clear ownership/recognition → then plan resourcing.- E &mdash; Expansion low (plateaued seniors): Seniors stuck firefighting → rotate &ldquo;innovation slot&rdquo; each sprint → hold capacity, lower scope WIP by 1 to protect it.


# Rollout for Delivery Management

---


### Summary
Product Success for Delivery Management --> coordinates end-to-end product rollouts so features reach users, are supported, and drive adoption.

## Scope & Objectives
- Ensure successful rollouts from PI planning → public launch → post-launch feedback.

- Drive alignment across PGMs/PMs, support teams (CA/SE/CS), GTM/marketing, and ops.

- Guarantee rollout knowledge transfer, release notes, dogfooding, monitoring, and support readiness.

- Collect adoption metrics and feedback; return insights to PMs for iteration.


## Primary Responsibilities (Product Success Owns)
- Project Management: rollout plan, milestones.

- Early Alignment: partner with PGMs/PMs during PI planning to identify rollout needs.

- Rollout Strategy: define dogfooding, staged releases, early-adopter cohorts, public launch approach.

- Stakeholder Coordination: align CA/SE/CS, GTM, implementation teams.

- Deliverable Oversight: release notes, rollout knowledge transfer, migration steps, monitoring readiness.

- Tracking & Escalation: monitor progress, follow up, escalate blockers.

- Post-launch Analysis: adoption, support volume, top issues → report for PM/PGM.


## Deliverables / Artifacts
- Standard Rollout Checklist Template.

- Timeline & RACI: milestones, owners, dependencies.

- Templates: Release Notes, stakeholder comms.

- Dogfooding / Early-Adopter Reports.

- Post-launch Report: adoption metrics, support issues, recommendations.


## Primary Contacts / POCs
- Core Tribe → PGM Francis | Product Director: Iras

- Fintech → PGM Cookie

- SAIL → PGM VK


### How to Engage
1. At PI planning, request alignment with the PGM to confirm rollout scope and strategy.

2. Coordinate with PMs for technical docs and details.

3. Confirm support readiness with CA/SE/CS leads.


## Tools & Docs
- Rollout Playbook (process, templates, examples).

- Notion: Product Success page (single source of truth).

- Google Slides: program deck & timeline.


## Current Short-Term Priorities (as of September 2025)
- Core tribe & payroll releases.

- Echo migration & rollouts.

- Wayfinder planning & rollouts.

- AI adoption improvements (Belle leading AI work).


## Example Rollout Flow
1. PI Planning: identify feature, owners, scope.

2. Define Strategy: dogfooding, staged rollout, target customers.

3. Align Support Teams: training, runbooks, SLAs, escalation path.

4. Create Checklist & Timeline: assign owners, tickets.

5. Execute Rollout: track, resolve blockers.

6. Post-launch: collect adoption data, support issues → prepare report.


## Example Rollout Checklist
- PI item identified & prioritized.

- PGM alignment on GTM & target segments.

- PM delivers docs & training materials.

- Support readiness confirmed (CA/SE/CS trained, SLAs set).

- Early-adopter/dogfooding plan established.

- Release notes & comms drafted + approved.

- Deployment & rollback/fallback plan defined.

- Monitoring & success metrics agreed (adoption, errors, support).

- Post-launch review scheduled (2&ndash;4 weeks after launch).


## RACI Summary
- PM: feature design, technical docs, training content.

- PGM: GTM strategy, pricing/segmentation, senior alignment.

- CA/SE/CS: support readiness, implementation, enablement.

- Product Success (DM): manage rollout, coordinate, track, escalate.


## Next Practical Steps
- Product Success team:
Build standard Rollout Checklist template .

- Build RACI template .

Tribes:
- List PI features needing rollouts.

- Share PM + PGM contacts with Product Success.

Product Success:
- Schedule alignment with each PGM before PI freeze.

- Create rollout backlog tickets with checklist attached.

- Track all in Notion or Jira or Confluence.


# Environment Setup

---

12falsedefaultlisttrue# HR and Payroll Setup

## HR (HALF-SYNC)
 | ### Steps | ### Notes | ### Doer | 
 | --- | --- | --- | 
 | 1. File a request ticket to DBA Board for a blank db, HR-Only setup. | Request for the following:1. DB Name
2. API Creds (Client Secret and ID) ** as needed
For Prioritization by: Platform Ops IM (@@user/ @@user ) | Requestor |
 | 1. File a request ticket to HR Eternals Board for the HR Site setup | Note the following in the ticket:1. Same URL with above request (ex. eco.hrtest.ph)
2. DB Name
For Prioritization by: HR ART RTE (@@user) | Requestor |

## Payroll (PAYROLL ONLY)
 | ### Steps | ### Notes | ### Doer | 
 | --- | --- | --- | 
 | 1. Create a payroll company here. | Requestor will receive login credentials. Take note of Company Code (ex: SAI01\admin) | Requestor | 

## HR and Payroll (FULL-SYNC)
 | ### Steps | ### Notes | ### Doer | 
 | --- | --- | --- | 
 | 1. Create a payroll company here. | Requestor will receive login credentials. Take note of Company Code (ex: SAI01\admin) | Requestor | 
 | 1. File a request ticket to DBA Board for a blank db, full-sync setup. | Note the following in the ticket:1. Company Code
2. Use Default Company in HR (CompanyID = 1) for syncing
Then request for the following:1. DB Name
2. API Creds (Client Secret and ID) ** as needed
For Prioritization by: Platform Ops IM (@@user / @@user ) | Requestor |
 | 1. File a request ticket to HR Eternals Board for the HR Site setup | Note the following in the ticket:1. Same URL with above request (ex. eco.hrtest.ph)
2. DB Name
For Prioritization by: HR ART RTE (@@user) | Requestor |
 | 1. File a request ticket to DBA Board for connection of HR and Payroll sites. | For Prioritization by: Platform Ops IM (@@user / @@user ) | Requestor | 

## HR and Payroll (FULL-SYNC with SSO)
 | ### Steps | ### Notes | ### Doer | 
 | --- | --- | --- | 
 | 1. Create a payroll company here. | Requestor will receive login credentials. Take note of Company Code (ex: SAI01\admin) | Requestor | 
 | 1. File a request ticket to DBA Board for a blank db, full-sync setup. | Note the following in the ticket:1. Company Code
2. Use Default Company in HR (CompanyID = 1) for syncing
Then request for the following:1. DB Name
2. API Creds (Client Secret and ID) ** as needed
For Prioritization by: Platform Ops IM (@@user / @@user ) | Requestor |
 | 1. File a request ticket to L3 Board for the realm creation | Note the following in the ticket:1. Preferred URL (ex. eco.hrtest.ph)
For Prioritization by: L3 Lead (@@user ) | Requestor |
 | 1. File a request ticket to HR Eternals Board for the HR Site setup | Note the following in the ticket:1. Same URL with above request (ex. eco.hrtest.ph)
2. DB Name
For Prioritization by: HR ART RTE (@@user) | Requestor |
 | 1. File a request ticket to Payroll Ops Board for the Payroll Site setup | Note the following in the ticket:1. Realm (ex. eco is the realm of eco.hrtest.ph)
2. Preferred payroll site name.
For Prioritization by: Platform Ops IM (@@user / @@user ) | Requestor |
 | 1. File a request ticket to Payroll Board for the DB validation needed | Ask to check the following:1. Check feature flag for SSO is ON
2. URL is added to PayrollMasterClient table
For Prioritization by: Payroll ART RTE (@@user) | Requestor |

# Ecosystem Dashboard Setup

## Ecosystem Only
 | ### Steps | ### Notes | ### Doer | 
 | --- | --- | --- | 
 | 1. Create a payroll company here. | Requestor will receive login credentials. Take note of Company Code (ex: SAI01\admin) | Requestor | 
 | 1. Request for HR account with SSO enabled | Follow steps listed under HR and Payroll (FULL-SYNC with SSO) | Requestor | 
 | 1. File a request ticket to Ecosystem Task Board for the provisioning of ecosystem in Keycloak and Database | For Prioritization by: Ecosystem ART RTE (@@user ) | Requestor | 
 | 1. Manually insert product record to database for the provisioned account. | Note: When new marketplace is available, this manual step can already be skipped | @@user/ @@user | 
 | 1. Run Database migration |  | @@user / @@user | 
 | 1. Turn ON Feature Flag |  | @@user | 

## Ecosystem and Onboarding without Manatal
 | ### Steps | ### Notes | ### Doer | 
 | --- | --- | --- | 
 | 1. Create a payroll company here. | Requestor will receive login credentials. Take note of Company Code (ex: SAI01\admin) | Requestor | 
 | 1. Request for HR account with SSO enabled | Follow steps listed under HR and Payroll (FULL-SYNC with SSO) | Requestor | 
 | 1. File a request ticket to Ecosystem Task Board for the provisioning of ecosystem in Keycloak and Database | For Prioritization by: Ecosystem ART RTE (@@user ) | Requestor | 
 | 1. Manually insert product record to database for the provisioned account. | Note: When new marketplace is available, this manual step can already be skipped | @@user/ @@user | 
 | 1. Run Database migration |  | @@user / @@user | 
 | 1. Turn ON Feature Flag |  | @@user | 
 | 1. Setup client ID and secret key from HR in the database | This is a manual step to allow Ecosystem dashboard to call save employee API from HR. | @@user/ @@user | 

## Ecosystem and Onboarding with Manatal
 | ### Steps | ### Notes | ### Doer | 
 | --- | --- | --- | 
 | 1. Create a payroll company here. | Requestor will receive login credentials. Take note of Company Code (ex: SAI01\admin) | Requestor | 
 | 1. Request for HR account with SSO enabled | Follow steps listed under HR and Payroll (FULL-SYNC with SSO) | Requestor | 
 | 1. File a request ticket to Ecosystem Task Board for the provisioning of ecosystem in Keycloak and Database | For Prioritization by: Ecosystem ART RTE (@@user ) | Requestor | 
 | 1. Manually insert product record to database for the provisioned account. | Note: When new marketplace is available, this manual step can already be skipped | @@user/ @@user | 
 | 1. Run Database migration |  | @@user / @@user | 
 | 1. Turn ON Feature Flag |  | @@user | 
 | 1. Setup client ID and secret key from HR in the database | This is a manual step to allow Ecosystem dashboard to call save employee API from HR. | @@user/ @@user | 
 | 1. Get Manatal API key |  | @@user/ @@user | 
 | 1. Register Webhook |  | @@user/ @@user | 
 | 1. Setup Ecosystem events for Manatal |  | @@user/ @@user | 
 | 1. Setup workflow for Manatal |  | @@user/ @@user | 

# Benchmark Setup
 | ### Steps | ### Notes | ### Doer | 
 | --- | --- | --- | 
 | 1. Create a benchmark account here. | Requestor will need to click the Sign Up for Free button and fill necessary details to create an account.Upon submitting sign up form, Requestor wi... | Requestor | 
Insight Setup

# Instacash Setup

## Instacash Only
 | ### Steps | ### Notes | ### Doer | 
 | --- | --- | --- | 
 | 1. Create a payroll company here. | Requestor will receive login credentials. Take note of Company Code (ex: SAI01\admin) | Requestor | 
 | 1. Request for HR account | Follow steps listed under the following based on what is needed.- HR (HALF-SYNC)
- HR and Payroll (FULL-SYNC)
- HR and Payroll (FULL-SYNC with SSO) | Requestor |
 | 1. File a request ticket to Loans Task Support Board for the enabling of InstaCash widget. | For Prioritization by: Fintech ART IM (@@user ) | Requestor | 

## Instacash Setup with Netbank
 | ### Steps | ### Notes | ### Doer | 
 | --- | --- | --- | 
 | 1. Create a payroll company here. | Requestor will receive login credentials. Take note of Company Code (ex: SAI01\admin) | Requestor | 
 | 1. Request for HR account | Follow steps listed under the following based on what is needed.- HR (HALF-SYNC)
- HR and Payroll (FULL-SYNC)
- HR and Payroll (FULL-SYNC with SSO) | Requestor |
 | 1. File a request ticket to Loans Task Support Board for the onboarding of company with Netbank | Following details must be provided upon request.- Company code
- HR site URL
For Prioritization by: Fintech ART IM (@@user ) | PM (@@user ) |
 | 1. File a request ticket to Loans Task Support Board for the enabling of InstaCash widget. | For Prioritization by: Fintech ART IM (@@user ) | Requestor | 

# Instawage Setup
 | ### Steps | ### Notes | ### Doer | 
 | --- | --- | --- | 
 | 1. Create a payroll company here. | Requestor will receive login credentials. Take note of Company Code (ex: SAI01\admin) | Requestor | 
 | 1. Request for HR account with SSO enabled | Follow steps listed under HR and Payroll (FULL-SYNC with SSO) | Requestor | 
 | 1. File a request ticket to Liberica Kanban Board for the whitelisting of account | Note that, currently, accounts without pending InstaCash loans will be eligible.For Prioritization by: Fintech ART IM (@@user ) | Requestor | 

# SAIL Chatbot Setup
 | ### Steps | ### Notes | ### Doer | 
 | --- | --- | --- | 
 | 1. Request for HR account with SSO enabled | Follow steps listed under HR and Payroll (FULL-SYNC with SSO) | Requestor | 
 | 1. Request for account whitelisting and tagging to Admin via email or google chat to SAIL team | As part of the setup process, specific project will also be done and enable to the account requested.For Prioritization by: SAIL ART RTE (@@user ) | Requestor | 
 | 1. Login to account via SSO login to access dashboard and create bot | Bot setup and population of data/knowledge via PDF upload will be done here. | Requestor | 
 | 1. Get API key for chatbot integration | API key is readily available in the dashboard. Copy paste and provide to integrator developer to allow chatbot API calling. | Requestor | 

# References
- SSO Sites: Request Setup Process


# HR Process: How to Request to create a new HR Site

---

Identify the Environment:
- Determine the environment where you need to create the HR site.

- QA or Test sites are managed by the HR team and can be created by HR Build Masters (BMs) or Developers.

- Staging and Production environments are managed by the Platforms team.

Create a Ticket Request:
- Based on the environment, create a ticket request for the HR site.

- For QA/Test Sites:
Create a ticket for HR Eternals.

- Forward the ticket to one of the HR Information Managers (IMs).

For Staging or Production Environments:
- Create a ticket for the DevOps team.

Ticket Details Template:
Use the following template for the ticket details:

Database Setup for New or Blank DB:
- If a new or blank DB is needed, create a ticket for the DBA team to request a new DB.

- Indicate the domain name in the request.


# SSO Sites: Request Setup Process

---

This documentation will cover request setup process for SSO On Sites in QA and Staging/UAT Environments.
-  Checklist Template
For QA Environment Requests (From Scratch)
HALF-SYNC (HR-Only)

- FULL-SYNC (HR and Payroll):

For QA Environment Requests (With Existing HR and/or Payroll Sites)
For Staging/UAT Environment Requests (From Scratch)
- HALF-SYNC (HR-Only)

- FULL-SYNC (HR and Payroll)

For Staging/UAT Environment Requests (With Existing HR and/or Payroll Sites)
Revision History

##  Checklist Template

Dev Document: https://docs.google.com/document/d/1XQsH_C4vmupXmqyeXI2RdiB8qgHMIjBfPE8UokLC1aY/edit

### For QA Environment Requests (From Scratch)

#### HALF-SYNC (HR-Only)
 | Steps | Notes | Doer | Status | 
 | --- | --- | --- | --- | 
 | 1. File a request ticket to DBA Board for a blank db, HR-Only setup. | Request for the following:1. DB Name
2. API Creds (Client Secret and ID) ** as needed
For Prioritization by: Platform Ops IM (@@user/ @@user ) | Requestor | 1. File a request ticket to L3 Board for the realm creation | Note the following in the ticket:1.
For Prioritization by: L3 Lead (@@user ) | Requestor | 1. File a request ticket to HR Eternals Board for the HR Site setup | Note the following in the ticket:1.
2. DB Name
For Prioritization by: HR ART RTE (@@user) | Requestor #### FULL-SYNC (HR and Payroll):
 | Steps | Notes | Doer | Status | 
 | --- | --- | --- | --- | 
 | 1. Create a payroll company here. | Requestor will receive login credentials. Take note of Company Code (ex: SAI01\admin) | Requestor | 1. File a request ticket to DBA Board for a blank db, full-sync setup. | Note the following in the ticket:1. Company Code
2. Use Default Company in HR (CompanyID = 1) for syncing
Then request for the following:1. DB Name
2. API Creds (Client Secret and ID) ** as needed
For Prioritization by: Platform Ops IM (@@user / @@user ) | Requestor | 1. File a request ticket to L3 Board for the realm creation | Note the following in the ticket:1.
For Prioritization by: L3 Lead (@@user ) | Requestor | 1. File a request ticket to HR Eternals Board for the HR Site setup | Note the following in the ticket:1.
2. DB Name
For Prioritization by: HR ART RTE (@@user) | Requestor | 1. File a request ticket to Payroll Ops Board for the Payroll Site setup | Note the following in the ticket:1.
2. Preferred payroll site name.
For Prioritization by: Platform Ops IM (@@user / @@user ) | Requestor | 1. File a request ticket to Payroll Board for the DB validation needed | Ask to check the following:1.
2. URL is added to PayrollMasterClient table
For Prioritization by: Payroll ART RTE (@@user) | Requestor ### For QA Environment Requests (With Existing HR and/or Payroll Sites)
--- to follow

### For Staging/UAT Environment Requests (From Scratch)

#### HALF-SYNC (HR-Only)
 | Steps | Notes | Doer | Status | 
 | --- | --- | --- | --- | 
 | 1. File a request ticket to DBA Board for a blank db, HR-Only setup. | Request for the following:1. DB Name
2. API Creds (Client Secret and ID) ** as needed
For Prioritization by: Platform Ops IM (@@user / @@user ) | Requestor | 1. File a request ticket to L3 Board for the HR site setup and realm creation | Note the following in the ticket:1. HR only
2. Environment (Staging, UAT)
3. Preferred URL (ex. eco-staging.hrhub.ph)
4. DB Name
For Prioritization by: L3 Lead (@@user ) | Requestor #### FULL-SYNC (HR and Payroll)
 | Steps | Notes | Doer | Status | 
 | --- | --- | --- | --- | 
 | 1. Create a payroll company.Staging
2. UAT | Requestor will receive login credentials.
 | 1. File a request ticket to DBA Board for a blank db, full-sync setup. | Note the following in the ticket:1. Company Code
2. Use Default Company in HR (CompanyID = 1) for syncing
Then request for the following:1. DB Name
2. API Creds (Client Secret and ID) ** as needed
For Prioritization by: Platform Ops IM (@@user) | Requestor | 1. File a request ticket to L3 Board for the HR and Payroll site setup and realm creation | Note the following in the ticket:1. Full-sync
2. Environment (Staging, UAT)
3. Preferred URL (ex. eco-staging.hrhub.ph)
4. DB Name
For Prioritization by: L3 Lead (@@user ) | Requestor

### For Staging/UAT Environment Requests (With Existing HR and/or Payroll Sites)
--- to follow

##  Revision History
 | Version | Changes | Updated By | Date | 
 | --- | --- | --- | --- | 
 | version 1.0 | - QA Environment Requests (From Scratch): Half-Sync and Full-Sync
- Staging/UAT Requests (From Scratch): Half-Sync and Full-Sync | @@user | 12/20/23 |
 | version 1.1 | - Updated assignees and boards from Ops to L3 | @@user | 3/19/24 | 


# HR Sandbox Releases Process

---

For Sandbox:
- Sandbox environments are production-like setups shared with clients for testing our products.

- For HR, deployments to the API and Web in the Sandbox are approved by IMs, initially validated by developers and IMs, and finally verified through automated testing.

For APIM:
- APIM Release Process

- APIM changes are made at the request of product teams, typically to update, expose, hide, or modify the descriptions of API fields in the Sandbox.

- APIM deployments are managed through the CI/CD pipeline and are tested using APIM-specific testing methods.

HR Test Sites and Credentials: HR Environments & Links


# HR APIM Release Process

---

WHEN DO WE RELEASE? APIM releases are made on-demand rather than following a scheduled sprint release.
PROCESS:
1. The product team submits a ticket to the developers to update the APIM.

2. Once all change details are applied, IMs approve the PR.

3. IMs endorse the PR to DevOps for deployment.

4. Developers validate the deployed changes.

LIST OF APIMS:
 | Environment | APIs | Remarks | 
 | --- | --- | --- | 
 | Test Environment | 1. Auth Client:
https://apim-spr-services-dev.azure-api.net/auth/connect/tokenhttps://sprouthrapi-test.azurewebsites.net/api/Auth/clientCredential1.
https://apim-spr-services-dev.azure-api.net/auth/tokenhttps://sprouthrapi-test.azurewebsites.net/api/Auth/connect/token1.
https://apim-spr-services-dev.azure-api.net/empservice/api/v1http://empservice-qualityassurance.southeastasia.cloudapp.azure.com/swagger/index.html 1.
https://apim-spr-services-dev.azure-api.net/timeattendance/api/v1https://app-spr-timeandattedance-qa.azurewebsites.net/swagger/index.html 1.
https://apim-spr-services-dev.azure-api.net/hrgen/api/v1https://app-hr-generalservice-qa.azurewebsites.net/swagger/index.html | - BM Responsible for change |
 | Staging Environment | 1. Auth:
https://apim-spr-services-staging.azure-api.net/auth/connect/tokenhttps://app-spr-auth-api-prod-staging.azurewebsites.net/connect/token1.
https://apim-spr-services-staging.azure-api.net/empservice/api/v1/Employeeshttp://10.58.1.61. T & A:
https://apim-spr-services-staging.azure-api.net/timeattendance/api/v1/Employeeshttps://app-spr-timeandattedance-prod-staging.azurewebsites.net1.
https://apim-spr-services-staging.azure-api.net/hrgen/api/v1/Employeeshttps://app-hr-generalservice-prod-stg.azurewebsites.net | - BM Responsible for change |
 | Production Environment | 1. Auth: https://api.sprout.ph/auth/connect/token
2. Employee Service: https://api.sprout.ph/empservice/api/v1/
3. T & A: https://api.sprout.ph/timeattendance/api/v1/
4. HR Gen: https://api.sprout.ph/hrgen/api/v1/ | - DevOps & DBA Responsible for change |
 | Sandbox Environment | 1. Auth: https://gateway-sb.sprout.ph/auth/connect/token
2. Employee Service: https://gateway-sb.sprout.ph/empservice/api/v1/
3. T & A: https://gateway-sb.sprout.ph/timeattendance/api/v1/
4. HR Gen: https://gateway-sb.sprout.ph/hrgen/api/v1/ | - DevOps & DBA Responsible for change |
Reference:
- https://docs.google.com/document/d/1PyWbhHRxM2ofnL6ePRCnFHe2iHbu8nsI0X0rL5CqxpU/edit?usp=sharing

- https://docs.google.com/presentation/d/1DacYDP0RlANQ00M7uQ0P-IpjDPtYZs7wcUhMiO8olL4/edit#slide=id.g2e3276c672b_0_74

-


# For .Net Developers

---


# Hosting Apps on Local IIS

---

INTRODUCTION:
Hosting your web app via local IIS gives you more options and freedom compared with IIS Express.
You can use any url you want. Thus allowing you to host different versions of the web app (from different git branches).
You don&rsquo;t have to run the app explicitly in Visual Studio.
You can access the website simultaneously over different browsers.
You can even let someone else (within the same LAN) access your site (just need to setup firewall and some permissions NOT included in this document).
Example: Dev A  is developing new WebAPI endpoints.
Dev B wants to test it in his UI. he can just point the WebAPI url to Dev A&rsquo;s PC.
This is closer to how the production environment works.
WARNING:
DO NOT USE PROD SERVER AS YOUR DB. I am using local database!
I. Prerequisites
1. Make sure you have Admin Role on your PC.

Note: Once you have successfully hosted the app in IIS, you will have run Visual Studio in Admin mode to load the project.
1. Make sure you have IIS 7 or up

1. Make sure you have the necessary windows features turned ON

1. Make sure your source code is inside a common or shared folder, ex.

II. Setup
1. App pools - create a new app pool.

2. Edit app pool (right click -> Advanced Settings).

1. Add new website

1. Enter site details.

1. Any name you want

2. Click select and choose the App pool you created

3. This should point to the folder of HR web Project (...\Sprout HR\src\HRIS Single App\HRIS), NOT the Solution.

4. Any Host name you want. Take note of this, we need it on the next step.

5. Update windows host file
Run notepad as Administrator

6. Open host file in "C:\Windows\System32\drivers\etc\hosts"

7. Enter Physical Path Credentials under advance settings of the website

1. Add the Host name you created for your website in the Add Website section and point it to 127.0.0.1 (localhost)
Example 127.0.0.1 http://justinlocal.hrtest.ph

1. HRIS app specific: Since HR will find the database to use based on the url, you need to modify the values in dbo.Client table to point to the correct database currently setup in your local.

Insert into client (ClientName,DatabaseName,DomainName,ConnectionTemplateId) values ('Justin HR Local', '<Database you want to use>', 'http://justinlocal.hrtest.ph ', 1)
1. Check app status: Usually the app pools will be started by default but there are weird scenarios where it stops so make sure it is started.

Applications column will show you how many apps are currently in the app pool.
III. Debugging
1. make sure you run your visual studio as administrator.

Note
For NON SSO development you should set the value of EnableSSO and httpCookies requireSSL to false in web.config file
That&rsquo;s it, now you can browse to your app as if it is a normal website...
For WebAPI, same concept, you can send requests to your API via Postman just take note of the URL.
ADDITIONAL: Enabling SSL on your app (https) (OPTIONAL)
1. Open IIS and click on the root (name of your PC, see screenshot encircled in red )

1. Double Click Server Certificates to open feature (see previous screenshot encircled in yellow).

2. Click Create Self Signed Certificate

1. Enter name and select Web Hosting for the store then click Ok.

1. On IIS, Right click on your website and click Edit bindings

1. Click Add, then input the details (see highlighted values).

Tips:
I am planning to run multiple copies of HR on my local.
I named this one master so I can easily identify that the site I am currently testing is the master branch.
If I will setup the development copy, I will then name the host as development.devsprout.ph

You will now have 2 bindings for the website, one each for http and https.

1. Add master.devsprout.ph to host file and point again to 127.0.0.1

127.0.0.1       master.devsprout.ph
1. HRIS app specific: Since HR will find the database to use based on the url, you need to modify the values in dbo.Client table to point to the correct database currently setup in your local.

Note: When you load the https url, you will get the certificate exception. Just click proceed.
Other References for IIS hosting and SSL:
https://weblogs.asp.net/scottgu/tip-trick-enabling-ssl-on-iis7-using-self-signed-certificates
https://blog.jayway.com/2014/10/27/configure-iis-to-use-your-self-signed-certificates-with-your-application/


# C# coding standards

---

These are basic basic coding standards that are expected to be strictly followed by each developer.

## Naming conventions
C#
- Capitalization
Class Names: ClassName

- Public Property/Methods: PublicProperty, PublicMethod

- Input Parameter: inputParameter

- Private variable: _privateVariable

- Local variables: localVariable (scope is within method, function only)

- Constants: CONSTANTNAME

Variable name should properly describe the data it is holding
- Bad
address

- tmpVar

- temp

Good
- userEmailAddress

- currentPaymentAmount

Readability over brevity
- Example:  activeEmployees instead of employees, approvedLeaves instead of leaves

- Interfaces should start with capital &ldquo;I&rdquo; ex. IEmployee

- Collections, name it as plural of the collection type.

Example:
var leaves = new List<Leave>();
var approvedLeaves = leaves.Where(l => l.Status == Status.Approved);

## XML comments
- all public members in business, data access, controllers, helper classes should have XML comments

- at bare minimum it should have summary property for intellisense tooltip, REQUIRED

- use summary to give the brief description of the method

- use remarks to add further explanation and other helpful info.

- use param to explain what each parameter is for

- use returns to explain the result of the function or in the case of API, the response type

Sample:

## Basic Comments
- Always remove unnecessary usings.

- For very complex codes, add basic comments to briefly explain the logic


## Enums
- ALWAYS use enums to represent a set of numeric values that represent statuses, types, etc.

- This makes codes easier to read, more consistent and less prone to errors


## Try catch block
- STOP WRITING EMPTY CATCH BLOCKS

- Unhandled exceptions are bad, but hiding/silencing/swallowing exceptions via empty catch blocks are unacceptable.

- Ideally you want to log it and throw the exception up the stack (send it back to the caller).


## Avoid copy and paste
- It is a very bad practice to duplicate similar logic.

- If you see a piece of similar code appearing multiple times, that&rsquo;s a hint for you to refactor and move to a separate reusable class.

- If it&rsquo;s a piece of code that&rsquo;s shared between similar types classes or classes within the same name space, move it to a BaseClass.

- If it&rsquo;s a piece of code that can be used across different parts of the application move it to a helper class.

- If it&rsquo;s a helper method specific to a built in data type, move it to an extension class.


## Basic 3-tier architecture

### Presentation Layer (PL)
- This is where your aspx.cs, ascx.cs, html, cshtml, MVC controllers reside

- Their main purpose is to prepare the UI that will be rendered to the user and handle requests coming from client

- Their only source of data is the BL

- This layer should should NEVER
Create and manage SQL connections

- Create SQL queries

- Call DAL directly

Make this as thin as possible, ie should have least amount of code

### Business Layer (BL)
- This is where most of the core logic should reside

- All the other miscellaneous operations should be done here ie.

- This layer should should NEVER
Create and manage SQL connections

- Create SQL queries

- Care about the PL


### Data Access Layer (DAL)
- This is where you manage SQL connections and make database operations, that should be it.

- Please stop writing SQL queries in your aspx.cs and manager classes

- Stop using or writing new codes using Entity Framework and plain ADO .Net, we need to get rid of this asap.


## Functions/Methods
- Please avoid writing very long functions/methods.

- The longer the code, the harder it is to maintain and test, thus increasing the chances of introducing new bugs.


## SQL
- ALL table constraints should be properly named including default, foreign key, unique, etc...see sample
PK for primary key

- FK for foreign key

- DF for default

- UK for unique

- IX for indexes

ALTER TABLE [TimesheetRoster].[Roster] CHECK CONSTRAINT [FK_Roster_TimesheetObjectGroup]
GO
ALTER TABLE [TimesheetRoster].[Roster] ADD  CONSTRAINT [DF_Roster_IsCustom]  DEFAULT ((0)) FOR [IsCustom]
GO
CREATE NONCLUSTERED INDEX [IX_Authority] ON [dbo].[Authority]
- Tables should be singular and start with uppercase
Example: Employee, Login, Leave, Company

- If table is a combination of two entities, separate by underscore
Example: Employee_Login, Employee_Leave

Views - same as table naming convention
Triggers -  trgName
Index - IX_Name
User defined functions - udfName
Stored Procedure - object_verb_parameters
- sp to insert into Employee table - Employee_Insert

- sp to search Leave table by EmployeeId - Leave_Search_ByEmployeeId

Scripts should be re-runnable.


# API coding standards

---

1. Use Nouns NOT Verbs

Example for endpoints that lists Employee records
GET single record
http://swa.hrhub.ph/employees/123
*where 123 is the employee&rsquo;s id
GET all records
http://swa.hrhub.ph/employees
DO NOT USE
http://swa.hrhub.ph/getEmployeeById/123
http://swa.hrhub.ph/createNewEmployee
1. Use plural nouns NOT singular for controller names for consistency.

Looking back at our example on item 1.
GET single record
http://swa.hrhub.ph/employees/123
So your controller&rsquo;s name should then be EmployeesController and NOT EmployeeController, LeavesController instead of LeaveController, etc...
1. Use Route and RoutePrefix attribute to control the Url for consistency.

Example:
These two GET actions will result in the same url    http://swa.hrhub.ph/employees
but we still need to use the one with the Route attribute
1. Use HTTP verbs properly

- GET should be used only to retrieve data

- POST to insert, create or add new data most of the time

- PUT to update existing data
For single update, since we are dealing with existing data, the id should be part of the url.

- For bulk, no need to add the id in url, add the array of objects in the request body

DELETE to delete existing data
- For single delete, since we are dealing with existing data, the id should be part of the url.

- For bulk, no need to add the id in url, add the array of ids in the request body.

Examples:
My requests will be:
GET all records
http://swa.hrhub.ph/employees/
GET single record
http://swa.hrhub.ph/employees/123
POST (with json data in body)
http://swa.hrhub.ph/employees/
PUT (with json data in body)
http://swa.hrhub.ph/employees/123
PUT - bulk (with json array data in body)
http://swa.hrhub.ph/employees
DELETE
http://swa.hrhub.ph/employees/123
DELETE-bulk (with array of integers in body)
http://swa.hrhub.ph/employees
1. Document, document, document, document.

This is a must. Usually when an api&rsquo;s documentation is generated automatically by any of the various tools available and it will get it from XML comments.
Example: Updated employees controller
1. Search endpoints

Aside from get single and get all, you will most likely need an endpoint to search by specific fields.
Steps:
- Create a SearchRequest class. This class will contain the fields you will use to filter the search results.

- Create a search endpoint, with search parameters coming from query string via FromQuery annotation.

So to search by different values
Search by dateHired
GET   http://swa.hrhub.ph/employees/search?dateHired=2017-11-01
Search by FamilyName and Status
GET   http://swa.hrhub.ph/employees/search?familyName=Zyrus&status=1
1. Validate every request.

Do not assume the inputs are valid even if it&rsquo;s coming from our UI.
- For put, check first if the id exists. Return HttpStatusCode.NotFound if not.

- For post, if create parameters are invalid return HttpStatusCode.BadRequest.

1. Parent and child resources.

This is for instances where a resource is directly bound to a parent resource.
Example:
Leave documents/attachment
So you will normally create a LeavesController and add the usual endpoints for get, post, put and delete.
GET all records
http://swa.hrhub.ph/leaves/
GET single record
http://swa.hrhub.ph/leaves/123
Now I want an endpoint that will handle documents related to the leave.
Since the leave document will always be bound to the leave record, a better approach is to use the parent/id/resource approach.
Where parent = leaves, id = leave id, resource = documents.
Steps
- Convert the LeavesController to a partial class.

- Create another file called Leaves.Documents.Controller and use it as a partial class of LeavesController class.

- Add your nested endpoint in the  Leaves.Documents.Controller


# Sprout Solutions Database Standards

---

Why implement a coding standard?
- Consistency
Data formatting will be uniform across all database objects

Maintainability
- Database will be easier to maintain given that there is a standardized rules

Readability
- Data will be easy to read even to non-IT people

Efficiency
- Saves time in development

Naming Convention
- Use Pascal Case Convention

- Maintain all objects in Singular Form

- No spaces

- No use of underscore or other characters for field names

- Avoid usage of SQL Reserved Words

Table Structure
- Each table must have an Identifier named &lsquo;Id&rsquo; (PK, Unsigned Big Integer Auto Increment) and should always be placed on the first column

- Foreign keys to be placed right after Id with format &lsquo;<FullReferenceTableName>Id&rsquo; (E.g.

- Then General Data which includes string variables, currencies, credits, hours, and so forth

- For string variables, data types NVARCHAR and NCHAR should be used across the database with limits in octal value (e.g.

- For decimal type, agreed precision is (19,6)

- Next are Boolean Data Types (Bit) after General Data followed by Dates and then the timestamps (Datetime)

- For Boolean fields, use prefixes such as &lsquo;is&rsquo;, &lsquo;for&rsquo;, or &lsquo;can&rsquo;

- Default Timestamps for each table:
UpdatedAt &ndash; with default GETDATE()

- CreatedAt &ndash; with default GETDATE()

- DeletedAt

For look up tables, use a maximum of 3 columns &ndash; one for the Id and 1-2 for descriptive columns and/or identifier
All required data on the system should not be nullable, and nullable if otherwise
Sample Employee Table
 | COLUMN NAME | DATATYPE | 
 | Id (PK) | BIGINT (Identity 1,1) | 
 | CompanyID | BIGINT | 
 | ReligionId (FK) | BIGINT | 
 | MaritalStatusId (FK) | BIGINT | 
 | FirstName | NVARCHAR(64) | 
 | LastName | NVARCHAR(64) | 
 | Allowance | DECIMAL(19,6) | 
 | COLUMN NAME | DATATYPE | 
 | IsAdmin | BIT | 
 | CanLogin | BIT | 
 | BirthDate | DATE | 
 | VerifiedAt | DATETIME | 
 | UpdatedAt | DATETIME | 
 | CreatedAt | DATETIME | 
 | DeletedAt | DATETIME | 
Indexes
- Naming Convention should start with the ff:
Normal Non-Clustered Indexes: IDX_<TableName>_<ColumnName>

- Unique Indexes: IDX_UNQ_<TableName>_<ColumnName>

- Composite Indexes: IDX_<TableName>_<Usage or Function>

- Note: It is not necessary to include an index when creating a new table.

Constraints
- Always use foreign key constraints for relational tables with check enforce policy, delete cascade may vary on the logic/purpose of the tables

- Naming Convention
Primary Key - PK_<TableName>_<ColumnName>

- Foreign Key - FK_<TableName>_<ColumnName>

- Check - CK_<TableName>_<ColumnName>

- Default - DF_<TableName>_<ColumnName>

Stored Procedure
- Naming Convention
USP_<Action><Module>

- Action verb describes the purpose of the stored procedure: could be GET, INSERT, UPDATE, DELETE, SEND, etc.

- E.g. SP_GetApprovalDetails

- When to use SP?
Reusability - when it can be shared to different modules in the codebase

- Efficient data retrieval

- With paginations

- Using more than 3 parameters and/or tables

- With temporary tables/CTE/Pivot

- Involves select and update statements

- Base on the level of complexity of the process/logics being required

- Levels of Complexity (1 being the Mean and 4 as the Max):
Level 1 - Logic (Involves 1 statement)

- Level 2 - Involved Reports (using 3 or more tables)

- Level 3 - Looping/Also involving update or delete statements

- Level 4 - Batch jobs with complex data retrieval

- For the formatting, always include details on top of every stored procedure.

/**
------------------------------------------------------------------------------------------------
Name: SP_SendEmailMonitoring
Developer: Jayster Guce
Purpose: Get status of jobs and send to mail for DBA daily monitoring
Date: 04/11/20
------------------------------------------------------------------------------------------------
Ticket Ref. Date Dev Revision
DE-987 04/14/20 Reyam Added Disk Space Monitoring
**/
- On the body of SPs, include test data parameters as this would make debugging in SSMS easier but make sure to put in comments

- Ensure to include side comments in the body (logic part) for quick identification

/** TEST DATA **/
--DECLARE
-- @EmployeeId INT = 245
-- ,@ManagerId INT = 44
/** TEST DATA **/
Function, View, and Trigger
- Use the same version comment stated in Stored Procedure

- Only use views when necessary or when the logic needs to

- Only use triggers as a last resort if there&rsquo;s no other way to fulfill the required business requirement

- Naming Convention
Function (Table Value) &ndash; FN_TV_<UsageName>

- Function (Scalar Value) &ndash; FN_SV_<UsageName>

- View &ndash; VW_Get<Details>

- Trigger &ndash; TRG_<Method>_<UsageName>

- Trigger Methods: After Insert, Update, Delete

SQL Best Practices
- Avoid excessive nesting of subqueries which creates a complex execution plan as this can be simplified using joins

- Opt to use TVP, Pivot, or CTEs instead of temporary tables

- Avoid the use of OR, IN, NOT IN clause - use EXISTS or NOT EXISTS instead

- Opt out calling FUNCTIONS on Indexed Column in WHERE clause

- Interchanging usage of UNION vs UNION ALL

- Do not overuse DISTINCT clause

- Avoid calling another SP inside an SP (only use when logic requires)

- Always use table aliases when your SQL statement involves more than one source

- Do not use column numbers in the ORDER BY clause and specify if ASC or DESC

- SELECT fields instead of using SELECT *


# Branching

---


## For HR Legacy
We are following git flow (refer to the picture below for general understanding)
1. Always make sure that the develop branch is updated before creating a feature branch

2. Feature branch should follow the naming convention <year>_<sprint #>/<team>/<name>/<ticken and short description>

Example : 2024_1/THETHING/JUSTIN/HR-9609_SearchWithEmpViewing.
1. Include in your commit message the ticket number and short description of what are your changes.


# Roles

---

Build Master (BM) - Main point person to facilitate the qa, staging and production release
Some of their roles
- Release the latest branch to test sites. Default hours are 1:00 PM and 7 00 PM

- Main contact person if needed support for anything related to creation of a new site.

- Consolidated all scripts for all teams and create a pull request to the DBA repository.

- Merges develop branch to master after the successful release.

- Update HR to new version(HRIS Single App\HRIS\Properties\AssemblyInfo.cs)

- When you are the next BM you are also the current Post Release BM


# Sprint Ceremonies

---

The QA&rsquo;s will send a test environment checklist which will be used by the developers as a guide for the incoming sprint test site setup.
As a dev you are expected to join specific meetings
1. Dev Daily Morning Briefing - Everyday 9:00 AM where the team will discuss the attendance, issues and announcements

2. Team Daily Standup Meeting - Time depends on the team setup but it is a 15 min call where you update on what you did yesterday, what you will do today and if you have any impediments.

3. Team Sprint Planning -   An event in scrum that starts the sprint.

4. Team Sprint Refinement - An event where in the team, discusses the requirements, complexity and estimation needed from the product backlog in preparation of the coming sprints.

5. Team Retrospective - The Sprint Retrospective is an opportunity for the team to inspect itself and create a plan for improvements to be enacted during the next sprint.


# Sprint process

---

1. Development End to End

- MAKE SURE YOU ONLY MERGE TICKETS THAT ARE FOR RELEASE

- YOU CAN CREATE FOR REVIEW TICKET BY ADDING [FOR REVIEW]

1. Create a branch using the branching strategy discussed above

2. Create a pull request to merge your branch in develop branch

3. Fix all comments if any

4. Once Approved, Use squash merge when merging your branch  and press complete

5. Once Completed, you can tap the BM to deploy your code in the QA environment or wait for the designated time for it to be deployed

- If you have a sql script included in your code change that will be used across all sites, we have a dedicated google space where you can put your sql queries so other leads from other teams can run them.

For new script (Database script Repo)
1. Make sure that all scripts are re-runnable

Example
IF NOT EXISTS (SELECT 1 FROM featureflagkey WHERE FeatureFlagKeyId = 45 AND KeyName = 'BreakMonitoring')
BEGIN
INSERT INTO featureflagkey (FeatureFlagKeyId, KeyName)
VALUES (45, 'BreakMonitoring')
END
1. Create a ticket for script review

2. If approved.

2. Release Meeting for Staging and Production
*Sample of release checklist
*Ticket for sql script review should be created and done
Before the staging release there will be a Release Meeting led by the Iteration Managers to confirm and clarify all tickets that will be released and if the tickets have dependency and new web.config items for updating the secure files..
3. Staging Release to Production (HR Pipelines)
Staging release will be done using azure release pipelines and mostly done by IM and DevOps.
4. Post Release
Using the Staging to Release Pipeline you need to approve the SPR_UAT_WEB Stage.
A post release checklist will also be provided for you to follow.
Incase of CICD Failure please follow the Manual release production Documentation.


# HR Vue Spa Debugging

---


## Pre-req
1. Make sure you have installed the .Net Core runtime and hosting bundle. If not, get from here

2. HR legacy should be running properly already (domain is registered in DB, running in IIS in debug)

3. If you are using a custom domain, host files entries are present.

http://justinlocal.hrtest.ph  for Legacy
http://justinlocal-v2.hrtest.ph  for HR SPA
Host File
1. Domains and subdomains should match what&rsquo;s in your configuration file, both legacy and HR SPA app.

For my sample, these are my settings
Legacy
SPA

## Setup HR SPA in IIS and Debug in Visual Studio
1. Publish HR SPA app in Debug mode

1. Set up in IIS

Create new Site by using the physical path as the path from step 1
For App Pool use No managed code for .NET CLR Version, all others default1.
In IIS to to site

2. Open Configuration Editor

c. Find aspNetCore section here
NOTE INCASE ERROR OCCURS INSTALL ASP.NET Core 5.0 Runtime (v5.0.17) - Windows Hosting Bundle Installer
d. Select environment variables and click on the three dots on the right
e. Click Add and enter the ff
Name: ASPNETCORE_ENVIRONMENT
Value: QualityAssurance ( or any environment you prefer)
f. After adding you can close the Collection Editor and Press apply to save changes
g. You can also add this codeblock in your web.config file in SPA to avoid adding environment variables everytime you publish a new build
h. Another option to persist environment variables.
1. Attach to process, make sure you run your visual studio as administrator.


## Other References
See configurations section in HR Vue App presentation.
Powershell script for environmentVariable change <iis-site> with your iis site
Add-WebConfigurationProperty -pspath 'MACHINE/WEBROOT/APPHOST/<iis-site>' -filter "system.webServer/aspNetCore/environmentVariables" -name "." -value @{name='ASPNETCORE_ENVIRONMENT';value='QualityAssurance'}

# PROD ISSUES

## 09/21/2023 Custom Shared Cookie was not being generated
Issue: Custom Shared Cookie was not being generated. SPA pages were inaccessible for Sprout only
Cause: The following feature flag combinations were set
57 SSO = 1
15 Authentication Module = 1 (this is for OTP)
Earlier during the day, OTP was disabled but not through the feature flag, instead it was disabled through access level and left feature flag 15 to ON.
When SSO is on, the page that handles the authentication will not generate the Custom Shared Cookie if the feature flag 15 is true as it is expecting the user to be redirected to OneTimePassword page where after the user enters the OTP, it will then generate the cookie.
Fix: IF SSO flag is ON and we want to disable OTP for the client, we need to set Feature Flag 15 to 0
IF 57 EnableSSO TRUE
SET15Authentication Module FALSE


# HR Application Dev Guide

---

HR Database

### HRIS Master
Common database for all Client.
FeatureFlag table contains all client specific flags for HR.
- Contains ClientID, KeyId (references FeatureFlagKey table), KeyValue (1 for ON)

Each client has their own url, example Sprout will be sprout.hrhub.ph.
The legacy DB follows a database per tenant architecture.
Client Table from HRISMaster database
Sample from test database


## HR Application (repo)
- .Net Framework 4.8

- ASP .Net web forms (with mvc/api controllers)

- Libraries : EF, Dapper, ADO .NET, AutoMapper, StructureMap, EPPlus

- Frontend Jquery, knockoutjs, bootstrap (v?)


### HR Application Code Structure
- HRIS
Main web application project

- Main presentation layer of HR app

- Manager classes are the old business logic. Do not add new methods or classes here, all New business logic should be written in Sprout.Business.HR

- Classes in these projects are mostly static and does not implement dependency injection.

- This also contains all of the aspx.cs and asmx.cs.
Do not write any new web methods in asmx.cs (we&rsquo;re starting to get rid of this)

- Do not use any of the asmx.cs codes in your views or ajax requests (write a controller action instead)

- Do not write any new classes

- HRIS.Model
old dto&rsquo;s based from EF

- Do not write any new classes methods here

HRIS.Repository
- old repositories based on EF

- Do not write any new classes methods here

Sprout.Business.HR
- Business classes

- Should only utilize repositories from Sprout.DataAccess.HR

- Contains the Mapping Profile between Sprout.DataAccess.HR.Entities and Sprout.Core.HR.Entities.DataTransferObjects

- IDbContext is a facade that contains all the repositories available from Sprout.DataAccess.HR

Sprout.Core - Dto&rsquo;s, Enums, Helpers, custom Attributes, Annotations that can be shared among other projects.
Sprout.Core.HR - HR specific Dto&rsquo;s, Enums, Helpers, custom Attributes, Annotations
Sprout.DataAccess.HR
- Dapper Based repositories

- Projections are direct representations of HR database tables

- Entities are cleaned up models based from Projections

Sprout.Web.HR - MVC controllers for API endpoints and partial views
- Make sure all new controllers are annotated with SproutAuthorizeAttribute


### Dependency Injection
- Main dependency injection library being used is StructureMap.

- All new classes created in Sprout.Business.HR and Sprout.DataAccess.HR will be automatically registered as long as the naming convention is followed (case sensitive).

- Example: NewFeatureBusiness.cs will be automatically INewFeatureBusiness.cs

- NewFeatureBusiness.cs will NOT be mapped to InewFeatureBusiness.cs or INewFeaturebusiness.cs

- You can inject classes from Sprout.Business.HR into the old HRIS classes such as Manager or aspx.cs
For aspx.cs pages, make sure you inherit from SproutBasePage.cs

- For manager classes, make sure you inherit from LegacyManagerBase


### Automapper
- We use Automapper to automatically map objects from Sprout.Business.HR and Sprout.DataAccess.HR and vice versa.

- For every new dto or entity classes you created, create a new entry in BusinessMappingProfile.cs

- Fields with same name (case insensitive) will be automatically mapped.


### Session and Storage
- User and login data are stored in Sessions

- In Production, the session storage is implemented in a separate server using Redis Cache.

- Please take note of the following
Avoid storing new data in Session, if possible.

- If you are storing non-primitive data types (ie objects like Dto&rsquo;s , entities) in Session, make sure to mark it with Serializable data annotation.

- Since we are reading Session data from a different server in PROD, minimize the number of calls to Session.

- Do this

- Instead of this


### Additional Notes
1. Do not create new stored procedures unless you absolutely need to.

2. Do not create complex queries in your sql statements (ie multiple joins, use of table variables or any database heavy logic).

3. Make sure all Nuget packages that you are using have the same version across all projects within HR

4. Do NOT add a reference to Sprout.DataAccess.HR to any other projects.

5. Never create an empty catch block, at least log the error.


### Attendance Report

#### DTS Stored Procedure
AttendanceManager.ScheduleRelated.GetSchedulesWithNewHolidaysWithDateTagging
Replace EmployeeSchedule.GetEmployeeSchedule with
EmployeeScheduleMain.GetEmployeeScheduleMain

### Multi DB Setup
Note: the screenshots below are from TEST environment

#### Architecture and Flow Diagram

#### References
HRISMaster database
1. New feature flag for MultiDB in FeatureFlagKey table

1. New column ConnectionTemplateID in Client table

2. New table named ConnectionTemplate.

Other Changes
1. Azure KeyVault kv-connectionstring-test

Below is the mapping of ConnectionTemplate to KeyVault secret values
 | ConnectionTemplateId | TemplateName | KeyVault Secret Value | 
 | 1 | LegacyClientDbConnectionTemplate1 | Server=10.2.0.8,7777; | 
 | 2 | PublicLegacyClientDbConnectionTemplate1 | Server=13.67.66.201,7777 | 
 | 3 | PublicConnectionTemplate7780 | Server=13.67.66.201,7780 | 
 | 4 | PrivateConnectionTemplate7780 | Server=10.2.0.8,7780; | 

#### Setup Guide
1. TURN ON  Multi DB feature flag

Turn on feature flag 51 for the said client

1. Connect HR Client to same database instance.

Set ConnectionTemplateId of client to 1
1. Connect HR client to a separate database instance.

Update ConnectionTemplateId of client to 4
*Make sure a copy of the database with same databasename in client table exist in the other database instance

#### HR Config File
Make sure the ff entries are present in the web.config file
<add key="baseAddress" value="http://func-services-connectionstring-test.azurewebsites.net " />
<add key="AzureFunctionAuthorizationCode" value="dd" />
<add key="AppKey" value="HRAppkey" />
<add key="UseMultiDbService" value="true" />

### HR and Payroll
Dependencies between HR and Payroll
1. HR and Payroll currently both maintain Employee records.

2. Payroll retrieves attendance report from HR via SOAP request.

3. An Employee&rsquo;s payslip can be viewed from HR application.


### Azure HR

## HR in Local Dev Machine

#### Debug vs Release
Running in Debug mode will skip Azure Keyvault, instead all settings will be retrieved from Web.Config file in HRIS Proj.
Debug mode should only be used in your local Dev machine, in any other environment such as TEST, STAGING, UAT, PROD should be built in Release mode.
Debugging
- For NON SSO development you should set the value of EnableSSO and httpCookies requireSSL to false in web.config file

- If you are trying to execute a save that uses transaction scope example ( Add/Update Employee) you need to remove the transaction scope code for it to work in debugging mode


# Java Onboarding

---

Apps and Tools
Accounts
Google Workspace
Setup 2 step verification.
https://support.google.com/accounts/answer/185839?hl=en&co=GENIE.Platform%253DAndroidInstallation (Windows):
- Browser (Chrome or Firefox)

1. Go to the Google Chrome website: https://www.google.com/chrome/

2. Click on the "Download Chrome" button.

3. The website will automatically detect your operating system and suggest the appropriate version of Chrome to download.

4. Read and accept the terms of service and click on the "Accept and Install" button.

5. The installer will download automatically.

6. Follow the prompts to complete the installation process.

7. Once the installation is complete, Chrome will automatically launch and you can start using it.

- Open JDK v11 and above

1. Go to the Oracle Java SE Downloads page: https://www.oracle.com/java/technologies/downloads/

2. Under "Java SE," click on "JDK Download."

3. On the next page, select the latest version of JDK and click on the "Download" button next to it.

4. Read and accept the license agreement.

5. Select the appropriate version of JDK for your operating system (e.g., Windows x64 for 64-bit Windows) and click on the download link.

6. Once the download is complete, run the installer.

7. Follow the prompts to complete the installation process.

8. Once the installation is complete, you may need to set the JAVA_HOME environment variable to point to the directory where Java is installed.

Note: Make sure to download the version of Java JDK that is appropriate for your system.
- PG Admin (GUI based) or PSQL CLI (terminal based)
PG Admin

1. Go to the PostgreSQL download page: https://www.postgresql.org/download/

2. Scroll down to the "Windows" section and click on the "Download the installer" button.

3. On the next page, select the appropriate version of PostgreSQL for your operating system (e.g., Windows x86-64 for 64-bit Windows) and click on the download link.

4. Once the download is complete, run the installer file.

5. Follow the prompts to complete the installation process.

6. During the installation, you will be prompted to select the components you want to install.

7. When prompted, enter a password for the PostgreSQL superuser (postgres).

8. Once the installation is complete, open the pgAdmin application.

9. In the pgAdmin login screen, enter the login credentials for the PostgreSQL server (the default username is "postgres" and the password is the one you entered during installation).

10. Once you have successfully logged in, you can start using PostgreSQL through the pgAdmin interface.

- PSQL

1. Go to the PostgreSQL download page: https://www.postgresql.org/download/

2. Scroll down to the "Windows" section and click on the "Download the installer" button.

3. On the next page, select the appropriate version of PostgreSQL for your operating system (e.g., Windows x86-64 for 64-bit Windows) and click on the download link.

4. Once the download is complete, run the installer file.

5. Follow the prompts to complete the installation process.

6. During the installation, you will be prompted to select the components you want to install.

7. When prompted, enter a password for the PostgreSQL superuser (postgres).

8. Once the installation is complete, open a Command Prompt or PowerShell window.

9. Add the PostgreSQL bin directory to your PATH environment variable by running the following command:

set PATH=%PATH%;C:\Program Files\PostgreSQL\<version>\bin
Replace <version> with the version number of PostgreSQL you installed (e.g., "14").
1. Close and reopen the Command Prompt or PowerShell window to ensure that the changes take effect.

2. To verify that psql is installed correctly, run the following command:

psql --version
This should display the version of psql that you just installed.
- Kubectl (Install and Set Up kubectl on Windows | Kubernetes)

- Azure Devops CLI

1. Install Python: The Azure DevOps CLI requires Python 2.7 or 3.6 or later to be installed on your system.

Make sure you select the appropriate version for your operating system.
1. Install the Azure CLI: The Azure DevOps CLI is a part of the Azure CLI tool.

2. Install the Azure DevOps CLI extension: Once you have the Azure CLI installed, you can install the Azure DevOps CLI extension by running the following command in the command-line interface:

az extension add --name azure-devops
This command will download and install the Azure DevOps CLI extension from the Azure CLI extension repository.
1. Verify the installation: To verify that the Azure DevOps CLI was installed correctly, you can run the following command in the command-line interface:

az devops --version
This command should output the version number of the Azure DevOps CLI that you just installed.
- SemVersioner

SemVersioner is a .NET tool that can be installed using the .NET command-line interface (CLI) dotnet.
1. Install the .NET Core SDK: If you don't already have .NET Core SDK installed, you can download and install it from the official Microsoft website: https://dotnet.microsoft.com/download .

2. Open a command-line interface: Open the Command Prompt or PowerShell on Windows, or the Terminal on macOS or Linux.

3. Install SemVersioner: Run the following command in the command-line interface:

dotnet tool install -g dotnet-semversioner
This command will download and install the latest version of SemVersioner from the NuGet package repository and make it available globally on your system.
1. Verify the installation: To verify that SemVersioner was installed correctly, you can run the following command in the command-line interface:

dotnet semversioner --version
This command should output the version number of SemVersioner that you just installed.
- IDE (intelliJ)

1. Go to the IntelliJ IDEA download page: https://www.jetbrains.com/idea/download/

2. Click on the "Download" button next to the edition of IntelliJ IDEA that you want to install (e.g., "Community" or "Ultimate").

3. Once the download is complete, run the installer file.

4. Follow the prompts to complete the installation process.

5. During the installation, you will be prompted to select the components you want to install.

6. When prompted, select the installation location for IntelliJ IDEA or accept the default location.

7. Once the installation is complete, launch IntelliJ IDEA.

8. If you are a new user, you will be prompted to customize your settings.

9. On the next screen, you will be prompted to select the color scheme for the IDE.

10. Finally, you will be prompted to select the keymap that you want to use.

- Docker

Walkthrough
- Product / Application

https://drive.google.com/drive/folders/19KSysHYAkYgcfnOwqXgNDwO5Z-BTGR26
- Technical Architecture

- Microservices

- Branching Strategy

Dev branch -> for Dev Environment
QA branch -> for QA Environment
Master branch -> for Prod Environment
Feature branch -> developers will create this branch when developer starts working on a feature, bug, or hotfix.
When the feature is ready to be deployed to the Dev environment, the developer will create a PR to the dev branch for code review.
When the feature is ready to be deployed to the QA environment, the developer will create a PR to the qa branch and complete/merge this after, code review is no longer needed.
- Pipelines

Accounts
- Add to Group Chats

- Azure DevOps - Request access with DevOps

Kubernetes
- Login

az login
- Go to a specific kubernetes cluster in the resource group

az aks get-credentials -g rg-spr-linnia-dev -n linnia-backend-cluster-dev
- List all pods

kubectl get po
- List all services

kubectl get svc
- List all deployment

kubectl get deploy
- Display Logs

kubectl logs -f <pod-name>
- Restart a microservice

kubectl rollout restart deploy <deployment-name>
GIT
- To clone a repo directly from the &ldquo;dev&rdquo; branch to your local &ldquo;dev&rdquo; branch

Ex. git clone -b dev https://dev.azure.com/sproutphil/Sprout%20-%20Linnia/_git/linnia-workflow-service
- To create a local branch

Ex. git checkout -b feature/my-branch
This will create a branch in your local machine, but will not reflect in the repo server until you push

- Our convention for branch names

For features  →  feature/{descriptive-name-of-the-feature-you-are-working-on}
For bugfixes → bugfix/{descriptive-name-of-the-bug-or-fix}
For hotfix → hotfix/{descriptive-name-of-hotfix}
Hotfix are fixes that needs to be deployed to production ASAP due to urgency of the bug fix, usually bugs that are breaking and/or bugs that concerns security
- To pull the latest updates from the &ldquo;dev&rdquo; branch to your current branch

Ex.  git pull origin dev
Ideally, we do this frequently, so that if someone pushed their changes to &ldquo;dev&rdquo;, you would be able to get them before pushing your changes to dev
Also, please do this before pushing your change to &ldquo;dev&rdquo;
- To check your branches, and your current branch

Ex. git branch
The one with * is your current branch
- If you are ready to commit your changes, first add your files to &ldquo;staging&rdquo;.

Ex.  git add <path/filename>    example, git add src/main/resources/application.properties
- To check if you have files that were already in the staging area

Ex. git status
- To commit your changes

Ex. git commit -m &ldquo;descriptive comment of what you did&rdquo;
- To push your branch to the server

Ex. git push origin  feature/{descriptive-name-of-the-feature-you-are-working-on}
Accounts
- Jira / Confluence - c/o Edwin

- SonarQube

Url: https://linnia-sonarqube.sprout.ph
- Azure Portal & Azure DevOps -> request Jira ticket at DevOps team

- Add User to Azure DevOps - c/o Tiff


# Payroll Branching Strategy

---


# Software Development Best Practices

---


## Standards of API Definitions
- all paths must be:
kebab-case (&rdquo;as-in-kebab-case&rdquo;)

- identifiers

versioning
- a clear version strategy must be in place
<major-version>/<subsystem>/<resource>

- inventory/v1/

- v1/automotive/tickets?q=blaise

URLs must be centered around resources - &ldquo;products&rdquo;, &ldquo;collections&rdquo;, &ldquo;tickets&rdquo;
- they must be plural

API Vocabulary must be maintained so that we have consistent words throughout the API

## Use of HTTP Status Codes
The expressive usage of HTTP Status Codes is highly advised.
- 100 - operation in progress

- 200 - success
201 - Created

- 200 - OK

- 204 - No Content (for DELETE methods)

400 - error on the request
- 400 - generic error on the request

- 401 - Unauthenticated (user does not have authentication credentials)

- 403 - Unauthorized/Forbidden (user doesnt have permissions)

- 404 - Not Found

- 405 - Method not allowed (method is not available and we have no plan to implement it)

- 409 - Object cant be created because it conflicts with an already created object

- 422 - Params Error

500 - server error
- 500 - generic server error

- 501 - Not implemented (method not available but will be soon)


# Dependency Inversion and Dependency Injection

---


## What is dependency?
Object that a class has direct relationship with.

# Dependency Injection
Dependency injection is a design pattern that states if a class uses an instance or object of another class, we are not responsible for creating that instance/object.

# Dependency Inversion
Dependency inversion principle is one of the five SOLID principles in OOP.
- High-level modules should not depend on low-level modules. Both should depend on abstractions

- Abstractions should not depend on details. Details should depend on abstractions.

It is important to note that they work hand in hand as the goal is to separate creation from use, without dependency injection there is no dependency inversion.

### Let&rsquo;s take a look at our TicketManager Class
If we break it down, we can improve three things using dependency injection
1. ticketdb = BaseAsyncMongoDatabase(self.client, 'tickets') is being instantiated in every function

Since we&rsquo;re using BaseAsyncMongoDatabase(self.client, 'tickets') many times, it&rsquo;s best to just accept this as an argument of the class
We should now also remove inheritance from BaseAsyncMongoDatabase
1. The get_ticket function is dependent on ChatHistoryController

Again, instead of creating the instance of ChatHistoryController inside the function, we should just pass it as an argument, and we should now use self.ticketdb.
Note: We could even further improve this function by applying the concept of single responsibility and take out the decryption of chat_history and move it to a different function.
1. The update_ticket depends on PlatformManager

Let&rsquo;s apply the same dependency injection pattern as well as using self.ticketdb intead
Lastly for delete_ticket we don&rsquo;t have to initialize BaseAsyncMongoDatabase.


# Mongodb Database Practice

---


### Data Modelling
- MongoDB&rsquo;s collections, by default, dont require their documents to have the same schema
docs in single collections dont have to have same fields or data type

- to change structure of doc, just update!

in practice, docs in a collection share a similar structure and can enforce document validation riles during collection and insertion

# Document Structure

## Embedded Data
- capture relationships

- denormalized data models - allow applications to retrieve and manipulate related data in single DB

- WHEN TO USE
&ldquo;contains&rdquo; relationship between entities

- &ldquo;one-to-many&rdquo; relationship between entities, the child docs always appear with in the context of the parent document

SPECS
- max size of 16MB (bson document)

- up to 100 levels of nesting

PROS
- fewer data queries and updates to complete common operations

- better performance for read ops

- ability to request and retrieve data in single operation

- update data in single atomic write operation


## References
- includes references from one document to another

- WHEN TO USE
represent many-to-many relationships

- model large hierarchial data sets

- embedding would result in duplication of data but won&rsquo;t provide sufficient read performance to outweigh implications of duplication


# Factors

## Atomicity
- write operation is atomic on the level of single document (even if multiple embedded documents are modified)

- write operation to many docs is atomic per doc, not for all docs in the operation

- EMBEDDED DATA MODEL - facilitates atomic operation

- MULTI DOCUMENT TRANSACTION - for situations that require atomicity of reads and writes to multiple documents
greater performance cost over single document writes


## Sharding
- uses sharding to provide horizontal scaling

- allows users to partition a collection within a database to distribute the collection&rsquo;s document across number of mongodb instances (&rsquo;shards&rsquo;)

- shard key - used to distribute


# References
https://www.mongodb.com/docs/manual/core/data-model-design/


# Branching Strategies

---


## 1. Master Branch
- NO BRANCHING OUT FROM MASTER
only branch out when other branches our compromised

master branch is sacred
stable version of the code
production ready code

## 2. Dev Branch
- qa ready code

- all feature branches and hotfix branches should branch out from dev branch

- at least one PR approver for PRs to Dev branch


## 3. Feature Branch
- branches for developing new features

- branch name: feature-<feature-ticket>/sub-<subtask-ticket>
ex: feature-620 → feature-620/sub-625;

sub task branch must ALWAYS branch out from mother task branch
branch should be linked to notion ticket
before PR to dev, all sub branches should be merged to mother branch

## 4. Hotfix Branch
- fix/<ticket-number> OR fix/<name-of-issue> - KISS (keep it short and simple) it

- feature branch rules are also applied to hotfix branch


## 5. Release Branch
- name of branch release-<version-number> ex. release-1.0.0

- always branch out from dev

- process of creating release branches:
checkout from dev, follow naming convention

- git cherry-pick <hash of commit that should be merged to said release branch>
what does git-cherry-pick do?
it lets you merge a chosen commit and merge it into said branch

why is this useful?
- it lets us control the features and fixes that would be deployed to production and avoids instances where features that are untested would be deployed.

PR to Master
- if possible, all devs that are related to the features to be deployed should be the approvers of PRs to Master branch

should be done a day before production deployment
If merge conflicts arise, collaborate with person that branch conflicted with


# Pull Requests Standards

---

- Always PR to Dev Branch

- All features and hotfix branch must be PRed before merging

- At least one approver


# How to Setup and Deploy

---


# Setting Up Services

# 1. Pre Reqs
Before you can start make sure you have the following set-up locally:
1. Docker

2. MongoDB

3. MongoDB Compass

4. Redis

5. Python

6. npm

7. node.js (for vue)


# 2. Clone Repository
Aiah-Ai
Backend Repositories are usually suffixed with fast-api
Frontend Repositories usually have web in their names

# 3. Get respective .env files
You can ask it from Epe or Blaise

# 4. Run the following commands
Initialize submodules (must be in root folder)
Docker
Contributing (push to github, run this first)

## For FE repos

# Deploying

# 1. Make a PR to Dev with proper reviewer

# 2. One PR is approved, merge it with dev

## Common issues
Expired yung token, kulitin lang si Epe

# Database
We usually use Postgresql for our Database
Installation Setup
1. Install postgresql using homebrew


# Code Reviews

---

💡 This template documents how to review code. Helpful for new and remote employees to get and stay aligned.

# Philosophy
Why do you perform code reviews? What are your guiding principles for these reviews?
You may want to mention other pages here. Like Engineering Guidelines.

# Preparing Code for Review
Preparation sets your reviewers up for success.

### Commit Messages
Make sure your commit messages are descriptive.

### Github PR Descriptions
Your PR descriptions should be an extension of your commit messages.

# Performing Code Reviews

### How to Review
- Make two passes over the PR if it's substantial.
On the first pass, come to an understanding of the code change at a high level.

- On the second pass, pay more attention to semantic details.


# Examples
You might suggest that this be a let instead of var.


# Defect Workflow V2.0

---

New Defect Workflow


# Defect Statuses

---

- NEW
Newly added defect in the sprint

- No development in progress

- Assigned in Developer

IN PROGRESS
- Currently on development

- Assigned in Developer

RE-TEST
- Done in Development (Leave Reason for Defect or RCA)

- Developer needs to include ROOT CAUSE ANALYSIS

- Currently on QA confirmation if the issue is fixed

- Assigned in QA

CLOSED
- Done in re-testing the defect

- Defect is closed

RE-OPEN
- Issue is still happening

- Defect is still open, waiting for development

- Assigned in Developer

- REJECTED
Defect is not related on the ticket (Leave Reason for Defect or RCA).

- Currently on QA confirmation if the issue is not related on the ticket.

- Assigned in QA.

BACKLOG
- Existing issue in production.

- Deferred or Deprioritized issue in the current sprint and for future development/fix.

- Needs confirmation from Product Manager.

- Assigned to Iteration Manager.

BLOCKED
- The issue has another blocker or obstacle before it can be started or fully completed.

- Jira ticket that blocks the progress of this ticket is required.

DUPLICATED
- An issue that already has a record in the issues database or Jira board and is filed for the second time.

- The second record is marked as Duplicate and linked to the original record using "Duplicate" link type.

CANNOT REPRODUCED
- The issue is cannot be replicated.


# What is Severity?

---

- Bug Severity or Defect Severity in testing is a degree of impact a bug or a Defect has on the software application under test.
Classifications:
Critical - blocks testing of the product/ feature and there is no workaround.

- Major - any Major feature implemented that is not meeting its requirements/use case(s) and behaves differently than expected

- Minor - any Major feature implemented that is not meeting its requirements/use case(s) and behaves differently than expected but does not have major impact on the application

- Low - any cosmetic defects including spelling mistakes or alignment issues or font casing, almost no impact on the functionality but it should be corrected

QA Engineer is the one who will determine the level of severity of the defect.
Mandatory field.


# What is Priority?

---

- Priority is defined as the order in which a defect should be fixed.

- Classifications:
P1 - This problem will block progress.

- P2 - Serious problem that could block progress.

- P3 - Has the potential to affect progress.

- P4 - Minor problem or easily worked around.

- Product Manager is the one who assess and decide on the priority of each defect.

- Currently a not mandatory field.


# QA Status Report Template

---


# QA Automation Daily Status Report - (DATE)
SPRINT (NAME)
 | #### CURRENT STATUS | 
 | --- | 
 | PREVIOUS STATUS | 
 | --- | 

 | Status Justification: | 
 | --- | 

white#00a400AUTOMATION SCHEDULE
 | ##### Target Start Date: | 
 | --- | 
 | ##### Target End Date: | 
 | --- | 

white#00a400QUICK UPDATES
redpinkISSUES/RISKS
 | ##### Risk / Issue | ##### Description | ##### Impact | ##### Likelihood | ##### Mitigation | 
 | --- | --- | --- | --- | --- | 
 | Unable to proceed with the creation test scenarios for night shift hours | These scenarios that requires time-out entry insertion must generate a date of the following day of attendance date | High | Possible | Create a method/s that will handle this type of test case or scenario. | 

 | Project | Type | Status | Planned End Date | Phase | Target Automated Test Scenario (%) | 
 | --- | --- | --- | --- | --- | --- | 
 | Sprout HR Hub - Regression Tests | Normal Shift Schedule | GreenGREEN |  | In Progress | 40% | 
 |  | Flexible Per Day Schedule | Grey |  | Not Started | 40% | 

white#00a400List of Automated Test Scenarios

white#00a400PROJECT SUMMARY
 | Projects | Type | Status | Completed (%) | Updates | 
 | --- | --- | --- | --- | --- | 
 | Sprout HR Hub | Regression | GreenGREEN | Sprout Payroll | Regression | Grey

## RAG Guide
 |  | Green | Amber | Red | 
 | --- | --- | --- | --- | 
 | Overall | 
 | --- | 


# HR ART Daily Regression Report as of February 2024

---

 | Author | 
 | --- | 
 | Execution as of
Test Results:
 | Execution Date | Platform / Services | Pipeline | Total Scenarios | Pass Rate | Failed Rate | False Failed % | True Failed % | 
 | --- | --- | --- | --- | --- | --- | --- | --- | 
 | 2024/2/5 | Web | Daily Regression Pipeline Web | 40 features with 54 scenarios | 78.81% | 21.19% | T&A Service | DR_TimeAndAttendanceService_RequestPostNightShift | 5 features with 119 scenarios | 85.70% | 14.30% | T&A Service | DR_TimeAndAttendanceService_RequestPostAndApprovals | 10 features with 176 scenarios | 85.93% | 14.07% | Employee Service | DR_employeeservice_Post/Put Employee | 16 features with 378 scenarios | 100% | 0% | 2024/2/6 | Web | Daily Regression Pipeline Web | 40 features with 54 scenarios | 60.81% | 39.19% | T&A Service | DR_TimeAndAttendanceService_RequestPostNightShift | 5 features with 119 scenarios | 100% | 0% | T&A Service | DR_TimeAndAttendanceService_RequestPostAndApprovals | 10 features with 176 scenarios | 85.93% | 14.07% | Employee Service | DR_employeeservice_Post/Put Employee | 16 features with 378 scenarios | 100% | 0% | 2024/2/7 | Web | Daily Regression Pipeline Web | 40 features with 54 scenarios | 90.73% | 9.27% | T&A Service | DR_TimeAndAttendanceService_RequestPostNightShift | 5 features with 119 scenarios | 96.60% | 3.40% | T&A Service | DR_TimeAndAttendanceService_RequestPostAndApprovals | 10 features with 176 scenarios | 85.93% | 14.07% | Employee Service | DR_employeeservice_Post/Put Employee | 16 features with 378 scenarios | 100% | 0% | 2024/2/8 | Web | Daily Regression Pipeline Web | 40 features with 54 scenarios | 96.38% | 3.62% | T&A Service | DR_TimeAndAttendanceService_RequestPostNightShift | 5 features with 119 scenarios | 100% | 0% | T&A Service | DR_TimeAndAttendanceService_RequestPostAndApprovals | 10 features with 176 scenarios | 85.93% | 14.07% | Employee Service | DR_employeeservice_Post/Put Employee | 16 features with 378 scenarios | 100% | 0% | 2024/2/12 | Web | Daily Regression Pipeline Web | 40 features with 54 scenarios | 96.82% | 3.18% | T&A Service | DR_TimeAndAttendanceService_RequestPostNightShift | 5 features with 119 scenarios | 100% | 0% | T&A Service | DR_TimeAndAttendanceService_RequestPostAndApprovals | 10 features with 176 scenarios | 85.93% | 14.07% | Employee Service | DR_employeeservice_Post/Put Employee | 16 features with 378 scenarios | 100% | 0% | 2024/2/13 | Web | Daily Regression Pipeline Web | 40 features with 54 scenarios | 98.49% | 1.51% | T&A Service | DR_TimeAndAttendanceService_RequestPostNightShift | 5 features with 119 scenarios | 98.91% | 1.09% | T&A Service | DR_TimeAndAttendanceService_RequestPostAndApprovals | 10 features with 176 scenarios | 85.93% | 14.07% | Employee Service | DR_employeeservice_Post/Put Employee | 16 features with 378 scenarios | 100% | 0% | 2024/2/14 | Web | Daily Regression Pipeline Web | 40 features with 54 scenarios | 90.02% | 9.98% | T&A Service | DR_TimeAndAttendanceService_RequestPostNightShift | 5 features with 119 scenarios | 100% | 0% | T&A Service | DR_TimeAndAttendanceService_RequestPostAndApprovals | 10 features with 176 scenarios | 85.93% | 14.07% | Employee Service | DR_employeeservice_Post/Put Employee | 16 features with 378 scenarios | 100% | 0% | 2024/2/15 | Web | Daily Regression Pipeline Web | 40 features with 54 scenarios | 97.79% | 2.21% | T&A Service | DR_TimeAndAttendanceService_RequestPostNightShift | 5 features with 119 scenarios | 95.96.% | 4.04% | T&A Service | DR_TimeAndAttendanceService_RequestPostAndApprovals | 10 features with 176 scenarios | 85.93% | 14.07% | Employee Service | DR_employeeservice_Post/Put Employee | 16 features with 378 scenarios | 100% | 0% | 2024/2/16 | Web | Daily Regression Pipeline Web | 40 features with 54 scenarios | 97.35% | 2.65% | T&A Service | DR_TimeAndAttendanceService_RequestPostNightShift | 5 features with 119 scenarios | 98.91% | 1.09% | &A Service | DR_TimeAndAttendanceService_RequestPostAndApprovals | 10 features with 176 scenarios | 85.93% | 14.07% | Employee Service | DR_employeeservice_Post/Put Employee | 16 features with 378 scenarios | 100% | 0% | 2024/2/19 | Web | Daily Regression Pipeline Web | 40 features with 54 scenarios | 98.05% | 1.95% | T&A Service | DR_TimeAndAttendanceService_RequestPostNightShift | 5 features with 119 scenarios | 100% | 0% | T&A Service | DR_TimeAndAttendanceService_RequestPostAndApprovals | 10 features with 176 scenarios | 85.93% | 14.07% | Employee Service | DR_employeeservice_Post/Put Employee | 16 features with 378 scenarios | 99.82% | 0.18% | 2024/2/20 | Web | Daily Regression Pipeline Web | 40 features with 54 scenarios | 84.64% | 15.36% | T&A Service | DR_TimeAndAttendanceService_RequestPostNightShift | 5 features with 119 scenarios | 97.5% | 2.5% | T&A Service | DR_TimeAndAttendanceService_RequestPostAndApprovals | 10 features with 176 scenarios | 85.93% | 14.07% | Employee Service | DR_employeeservice_Post/Put Employee | 16 features with 378 scenarios | 100% | 0% | 2024/2/21 | Web | Daily Regression Pipeline Web | 40 features with 54 scenarios | 92.76% | 7.24% | T&A Service | DR_TimeAndAttendanceService_RequestPostNightShift | 5 features with 119 scenarios | 100% | 0% | T&A Service | DR_TimeAndAttendanceService_RequestPostAndApprovals | 10 features with 176 scenarios | 85.93% | 14.07% | Employee Service | DR_employeeservice_Post/Put Employee | 16 features with 378 scenarios | 100% | 0% | 2024/2/23 | Web | Daily Regression Pipeline Web | 40 features with 54 scenarios | 90.54% | 9.46% | T&A Service | DR_TimeAndAttendanceService_RequestPostNightShift | 5 features with 119 scenarios | 100% | 0% | T&A Service | DR_TimeAndAttendanceService_RequestPostAndApprovals | 10 features with 176 scenarios | 99.92% | 0.08% | Employee Service | DR_employeeservice_Post/Put Employee | 16 features with 378 scenarios | 100% | 0% | 2024/2/26 | Web | Daily Regression Pipeline Web | 40 features with 54 scenarios | 97.30% | 2.7% | T&A Service | DR_TimeAndAttendanceService_RequestPostNightShift | 5 features with 119 scenarios | 100% | 0% | T&A Service | DR_TimeAndAttendanceService_RequestPostAndApprovals | 10 features with 176 scenarios | 100% | 0% | Employee Service | DR_employeeservice_Post/Put Employee | 16 features with 378 scenarios | 100% | 0%
Failed Test Result: Status: PurpleFor Investigation Blue In ProgressGreenResolved To Do
Investigation: RedTrue FailedYellowFalse Failed
 | Pipeline | Issues | Date Occurred | Investigation | Status | Notes | Date Resolved | 
 | --- | --- | --- | --- | --- | --- | --- | 
 | Daily Regression Pipeline Web | - Logout Error | 01/29/2023 | YellowFalse Failed | PurpleFor Investigation | Not defect working in local | - Reject application | YellowFalse Failed | PurpleFor Investigation | Not defect working in local | - Resend application | YellowFalse Failed | PurpleFor Investigation | Not defect working in local | - Add custom holiday | YellowFalse Failed | To Do | Sudden change in xpath of ui | - Upload biolog error | YellowFalse Failed | To Do | Issue in Path or location of the file | - Failed to upload file in OB | YellowFalse Failed | To Do | Issue in Path or location of the file | DR_TimeAndAttendanceService_RequestPostNightShift | - Dashboard error | YellowFalse Failed | PurpleFor Investigation | Working in local | - COA already exists error |  | PurpleFor Investigation | - Post scheduled adjustment expectation failed |  | PurpleFor Investigation | DR_TimeAndAttendanceService_RequestPostAndApprovals | - Dashboard error |  | PurpleFor Investigation | - Null pointer exception in attendance log |  | PurpleFor Investigation | - COA already exists error |  | PurpleFor Investigation | - Scheduled adjustment response is validated Work schedule with at least 9 hours should only have 1 hour break |  | PurpleFor Investigation | - Post scheduled adjustment expectation failed |  | PurpleFor Investigation | DR_employeeservice_Post/Put Employee | - Assertion Error |  | PurpleFor Investigation | Daily Regression Pipeline Web | - COA submit application | 01/30/2023 |  | PurpleFor Investigation | - OT submit application |  | PurpleFor Investigation | - Leave report generation error |  | PurpleFor Investigation | - Unable to locate element: "drpstatus" for Resigned Employee |  | PurpleFor Investigation | - Assertion Error |  | PurpleFor Investigation | DR_TimeAndAttendanceService_RequestPostNightShift | - Scheduled adjustment response is validated Work schedule with at least 9 hours should only have 1 hour break |  | PurpleFor Investigation | Daily Regression Pipeline Web | - Unable to locate element: "popupEndDate" for enters Reason For Leaving "Test" with a separation date | 01/31/2023 |  | PurpleFor Investigation | - Unable to locate element: "txtdatefrom" for Leave Report |  | PurpleFor Investigation | Daily Regression Pipeline Web | - Unable to locate element: "MainContent_btnapproved" for Undertime Transaction page - content is present | 02/05/2024 |  | PurpleFor Investigation | - Unable to locate element: "AccessLevelAccordion" for User opens the Access Level section |  | PurpleFor Investigation | - Unable to locate element: "MainContent_btnapproved" for Official Business Transaction page - content is present |  | PurpleFor Investigation | - Unable to locate element: "#txtDOT" for All fields under Contact Info section are visible |  | PurpleFor Investigation | - Login Error |  | PurpleFor Investigation | - OB submit application |  | PurpleFor Investigation | - Logout Error |  | GreenRESOLVED |  | 02/05/2024 | 
 | - Reject application |  | GreenRESOLVED | - Resend application |  | GreenRESOLVED | - Leave report generation error |  | GreenRESOLVED | DR_TimeAndAttendanceService_RequestPostNightShift | - NullPointerException |  | PurpleFor Investigation | - Assertion Error |  | PurpleFor Investigation | Daily Regression Pipeline Web | - Reject application | 02/07/2024 |  | PurpleFor Investigation | - Resend application |  | PurpleFor Investigation | - Unable to locate element: "//*[@class='bootbox-input bootbox-input-text form-control']" for user cancels the Overtime application |  | PurpleFor Investigation | - COA submit application |  | GreenRESOLVED |  | 02/07/2024 | 
 | DR_TimeAndAttendanceService_RequestPostNightShift | - Unable to locate element: "#MainContent_lblalertsuccess" for User confirms success add employee message |  | PurpleFor Investigation | - NullPointerException |  | GreenRESOLVED |  | 02/07/2024 | 
 | - Assertion Error |  | GreenRESOLVED | Daily Regression Pipeline Web | - Add custom holiday | 02/08/2024 |  | GreenRESOLVED |  | 02/08/2024 | 
 | - Upload biolog error |  | GreenRESOLVED | - Failed to upload file in OB |  | GreenRESOLVED | - Unable to locate element: "drpstatus" for Resigned Employee |  | GreenRESOLVED | - Unable to locate element: "popupEndDate" for enters Reason For Leaving "Test" with a separation date |  | GreenRESOLVED | - Unable to locate element: "txtdatefrom" for Leave Report |  | GreenRESOLVED | - Unable to locate element: "AccessLevelAccordion" for User opens the Access Level section |  | GreenRESOLVED | - Unable to locate element: "MainContent_btnapproved" for Official Business Transaction page - content is present |  | GreenRESOLVED | - Unable to locate element: "#txtDOT" for All fields under Contact Info section are visible |  | GreenRESOLVED | - Login Error |  | GreenRESOLVED | Daily Regression Pipeline Web | - Logout Error | 02/12/2024 | YellowFalse Failed | To Do | Sudden change in xpath of UI in SPA | 02/12/2024 | 
 | - Login Error |  | PurpleFor Investigation | Daily Regression Pipeline Web | - Logout Error | 02/13/2024 |  | GreenRESOLVED |  | 02/13/2024 | 
 | - Reject application |  | GreenRESOLVED | - Resend application |  | GreenRESOLVED | - Unable to locate element: "MainContent_btnapproved" for Undertime Transaction page - content is present |  | GreenRESOLVED | - Login Error |  | GreenRESOLVED | - OB submit application |  | GreenRESOLVED | DR_TimeAndAttendanceService_RequestPostNightShift | - Dashboard error |  | GreenRESOLVED | - Post scheduled adjustment expectation failed |  | GreenRESOLVED | - Scheduled adjustment response is validated Work schedule with at least 9 hours should only have 1 hour break |  | GreenRESOLVED | - Unable to locate element: "#MainContent_lblalertsuccess" for User confirms success add employee message |  | GreenRESOLVED | Daily Regression Pipeline Web | - Logout Error | 02/14/2024 |  | PurpleFor Investigation | - COA submit application |  | PurpleFor Investigation | DR_TimeAndAttendanceService_RequestPostNightShift | - NullPointerException |  | GreenRESOLVED |  | 02/14/2024 | 
 | - Assertion Error |  | GreenRESOLVED | Daily Regression Pipeline Web | - OB submit application | 02/15/2024 |  | PurpleFor Investigation | DR_TimeAndAttendanceService_RequestPostNightShift | - Unable to locate element: "#btnContinueMain" for User login as "employee/admin" with "Normal Shift" schedule, "Night" shift hours, and "leave cre... |  | PurpleFor Investigation | DR_TimeAndAttendanceService_RequestPostNightShift | - Unable to locate element: "#btnContinueMain" for User login as "employee/admin" with "Normal Shift" schedule, "Night" shift hours, and "leave cre... | 02/16/2024 |  | GreenRESOLVED |  | 02/16/2024 | 
 | - Assertion Error |  | PurpleFor Investigation | DR_employeeservice_Post/Put Employee | - Assertion Error | 02/19/2024 |  | PurpleFor Investigation | Daily Regression Pipeline Web | - Login Error | 02/20/2024 |  | PurpleFor Investigation | Note: Currently we experience loading in the test site | - Unable to locate element: "#MainContent_btnapproved" for Undertime Transaction page - content is present |  | PurpleFor Investigation | Note: Currently we experience loading in the test site | - Unable to locate element: "//[@class = 'user-profile-image']//parent::a" for User - Dashboard is displayed |  | PurpleFor Investigation | Note: Currently we experience loading in the test site | DR_TimeAndAttendanceService_RequestPostNightShift | - Unable to locate element: "#DepartmentSelect" for The user selects a department |  | PurpleFor Investigation | Note: Currently we experience loading in the test site | DR_employeeservice_Post/Put Employee | - Assertion Error |  | GreenRESOLVED |  | 02/20/2024 | 
 | Daily Regression Pipeline Web | - Resend Application | 02/21/2024 |  | PurpleFor Investigation | - Reject Application |  | PurpleFor Investigation | - Overtime Application |  | PurpleFor Investigation | - Unable to locate element: "#MainContent_btnapproved" for Undertime Transaction page - content is present |  | GreenRESOLVED |  | 02/21/2024 | 
 | - Unable to locate element: "//[@class = 'user-profile-image']//parent::a" for User - Dashboard is displayed |  | GreenRESOLVED | - Unable to locate element: "#DepartmentSelect" for The user selects a department |  | GreenRESOLVED | Daily Regression Pipeline Web | - Unable to locate element: "#MainContent_lblalertsuccess" for User confirms success add employee message | 02/23/2024 |  | PurpleFor Investigation | - Unable to locate element: "My Certificates of Attendance" for User navigates to Certificate of Attendance Transaction page |  | PurpleFor Investigation | - Unable to locate element: "//[@class='bootbox-input bootbox-input-text form-control']" for The user cancels the Overtime application |  | PurpleFor Investigation | - Unable to locate element: "My Schedule Adjustments" for User navigates to Schedule Adjustment Transaction page |  | PurpleFor Investigation | - IndexOutOfBoundsException |  | PurpleFor Investigation | DR_TimeAndAttendanceService_RequestPostAndApprovals | - Dashboard error |  | GreenRESOLVED |  | 02/23/2024 | 
 | - COA already exists error |  | GreenRESOLVED | - Scheduled adjustment response is validated Work schedule with at least 9 hours should only have 1 hour break |  | GreenRESOLVED | - Post scheduled adjustment expectation failed |  | GreenRESOLVED | Daily Regression Pipeline Web | - Unable to locate element: "//[@class='bootbox-input bootbox-input-text form-control']" for The user cancels the Overtime application | 02/26/2024 | YellowFalse Failed | PurpleFor Investigation | Not defect working in local | - Logout Error | YellowFalse Failed | PurpleFor Investigation | Not defect working in local | - Login Error | YellowFalse Failed | PurpleFor Investigation | Not defect working in local | - Unable to locate element: "#MainContent_lblalertsuccess" for User confirms success add employee message |  | GreenRESOLVED |  | 02/26/2024 | 
 | - Unable to locate element: "My Certificates of Attendance" for User navigates to Certificate of Attendance Transaction page |  | GreenRESOLVED | - Unable to locate element: "My Schedule Adjustments" for User navigates to Schedule Adjustment Transaction page |  | GreenRESOLVED
Defects:
 | Issues | Jira # | Jira Status | Notes | 
 | --- | --- | --- | --- | 

Distribution
 | Role | Names | Responsibility | 
 | --- | --- | --- | 
 | Engineering Manager - QA |  | Information/Reviewer | 
 | SDET Lead |  | Information | 
 | Sr SDET / Technical PM |  | Information | 
 | HR ART Lead QA |  | Information | 
 | Iteration Manager |  | Information | 
 | Iteration Manager |  | Information | 


# Version History
 | Version | Author | Issue Date | Change Summary | 
 | --- | --- | --- | --- | 
 | 0.1 |  |  | Initial Version | 


# [AGILE COPY] HR Astral | Q1PI1-S1: Test Completion Report

---

1

# Document Acceptance

#### Note to Approvers
Approving this document confirms that you have read and accepted the outstanding risks and issues as well as the conclusions and recommendations identified before deciding to proceed to the next test phase or deploy to production.

#### Note to Reviewers
Accepting this document confirms that you believe the document represents the results of this current test phase.

# Status
 | Author | 
 | --- | 
 | Status | 
 | --- | 
Status Values: BlueDraft Yellowunder review GreenApproved

# Test Summary
 | Schedule | 
 | --- | 
 | Environment / Build# | 
 | --- | 
 | Participants | 
 | --- | 
 | Deviation/s from the Plan | 
 | --- | 
 | Test Execution Summary | 
 | --- | 
 | Test Automation Summary | 
 | --- | 
 | Definition of Done | 
 | --- | 
 | Out of Scope/Limitation | 
 | --- | 
 | Identified Risks / Recommendations | 
 | --- | 
 | Reviewed and Approved by | 
 | --- | 

# Defect Summary
Summary of defects from System Testing to Regression
System JIRAissuekey,summary,issuetype,assignee,reporter,status,created,updated,resolutionkey,summary,type,assignee,reporter,status,created,updated,resolution20key in (HR-10148, HR-10156, HR-10162, HR-10193, HR-10194, HR-10195, HR-10196, HR-10197, HR-10249, HR-10271, HR-10281)      d232e077-5728-37a8-9c94-f53e1d17bf28

# Statistical Summary of Defects
Number of defects identified and their Status & Severity


# Outstanding Defects
- HR-10194 - This issue was moved to the backlog; Low risk and users have another way of displaying the tooltip by tapping credits field
- HR-10249 - This issue was moved to the backlog; It is already in production and no escalations have yet been presented.
- HR-10281 - This issue was moved to the backlog; Due to the setup of how we'll present the AIAH Chatbot solution as a package, the API key is expected to be provided for the company that will activate the bot


# Successes
The table below shows the test metrics upon completion of test execution for Asgardians: Sprint 1 release
 | Test Cycle | No. of Test Scenarios | Test Completion Rate | Test Passed Rate | Comments | 
 | --- | --- | --- | --- | --- | 
 | System Testing | 188 | 100% | 95.7% | There were eight defects found during Cycle 1. Most defects were related to Leave and AIAH chatbot tickets. | 
 | Regression | 323 | 100% | 84.5% | There were a few defects found during Cycle 2. The blocked scenarios were related to the tickets that have been reverted | 


# Test Cycle Details
The following table outlines the status of the test phases that were identified in the Test Plan for this project.
 | Test Cycle | Status | Comments | --- | --- | --- | --- | 
 | 1 - System Testing | Completed | - Original Test execution is on  2024/1/15 - 2024/1/22 | Sprint 1: Astral - Zephyr | 
 | 2 - Regression | Completed | - Original schedule for Test execution is on 2024/1/23 - 2024/1/25 | 
 | 3 - Staging | Completed | - Test execution is on 2024/1/29  and extended until 2024/1/30 | 

# Distribution
 | Role | Names | Responsibility (Owner, Reviewer, Approver, Information) | 
 | --- | --- | --- | 
 | Chief Technology Officer |  | Information | 
 | Engineering Manager - Agile |  | Information | 
 | Engineering Manager - QA |  | Reviewer | 
 | Iteration Manager |  | Reviewer | 
 | Product Manager |  | Approver | 
 | Developers |  | Information | 
 | QAs |  | Owner/Reviewer | 

# Version History
 | Version | Author | Issue Date | Change Summary | 
 | --- | --- | --- | --- | 
 | 0.1 |  |  | Initial Version | 


# Employee Service

---

 | Item | Status Code | Response | Scenario | Description | 
 | --- | --- | --- | --- | --- | 
 | #### Basic Information | 200 | OK | {    "basicInformation": {        "systemId": 6286,        "employeeId": "4000A",        "firstName": "Complete",        "middleName": "New",      ... | User send GET Basic Information with valid EmployeeID | This request have valid EmployeeID | 
 |  | 401 | Unauthorized |  | User send GET Basic Information with invalid/expired token | This request have invalid/expired token | 
 |  | 404 | Not Found | {
"message": "Employee not found"
} | User send GET Basic Information with Non existing EmployeeID | This request is for Non Existing Employee ID |
 |  | 404 | Not Found |  | User send GET Basic Information with invalid request URL | This request have invalid request URL | 
 |  | 405 | Method Not Allowed |  | User send GET Basic Information with invalid Method | The request is set to POST instead of GET | 
 |  | 500 | Internal Server Error | {
"message": "A unhandled exception has occurred",
"referenceKey": ""
} | User send GET Basic Information with Internal Server Error | This request have Internal Server Error |
 | #### Government Information | 200 | OK | {    "basicInformation": {        "systemId": 6286,        "employeeId": "4000A",        "firstName": "Complete",        "middleName": "New",      ... | User send GET Government Information with valid EmployeeID | This request have valid EmployeeID | 
 |  | 401 | Unauthorized |  | User send GET Government Information with invalid/expired token | This request have invalid/expired token | 
 |  | 404 | Not Found | {
"message": "Employee not found"
} | User send GET Government Information with Non existing EmployeeID | This request is for Non Existing Employee ID |
 |  | 404 | Not Found |  | User send GET Government Information with invalid request URL | This request have invalid request URL | 
 |  | 405 | Method Not Allowed |  | User send GET Government Information with invalid Method | The request is set to POST instead of GET | 
 |  | 500 | Internal Server Error | {
"message": "A unhandled exception has occurred",
"referenceKey": ""
} | User send GET Government Information with Internal Server Error | This request have Internal Server Error |
 |  | 422 | Unprocessable Entity | {    "message": "One or more validation errors occurred.",    "errors": {        "include[0]": [            "Incorrect include parameter"        ] ... | User send GET Government Information with invalid params value | This request have incorrect or invalid include value | 
 |  | 422 | Unprocessable Entity | {    "message": "One or more validation errors occurred.",    "errors": {        "include[0]": [            "Incorrect include parameter"        ] ... | User send GET Government Information with no param value | This request have null value for include | 
 |  | 422 | Unprocessable Entity | {    "message": "One or more validation errors occurred.",    "errors": {        "include[0]": [            "Incorrect include parameter"        ] ... | User send GET Government Information with space between the words in parameter 'Government Information' | This request have space between the words in parameter 'Government Information' | 
 | #### Work Information | 200 | OK | {    "basicInformation": {        "systemId": 6286,        "employeeId": "4000A",        "firstName": "Complete",        "middleName": "New",      ... | User send GET Work Information with valid EmployeeID | This request have valid EmployeeID | 
 |  | 401 | Unauthorized |  | User send GET Work Information with invalid/expired token | This request have invalid/expired token | 
 |  | 404 | Not Found | {
"message": "Employee not found"
} | User send GET Work Information with Non existing EmployeeID | This request is for Non Existing Employee ID |
 |  | 404 | Not Found |  | User send GET Work Information with invalid request URL | This request have invalid request URL | 
 |  | 405 | Method Not Allowed |  | User send GET Work Information with invalid Method | The request is set to POST instead of GET | 
 |  | 500 | Internal Server Error | {
"message": "A unhandled exception has occurred",
"referenceKey": ""
} | User send GET Work Information with Internal Server Error | This request have Internal Server Error |
 |  | 422 | Unprocessable Entity | {    "message": "One or more validation errors occurred.",    "errors": {        "include[0]": [            "Incorrect include parameter"        ] ... | User send GET Work Information with invalid params value | This request have incorrect or invalid include value | 
 |  | 422 | Unprocessable Entity | {    "message": "One or more validation errors occurred.",    "errors": {        "include[0]": [            "Incorrect include parameter"        ] ... | User send GET Work Information with no param value | This request have null value for include | 
 |  | 422 | Unprocessable Entity | {    "message": "One or more validation errors occurred.",    "errors": {        "include[0]": [            "Incorrect include parameter"        ] ... | User send GET Work Information with space between the words in parameter 'Work Information' | This request have space between the words in parameter 'Work Information' | 
 | #### Salary History | 200 | OK | {    "basicInformation": {        "systemId": 6286,        "employeeId": "4000A",        "firstName": "Complete",        "middleName": "New",      ... | User send GET Salary History with valid EmployeeID | This request have valid EmployeeID | 
 |  | 401 | Unauthorized |  | User send GET Salary History with invalid/expired token | This request have invalid/expired token | 
 |  | 404 | Not Found | {
"message": "Employee not found"
} | User send GET Salary History with Non existing EmployeeID | This request is for Non Existing Employee ID |
 |  | 404 | Not Found |  | User send GET Salary History with invalid request URL | This request have invalid request URL | 
 |  | 405 | Method Not Allowed |  | User send GET Salary History with invalid Method | The request is set to POST instead of GET | 
 |  | 500 | Internal Server Error | {
"message": "A unhandled exception has occurred",
"referenceKey": ""
} | User send GET Salary History with Internal Server Error | This request have Internal Server Error |
 |  | 422 | Unprocessable Entity | {    "message": "One or more validation errors occurred.",    "errors": {        "include[0]": [            "Incorrect include parameter"        ] ... | User send GET Salary History with invalid params value | This request have incorrect or invalid include value | 
 |  | 422 | Unprocessable Entity | {    "message": "One or more validation errors occurred.",    "errors": {        "include[0]": [            "Incorrect include parameter"        ] ... | User send GET Salary History with no param value | This request have null value for include | 
 |  | 422 | Unprocessable Entity | {    "message": "One or more validation errors occurred.",    "errors": {        "include[0]": [            "Incorrect include parameter"        ] ... | User send GET Salary History with space between the words in include parameter 'Salary History' | This request have space between the words in include parameter 'Salary History' | 
 | #### Work Schedule | 200 | OK | {    "basicInformation": {        "systemId": 6286,        "employeeId": "4000A",        "firstName": "Complete",        "middleName": "New",      ... | User send GET Work Schedule with valid EmployeeID | This request have valid EmployeeID | 
 |  | 401 | Unauthorized |  | User send GET Work Schedule with invalid/expired token | This request have invalid/expired token | 
 |  | 404 | Not Found | {
"message": "Employee not found"
} | User send GET Work Schedule with Non existing EmployeeID | This request is for Non Existing Employee ID |
 |  | 404 | Not Found |  | User send GET Work Schedule with invalid request URL | This request have invalid request URL | 
 |  | 405 | Method Not Allowed |  | User send GET Work Schedule with invalid Method | The request is set to POST instead of GET | 
 |  | 500 | Internal Server Error | {
"message": "A unhandled exception has occurred",
"referenceKey": ""
} | User send GET work Schedule with Internal Server Error | This request have Internal Server Error |
 |  | 422 | OK | {    "message": "One or more validation errors occurred.",    "errors": {        "include[0]": [            "Incorrect include parameter"        ] ... | User send GET Work Schedule with invalid params value | This request have incorrect or invalid include value | 
 |  | 422 | Unprocessable Entity | {    "message": "One or more validation errors occurred.",    "errors": {        "include[0]": [            "Incorrect include parameter"        ] ... | User send GET Work Schedule with no param value | This request have null value for include | 
 |  | 422 | Unprocessable Entity | {    "message": "One or more validation errors occurred.",    "errors": {        "include[0]": [            "Incorrect include parameter"        ] ... | User send GET Work Schedule with space between the words in include parameter 'Work Schedule' | This request have space between the words in include parameter 'Work Schedule' | 


# Request and Approval

---


# Request and Approval
 | Item | Status Code | Response | Scenarios | Description | 
 | --- | --- | --- | --- | --- | 
 | #### Overtime | 201 | Created | {requestId} | User send Overtime request NormalOT for Normal Shift | The request have valid parameters | 
 |  | 401 | Unauthorized |  | User send Overtime request with invalid/expired token | This request have invalid/expired token | 
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"otClassificationId": [
"'Ot Classification Id' must not be empty.",
"Invalid overtime classification."
]
}
} | User send Overtime request with null OT Classification | The request have null value for OT Classification |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"overtimeDate": [
"The value '' is invalid."
]
}
} | User send Overtime request with null OvertimeDate | The request have null value for OvertimeDate |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"startAt": [
"The value '' is invalid."
]
}
} | User send Overtime request with null StartAt | The request have null value for StartAt |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"endAt": [
"'End At' must be greater than or equal to '6/23/2021 6:00:00 PM'."
]
}
} | User send Overtime request with null EndAt | The request have null value for EndAt |
 |  | 422 | Unprocessable Entity | {
"message": "Request status id is required.",
} | User send Overtime request with null RequestStatusID | The request have null value for RequestStatusID |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"employeeId": [
"'Employee Id' must not be empty.",
"Employee Id is required"
]
}
} | User send Overtime request with null EmployeID | The request have null value for EmployeID |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"remarks": [
"'Remarks' must not be empty.",
"Remarks is required."
]
}
} | User send Overtime request with null Remarks | The request have null value for Remarks |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"otClassificationId": [
"The value 'das1231' is not valid for OtClassificationId.",
"'Ot Classification Id' must not be empty.",
"Invalid overtime classification."
]
}
} | User send Overtime request with incorrect/invalid format OT Classification | The request have incorrect/invalid value for OT Classification |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"overtimeDate": [
"The value 'test/23/2021' is not valid for OvertimeDate."
]
}
} | User send Overtime request with incorrect/invalid format OvertimeDate | The request have incorrect/invalid value for OvertimeDate |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"startAt": [
"The value 'test/23/202112' is not valid for StartAt."
]
}
} | User send Overtime request with incorrect/invalid format StartAt | The request have incorrect/invalid value for StartAt |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"endAt": [
"The value '06/23/test 08:00 P1M' is not valid for EndAt.",
"'End At' must be greater than or equal to '6/23/2021 6:00:00 PM'."
]
}
} | User send Overtime request with incorrect/invalid format EndAt | The request have incorrect/invalid value for EndAt |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"requestStatusId": [
"The value 'Testing' is not valid for RequestStatusId."
]
}
} | User send Overtime request with incorrect/invalid format RequestStatusID | The request have incorrect/invalid value for RequestStatusID |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"employeeId": [
"The value 'Testing123' is not valid for EmployeeId.",
"'Employee Id' must not be empty.",
"Employee Id is required"
]
}
} | User send Overtime request with incorrect/invalid format EmployeID | The request have incorrect/invalid value for EmployeID |
 |  | 201 | Created | {requestId} | User send Overtime request with incorrect/invalid format Remarks | The request have incorrect/invalid value for Remarks | 
 |  | 404 | Not Found |  | User send Overtime request with incorrect/invalid endpoint link for OT | The request have incorrect/invalid link for using endpoit for Overtime | 
 |  | 422 | Unprocessable Entity | {
"message": "Overtime must start after shift."
} | User send Overtime request with NormalOT with OT Start is less than Shift End | The request is set to NormalOT with StartAt time is less than the employee Shift End |
 |  | 422 | Unprocessable Entity | {
"message": "Overtime must end before shift."
} | User send Overtime request with EarlyOT with OT End is greater than Shift Start | The request is set to EarlyOT with EndAt time is greater than the employee Shift Start |
 |  | 422 | Unprocessable Entity | {
"message": "Overtime must start after shift."
} | User send Overtime request with CTO with OT Start is less than Shift End | The request is set to CTO with StartAt time is less than the employee Shift End |
 |  | 422 | Unprocessable Entity | {
"message": "Early overtime is not applicable for compensatory time off."
} | User send Overtime request with CTO with OT Start and OT End is for an EarlyOT | The request is set to CTO with StartAt and EndAt time is set as EarlyOT time (before shift start of employee) |
 |  | 422 | Unprocessable Entity | {
"message": "Employee is not qualified for compensatory time off."
} | User send Overtime request with CTO OT Type but CTO is OFF | The request is set to CTO but the CTO is OFF  |
 |  | 422 | Unprocessable Entity | {
"message": "Overtime is disabled."
} | User send Overtime request with OT is Disabled in DATABASE | The request is sent with OT is disabled in Database |
 |  | 422 | Unprocessable Entity | {
"message": "Required hours is invalid for overtime."
} | User send Overtime request NormalOT for FlexiPerWeek with incomplete 45hrs (profile hours req) | The request is sent for Employee Shift FlexiPerWeek without completing the required hours in employee profile.
 |  | 422 | Unprocessable Entity | {
"message": "Employee is inactive."
} | User send Overtime request NormalOT for Terminated/Resigned Employee with complete parameters | The request is sent for Terminated/Resigned/AWOL/End of Contract employee status |
 |  | 422 | Unprocessable Entity | {
"message": "The overtime hours you can apply cannot exceed 24 hours."
} | User send Overtime request with exceeding 24 hours OT | The request have more than 24 hours duration of overtime |
 |  | 422 | Unprocessable Entity | {
"message": "The overtime hours you are trying to apply is within your schedule."
} | User send Overtime request within schedule | The request StartAt and EndAt is within employee shift hours |
 |  | 422 | Unprocessable Entity | {
"message": "Overtime already exists."
} | User send Overtime request with existing application (same date) | The request is sent on the same day where there is currently pending/approved Overtime request |
 |  | 422 | Unprocessable Entity | {
"message": "Oops! You are trying to file for an overtime on a holiday.
} | User send Overtime request with Holiday on the application date | The request is sent on a day with Holiday |
 |  | 422 | Unprocessable Entity | {
"message": "Oops! You are trying to file for an overtime on a restday.
} | User send Overtime request with Rest Day on the application date | The request is sent on a day with Restday |
 |  | 422 | Unprocessable Entity | {
"message": "Timesheet is locked."
} | User send Overtime request with Timesheet Lock | The request is sent on the dates where Timesheet lock is enabled/active |
 |  | 422 | Unprocessable Entity | {
"message": "Employee doesn't have attendance logs."
} | User send Overtime request with NormalOT with policy isBiometricLogsRequired is set to TRUE and employee doesnt have logs for Normal Shift | The request is sent for employe without biologs with setup for policy isBiometricLogsRequired is set to TRUE |
 |  | 422 | Unprocessable Entity | {
"message": "Employee doesn't have attendance logs."
} | User send Overtime request with NormalOT with policy isEnableOTInFlexiPerDayWithoutLogs is set to FALSE and employee doesnt have logs for FlexiPerDay | The request is sent for employe without biologs with setup for policy isEnableOTInFlexiPerDayWithoutLogs is set to FALSE |
 |  | 422 | Unprocessable Entity | {
"message": "Sorry! the minimum overtime minutes allowed is 60 minutes."
} | User send Overtime request with NormalOT with policy minimumMinutes is set to 60 and OT application is less than 60 minutes | The request is sent for employe with Overtime duration is less than 60 minutes with policy minimumMinutes is set to 60 minutes |
 |  | 422 | Unprocessable Entity | {
"message": "Sorry! the maximum overtime minutes allowed is 180 minutes."
} | User send Overtime request with NormalOT with policy maximumMinutes is set to 180 and OT application is greater than 180 minutes | The request is sent for employe with Overtime duration is more than 180 minutes with policy maximumMinutes is set to 180 minutes |
 |  | 422 | Unprocessable Entity | {
"message": "Sorry! You're disqualified for applying overtime because you're over 30 minutes late."
} | User send Overtime request with NormalOT with policy maximumLateMinutes is set to 30 and OT application is greater than 30 minutes late | The request is sent for employe with late duration is more than 30 minutes with policy maximumLateMinutes is set to 30 minutes |
 |  | 422 | Unprocessable Entity | {
"message": "You should apply Overtime 5day/s before."
} | User send Overtime request with NormalOT with policy applyBefore is set to 5 and OT application is less than 5 | The request OvertimeDate is <5 days more than the current date with policy applyBefore is set to 5 |
 |  | 422 | Unprocessable Entity | {
"message": "You should apply Overtime 5day/s after."
} | User send Overtime request with NormalOT with policy applyAfter is set to 5 and OT application is more than 5 | The request OvertimeDate is >5 days less than the current date with policy applyAfter is set to 5 |
 |  | 405 | Method Not Allowed |  | User send Overtime request with 405 Method Not Allowed (PUT/GET) | The request is set to PUT/GET instead of POST | 
 |  | 422 | Unprocessable Entity | {
"message": "Employee not found."
} | User send Overtime request with Non Existing Employee | The request is sent for employeeId doesnt exists |
 | #### Certificate of Attendance | 201 | Created | {requestId} | User send COA request with 201 created (Success) | This request have valid parameters | 
 |  | 401 | Unauthorized |  | User send COA request with invalid/expired token | This request have invalid/expired token | 
 |  | 500 | Internal Server Error |  | User send COA request with 500 Internal Server Error (Server error) | This request have Internal Server Error | 
 |  | 422 | Unprocessable Entity | {
"message": "Employee doesn't exist."
} | User send COA request with 422 Unprocessable Entity (Field error) Non Existing Employee | This request is for Non Existing Employee ID |
 |  | 405 | Method Not Allowed |  | User send COA request with 405 Method Not Allowed (PUT/GET) | This request is set to PUT/GET method instead of POST | 
 |  | 404 | Not Found |  | User send COA request with 404 Invalid request | This request have invalid/incorrect request URL | 
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"typeId": [
"'Type Id' must not be empty."
]
}
} | User send COA request with null TypeId | This request have null for TypeID |
 |  | 201 | Created | {requestId} | User send COA request with null Others Remarks | This request have null for Other Remarks but the COA type is set to Biometric device malfunction and Power outage | 
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"otherRemarks": [
"'Other Remarks' must not be empty."
]
}
} | User send COA request with null Others Remarks and COA Type is set to Others | This request have null for Other Remarks but the COA type is set to Others |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"details[0].LogType": [
"The value '' is invalid."
]
}
} | User send COA request with null Details - LogTypeId | This request have null for LogTypeID in Details |
 |  | 201 | Created | {requestId} | User send COA request with null Details - LogDate | This request is set to Date without time in LogDate Details | 
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"details[0].LogTime": [
"Not a valid date."
],
"details[1].LogTime": [
"Not a valid date."
]
}
} | User send COA request with null Details - LogTime | This request is set to Time without Date in LogDate Details |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"requestStatusId": [
"'Request Status Id' must not be empty."
]
}
} | User send COA request with null RequestStatusId | This request have null for RequestStatusID |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"employeeId": [
"'Employee Id' must not be empty."
]
}
} | User send COA request with null EmployeeId | This request have null for EmployeeID |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"remarks": [
"'Remarks' must not be empty."
]
}
} | User send COA request with null Remarks | This request have null for Remarks |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"typeId": [
"The value 'A' is not valid for TypeId.",
"'Type Id' must not be empty."
]
}
} | User send COA request with incorrect/invalid format TypeId | This request have incorrect/invalid format for TypeID |
 |  | 201 | Created | {requestId} | User send COA request with incorrect/invalid format OtherRemarks | This request have incorrect/invalid format for OtherRemarks | 
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"details[0].LogType": [
"The value 'A' is not valid for LogType."
],
"details[1].LogType": [
"The value 'B' is not valid for LogType."
]
}
} | User send COA request with incorrect/invalid format Details - LogTypeId | This request have incorrect/invalid format for LogTypeID in details |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"details[0].LogTime": [
"The value '13/04/2021 07:01:00.000' is not valid for LogTime.",
"'Log Time' must not be empty.",
"Not a valid date."
],
"details[1].LogTime": [
"The value '13/04/2021 07:01:00.000' is not valid for LogTime.",
"'Log Time' must not be empty.",
"Not a valid date."
]
}
} | User send COA request with incorrect/invalid format Details - LogDate | This request have incorrect/invalid format for Date in LogDate details |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"details[0].LogTime": [
"The value '06-04-2021 07.00 AM' is not valid for LogTime.",
"'Log Time' must not be empty.",
"Not a valid date."
],
"details[1].LogTime": [
"The value '06-04-2021 08.00 PM' is not valid for LogTime.",
"'Log Time' must not be empty.",
"Not a valid date."
]
}
} | User send COA request with incorrect/invalid format Details - LogTime | This request have incorrect/invalid format for Time in LogDate details |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"requestStatusId": [
"The value 'A' is not valid for RequestStatusId.",
"'Request Status Id' must not be empty."
]
}
} | User send COA request with incorrect/invalid format RequestStatusId | This request have incorrect/invalid format for RequestStatusID |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"employeeId": [
"The value 'E12' is not valid for EmployeeId.",
"'Employee Id' must not be empty."
]
}
} | User send COA request with incorrect/invalid format EmployeeId | This request have incorrect/invalid format for EmployeeID |
 |  | 201 | Created | {requestId} | User send COA request with incorrect/invalid format Remarks | This request have incorrect/invalid format for Remarks | 
 |  | 422 | Unprocessable Entity | {
"message": "Employee is inactive."
} | User send COA request for End of Contract Employee with complete parameters | This request is set for COA application with employee status is End of Conract |
 |  | 422 | Unprocessable Entity | {
"message": "Employee is inactive."
} | User send COA request for OJT ended Employee with complete parameters | This request is for COA application with employee status is OJT Ended |
 |  | 422 | Unprocessable Entity | {
"message": "Employee is inactive."
} | User send COA request for Terminated Employee with complete parameters | This request is for COA application with employee status is Terminated |
 |  | 422 | Unprocessable Entity | {
"message": "Employee is inactive."
} | User send COA request for Resigned Employee with complete parameters | This request is for COA application with employee status is Resigned |
 |  | 422 | Unprocessable Entity | {
"message": "Employee is inactive."
} | User send COA request for AWOL Employee with complete parameters | This request is for COA application with employee status is AWOL |
 |  | 422 | Unprocessable Entity | {
"message": "Minimum logs per application is 2"
} | User send COA request with policy minimumLogs is set to 2 and employee send with less than 2 logs | This request is for COA application with less than 2 logs with policy minimumLogs is set to 2  |
 |  | 422 | Unprocessable Entity | {
"message": "Maximum logs per application is 4"
} | User send COA request with policy maximumLogs is set to 4 and employee send with greater than 4 logs | This request is for COA application with more than 4 logs with policy maximumLogs is set to 4 |
 |  | 422 | Unprocessable Entity | {
"message": "You should apply Certificate of Attendance 7 day/s before."
} | User send COA request with policy workingDays is TRUE and applyBefore is set to 7 and COA application is less than 7 | This request is for COA application with less than 7 days from the current date with policy applyBefore is set to 7 and workingDays is TRUE |
 |  | 422 | Unprocessable Entity | {
"message": "You should apply Certificate of Attendance 7 day/s before."
} | User send COA request with policy workingDays is FALSE and applyBefore is set to 7 and COA application is less than 7 | This request is for COA application with less than 7 days from the current date with policy applyBefore is set to 7 and workingDays is FALSE |
 |  | 422 | Unprocessable Entity | {
"message": "You should apply Certificate of Attendance 2 day/s after."
} | User send COA request with policy workingDays is TRUE and applyAfter is set to 2 and COA application is more than 2 | This request is for COA application with more than 2 days from the current date with policy applyAfter is set to 2 and workingDays is TRUE |
 |  | 422 | Unprocessable Entity | {
"message": "You should apply Certificate of Attendance 2 day/s after."
} | User send COA request with policy workingDays is FALSE and applyAfter is set to 2 and COA application is more than 2 | This request is for COA application with more than 2 days from the current date with policy applyAfter is set to 2 and workingDays is FALSE |
 |  | 422 | Unprocessable Entity | {
"message": "Certificate of Attendance is disabled."
} | User send COA request with COA is Disabled in DATABASE | This request is for COA application is disabled in DATABASE |
 |  | 201 | Created | {requestId} | User send COA request with COA is Disabled in HR App Access Level | This request is for COA application is disabled in HR App access level | 
 |  | 422 | Unprocessable Entity | {
"message": "Certificate of Attendance already exists."
} | User send COA request with existing application (same date) | This request is for COA application with existing or same date application |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"details[0]": [
"You have the same date and time in your inputs. Please check your input."
],
"details[1]": [
"You have the same date and time in your inputs. Please check your input."
],
"details[2]": [
"You have the same date and time in your inputs. Please check your input."
],
"details[3]": [
"You have the same date and time in your inputs. Please check your input."
]
}
} | User send COA request with same date and time in 1 application | This request is for COA application with same details in applying |
 |  | 422 | Unprocessable Entity | {
"message": Timesheet is locked."
} | User send COA request with Timesheet Lock | This request is for COA application with Timesheet Lock set |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"typeId": [
"'Type Id' has a range of values which does not include '3'."
]
}
} | User send COA request with non existing TypeId | This request is for Non Existing TypeId in COA application |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"requestStatusId": [
"'Request Status Id' has a range of values which does not include '20'."
]
}
} | User send COA request with non existing RequestStatusId | This request is for Non Existing RequestID in COA application |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"details[0].LogType": [
"'Log Type' has a range of values which does not include '2'."
],
"details[1].LogType": [
"'Log Type' has a range of values which does not include '3'."
]
}
} | User send COA request with non existing Details - LogTypeID (IN/OUT) | This request is for Non Existing Details - LogTypeID in COA application |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"details[0].LogTime": [
"The value '2021-01-26T09:00:00.000 AM' is not valid for LogTime.",
"'Log Time' must not be empty.",
"Not a valid date."
],
"details[1].LogTime": [
"The value '2021-01-26T18:00:00.000 PM' is not valid for LogTime.",
"'Log Time' must not be empty.",
"Not a valid date."
]
}
} | User send COA request with military format for time then AM | This request is for COA application with date format is military time but with AM |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"details[0].LogTime": [
"The value '2021-01-26T09:00:00.000 AM' is not valid for LogTime.",
"'Log Time' must not be empty.",
"Not a valid date."
],
"details[1].LogTime": [
"The value '2021-01-26T18:00:00.000 PM' is not valid for LogTime.",
"'Log Time' must not be empty.",
"Not a valid date."
]
}
} | User send COA request with military format for time then PM | This request is for COA application with date format is military time but with PM |
 | #### Undertime | 201 | Created | {requestId} | User send Undertime request with 201 created (Success) | This request have valid parameters | 
 |  | 401 | Unauthorized |  | User send Undertime request with invalid/expired token | This request have invalid/expired token | 
 |  | 500 | Internal Server Error |  | User send Undertime request with 500 Internal Server Error (Server error) | This request have Internal Server Error | 
 |  | 422 | Unprocessable Entity | {
"message": "Employee doesn't exist."
} | User send Undertime request with 422 Unprocessable Entity (Field error) Non existing employee | This request is for Non Existing Employee ID |
 |  | 405 | Method Not Allowed |  | User send Undertime request with 405 Method Not Allowed (PUT/GET) | This request is set to PUT/GET method instead of POST | 
 |  | 404 | Not Found |  | User send Undertime request with 404 Not found (Invalid request) | This request have invalid/incorrect request URL | 
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"undertimeDate": [
"UndertimeDate must not be empty."
]
}
} | User send Undertime request with NULL UndertimeDate | This request is for Undertime application with null in UndertimeDate |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"startAt": [
"Undertime Start must not be empty."
]
}
} | User send Undertime request with NULL StartAt | This request is for Undertime application with null in StartAt |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"endAt": [
"Undertime End must not be empty.",
"Undertime End must be greater than Undertime Start at."
]
}
} | User send Undertime request with NULL EndAt | This request is for Undertime application with null in EndAt |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"requestStatusId": [
"RequestStatusId is required.",
"RequestStatusId must not be empty."
]
}
} | User send Undertime request with NULL RequestStatusId | This request is for Undertime application with null in RequestStatusID |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"employeeId": [
"Employee Id is required",
"Employee Id must not be empty"
]
}
} | User send Undertime request with NULL EmployeeId | This request is for Undertime application with null in EmployeeID |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"remarks": [
"Remarks is required",
"Remarks must not be empty."
]
}
} | User send Undertime request with NULL Remarks | This request is for Undertime application with null in Remarks |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"undertimeDate": [
"The value 'Date' is not valid for UndertimeDate.",
"UndertimeDate must not be empty."
]
}
} | User send Undertime request with incorrect/invalid format UndertimeDate | This request is for Undertime application with incorrect/invalid format in UndertimeDate |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"startAt": [
"The value 'AM' is not valid for StartAt.",
"Undertime Start must not be empty."
]
}
} | User send Undertime request with incorrect/invalid format StartAt | This request is for Undertime application with incorrect/invalid format in StartAt |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"endAt": [
"The value 'PM' is not valid for EndAt.",
"Undertime End must not be empty.",
"Undertime End must be greater than Undertime Start at."
]
}
} | User send Undertime request with incorrect/invalid format EndAt | This request is for Undertime application with incorrect/invalid format in EndAt |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"requestStatusId": [
"The value '60A' is not valid for RequestStatusId.",
"RequestStatusId is required.",
"RequestStatusId must not be empty."
]
}
} | User send Undertime request with incorrect/invalid format RequestStatusId | This request is for Undertime application with incorrect/invalid format in RequestStatusId |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"employeeId": [
"The value 'Emp20' is not valid for EmployeeId.",
"Employee Id is required",
"Employee Id must not be empty"
]
}
} | User send Undertime request with incorrect/invalid format EmployeeId | This request is for Undertime application with incorrect/invalid format in EmployeeID |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"remarks": [
"Remarks should not exceed 255 characters."
]
}
} | User send Undertime request with more than the set limit of characters Remarks | This request is for Undertime application with more than 255 characters in Remarks |
 |  | 422 | Unprocessable Entity | {
"message": "Employee is inactive."
} | User send Undertime request for End of Contract Employee with complete parameters | This request is for Undertime application with employee status is End of Conract |
 |  | 422 | Unprocessable Entity | {
"message": "Employee is inactive."
} | User send Undertime request for OJT ended Employee with complete parameters | This request is for Undertime application with employee status is OJT Ended |
 |  | 422 | Unprocessable Entity | {
"message": "Employee is inactive."
} | User send Undertime request for Terminated Employee with complete parameters | This request is for Undertime application with employee status is Terminated |
 |  | 422 | Unprocessable Entity | {
"message": "Employee is inactive."
} | User send Undertime request for Resigned Employee with complete parameters | This request is for Undertime application with employee status is Resigned |
 |  | 422 | Unprocessable Entity | {
"message": "Employee is inactive."
} | User send Undertime request for AWOL Employee with complete parameters | This request is for Undertime application with employee status is AWOL |
 |  | 422 | Unprocessable Entity | {
"message": "Sorry! The minimum undertime minutes allowed to be applied is 60 minutes."
} | User send Undertime request with policy minimumMinutes is set to 60 and application is less than the set minimumMinutes | This request is for Undertime application with less than 60 minutes undertime with policy minimumMinutes is set to 60 |
 |  | 422 | Unprocessable Entity | {
"message": "Sorry! The maximum undertime minutes allowed to be applied is 180 minutes."
} | User send Undertime request with policy maximumMinutes is set to 180 and application is greater than the set maximumMinutes | This request is for Undertime application with more than 180 minutes undertime with policy maximumMinutes is set to 180 |
 |  | 422 | Unprocessable Entity | {
"message": "You should apply Undertime 7 day/s before."
} | User send Undertime request with policy workingDays is TRUE and applyBefore is set to 7 and application is less than the set applyBefore | This request is for Undertime application with less than 7 days from the current date with policy applyBefore is set to 7 and workingDays is TRUE |
 |  | 422 | Unprocessable Entity | {
"message": "You should apply Undertime 7 day/s before."
} | User send Undertime request with policy workingDays is FALSE and applyBefore is set to 7 and application is less than the set applyBefore | This request is for Undertime application with less than 7 days from the current date with policy applyBefore is set to 7 and workingDays is FALSE |
 |  | 422 | Unprocessable Entity | {
"message": "You should apply Undertime 4 day/s after."
} | User send Undertime request with policy workingDays is TRUE and applyAfter is set to 4 and application is greater than the set applyAfter | This request is for Undertime application with more than 4 days from the current date with policy applyAfter is set to 4 and workingDays is TRUE |
 |  | 422 | Unprocessable Entity | {
"message": "You should apply Undertime 4 day/s after."
} | User send Undertime request with policy workingDays is FALSE and applyAfter is set to 4 and application is greater than the set applyAfter | This request is for Undertime application with more than 4 days from the current date with policy applyAfter is set to 4 and workingDays is FALSE |
 |  | 422 | Unprocessable Entity | {
"message": "Undertime is disabled."
} | User send Undertime request with Undertime is Disabled in DATABASE | This request is for Undertime application is disabled in DATABASE |
 |  | 201 | Created | {requestId} | User send Undertime request with Undertime is Disabled in HR App Access Level | This request is for Undertime application is disabled in HR App access level | 
 |  | 422 | Unprocessable Entity | {
"message": Timesheet is locked."
} | User send Undertime request with Timesheet Lock | This request is for Undertime application with existing or same date application |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"endAt": [
"Undertime End must be greater than Undertime Start at."
]
}
} | User send Undertime request with UT EndAt is equal to StartAt | This request is for Undertime application with Undertime EndAt is same with Undertime StartAt |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"endAt": [
"Undertime End must be greater than Undertime Start at."
]
}
} | User send Undertime request with UT EndAt is less than StartAt | This request is for Undertime application with Undertime EndAt is past date |
 |  | 422 | Unprocessable Entity | {
"message": "StartAt and EndAt date should not exceed 1 day from undertime date."
} | User send Undertime request with StartAt and EndAt is 1 day ahead or more from UndertimeDate | This request is for Undertime application with Undertime Start and End is more than 1 day from the current date |
 |  | 422 | Unprocessable Entity | {
"message": "StartAt and EndAt date should not exceed 1 day from undertime date."
} | User send Undertime request with StartAt and EndAt is 1 day late or more than from UndertimeDate | This request is for Undertime application with Undertime Start and End is more than 1 day late or past from the current date |
 | #### Leave Calc | 401 | Unauthorized |  | User send GET Leave Credit request with invalid/expired token | This request have invalid/expired token | 
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"days": [
"The date range should not be more than 365 days"
],
"dateFrom": [
"'Date From' must be greater than '1/1/0001 12:00:00 AM'."
]
}
} | User send GET Leave Credit request with null dateFrom | The request have null value for dateFrom |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"dateTo": [
"'Date To' must be greater than '1/1/0001 12:00:00 AM'.",
"'Date To' must be greater than or equal to '6/15/2021 12:00:00 AM'."
]
}
} | User send GET Leave Credit request with null dateTo | The request have null value for dateTo |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"employeeId": [
"'Employee Id' must be greater than '0'."
]
}
} | User send GET Leave Credit request with null employeeId | The request have null value for employeeId |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"leaveTypeId": [
"'Leave Type Id' must be greater than '0'."
]
}
} | User send GET Leave Credit request with null leaveTypeId | The request have null value for leaveTypeId |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"days": [
"The date range should not be more than 365 days"
],
"dateFrom": [
"The value '99/99/2021' is not valid for DateFrom.",
"'Date From' must be greater than '1/1/0001 12:00:00 AM'."
]
}
} | User send GET Leave Credit request with incorrect/invalid format dateFrom | The request have incorrect/invalid value for dateFrom |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"dateTo": [
"The value '2021/16/16' is not valid for DateTo.",
"'Date To' must be greater than '1/1/0001 12:00:00 AM'.",
"'Date To' must be greater than or equal to '6/15/2021 12:00:00 AM'."
]
}
} | User send GET Leave Credit request with incorrect/invalid format dateTo | The request have incorrect/invalid value for dateTo |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"employeeId": [
"The value 'Testing' is not valid for EmployeeId.",
"'Employee Id' must be greater than '0'."
]
}
} | User send GET Leave Credit request with incorrect/invalid format employeeId | The request have incorrect/invalid value for employeeId |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"leaveTypeId": [
"The value '40424Test123' is not valid for LeaveTypeId.",
"'Leave Type Id' must be greater than '0'."
]
}
} | User send GET Leave Credit request with incorrect/invalid format leaveTypeId | The request have incorrect/invalid value for leaveTypeId |
 |  | 403 | Forbidden | {
"message": "There is no leave policy with leave type id 99999 assigned to Employee with id 8386."
} | User send GET Leave Credit request with non existent leaveTypeId | The request have non existing leave type for leaveTypeId |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"dateTo": [
"'Date To' must be greater than or equal to '7/15/2021 12:00:00 AM'."
]
}
} | User send GET Leave Credit request with date from is higher than dateTo | The request have dateFrom date is higher than dateTo date |
 |  | 404 | Not Found | {
"message": "There is no leave policy with leave type id 40027 assigned to Employee with id 8386."
} | User send GET Leave Credit request for inactive Leave Type | The request is sent for existing Leave Type but is inactive |
 |  | 404 | Not Found | {
"message": "There is no leave policy with leave type id 40424 assigned to Employee with id 8395."
} | User send GET Leave Credit request for active Sick Leave Type for employee that is not assigned to that Leave Type | The request is sent for existing Leave Type which is active but the employee is not assigned to that leave type |
 |  |  |  |  | User send GET Leave Credit request with incorrect/invalid endpoint link for Leave Calc | The request have incorrect/invalid link for using endpoit for Leave Calculator | 
 |  | 200 | OK | {
"leaveTypeId": 40424,
"available": 9.00,
"current": 9.00
} | User send GET Leave Credit request with 200 OK (Success) | The request have valid parameters |
 |  | 405 | Method Not Allowed |  | User send GET Leave Credit request with 405 Method Not Allowed (PUT/GET) | The request is set to PUT/POST instead of GET | 
 |  | 404 | Not Found | {
"message": "Employee with id 8386111 was not found"
} | User send GET Leave Credit request with 404 Employee Not Found (Non Existing Employee) | The request is sent for employeeId doesn't exists |
 | Schedule Adjustment | 201 | Created | {requestId} | User send Schedule Adjustment request with correct details |  | 401 | Unauthorized |  | User send Schedule Adjustment request with invalid/expired token | This request have invalid/expired token | 
 |  | 422 | Unprocessable Entity | {
"message": "Employee doesn't exist."
} | User send Schedule Adjustment request for employee not exist |  | 422 | Unprocessable Entity | {
"message": "Sorry! The minimum schedule adjustment days allowed is 2"
} | User send Schedule Adjustment request for NormalShift employee with complete parameters and below minimumDays |  | 422 | Unprocessable Entity | {
"message": "Sorry! The maximum schedule adjustment days allowed is 3"
} | User send Schedule Adjustment request for NormalShift employee with complete parameters and beyond maximumDays |  | 422 | Unprocessable Entity | {
"message": "You should apply Schedule Adjustment 3 day/s after."
} | User send Schedule Adjustment request for NormalShift employee with complete parameters and below applyAfterDays |  | 422 | Unprocessable Entity | {
"message": "You should apply Schedule Adjustment 3 day/s before."
} | User send Schedule Adjustment request for NormalShift employee with complete parameters and below applyBeforeDays |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"": [
"You cannot add schedule adjustment. You can't apply 2 years before or after this day."
]
}
} | User send Schedule Adjustment request for 2 years before or after |  | 422 | Unprocessable Entity | {
"message": "Break schedule must be between Shift Start and Shift End."
} | User send Schedule Adjustment request and the Break schedule was not in between Shift Start and Shift End |  | 422 | Unprocessable Entity | {
"message": "Break schedule must be at least 20 minutes."
} | User send Schedule Adjustment request and the Break was below 20 minutes |  | 422 | Unprocessable Entity | {
"message": "Work schedule with at least 9 hours should only have 1 hour break."
} | User send Schedule Adjustment request Work Schedule with atleast 9 hours and break was below 60 minutes |  | 422 | Unprocessable Entity | {
"message": "Core work schedule must be atleast 2 hours"
} | User send Schedule Adjustment request for Flexi Employee with core work schedule below 2 hours | #### Official Business | 201 | Created | {requestId} | User send Official Business request with correct details |  | 422 | Unprocessable Entity | {
"message": "Sorry! The minimum Official Business days allowed is 2"
} | User send Official Business request for NormalShift employee with complete parameters and below minimumDays |  | 422 | Unprocessable Entity | {
"message": "Sorry! The maximum Official Business days allowed is 3"
} | User send Official Business request for NormalShift employee with complete parameters and beyond maximumDays |  | 422 | Unprocessable Entity | {
"message": "You should apply Official Business 3 day/s after."
} | User send Official Business request for NormalShift employee with complete parameters and below applyAfterDays |  | 422 | Unprocessable Entity | {
"message": "You should apply Official Business 3 day/s before."
} | User send Official Business request for NormalShift employee with complete parameters and below applyBeforeDays |  | 401 | Unauthorized |  | User send Official Businedd request with invalid/expired token

# Official Business

---


# POST Official Business

---

 | Status Code | Status | Response | Scenarios | 
 | 201 | Created | {requestId} | User send Official Business request with 201 created (Success) | 
 | 422 | Unprocessable Entity | Official business request is not valid | 422 | Unprocessable Entity | Invalid time format. | 422 | Unprocessable Entity | Employee is resigned/terminated. | 422 | Unprocessable Entity | Timesheet is locked. | User send Official Business request with Timesheet Lock | 
 | 422 | Unprocessable Entity | Official Business is disabled. | User send Official Business request with OB is Disabled in DATABASE | 
 | 422 | Unprocessable Entity | Official Business already exists. | User send Official Business request with existing application (same date) | 
 | 422 | Unprocessable Entity | Attachments should not exceed 5MB in size. | 422 | Unprocessable Entity | Invalid file type. | 422 | Unprocessable Entity | Sorry! the maximum OB days allowed is X | maximumDays | 
 | 422 | Unprocessable Entity | Sorry! the minimum OB days allowed is X | minimumDays | 
 | 422 | Unprocessable Entity | You should apply official business X day/s before | User send Official Business request with policy applyBefore is set to 5 and OB application is more than 5 | 
 | 422 | Unprocessable Entity | You should apply official business X day/s after | User send Official Business request with policy applyAfter is set to 5 and OB application is less than 5 | 
 | 422 | Unprocessable Entity | You are not allowed to do advance filing of applications. | allowAdvanceFiling | 
 | 422 | Unprocessable Entity | You are not allowed to do late filing of applications | allowLateFiling | 
 | 401 | Unauthorized |  | User send OB request with invalid/expired token | 
 | 404 | Not Found |  | User send OB request with 404 Not found (Invalid request) | 
 | 405 | Method Not Allowed |  | User send OB request with 405 Method Not Allowed (PUT/GET) | 


# Overtime

---


# POST Overtime

---

 | Status Code | Status | Response | Scenarios | Description | 
 | 201 | Created | {requestId} | User send Overtime request NormalOT for Normal Shift | The request have valid parameters | 
 | 401 | Unauthorized |  | User send Overtime request with invalid/expired token | This request have invalid/expired token | 
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"otClassificationId": [
"'Ot Classification Id' must not be empty.",
"Invalid overtime classification."
]
}
} | User send Overtime request with null OT Classification | The request have null value for OT Classification |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"overtimeDate": [
"The value '' is invalid."
]
}
} | User send Overtime request with null OvertimeDate | The request have null value for OvertimeDate |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"startAt": [
"The value '' is invalid."
]
}
} | User send Overtime request with null StartAt | The request have null value for StartAt |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"endAt": [
"'End At' must be greater than or equal to '6/23/2021 6:00:00 PM'."
]
}
} | User send Overtime request with null EndAt | The request have null value for EndAt |
 | 422 | Unprocessable Entity | {
"message": "Request status id is required.",
} | User send Overtime request with null RequestStatusID | The request have null value for RequestStatusID |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"employeeId": [
"'Employee Id' must not be empty.",
"Employee Id is required"
]
}
} | User send Overtime request with null EmployeID | The request have null value for EmployeID |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"remarks": [
"'Remarks' must not be empty.",
"Remarks is required."
]
}
} | User send Overtime request with null Remarks | The request have null value for Remarks |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"otClassificationId": [
"The value 'das1231' is not valid for OtClassificationId.",
"'Ot Classification Id' must not be empty.",
"Invalid overtime classification."
]
}
} | User send Overtime request with incorrect/invalid format OT Classification | The request have incorrect/invalid value for OT Classification |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"overtimeDate": [
"The value 'test/23/2021' is not valid for OvertimeDate."
]
}
} | User send Overtime request with incorrect/invalid format OvertimeDate | The request have incorrect/invalid value for OvertimeDate |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"startAt": [
"The value 'test/23/202112' is not valid for StartAt."
]
}
} | User send Overtime request with incorrect/invalid format StartAt | The request have incorrect/invalid value for StartAt |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"endAt": [
"The value '06/23/test 08:00 P1M' is not valid for EndAt.",
"'End At' must be greater than or equal to '6/23/2021 6:00:00 PM'."
]
}
} | User send Overtime request with incorrect/invalid format EndAt | The request have incorrect/invalid value for EndAt |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"requestStatusId": [
"The value 'Testing' is not valid for RequestStatusId."
]
}
} | User send Overtime request with incorrect/invalid format RequestStatusID | The request have incorrect/invalid value for RequestStatusID |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"employeeId": [
"The value 'Testing123' is not valid for EmployeeId.",
"'Employee Id' must not be empty.",
"Employee Id is required"
]
}
} | User send Overtime request with incorrect/invalid format EmployeID | The request have incorrect/invalid value for EmployeID |
 | 404 | Not Found |  | User send Overtime request with incorrect/invalid endpoint link for OT | The request have incorrect/invalid link for using endpoit for Overtime | 
 | 422 | Unprocessable Entity | {
"message": "Overtime must start after shift."
} | User send Overtime request with NormalOT with OT Start is less than Shift End | The request is set to NormalOT with StartAt time is less than the employee Shift End |
 | 422 | Unprocessable Entity | {
"message": "Overtime must end before shift."
} | User send Overtime request with EarlyOT with OT End is greater than Shift Start | The request is set to EarlyOT with EndAt time is greater than the employee Shift Start |
 | 422 | Unprocessable Entity | {
"message": "Overtime must start after shift."
} | User send Overtime request with CTO with OT Start is less than Shift End | The request is set to CTO with StartAt time is less than the employee Shift End |
 | 422 | Unprocessable Entity | {
"message": "Early overtime is not applicable for compensatory time off."
} | User send Overtime request with CTO with OT Start and OT End is for an EarlyOT | The request is set to CTO with StartAt and EndAt time is set as EarlyOT time (before shift start of employee) |
 | 422 | Unprocessable Entity | {
"message": "Employee is not qualified for compensatory time off."
} | User send Overtime request with CTO OT Type but CTO is OFF | The request is set to CTO but the CTO is OFF |
 | 422 | Unprocessable Entity | {
"message": "Overtime is disabled."
} | User send Overtime request with OT is Disabled in DATABASE | The request is sent with OT is disabled in Database |
 | 422 | Unprocessable Entity | {
"message": "Required hours is invalid for overtime."
} | User send Overtime request NormalOT for FlexiPerWeek with incomplete 45hrs (profile hours req) | The request is sent for Employee Shift FlexiPerWeek without completing the required hours in employee profile.
 | 422 | Unprocessable Entity | {
"message": "Employee is inactive."
} | User send Overtime request NormalOT for Terminated/Resigned Employee with complete parameters | The request is sent for Terminated/Resigned/AWOL/End of Contract employee status |
 | 422 | Unprocessable Entity | {
"message": "The overtime hours you can apply cannot exceed 24 hours."
} | User send Overtime request with exceeding 24 hours OT | The request have more than 24 hours duration of overtime |
 | 422 | Unprocessable Entity | {
"message": "The overtime hours you are trying to apply is within your schedule."
} | User send Overtime request within schedule | The request StartAt and EndAt is within employee shift hours |
 | 422 | Unprocessable Entity | {
"message": "Overtime already exists."
} | User send Overtime request with existing application (same date) | The request is sent on the same day where there is currently pending/approved Overtime request |
 | 422 | Unprocessable Entity | {
"message": "Oops! You are trying to file for an overtime on a holiday.
} | User send Overtime request with Holiday on the application date | The request is sent on a day with Holiday |
 | 422 | Unprocessable Entity | {
"message": "Oops! You are trying to file for an overtime on a restday.
} | User send Overtime request with Rest Day on the application date | The request is sent on a day with Restday |
 | 422 | Unprocessable Entity | {
"message": "Timesheet is locked."
} | User send Overtime request with Timesheet Lock | The request is sent on the dates where Timesheet lock is enabled/active |
 | 422 | Unprocessable Entity | {
"message": "Employee doesn't have attendance logs."
} | User send Overtime request with NormalOT with policy isBiometricLogsRequired is set to TRUE and employee doesnt have logs for Normal Shift | The request is sent for employe without biologs with setup for policy isBiometricLogsRequired is set to TRUE |
 | 422 | Unprocessable Entity | {
"message": "Employee doesn't have attendance logs."
} | User send Overtime request with NormalOT with policy isEnableOTInFlexiPerDayWithoutLogs is set to FALSE and employee doesnt have logs for FlexiPerDay | The request is sent for employe without biologs with setup for policy isEnableOTInFlexiPerDayWithoutLogs is set to FALSE |
 | 422 | Unprocessable Entity | {
"message": "Sorry! the minimum overtime minutes allowed is 60 minutes."
} | User send Overtime request with NormalOT with policy minimumMinutes is set to 60 and OT application is less than 60 minutes | The request is sent for employe with Overtime duration is less than 60 minutes with policy minimumMinutes is set to 60 minutes |
 | 422 | Unprocessable Entity | {
"message": "Sorry! the maximum overtime minutes allowed is 180 minutes."
} | User send Overtime request with NormalOT with policy maximumMinutes is set to 180 and OT application is greater than 180 minutes | The request is sent for employe with Overtime duration is more than 180 minutes with policy maximumMinutes is set to 180 minutes |
 | 422 | Unprocessable Entity | {
"message": "Sorry! You're disqualified for applying overtime because you're over 30 minutes late."
} | User send Overtime request with NormalOT with policy maximumLateMinutes is set to 30 and OT application is greater than 30 minutes late | The request is sent for employe with late duration is more than 30 minutes with policy maximumLateMinutes is set to 30 minutes |
 | 422 | Unprocessable Entity | {
"message": "You should apply Overtime 5day/s before."
} | User send Overtime request with NormalOT with policy applyBefore is set to 5 and OT application is less than 5 | The request OvertimeDate is <5 days more than the current date with policy applyBefore is set to 5 |
 | 422 | Unprocessable Entity | {
"message": "You should apply Overtime 5day/s after."
} | User send Overtime request with NormalOT with policy applyAfter is set to 5 and OT application is more than 5 | The request OvertimeDate is >5 days less than the current date with policy applyAfter is set to 5 |
 | 405 | Method Not Allowed |  | User send Overtime request with 405 Method Not Allowed (PUT/GET) | The request is set to PUT/GET instead of POST | 
 | 422 | Unprocessable Entity | {
"message": "Employee not found."
} | User send Overtime request with Non Existing Employee | The request is sent for employeeId doesnt exists |


# Schedule Adjustment

---


# POST Schedule Adjustment

---

 | Status Code | Status | Response | Scenarios | Description | 
 | --- | --- | --- | --- | --- | 
 | 201 | Created | {requestId} | User send Schedule Adjustment request with correct details | 401 | Unauthorized |  | User send Schedule Adjustment request with invalid/expired token | This request have invalid/expired token | 
 | 422 | Unprocessable Entity | {
"message": "Employee doesn't exist."
} | User send Schedule Adjustment request for employee not exist | 422 | Unprocessable Entity | {
"message": "Sorry! The minimum schedule adjustment days allowed is 2"
} | User send Schedule Adjustment request for NormalShift employee with complete parameters and below minimumDays | 422 | Unprocessable Entity | {
"message": "Sorry! The maximum schedule adjustment days allowed is 3"
} | User send Schedule Adjustment request for NormalShift employee with complete parameters and beyond maximumDays | 422 | Unprocessable Entity | {
"message": "You should apply Schedule Adjustment 3 day/s after."
} | User send Schedule Adjustment request for NormalShift employee with complete parameters and below applyAfterDays | 422 | Unprocessable Entity | {
"message": "You should apply Schedule Adjustment 3 day/s before."
} | User send Schedule Adjustment request for NormalShift employee with complete parameters and below applyBeforeDays | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"": [
"You cannot add schedule adjustment. You can't apply 2 years before or after this day."
]
}
} | User send Schedule Adjustment request for 2 years before or after | 422 | Unprocessable Entity | {
"message": "Break schedule must be between Shift Start and Shift End."
} | User send Schedule Adjustment request and the Break schedule was not in between Shift Start and Shift End | 422 | Unprocessable Entity | {
"message": "Break schedule must be at least 20 minutes."
} | User send Schedule Adjustment request and the Break was below 20 minutes | 422 | Unprocessable Entity | {
"message": "Work schedule with at least 9 hours should only have 1 hour break."
} | User send Schedule Adjustment request Work Schedule with atleast 9 hours and break was below 60 minutes | 422 | Unprocessable Entity | {
"message": "Core work schedule must be atleast 2 hours"
} | User send Schedule Adjustment request for Flexi Employee with core work schedule below 2 hours | 422 | Unprocessable Entity | {
"message": "Schedule Adjustment is disabled."
} | SA company police enabled is false. | 422 | Unprocessable Entity | {
"message": "Employee is inactive."
} | Employee Status is either Resigned, Terminated, AWOL, End of OJT or End of Contract. | 422 | Unprocessable Entity | "{
""message"": ""Timesheet is locked.""
}" | Timesheet is locked.

# API Contract: POST Schedule Adjustment V2

---


## API/Endpoint Details:
- Method: POST

- API URL: /api/v2/Requests/ScheduleAdjustments

- Ticket Reference:

https://sprouthq.atlassian.net/browse/SHR-3317:-  This creates a schedule adjustment on a default schedule via shift center.


## Description
This creates a schedule adjustment on a default schedule via shift center.

## Request Headers
```
Content-Type: application/json
```

## Request Body
jsonwide1800## cURL Example
bashwide1800## Request Parameters
 | Parameter | Details | Time Details | Break Details | Required | Input Type | Notes | 
 | --- | --- | --- | --- | --- | --- | --- | 
 | Adjustment |  | Date |  |  | Y | String (date) | Date | 
 |  |  | ShiftAdjustmentTime |  |  | AdjustedShiftFrom |  | N | String (time) | TimeSpan | 
 |  |  | AdjustedShiftTo |  | N | String (time) | TimeSpan | 
 |  |  | LocationId |  | N |  | integer | 
 |  |  |  | ShiftAdjustmentBreak |  |  |  | AdjustedBreakFrom | N | String (time) | TimeSpan | 
 |  |  |  | AdjustedBreakTo | N | String (time) | TimeSpan | 
 |  |  |  | AdjustedBreakDuration | N | int | integer | 
 |  |  |  | AdjustedBreakTypeId | N | int | integer | 
 |  | isWorkingRestday |  |  | N | bool | bool | 
 |  | isRestday |  |  | N | bool | bool | 
 |  | Notes |  |  | N | String | Alphanumeric + &ldquo;-,._+'&#@&rdquo;include space
nvarchar(255) |
 | EmployeeId |  |  |  | Y | int | system id | 
 | Remarks |  |  |  | N | String | Alphanumeric + all special characters include space (accommodate different languages)
nvarchar(255) |
 | RequestStatusID |  |  |  | Y | int | PendingToImmediateSupervisor = 1
PendingToDepartmentManager = 2
PendingToHRAssistant = 3
Approved = 4
Rejected = 5
CancelledByAdmin = 6
CancelledByUser = 7
ResubmittedForEditing = 8
CancelledByManager = 9
EditManager = 10 |

## Response Schema

### Success Response (201)
jsonwide1800## Error Responses

### 422 Unprocessable Entity
jsonwide1800### 500 Server Error
jsonwide1800## Notes
- There will no break schedule limitation in minutes

- 9 hour limitation with 1 hour break is removed

- Core hour validation is removed.


# API Contract: GET Schedule Adjustment V2

---


## API/Endpoint Details:
- Method: GET

- API URL: /api/v2/ScheduleAdjustment/<id>

- Ticket Reference:

https://sprouthq.atlassian.net/browse/SHR-3317:-  This creates a schedule adjustment on a default schedule via shift center.


## Description
This gets a Schedule Adjustment request based on ID

## cURL Example
```
curl --location 'https://app-spr-timeandattedance-qa.azurewebsites.net/api/v2/ScheduleAdjustment/99999'
```

## Request Parameters
 | Parameter | Details | 
 | --- | --- | 
 | Id | Id | 

## Response Schema

### Success Response (200)
jsonwide1800## Error Responses

### 404 Not Found

### 404 Not Found
wide1800### 422 Unprocessable Entity
wide1800


# Certificate Of Attendance

---


# POST Certificate of Attendance

---

 | Status Code | Desc | Response | Scenarios | Description | 
 | 201 | Created | {requestId} | User send COA request with 201 created (Success) | This request have valid parameters | 
 | 401 | Unauthorized |  | User send COA request with invalid/expired token | This request have invalid/expired token | 
 | 405 | Method Not Allowed |  | User send COA request with 405 Method Not Allowed (PUT/GET) | This request is set to PUT/GET method instead of POST | 
 | 404 | Not Found |  | User send COA request with 404 Invalid request | This request have invalid/incorrect request URL | 
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"typeId": [
"'Type Id' must not be empty."
]
}
} | User send COA request with null TypeId | This request have null for TypeID |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"otherRemarks": [
"'Other Remarks' must not be empty."
]
}
} | User send COA request with null Others Remarks and COA Type is set to Others | This request have null for Other Remarks but the COA type is set to Others |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"details[0].LogType": [
"The value '' is invalid."
]
}
} | User send COA request with null Details - LogTypeId | This request have null for LogTypeID in Details |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"details[0].LogTime": [
"Not a valid date."
],
"details[1].LogTime": [
"Not a valid date."
]
}
} | User send COA request with null Details - LogTime | This request is set to Time without Date in LogDate Details |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"requestStatusId": [
"'Request Status Id' must not be empty."
]
}
} | User send COA request with null RequestStatusId | This request have null for RequestStatusID |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"employeeId": [
"'Employee Id' must not be empty."
]
}
} | User send COA request with null EmployeeId | This request have null for EmployeeID |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"remarks": [
"'Remarks' must not be empty."
]
}
} | User send COA request with null Remarks | This request have null for Remarks |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"typeId": [
"The value 'A' is not valid for TypeId.",
"'Type Id' must not be empty."
]
}
} | User send COA request with incorrect/invalid format TypeId | This request have incorrect/invalid format for TypeID |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"details[0].LogType": [
"The value 'A' is not valid for LogType."
],
"details[1].LogType": [
"The value 'B' is not valid for LogType."
]
}
} | User send COA request with incorrect/invalid format Details - LogTypeId | This request have incorrect/invalid format for LogTypeID in details |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"details[0].LogTime": [
"The value '13/04/2021 07:01:00.000' is not valid for LogTime.",
"'Log Time' must not be empty.",
"Not a valid date."
],
"details[1].LogTime": [
"The value '13/04/2021 07:01:00.000' is not valid for LogTime.",
"'Log Time' must not be empty.",
"Not a valid date."
]
}
} | User send COA request with incorrect/invalid format Details - LogDate | This request have incorrect/invalid format for Date in LogDate details |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"details[0].LogTime": [
"The value '06-04-2021 07.00 AM' is not valid for LogTime.",
"'Log Time' must not be empty.",
"Not a valid date."
],
"details[1].LogTime": [
"The value '06-04-2021 08.00 PM' is not valid for LogTime.",
"'Log Time' must not be empty.",
"Not a valid date."
]
}
} | User send COA request with incorrect/invalid format Details - LogTime | This request have incorrect/invalid format for Time in LogDate details |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"requestStatusId": [
"The value 'A' is not valid for RequestStatusId.",
"'Request Status Id' must not be empty."
]
}
} | User send COA request with incorrect/invalid format RequestStatusId | This request have incorrect/invalid format for RequestStatusID |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"employeeId": [
"The value 'E12' is not valid for EmployeeId.",
"'Employee Id' must not be empty."
]
}
} | User send COA request with incorrect/invalid format EmployeeId | This request have incorrect/invalid format for EmployeeID |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"typeId": [
"'Type Id' has a range of values which does not include '3'."
]
}
} | User send COA request with non existing TypeId | This request is for Non Existing TypeId in COA application |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"requestStatusId": [
"'Request Status Id' has a range of values which does not include '20'."
]
}
} | User send COA request with non existing RequestStatusId | This request is for Non Existing RequestID in COA application |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"details[0].LogType": [
"'Log Type' has a range of values which does not include '2'."
],
"details[1].LogType": [
"'Log Type' has a range of values which does not include '3'."
]
}
} | User send COA request with non existing Details - LogTypeID (IN/OUT) | This request is for Non Existing Details - LogTypeID in COA application |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"details[0].LogTime": [
"The value '2021-01-26T09:00:00.000 AM' is not valid for LogTime.",
"'Log Time' must not be empty.",
"Not a valid date."
],
"details[1].LogTime": [
"The value '2021-01-26T18:00:00.000 PM' is not valid for LogTime.",
"'Log Time' must not be empty.",
"Not a valid date."
]
}
} | User send COA request with military format for time then AM | This request is for COA application with date format is military time but with AM |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"details[0].LogTime": [
"The value '2021-01-26T09:00:00.000 AM' is not valid for LogTime.",
"'Log Time' must not be empty.",
"Not a valid date."
],
"details[1].LogTime": [
"The value '2021-01-26T18:00:00.000 PM' is not valid for LogTime.",
"'Log Time' must not be empty.",
"Not a valid date."
]
}
} | User send COA request with military format for time then PM | This request is for COA application with date format is military time but with PM |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"details[0]": [
"You have the same date and time in your inputs. Please check your input."
],
"details[1]": [
"You have the same date and time in your inputs. Please check your input."
],
"details[2]": [
"You have the same date and time in your inputs. Please check your input."
],
"details[3]": [
"You have the same date and time in your inputs. Please check your input."
]
}
} | User send COA request with same date and time in 1 application | This request is for COA application with same details in applying |
 | 422 | Unprocessable Entity | {
"message": "Employee doesn't exist."
} | User send COA request with 422 Unprocessable Entity (Field error) Non Existing Employee | This request is for Non Existing Employee ID |
 | 422 | Unprocessable Entity | {
"message": "Employee is inactive."
} | User send COA request for End of Contract Employee with complete parameters | This request is set for COA application with employee status is End of Conract |
 | 422 | Unprocessable Entity | {
"message": "Employee is inactive."
} | User send COA request for OJT ended Employee with complete parameters | This request is for COA application with employee status is OJT Ended |
 | 422 | Unprocessable Entity | {
"message": "Employee is inactive."
} | User send COA request for Terminated Employee with complete parameters | This request is for COA application with employee status is Terminated |
 | 422 | Unprocessable Entity | {
"message": "Employee is inactive."
} | User send COA request for Resigned Employee with complete parameters | This request is for COA application with employee status is Resigned |
 | 422 | Unprocessable Entity | {
"message": "Employee is inactive."
} | User send COA request for AWOL Employee with complete parameters | This request is for COA application with employee status is AWOL |
 | 422 | Unprocessable Entity | {
"message": "Minimum logs per application is 2"
} | User send COA request with policy minimumLogs is set to 2 and employee send with less than 2 logs | This request is for COA application with less than 2 logs with policy minimumLogs is set to 2 |
 | 422 | Unprocessable Entity | {
"message": "Maximum logs per application is 4"
} | User send COA request with policy maximumLogs is set to 4 and employee send with greater than 4 logs | This request is for COA application with more than 4 logs with policy maximumLogs is set to 4 |
 | 422 | Unprocessable Entity | {
"message": "You should apply Certificate of Attendance 7 day/s before."
} | User send COA request with policy workingDays is TRUE and applyBefore is set to 7 and COA application is less than 7 | This request is for COA application with less than 7 days from the current date with policy applyBefore is set to 7 and workingDays is TRUE |
 | 422 | Unprocessable Entity | {
"message": "You should apply Certificate of Attendance 7 day/s before."
} | User send COA request with policy workingDays is FALSE and applyBefore is set to 7 and COA application is less than 7 | This request is for COA application with less than 7 days from the current date with policy applyBefore is set to 7 and workingDays is FALSE |
 | 422 | Unprocessable Entity | {
"message": "You should apply Certificate of Attendance 2 day/s after."
} | User send COA request with policy workingDays is TRUE and applyAfter is set to 2 and COA application is more than 2 | This request is for COA application with more than 2 days from the current date with policy applyAfter is set to 2 and workingDays is TRUE |
 | 422 | Unprocessable Entity | {
"message": "You should apply Certificate of Attendance 2 day/s after."
} | User send COA request with policy workingDays is FALSE and applyAfter is set to 2 and COA application is more than 2 | This request is for COA application with more than 2 days from the current date with policy applyAfter is set to 2 and workingDays is FALSE |
 | 422 | Unprocessable Entity | {
"message": "Certificate of Attendance is disabled."
} | User send COA request with COA is Disabled in DATABASE | This request is for COA application is disabled in DATABASE |
 | 422 | Unprocessable Entity | {
"message": "Certificate of Attendance already exists."
} | User send COA request with existing application (same date) | This request is for COA application with existing or same date application |
 | 422 | Unprocessable Entity | {
"message": Timesheet is locked."
} | User send COA request with Timesheet Lock | This request is for COA application with Timesheet Lock set |


# Undertime

---


# POST Undertime

---

 | Status Code |  | Response | Scenarios | Description | 
 | 201 | Created | {requestId} | User send Undertime request with 201 created (Success) | This request have valid parameters | 
 | 401 | Unauthorized |  | User send Undertime request with invalid/expired token | This request have invalid/expired token | 
 | 500 | Internal Server Error |  | User send Undertime request with 500 Internal Server Error (Server error) | This request have Internal Server Error | 
 | 422 | Unprocessable Entity | {
"message": "Employee doesn't exist."
} | User send Undertime request with 422 Unprocessable Entity (Field error) Non existing employee | This request is for Non Existing Employee ID |
 | 405 | Method Not Allowed |  | User send Undertime request with 405 Method Not Allowed (PUT/GET) | This request is set to PUT/GET method instead of POST | 
 | 404 | Not Found |  | User send Undertime request with 404 Not found (Invalid request) | This request have invalid/incorrect request URL | 
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"undertimeDate": [
"UndertimeDate must not be empty."
]
}
} | User send Undertime request with NULL UndertimeDate | This request is for Undertime application with null in UndertimeDate |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"startAt": [
"Undertime Start must not be empty."
]
}
} | User send Undertime request with NULL StartAt | This request is for Undertime application with null in StartAt |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"endAt": [
"Undertime End must not be empty.",
"Undertime End must be greater than Undertime Start at."
]
}
} | User send Undertime request with NULL EndAt | This request is for Undertime application with null in EndAt |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"requestStatusId": [
"RequestStatusId is required.",
"RequestStatusId must not be empty."
]
}
} | User send Undertime request with NULL RequestStatusId | This request is for Undertime application with null in RequestStatusID |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"employeeId": [
"Employee Id is required",
"Employee Id must not be empty"
]
}
} | User send Undertime request with NULL EmployeeId | This request is for Undertime application with null in EmployeeID |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"remarks": [
"Remarks is required",
"Remarks must not be empty."
]
}
} | User send Undertime request with NULL Remarks | This request is for Undertime application with null in Remarks |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"undertimeDate": [
"The value 'Date' is not valid for UndertimeDate.",
"UndertimeDate must not be empty."
]
}
} | User send Undertime request with incorrect/invalid format UndertimeDate | This request is for Undertime application with incorrect/invalid format in UndertimeDate |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"startAt": [
"The value 'AM' is not valid for StartAt.",
"Undertime Start must not be empty."
]
}
} | User send Undertime request with incorrect/invalid format StartAt | This request is for Undertime application with incorrect/invalid format in StartAt |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"endAt": [
"The value 'PM' is not valid for EndAt.",
"Undertime End must not be empty.",
"Undertime End must be greater than Undertime Start at."
]
}
} | User send Undertime request with incorrect/invalid format EndAt | This request is for Undertime application with incorrect/invalid format in EndAt |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"requestStatusId": [
"The value '60A' is not valid for RequestStatusId.",
"RequestStatusId is required.",
"RequestStatusId must not be empty."
]
}
} | User send Undertime request with incorrect/invalid format RequestStatusId | This request is for Undertime application with incorrect/invalid format in RequestStatusId |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"employeeId": [
"The value 'Emp20' is not valid for EmployeeId.",
"Employee Id is required",
"Employee Id must not be empty"
]
}
} | User send Undertime request with incorrect/invalid format EmployeeId | This request is for Undertime application with incorrect/invalid format in EmployeeID |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"remarks": [
"Remarks should not exceed 255 characters."
]
}
} | User send Undertime request with more than the set limit of characters Remarks | This request is for Undertime application with more than 255 characters in Remarks |
 | 422 | Unprocessable Entity | {
"message": "Employee is inactive."
} | User send Undertime request for End of Contract Employee with complete parameters | This request is for Undertime application with employee status is End of Conract |
 | 422 | Unprocessable Entity | {
"message": "Employee is inactive."
} | User send Undertime request for OJT ended Employee with complete parameters | This request is for Undertime application with employee status is OJT Ended |
 | 422 | Unprocessable Entity | {
"message": "Employee is inactive."
} | User send Undertime request for Terminated Employee with complete parameters | This request is for Undertime application with employee status is Terminated |
 | 422 | Unprocessable Entity | {
"message": "Employee is inactive."
} | User send Undertime request for Resigned Employee with complete parameters | This request is for Undertime application with employee status is Resigned |
 | 422 | Unprocessable Entity | {
"message": "Employee is inactive."
} | User send Undertime request for AWOL Employee with complete parameters | This request is for Undertime application with employee status is AWOL |
 | 422 | Unprocessable Entity | {
"message": "Sorry! The minimum undertime minutes allowed to be applied is 60 minutes."
} | User send Undertime request with policy minimumMinutes is set to 60 and application is less than the set minimumMinutes | This request is for Undertime application with less than 60 minutes undertime with policy minimumMinutes is set to 60 |
 | 422 | Unprocessable Entity | {
"message": "Sorry! The maximum undertime minutes allowed to be applied is 180 minutes."
} | User send Undertime request with policy maximumMinutes is set to 180 and application is greater than the set maximumMinutes | This request is for Undertime application with more than 180 minutes undertime with policy maximumMinutes is set to 180 |
 | 422 | Unprocessable Entity | {
"message": "You should apply Undertime 7 day/s before."
} | User send Undertime request with policy workingDays is TRUE and applyBefore is set to 7 and application is less than the set applyBefore | This request is for Undertime application with less than 7 days from the current date with policy applyBefore is set to 7 and workingDays is TRUE |
 | 422 | Unprocessable Entity | {
"message": "You should apply Undertime 7 day/s before."
} | User send Undertime request with policy workingDays is FALSE and applyBefore is set to 7 and application is less than the set applyBefore | This request is for Undertime application with less than 7 days from the current date with policy applyBefore is set to 7 and workingDays is FALSE |
 | 422 | Unprocessable Entity | {
"message": "You should apply Undertime 4 day/s after."
} | User send Undertime request with policy workingDays is TRUE and applyAfter is set to 4 and application is greater than the set applyAfter | This request is for Undertime application with more than 4 days from the current date with policy applyAfter is set to 4 and workingDays is TRUE |
 | 422 | Unprocessable Entity | {
"message": "You should apply Undertime 4 day/s after."
} | User send Undertime request with policy workingDays is FALSE and applyAfter is set to 4 and application is greater than the set applyAfter | This request is for Undertime application with more than 4 days from the current date with policy applyAfter is set to 4 and workingDays is FALSE |
 | 422 | Unprocessable Entity | {
"message": "Undertime is disabled."
} | User send Undertime request with Undertime is Disabled in DATABASE | This request is for Undertime application is disabled in DATABASE |
 | 201 | Created | {requestId} | User send Undertime request with 201 created (Success) | This request have valid parameters | 
 | 422 | Unprocessable Entity | {
"message": Timesheet is locked."
} | User send Undertime request with Timesheet Lock | This request is for Undertime application with existing or same date application |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"endAt": [
"Undertime End must be greater than Undertime Start at."
]
}
} | User send Undertime request with UT EndAt is equal to StartAt | This request is for Undertime application with Undertime EndAt is same with Undertime StartAt |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"endAt": [
"Undertime End must be greater than Undertime Start at."
]
}
} | User send Undertime request with UT EndAt is less than StartAt | This request is for Undertime application with Undertime EndAt is past date |
 | 422 | Unprocessable Entity | {
"message": "StartAt and EndAt date should not exceed 1 day from undertime date."
} | User send Undertime request with StartAt and EndAt is 1 day ahead or more from UndertimeDate | This request is for Undertime application with Undertime Start and End is more than 1 day from the current date |
 | 422 | Unprocessable Entity | {
"message": "StartAt and EndAt date should not exceed 1 day from undertime date."
} | User send Undertime request with StartAt and EndAt is 1 day late or more than from UndertimeDate | This request is for Undertime application with Undertime Start and End is more than 1 day late or past from the current date |


# Company Policy

---

 | Status Code | Status | Response | Scenario | Description | 
 | 200 | OK | See Comment | User send GET company policy details | 404 | Not Found |  | User send GET Company Policy with null Company ID | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"id": [
"The value '312dasd12' is not valid."
]
}
} | User send GET Company Policy with incorrect/invalid format Company ID | 200 | OK | See Comment | User send Get Company Policy with non-existing Company ID | This request have non existing Company ID |
 | 405 | Method Not Allowed |  | User send GET Company Policyrequest with 405 Method Not Allowed (PUT/GET) | This request have PUT/GET method | 
 | 401 | Unauthorized |  | User send GET Company Policy request with 401 Unauthorized | This request have invalid token | 


# Timesheet Lock

---

 | Status Code | Status | Response | Scenario | Description | 
 | 200 | OK | {} | User send GET Timesheet lock request details for CompanyA before timesheet lock (no timesheetlock) | This request for a Company have no timesheet lock | 
 | 200 | OK | {
lockStart: "2021-07-20T06:00:00"
lockEnd: "2021-07-20T20:00:00"
periodLockStart: "2021-07-01T00:00:00"
periodLockEnd: "2021-07-15T23:59:59"
} | User send GET Timesheet lock request details for CompanyA during timesheet lock (with timesheetlock currentdate) | This request for a Company have timesheet lock |
 | 200 | OK | {
"nextLockInformationBase": {
lockStart: "2021-07-20T06:00:00"
lockEnd: "2021-07-20T20:00:00"
periodLockStart: "2021-07-01T00:00:00"
periodLockEnd: "2021-07-15T23:59:59"
}
} | User send GET Timesheet lock request details for CompanyA for next period | This request for a Company have includeNext (true) parameter |
 | 403 | Forbidden | {
"message": "Time sheet lock is not enabled"
} | User send GET Timesheet lock request details for Company without setup but inactive Timesheet lock | This request for a Company doesn't have setup in HR App for the timesheetlock |
 | 403 | Forbidden | {
"message": "Time sheet lock is not enabled"
} | User send GET Timesheet lock request details for Company with setup but inactive Timesheet lock | This request for a Company have setup in HR App for the timesheetlock but its inactive |
 | 200 | OK | {
isLocked: true,
lockStart: "2021-07-20T09:00:00"
lockEnd: "2021-07-22T18:00:00"
periodLockStart: "2021-07-01T00:00:00"
periodLockEnd: "2021-07-15T23:59:59"
} | User send GET Timesheet lock request details for Company with lock on period1 (lock 1-15, filter within 1-15) | This request for a have applicationDateFrom and applicationDateTo filter for date where timesheet is locked |
 | 200 | OK | {
isLocked: false,
lockStart: "2021-07-20T09:00:00"
lockEnd: "2021-07-22T18:00:00"
periodLockStart: "2021-07-01T00:00:00"
periodLockEnd: "2021-07-15T23:59:59"
} | User send GET Timesheet lock request details for Company with no lock on period2 (lock 1-15, filter within 16-30) | This request for a have applicationDateFrom and applicationDateTo filter for date where timesheet is not locked |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"companyId": [
"'Company Id' must not be empty."
]
}
} | User send GET Timesheet lock request with null CompanyID | This request have null value for companyID |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"applicationDateFrom": [
"'Application Date From' must not be empty."
]
}
} | User send GET Timesheet lock request with null ApplicationDateFrom | This request have null value for applicationDateFrom |
 | 200 | OK | {
"nextLockInformationBase": {
"lockStart": "2021-08-16T06:00:00",
"lockEnd": "2021-08-16T20:00:00",
"periodLockStart": "2021-08-01T00:00:00",
"periodLockEnd": "2021-08-15T23:59:59"
},
"isLocked": false
} | User send GET Timesheet lock request with null ApplicationDateTo | This request have null value for applicationDateTo |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"includeNext": [
"The value '' is invalid."
]
}
} | User send GET Timesheet lock request with null includeNext | This request have null value for includeNext |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"companyId": [
"The value '2210qweet' is not valid for CompanyId.",
"'Company Id' must not be empty."
]
}
} | User send GET Timesheet lock request with incorrect/invalid format CompanyID | This request have incorrect/invalid format for companyID |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"applicationDateFrom": [
"The value '2021/04/20eqw11' is not valid for ApplicationDateFrom.",
"'Application Date From' must not be empty."
]
}
} | User send GET Timesheet lock request with incorrect/invalid format ApplicationDateFrom | This request have incorrect/invalid format for applicationDateFrom |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"applicationDateTo": [
"The value '2021/042/2011' is not valid for ApplicationDateTo."
]
}
} | User send GET Timesheet lock request with incorrect/invalid format ApplicationDateTo | This request have incorrect/invalid format for applicationDateTo |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"includeNext": [
"The value '1231trest' is not valid for IncludeNext."
]
}
} | User send GET Timesheet lock request with incorrect/invalid format includeNext | This request have incorrect/invalid format for includeNext |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"applicationDateFrom": [
"'Application Date From' must be less than or equal to '4/20/2021 12:00:00 AM'."
]
}
} | User send GET Timesheet lock request with ApplicationDateFrom is higher than ApplicationDateTo | This request have applicationDateFrom that is higher than applicateionDateTo |
 | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"applicationDateFrom": [
"'Application Date From' must not be empty."
]
}
} | User send GET Timesheet lock request not including ApplicationDateFrom | This request doesnt include applicationDateFrom parameter |
 | 422 | Unprocessable Entity | {
"nextLockInformationBase": {
"lockStart": "2021-08-16T06:00:00",
"lockEnd": "2021-08-16T20:00:00",
"periodLockStart": "2021-08-01T00:00:00",
"periodLockEnd": "2021-08-15T23:59:59"
},
"isLocked": false
} | User send GET Timesheet lock request not including ApplicationDateTo | This request doesnt include applicationDateTo parameter |
 | 200 | OK | {
"nextLockInformationBase": {
"lockStart": "2021-08-16T06:00:00",
"lockEnd": "2021-08-16T20:00:00",
"periodLockStart": "2021-08-01T00:00:00",
"periodLockEnd": "2021-08-15T23:59:59"
}
} | User send GET Timesheet lock request not including ApplicationDateFrom and ApplicationDateTo | This request doesnt include applicationDateFrom and applicationDateTo parameter |
 | 200 | OK | {} | User send GET Timesheet lock request not including includeNext | This request doesnt include includeNext parameter | 
 | 405 | Method Not Allowed |  | User send GET Timesheet lock request with 405 Method Not Allowed (PUT/GET) | This request have PUT/GET method | 
 | 404 | Not Found | {
"message": "Company not found"
} | User send GET Timesheet lock request with 404 Company Not Found (Non Existing Employee) | This request have non existing Company ID |
 | 401 | Unauthorized |  | User send GET Timesheet lock request with 401 Unauthorized | This request have invalid token | 
 | 403 | Forbidden | {
"message": "Time sheet lock is not enabled"
} | User send GET Timesheet lock request with 403 Forbidden | This request have inactive timesheet lock |


# Schedule Retriever

---

 | Item | Status Code | Response | Scenario | Description | 
 | --- | --- | --- | --- | --- | 
 |  | 200 | OK | {    "data": [        {            "status": "Active",            "date": "2021-08-30T00:00:00",            "scheduleAdjustment": {                ... | User send GET Schedule with valid data and success getting schedule | This request is for Schedule Retriever with valid parameters | 
 |  | 401 | Unauthorized |  | User send GET Schedule with invalid/expired token | This request have invalid/expired token | 
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"dateTo": [
"'Date To' must not be empty."
],
"dateFrom": [
"'Date From' must not be empty."
]
}
} | User send GET Schedule with null Dates | This request have null value for DateFrom and DateTo |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"employeeId": [
"'Employee Id' must not be empty."
]
}
} | User send GET Schedule with null employeeID | This request have null value for EmployeeID |
 |  | 200 | OK | {    "data": [        {            "status": "Active",            "date": "2021-08-30T00:00:00",            "scheduleAdjustment": {                ... | User send GET Schedule with null PageNumber | This request have null value for PageNumber | 
 |  | 200 | OK | {    "data": [        {            "status": "Active",            "date": "2021-08-30T00:00:00",            "scheduleAdjustment": {                ... | User send GET Schedule with null RowPerPage | This request have null value for RowPerPage | 
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"dateTo": [
"The value 'Date' is not valid for DateTo.",
"'Date To' must not be empty."
],
"dateFrom": [
"The value 'Date' is not valid for DateFrom.",
"'Date From' must not be empty."
]
}
} | User send GET Schedule with invalid format for Dates | This request have invalid format for Dates |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"employeeId": [
"The value '11327A' is not valid for EmployeeId.",
"'Employee Id' must not be empty."
]
}
} | User send GET Schedule with invalid format for employeeID | This request have invalid format for EmployeeID |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"pageNumber": [
"The value 'A' is not valid for PageNumber."
]
}
} | User send GET Schedule with invalid PageNumber | This request have invalid format for PageNumber |
 |  | 200 | OK | {    "data": [        {            "status": "Active",            "date": "2021-08-30T00:00:00",            "scheduleAdjustment": {                ... | User send GET Schedule with invalid RowPerPage | This request have invalid format for RowPerPage | 
 |  | 404 | Not Found | {
"message": "Employee not found"
} | User send GET Schedule with Non existing EmployeeID | This request is for Schedule Retiever with Non existing EmployeeID |
 |  | 404 | Not Found |  | User send GET Schedule with incorrect/invalid request URL | This request have incorrect or invalid request URL | 


# Attendance Logs

---

 | Item | Status Code | Response | Scenario | Description | 
 | --- | --- | --- | --- | --- | 
 | Auth API | 200 | OK |  | Successful Authentication | This request is for successful Authentication where valid client credentials are provided and a token will be returned as response | 
 |  | 404 | Not Found | {
"message": "ClientId: invalid123!!@@D, Error: invalid_client"
} | Unsuccessful Authentication - Data Type of Client ID param is invalid | This request is for unsuccessful Authentication where the data type of Client ID param is invalid |
 |  | 404 | Not Found | {
"message": "ClientId: 1234, Error: invalid_client"
} | Unsuccessful Authentication - Data Type of Client Secret param is invalid | This request is for unsuccessful Authentication where the data type of Client Secret param is invalid |
 |  | 404 | Not Found | {
"message": "ClientId: 999123, Error: invalid_client"
} |  Unsuccessful Authentication - Client ID param value does not exist or invalid | This request is for unsuccessful Authentication where the value of Client ID param does not exist or invalid |
 |  | 404 | Not Found | {
"message": "ClientId: 1234, Error: invalid_client"
} |  Unsuccessful Authentication - Client Secret param value does not exist or is invalid | This request is for unsuccessful Authentication where the value of Client Secret param does not exist or is invalid |
 |  | 404 | Not Found | {
"message": "ClientId: , Error: invalid_client"
} |  Unsuccessful Authentication - Client ID param value is NULL or invalid | This request is for unsuccessful Authentication where the value of Client ID param is NULL |
 |  | 404 | Not Found | {
"message": "ClientId: 1234, Error: invalid_client"
} |  Unsuccessful Authentication - Client Secret param value is NULL or invalid | This request is for unsuccessful Authentication where the value of Client Secret param is NULL |
 | Get AttendanceLogs | 200 | OK | {
"data": [
{
"logID": 660,
"bioEmpID": 10001001,
"inOutMode": 0,
"logTime": "2020-01-01T09:00:00",
"notes": "Added via excel upload"
},
{
"logID": 661,
"bioEmpID": 10001001,
"inOutMode": 0,
"logTime": "2020-01-02T09:01:00",
"notes": "Added via excel upload"
},

],
"pagination": {
"currentPage": 1,
"totalPages": 11,
"totalItems": 1048,
"itemsPerPage": 100,
"links": {
"next": "https://app-spr-timeandattedance-prod.azurewebsites.net/api/v1/AttendanceLogs?sortColumn=logTime&pageNumber=2&rowsPerPage=100",
"last": "https://app-spr-timeandattedance-prod.azurewebsites.net/api/v1/AttendanceLogs?sortColumn=logTime&pageNumber=11&rowsPerPage=100"
}
}
} | READATTENDANCELOGBYBATCH / SUCCESSFUL FILTERING AND SORTING OF ATTENDANCE LOGS / SORT ATTENDANCE LOGS BY COLUMN | This request is a / an READATTENDANCELOGBYBATCH / SUCCESSFUL FILTERING AND SORTING OF ATTENDANCE LOGS / SORT ATTENDANCE LOGS BY COLUMN |
 |  | 422 | Unprocessable Entity | {
"message": "RowsPerpage should not be greater than 100"
} | READATTENDANCELOGBYBATCH / UNSUCCESSFUL FILTERING OR SORTING OF ATTENDANCE LOGS / FILTER ATTENDANCE LOG BULK BY MAXPERPAGE THAT IS GREATER THAN 100 | This request is a / an UNSUCCESSFUL FILTERING OR SORTING OF ATTENDANCE LOGS / FILTER ATTENDANCE LOG BULK BY MAXPERPAGE THAT IS GREATER THAN 100 |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"rowsPerPage": [
"The value 'Qwe' is not valid for RowsPerPage."
]
}
} | READATTENDANCELOGBYBATCH / UNSUCCESSFUL FILTERING OR SORTING OF ATTENDANCE LOGS / FILTER ATTENDANCE LOGS WITH INVALID NUMBER OF RECORDS PER PAGE | This request is a / an UNSUCCESSFUL FILTERING OR SORTING OF ATTENDANCE LOGS / FILTER ATTENDANCE LOGS WITH INVALID NUMBER OF RECORDS PER PAGE |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"pageNumber": [
"The value 'ASD' is not valid for PageNumber."
]
}
} | READATTENDANCELOGBYBATCH / UNSUCCESSFUL FILTERING OR SORTING OF ATTENDANCE LOGS / SORT ATTENDANCE LOGS BY INVALID PAGE NUMBER | This request is a / an UNSUCCESSFUL FILTERING OR SORTING OF ATTENDANCE LOGS / SORT ATTENDANCE LOGS BY INVALID PAGE NUMBER |
 |  | 422 | Unprocessable Entity | {
"message": "SortOrder's value should be asc or desc"
} | READATTENDANCELOGBYBATCH / UNSUCCESSFUL FILTERING OR SORTING OF ATTENDANCE LOGS / SORT ATTENDANCE LOGS BY INVALID ORDER | This request is a / an UNSUCCESSFUL FILTERING OR SORTING OF ATTENDANCE LOGS / SORT ATTENDANCE LOGS BY INVALID ORDER |
 |  | 422 | Unprocessable Entity | {
"message": "SortColumn 'InvalidColumn' does not exist or not valid"
} | READATTENDANCELOGBYBATCH / UNSUCCESSFUL FILTERING OR SORTING OF ATTENDANCE LOGS / SORT ATTENDANCE LOGS BY INVALID COLUMN | This request is a / an UNSUCCESSFUL FILTERING OR SORTING OF ATTENDANCE LOGS / SORT ATTENDANCE LOGS BY INVALID COLUMN |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"biometricId": [
"The value 'testinginvalid999' is not valid for BiometricId."
]
}
} | READATTENDANCELOGBYBATCH / UNSUCCESSFUL FILTERING OR SORTING OF ATTENDANCE LOGS / FILTER ATTENDANCE LOGS BY INVALID BIOMETRIC ID | This request is a / an UNSUCCESSFUL FILTERING OR SORTING OF ATTENDANCE LOGS / FILTER ATTENDANCE LOGS BY INVALID BIOMETRIC ID |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"employeeId": [
"The value 'testinginvalid999' is not valid for EmployeeId."
]
}
} | READATTENDANCELOGBYBATCH / UNSUCCESSFUL FILTERING OR SORTING OF ATTENDANCE LOGS / FILTER ATTENDANCE LOGS BY INVALID EMPLOYEE ID | This request is a / an UNSUCCESSFUL FILTERING OR SORTING OF ATTENDANCE LOGS / FILTER ATTENDANCE LOGS BY INVALID EMPLOYEE ID |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"locationId": [
"The value 'testinginvalid999' is not valid for LocationId."
]
}
} | READATTENDANCELOGBYBATCH / UNSUCCESSFUL FILTERING OR SORTING OF ATTENDANCE LOGS / FILTER ATTENDANCE LOGS BY INVALID LOCATION ID | This request is a / an UNSUCCESSFUL FILTERING OR SORTING OF ATTENDANCE LOGS / FILTER ATTENDANCE LOGS BY INVALID LOCATION ID |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"companyId": [
"The value 'testinginvalid999' is not valid for CompanyId."
]
}
} | READATTENDANCELOGBYBATCH / UNSUCCESSFUL FILTERING OR SORTING OF ATTENDANCE LOGS / FILTER ATTENDANCE LOGS BY INVALID COMPANY ID | This request is a / an UNSUCCESSFUL FILTERING OR SORTING OF ATTENDANCE LOGS / FILTER ATTENDANCE LOGS BY INVALID COMPANY ID |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"departmentId": [
"The value 'Qwe123' is not valid for DepartmentId."
]
}
} | READATTENDANCELOGBYBATCH / UNSUCCESSFUL FILTERING OR SORTING OF ATTENDANCE LOGS / FILTER ATTENDANCE LOGS BY INVALID DEPARTMENT ID | This request is a / an UNSUCCESSFUL FILTERING OR SORTING OF ATTENDANCE LOGS / FILTER ATTENDANCE LOGS BY INVALID DEPARTMENT ID |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"dateTo": [
"The value '13/2020/13' is not valid for DateTo."
],
"dateFrom": [
"The value '13/2020/13' is not valid for DateFrom."
]
}
} | READATTENDANCELOGBYBATCH / UNSUCCESSFUL FILTERING OR SORTING OF ATTENDANCE LOGS / FILTER ATTENDANCE LOGS BY INVALID START AND END DATE | This request is a / an UNSUCCESSFUL FILTERING OR SORTING OF ATTENDANCE LOGS / FILTER ATTENDANCE LOGS BY INVALID START AND END DATE |
 | Post AttendanceLogs | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"attendanceLogs[0].LogDateTime": [
"'Log Date Time' must not be empty."
],
"attendanceLogs[0].EmployeeBiometricId": [
"'Employee Biometric Id' must not be empty.",
"'Employee Biometric Id' must be greater than '0'."
]
}
} | INSERTATTENDANCELOGSBYBATCH / ATTENDANCE LOG BATCH WITH 1 NULL VALUE | This request is a / an INSERTATTENDANCELOGSBYBATCH / ATTENDANCE LOG BATCH WITH 1 NULL VALUE |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"attendanceLogs[0].employeeBiometricId": [
"Unexpected character encountered while parsing value: a.
"Unexpected character encountered while parsing value: a.
],
"attendanceLogs[0].employeeBiometricId.0": [
"Unexpected character encountered while parsing value: a.
],
"attendanceLogs[0].employeeBiometricId.attendanceLogs": [
"Unexpected character encountered while parsing value: a.
]
}
} | INSERTATTENDANCELOGSBYBATCH / ATTENDANCE LOG BATCH WITH 1 INVALID FORMAT VALUE | This request is a / an INSERTATTENDANCELOGSBYBATCH / ATTENDANCE LOG BATCH WITH 1 INVALID FORMAT VALUE |
 | Post AttendanceLog | 401 | Unauthorized | NO RESPONSE BODY FOR THIS REQUEST | INSERTSINGLEATTENDANCELOG / UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / OBJECT IS INVALID / INVALID TOKEN | This request is a / an UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / OBJECT IS INVALID / INVALID TOKEN | 
 |  | 401 | Unauthorized | NO RESPONSE BODY FOR THIS REQUEST | INSERTSINGLEATTENDANCELOG / UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / OBJECT IS INVALID / EXPIRED TOKEN | This request is a / an UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / OBJECT IS INVALID / EXPIRED TOKEN | 
 |  | 404 | Not Found | NO RESPONSE BODY FOR THIS REQUEST | INSERTSINGLEATTENDANCELOG / UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / OBJECT IS INVALID / INVALID LINK | This request is a / an UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / OBJECT IS INVALID / INVALID LINK | 
 |  | 422 | Unprocessable Entity | RESPONSE BODY
{
"message": "One or more validation errors occurred.",
"errors": {
"attendanceLog.EmployeeBiometricId": [
"'Employee Biometric Id' must not be empty.",
"'Employee Biometric Id' must be greater than '0'."
]
}
} | INSERTSINGLEATTENDANCELOG / UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / OBJECT IS INVALID / EMPLOYEEBIOMETRICID IS LESS THAN 1 | This request is a / an UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / OBJECT IS INVALID / EMPLOYEEBIOMETRICID IS LESS THAN 1 |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"attendanceLog.EmployeeBiometricId": [
"'Employee Biometric Id' must be less than or equal to '2147483647'."
]
}
} | INSERTSINGLEATTENDANCELOG / UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / OBJECT IS INVALID / EMPLOYEEBIOMETRICID IS MORE THAN 10 NUMBER | This request is a / an UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / OBJECT IS INVALID / EMPLOYEEBIOMETRICID IS MORE THAN 10 NUMBER |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"attendanceLog.EmployeeBiometricId": [
"'Employee Biometric Id' must be greater than '0'."
]
}
} | INSERTSINGLEATTENDANCELOG / UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / OBJECT IS INVALID / EMPLOYEEBIOMETRICID HAVE NEGATIVE VALUE | This request is a / an UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / OBJECT IS INVALID / EMPLOYEEBIOMETRICID HAVE NEGATIVE VALUE |
 |  | 202 | Accepted | NO RESPONSE BODY FOR THIS REQUEST | INSERTSINGLEATTENDANCELOG / UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / OBJECT IS INVALID / LOGTYPEID IS MORE THAN 1 | This request is a / an UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / OBJECT IS INVALID / LOGTYPEID IS MORE THAN 1 | 
 |  | 202 | Accepted | NO RESPONSE BODY FOR THIS REQUEST | INSERTSINGLEATTENDANCELOG / UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / OBJECT IS INVALID / LOGTYPEID IS MORE THAN 255 | This request is a / an UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / OBJECT IS INVALID / LOGTYPEID IS MORE THAN 255 | 
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"attendanceLog.Notes": [
"The length of 'Notes' must be 255 characters or fewer. You entered 979 characters."
]
}
} | INSERTSINGLEATTENDANCELOG / UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / OBJECT IS INVALID / ATTENDANCE NOTES IS MORE THAN 255 CHARACTER | This request is a / an UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / OBJECT IS INVALID / ATTENDANCE NOTES IS MORE THAN 255 CHARACTER |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"attendanceLog.LocationInformation.LocationName": [
"The length of 'Location Information. Location Name' must be 255 characters or fewer.
]
}
} | INSERTSINGLEATTENDANCELOG / UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / OBJECT IS INVALID / LOCATION NAME IS MORE THAN 255 CHARACTER | This request is a / an UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / OBJECT IS INVALID / LOCATION NAME IS MORE THAN 255 CHARACTER |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"attendanceLog.employeeBiometricId": [
"Invalid property identifier character: {. Path 'attendanceLog.employeeBiometricId', line 3, position 28.",
"Invalid property identifier character: {. Path 'attendanceLog.employeeBiometricId', line 3, position 28."
],
"attendanceLog.employeeBiometricId.attendanceLog": [
"Invalid property identifier character: {. Path 'attendanceLog.employeeBiometricId', line 3, position 28."
]
}
} | INSERTSINGLEATTENDANCELOG / UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / INVALID FORMAT / EMPLOYEEBIOMETRICD HAVE INVALID FORMAT | This request is a / an UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / INVALID FORMAT / EMPLOYEEBIOMETRICD HAVE INVALID FORMAT |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"attendanceLog.logTypeId": [
"Unexpected character encountered while parsing value: {.
],
"attendanceLog.logTypeId.attendanceLog": [
"Invalid JavaScript property identifier character: }.
]
}
} | INSERTSINGLEATTENDANCELOG / UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / INVALID FORMAT / LOGTYPEID HAVE INVALID FORMAT | This request is a / an INSERTSINGLEATTENDANCELOG / UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / INVALID FORMAT / LOGTYPEID HAVE INVALID FORMAT |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"attendanceLog.logDateTime": [
"Could not convert string to DateTime: 13-2020-13.
]
}
} | INSERTSINGLEATTENDANCELOG / UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / INVALID FORMAT / LOGDATETIME HAVE INVALID FORMAT | This request is a / an UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / INVALID FORMAT / LOGDATETIME HAVE INVALID FORMAT |
 |  | 202 | Accepted | NO RESPONSE BODY FOR THIS REQUEST | INSERTSINGLEATTENDANCELOG / UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / INVALID FORMAT / NOTES HAVE INVALID FORMAT | This request is a / an UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / INVALID FORMAT / NOTES HAVE INVALID FORMAT | 
 |  | 202 | Accepted | NO RESPONSE BODY FOR THIS REQUEST | INSERTSINGLEATTENDANCELOG / UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / INVALID FORMAT / LOCATIONNAME HAVE INVALID FORMAT | This request is a / an UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / INVALID FORMAT / LOCATIONNAME HAVE INVALID FORMAT | 
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"attendanceLog.locationInformation.longitude": [
"Unexpected character encountered while parsing value: a.
"Unexpected character encountered while parsing value: a.
],
"attendanceLog.locationInformation.longitude.attendanceLog": [
"Unexpected character encountered while parsing value: a.
],
"attendanceLog.locationInformation.longitude.locationInformation": [
"Unexpected character encountered while parsing value: a.
]
}
} | INSERTSINGLEATTENDANCELOG / UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / INVALID FORMAT / LONGITUDE HAVE INVALID FORMAT | This request is a / an UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / INVALID FORMAT / LONGITUDE HAVE INVALID FORMAT |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"attendanceLog.locationInformation.latitude": [
"Unexpected character encountered while parsing value: a.
"Unexpected character encountered while parsing value: a.
],
"attendanceLog.locationInformation.latitude.attendanceLog": [
"Unexpected character encountered while parsing value: a.
],
"attendanceLog.locationInformation.latitude.locationInformation": [
"Unexpected character encountered while parsing value: a.
]
}
} | INSERTSINGLEATTENDANCELOG / UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / INVALID FORMAT / LATITUDE HAVE INVALID FORMAT | This request is a / an UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / INVALID FORMAT / LATITUDE HAVE INVALID FORMAT |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"attendanceLog.temperatureLog.temperature": [
"Could not convert string to decimal: aaa123!@&#$.
]
}
} | INSERTSINGLEATTENDANCELOG / UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / INVALID FORMAT / TEMPERATURE HAVE INVALID FORMAT | This request is a / an UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / INVALID FORMAT / TEMPERATURE HAVE INVALID FORMAT |
 |  | 202 | Accepted | NO RESPONSE BODY FOR THIS REQUEST | INSERTSINGLEATTENDANCELOG / UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / INVALID FORMAT / TEMPERATURE NOTES HAVE INVALID FORMAT | This request is a / an UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / INVALID FORMAT / TEMPERATURE NOTES HAVE INVALID FORMAT | 
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"attendanceLog.EmployeeBiometricId": [
"'Employee Biometric Id' must not be empty.",
"'Employee Biometric Id' must be greater than '0'."
]
}
} | INSERTSINGLEATTENDANCELOG / UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / NULL VALUES / EMPLOYEEBIOMETRICD IS NULL | This request is a / an UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / NULL VALUES / EMPLOYEEBIOMETRICD IS NULL |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"attendanceLog.logTypeId": [
"Unexpected character encountered while parsing value: ,.
]
}
} | INSERTSINGLEATTENDANCELOG / UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / NULL VALUES / LOGTYPEID IS NULL | This request is a / an UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / NULL VALUES / LOGTYPEID IS NULL |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"attendanceLog.LogDateTime": [
"'Log Date Time' must not be empty."
]
}
} | INSERTSINGLEATTENDANCELOG / UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / NULL VALUES / LOGDATETIME IS NULL | This request is a / an UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / NULL VALUES / LOGDATETIME IS NULL |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"attendanceLog.Notes": [
"'Notes' must not be empty."
]
}
} | INSERTSINGLEATTENDANCELOG / UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / NULL VALUES / NOTES IS NULL | This request is a / an UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / NULL VALUES / NOTES IS NULL |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"attendanceLog.LocationInformation.LocationName": [
"'Location Information. Location Name' must not be empty."
]
}
} | INSERTSINGLEATTENDANCELOG / UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / NULL VALUES / LOCATIONNAME IS NULL | This request is a / an UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / NULL VALUES / LOCATIONNAME IS NULL |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"attendanceLog.locationInformation.longitude": [
"Unexpected character encountered while parsing value: ,.
]
}
} | INSERTSINGLEATTENDANCELOG / UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / NULL VALUES / LONGTITUDE IS NULL | This request is a / an UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / NULL VALUES / LONGTITUDE IS NULL |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"attendanceLog": [
"Unexpected end when deserializing object. Path 'attendanceLog', line 17, position 1."
],
"attendanceLog.locationInformation.latitude": [
"Unexpected character encountered while parsing value: }.
]
}
} | INSERTSINGLEATTENDANCELOG / UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / NULL VALUES / LATITUDE IS NULL | This request is a / an UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / NULL VALUES / LATITUDE IS NULL |
 |  | 422 | Unprocessable Entity | {
"message": "One or more validation errors occurred.",
"errors": {
"attendanceLog.TemperatureLog.Temperature": [
"'Temperature Log. Temperature' must not be empty."
]
}
} | INSERTSINGLEATTENDANCELOG / UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / NULL VALUES / TEMPERATURE IS NULL | This request is a / an UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / NULL VALUES / TEMPERATURE IS NULL |
 |  | 202 | Accepted | NO RESPONSE BODY FOR THIS REQUEST | INSERTSINGLEATTENDANCELOG / UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / NULL VALUES / TEMPERATURE NOTE IS NULL | This request is a / an UNSUCCESSFUL INSERTING OF ATTENDANCE LOG / NULL VALUES / TEMPERATURE NOTE IS NULL | 


# Automation Testing

---


## 1. Architecture

## 2. Goals
Our main goal is not 100% automation but to maximize benefit while minimizing cost / effort and all QA should be able to automate in-sprint tests.

#### 2.1 Long-Term
 | Item | --- | --- | 
 | Continuous Testing | Smoke or Sanity- quickly determine the stability of the build
- ensure that all critical functionalities are working correctly
Environment:- Dev, Test, Staging / Prod |
 | Regression- enable and require the team to run all or a subset of regressions test in their environments
Environment:- Dev, Test, Staging / Prod |
 | E2EEnvironment:- Test | 
 | Functional (In-Sprint )Environment:- Test, Staging / Prod | 
 | All Teams to Functional (In-Sprint ) Automation #### 2.2 Medium-Term
 | Item | Description | 
 | --- | --- | 
 | Behavior-driven Development | Increase Test Automation Coverage | Centralization of Test Automation | Test Automation Metrics | Transition All Manual QA to Automation Development ## 3. Tools
 | Application | Tools | 
 | --- | --- | 
 | Web App | - Java
- Maven
- Selenium WebDriver
- Cucumber |
 | Mobile App | - Java
- Maven
- Selenium WebDriver
- Appium
- Cucumber |
 | API | - Postman
- Newman |

## 4. Current State or Set Up
- 1 QA per product team is allocated to automation testing

- Weekly internal brown-bags for automation and other related topics are on-going.

- Except for the Veterans team, the backlog for test automation is being managed or maintained by the product teams.

- Automated tests are being executed at every testing phase (except unit testing) for PayDay, Polaris and Mobile Team.

- The last development done in HR automation prior to 2021Q3 was in August - 2020.


## 6. Improvements:
- PM and Architect to provide executable examples of what &ldquo;done&rdquo; looks like to achieve the in-sprint automation (can be a prototype, API specification etc.)


# Security Checklist

---

1

# Legacy Apps
 | Section | Test Summary | Test Type | 
 | --- | --- | --- | 
 | Data Protection | User must only access pages according to access level granted/assigned | Functional | 
 |  | User capabilities must only be according to access rights granted/assigned (e.g. view, add, edit, cancel or delete) | Non-Functional | 
 |  | Pages/Features that requires back-end activation must only be accessible by authorized user and if only activated (e.g. Temperature Monitoring) | Functional | 
 |  | Links sent to email for Bulk Upload must only be used and accessible by the requestor | Functional | 
 |  | Employee details in Edit Bulk Upload must be limited according to access level granted | Functional | 
 |  | Downloading templates through links sent in email should require user to authenticate | Functional | 
 |  | Restored client database used during testing must be masked data. | Functional | 
 |  | User password and other sensitive or critical data must be encrypted before saving in the database | Functional | 
 |  | HTTPS connection must be used by the entire production environment application. | Functional | 
 |  | Uploading capabilities must be limited to acceptable file format defined | Functional | 
 |  | Implementation of a strong input validation primarily for special characters to avoid SQL Injection | Functional | 
 |  | Inactive users must no longer receive system generated email notifications | Functional | 
 | Authentication | Implementation and compliance of a strong password policy | Functional | 
 |  | Password must have an expiry and ask the user to change password | Functional | 
 |  | Implementation of account lockout against brute-force attacks | Functional | 
 |  | Implementation of CAPTCHA after the defined invalid login attempts | Functional | 
 |  | Implementation of Multi-Factor Authentication | Functional | 
 |  | No hardcoded password in the application | Functional | 
 |  | Authentication message must not show sensitive information or specific hints like "Incorrect username" or Incorrect Password" | Functional | 
 |  | Username and Password must not be autocomplete | Functional | 
 |  | Inactive users must not be able to login in the application (e.g Resigned, Terminated, End of Contract and etc.) | Functional | 
 |  | Current Password must be required to enter when a user wish to change password before expiry | Functional | 
 |  | Password reset link must only be sent to actual account owner using the email defined on his/her profile | Functional | 
 | Session Management | Implementation of standard idle session timeout and is configurable to comply with clients security standards | Functional | 
 |  | Invalidating the session after the user successfully logout in the application | Functional | 
 |  | Logout button or link must be easily accessible to users on every page after authentication | Functional | 
 | Access Control | Access Level page must be available and configurable to select user privilege according to user role | Functional | 
 |  | Parameters like access level ID must not be searchable, visible and editable to be manipulated by user (e.g. using DevTools) | Functional | 
 |  | Implementation of back-end verification of access rights to avoid URL Manipulations and DOM XSS Exploitation | Non-Functional | 
 | Error Handling and Audit Logs | Only generic error messages must be returned/shown | Functional | 
 |  | Error handlers must be configured to handle unexpected errors and gracefully return controlled output to the user | Functional | 
 |  | Framework or platform default error messages must be replaced with customized error messages to avoid displaying sensitive information | Non-Functional | 
 |  | Sensitive data must remain encrypted when writing in Audit Logs | Functional | 
 |  | Authentications and data changes to sensitive data must be logged in Audit Logs | Functional | 
 |  | Logs retention policy must be established and followed | Functional | 
 | Payroll Information Control | User with specific policy access can only manage the Payroll Run information (e.g. Create, Edit, View, and Unpost) | Functional | 
 |  | Reports are accessible limited to users with correct policy access | Functional | 
 |  | Payroll Run page link is not accessible to other users that doesn't have access to it | Functional | 

# API
 |  | Test Summary | 
 | --- | --- | 
 |  | Use the proper HTTP method according to the operation: GET (read), POST (create), PUT/PATCH (replace/update), and DELETE (to delete a record), and ... | 
 |  | Validate content-type on request Accept header (Content Negotiation) to allow only your supported format (e.g. application/xml, application/json, e... | 
 |  | Validate content-type of posted data as you accept (e.g. application/x-www-form-urlencoded, multipart/form-data, application/json, etc.) | 
 |  | Validate user input to avoid common vulnerabilities (e.g. XSS, SQL-Injection, Remote Code Execution, etc.) | 
 |  | Don't use any sensitive data (credentials, Passwords, security tokens, or API keys) in the URL, but use standard Authorization header | 
 |  | Don't return sensitive data like credentials, Passwords, or security tokens | 
 |  | Return the proper status code according to the operation completed. (e.g. 200 OK, 400 Bad Requests, 401 Unauthorized, 405 Method Not Allowed, etc.) | 
 |  | Remove fingerprinting headers - X-Powered-By, Server, X-AspNet-Version, etc. | 
 |  | Send X-Content-Type-Options: nosniff header | 
 |  | Send X-Frame-Options: deny header | 
 |  | Send Content-Security-Policy: default-src 'none' header | 
 |  | Force content-type for your response. If you return application/json, then your content-type response is application/json | 


# Azure Automation Pipeline In Sprout

---

Implement continuous integration and continuous delivery (CI/CD) for the app and platform of your choice.

# What is Azure Pipelines?
Azure Pipelines automatically builds and tests code projects to make them available to others.

## What is CI/CD in Pipeline
Continuous Integration (CI) is the practice used by development teams of automating merging and testing code.
Continuous Delivery (CD) is a process by which code is built, tested, and deployed to one or more test and production environments.
Continuous Testing (CT) on-premises or in the cloud is the use of automated build-deploy-test workflows, with a choice of technologies and frameworks, that test your changes continuously in a fast, scalable, and efficient manner.

## Version control systems
The starting point for configuring CI and CD for your applications is to have your source code in a version control system.
We are using here Azure Repos. Once any new code is merged to the Develop or Master Branch Pipeline will build automatically and Validate the new changes.

## Languages
You can use many languages with Azure Pipelines, including Python, Java, JavaScript, PHP, Ruby, C#, C++, and Go.
We are using here JAVA in our Automation Framework.

## Continuous Testing
Whether your app is on-premises or in the cloud, you can automate build-deploy-test workflows and choose the technologies and frameworks, then test your changes continuously in a fast, scalable, and efficient manner.
- Maintain quality and find problems as you develop.

- Any test type and any test framework. Choose the test technologies and frameworks you prefer to use.

- Rich analytics and reporting. When your build is done, review your test results to start resolving the problems you find.


## What do I need to use Azure Pipelines?
To use Azure Pipelines, you need:
- An organization in Azure DevOps.

- To have your source code stored in a version control system.


## Why should I use Azure Pipelines?
Implementing CI and CD pipelines helps to ensure consistent and quality code that's readily available to users.
Use Azure Pipelines because it supports the following scenarios:
- Works with any language or platform

- Deploys to different types of targets at the same time

- Integrates with Azure deployments

- Builds on Windows, Linux, or Mac machines

- Integrates with GitHub or Other Repos.

- Works with open-source projects.


## What are we using?
We are using the YAML File pipeline.
A pipeline is one or more stages that describe a CI/CD process.
A stage is one or more jobs, which are units of work assignable to the same machine.
A job is a linear series of steps. Steps can be tasks, scripts, or references to external templates.
This hierarchy is reflected in the structure of a YAML file like:
- Pipeline
Stage A
Job 1
Step 1.1

- Step 1.2

- ...

Job 2
- Step 2.1

- Step 2.2

- ...

Stage B
- ...


## Agent and Agent Pools
1. YAML pipeline jobs run on Agents (Microsoft Hosted or Self Hosted Agents)

2. Agent Pools available by default:
- Azure Pipelines: Pool for Microsoft Hosted Agent  > Ubuntu, MacOS, Windows Server

- Pool for Selfhosted Agent : Linux, MacOS, Windows. Docker Container

We can add more pools with self hosted agents,.
In our Pipeline We are using Self Hosted Agent in Windows and we can check the status either it Online and Offline.

## For Sprout Cucumber Java Maven Project
Since we are using the Cucumber Java and Maven project we need to setup additional things to run our test scripts.
1. We need to mention the Pom.xml file path

2. We need to Setup Maven goals

3. Setup M2Home Variable and Java Home variables

4. Set Java Variable

5. Options to send maven commands and variables


## Trigger Types
We can trigger the pipeline in many ways such as
1. CI Triggers :

- Trigger whenever a push is made to specific branch or special tag is pushed.

- Possible to batch CI builds

2. Scheduled Triggers:
We can schedule a build on periodic builds/ Deployments.

## Other Factors to know
1.  We can run Pipeline in different Environments like Dev, QA, Staging , Production.

2.  We can Add Build Labels

3. Service Hook or Notification

4. Parallel Jobs for Microsoft Hosted Agents and Self Hosted Agent

Email Notifications:

## After Trigger the pipeline:
Once we started trigger the pipeline it will started executing all the step which we mention in YAML file.
You can view All the runs and Status
We can check build status as per the branch level.
We can see the full analytic report
After go inside the runs you can see full summary
In the JOBS section we can see all the steps which are executed.
and Test Results:
And the Related artifacts which we can use in Release Pipeline for checking the existing Pipeline results and Reports.


# QA Best Practices

---

💡 This template explains our QA process for shipping bug-free software.

# QA Philosophy 📚
Write about your approach to QA and why it's critical to success.

# Automation Tool 🛠

### Selenium Gherkin, Cucumber, Java
- Type: Web Application Testing

- Key Features: Supports multiple programming languages (Java, C#, Python, etc.), works with various browsers, and allows for parallel test execution.

When selecting an automation tool, it's essential to consider factors such as the type of application (web, mobile, API), programming languages used in the project, team expertise, and the specific testing requirements.

# QA TICKET PROCESS in user story for AZURE DEVEOPS For Lead Gen Products

# QA BUG PROCESS CYCLE For Lead Gen

# QA BUG CYCLE
🎯 Functional Testing
Ensures application features align with user expectations, delivering consistent results. 🛠️
✅ Unit Testing:
Checks individual code units to ensure they function correctly, laying the foundation for complex features.
✅ Integration Testing:
Verifies that separate modules work together seamlessly, which is crucial in modern software setups.
✅ System Testing:
Comprehensive end-to-end testing to fulfill all business and functional requirements. 🔄
✅ Regression Testing:
Ensures software stability after changes or new features, often automated for efficiency. 📈
✅ Smoke Testing:
Quick verification of essential functionalities in a new build, ensuring progress. 🌬️
✅ Sanity Testing:
Focused testing on areas affected by new code or bug fixes, ensuring continued functionality. 🧠
🎯 Non-functional Testing
Evaluates performance, usability, and other non-functional aspects. 📊
✅ Performance Testing:
Ensures software meets performance goals, which is vital for high-traffic scenarios. ⚡
✅ Load Testing:
Assesses application stability under expected user loads, identifying bottlenecks. 🔄
✅ Stress Testing:
Evaluate the system's ability to withstand high loads without compromising performance. 💪
✅ Volume Testing:
Verifies handling of substantial data volumes without performance issues. 📈
✅ Usability Testing:
Ensures user-friendliness and ease of navigation. 🖥️
✅ Compatibility Testing:
Checks compatibility with various software and environments. 🔄
✅ Accountability Testing:
Verifies specific functions deliver expected outcomes. 🎯
✅ Reliability Testing:
Ensures error-free operation within predefined parameters. 🛡️
✅ Security Testing:
Identifies and addresses vulnerabilities to protect against unauthorized access or attacks. 🔒

# Software Development Life Cycle (SDLC)
The Software Development Life Cycle (SDLC) is a structured process or framework that defines the tasks, stages, and activities involved in the development of software applications or systems.

### Objective of SDLC
- Ensure Efficient use of resources

- Minimizes risks

- Improves communication among teams

- Enhances software Quality

- Support effective project management


### SDLC Phases
- Planning and Requirement Analysis

- Design

- Building or Developing The software

- Testing the Software

- Deployment

- Maintenance


# QA Priority vs Severity
- Severity is the degree of impact that a defect has on the development or operation of a component or system.
Critical - A defect that has completely blocked the functionality of an application where the user or the tester cannot proceed or test anything.

- High - When a bug isn&rsquo;t affecting the whole application but still prevents significant system functionalities from working, it becomes a Major defect.

- Medium - The behavior of an application is different than expected, but this does not affect functionality.

- Low - Defects of cosmetic nature that don&rsquo;t affect the application functionality or UX.

Priority meaning the level of (business) importance assigned to an item, e.g., defect.
- High - If a defect directly affects the bottom line or UX, it is marked as a high priority.

- Medium - The defects which don&rsquo;t affect business and customers typically get Medium priority.

- Low - The defects that have the least priority for getting fixed are fixed after all the high and medium-priority defects are fixed.


# USER ACCEPTANCE TESTING (UAT)
User Acceptance Testing (UAT) is a crucial phase in software development where the end users assess and validate whether a system meets their requirements and expectations.
During UAT, real-world scenarios are simulated to test the system's functionality, usability, and overall performance.
Key aspects of UAT include:
1. Test Planning: Creating a detailed plan outlining test scenarios, acceptance criteria, roles and responsibilities, and the testing schedule.

2. Test Execution: Users follow predefined test cases to interact with the system and validate its features.

3. Issue Identification: Users report any discrepancies, defects, or deviations from the expected behavior.

4. Feedback and Iteration: Continuous communication between users and developers is vital.

5. Sign-off: Once users are confident that the system meets their requirements, they provide formal approval or sign-off, indicating readiness for deployment.

Testers perform real-world scenarios to validate the software's usability, functionality, and overall performance.

# REGRESSION TESTING (RT)
- Perform regression testing to ensure that new changes do not adversely affect existing functionalities.


### 1. Understand the Code Changes:
- Before starting regression testing, thoroughly understand the changes made in the codebase.


### 2. Identify Critical Test Cases:
- Determine which test cases are critical for the areas of the application affected by the recent changes.


### 3. Prioritize Test Cases:
- Prioritize test cases based on business impact, frequently used functionalities, and areas that are more prone to issues.


### 4. Create Regression Test Suite:
- Build a regression test suite that includes the identified critical and high-priority test cases.


### 5. Automation for Regression Tests:
- Automate repetitive and time-consuming regression test cases.


### 6. Execute Regression Tests:
- Execute the regression test suite after each code change or release.


### 7. Monitor and Analyze Results:
- Monitor the regression test results closely. If any test case fails, investigate the cause and report defects to the development team.


### 8. Continuous Integration (CI) and Continuous Deployment (CD):
- Integrate regression testing into the CI/CD pipeline.


### 9. Rebaseline Test Cases:
- Periodically review and update the regression test suite.


### 10. Collaborate with Development Team:
- Work closely with the development team to understand the changes, discuss potential risks, and address any issues identified during regression testing.


### 11. Record and Document:
- Document the results of regression tests, including any defects found and their resolutions.


### 12. Performance Regression Testing:
- Include performance-related regression tests to ensure that code changes do not degrade the system's performance.


### 13. Parallel Testing:
- Consider parallel testing to reduce the overall regression testing time.


### 14. Version Control Integration:
- Integrate regression testing with version control systems.


### 15. Feedback Loop:
- Establish a feedback loop with the development team.

By incorporating regression testing into your QA process, you contribute to the stability and reliability of the software, providing confidence that new changes do not adversely impact existing functionality.

# UI TESTING
UI testing, or User Interface testing, is a type of software testing that focuses on verifying that the graphical user interface (GUI) of a software application functions correctly.
Key aspects of UI testing include:
Functional Testing:
- Verify that all elements of the user interface perform their intended functions.

Layout and Design:
- Check the overall layout and design of the user interface to ensure that it adheres to the specified design guidelines and standards.

Navigation Testing:
- Ensure that users can navigate through the application seamlessly.

Input Validation:
- Validate user inputs to ensure that the application handles different types of input correctly.

Error Handling:
- Check how the application handles errors and unexpected scenarios.

Responsiveness:
- Test the responsiveness of the user interface on different devices and screen sizes.

Compatibility Testing:
- Verify that the user interface functions correctly on different browsers, operating systems, and devices.

Performance:
- Evaluate the performance of the user interface, including the speed of page loading and responsiveness to user interactions.

Cross-Browser Testing:
- Test the application's UI on multiple web browsers to ensure consistent behavior.

Usability Testing:
- Assess the overall usability of the user interface.

Accessibility Testing:
- Ensure that the user interface is accessible to users with disabilities.

Localization and Internationalization:
- Check the user interface for proper localization (adapting the application for different languages) and internationalization (designing the application to support multiple languages).

Security Aspects:
- Verify that the user interface does not expose vulnerabilities or security risks.

Consistency Across Pages:
- Ensure consistency in the design and behavior of the user interface across different pages or sections of the application.

UI testing is an essential part of the overall software testing process, as the user interface is the point of interaction between the software and its users.

# White-Box vs Black-Box testing
Testing of completed units of functional code is known as black-box testing because testers treat the object as a black-box.
User Acceptance Testing (UAT) and Systems Testingare classic example of black-box testing.
White-box or glass-box testing relies on analysing the code itself and the internal logic of the software.

# Functional Testing
Functional testing is a type of software testing that focuses on verifying that a software application or system functions as expected and meets the specified requirements.
Key aspects of functional testing include:
1. Input Validation: Verifying that the inputs provided to the software produce the expected results.

2. Functionality Testing: Ensuring that each function or feature of the software application behaves as expected.

3. User Interface (UI) Testing: Verifying that the user interface elements such as buttons, menus, and navigation work correctly and are user-friendly.

4. API Testing: Checking the functionality of the application programming interfaces (APIs) to ensure they work as intended.

5. Database Testing: Verifying that data is stored, retrieved, and manipulated correctly in the database.

6. Integration Testing: Testing the interactions between different components or systems to ensure they work together as intended.

7. System Testing: Testing the entire system as a whole to ensure that all components work together and the system meets its specified requirements.

Functional testing can be performed manually or using automated testing tools.

# Non-Functional Testing
Non-functional testing is a type of software testing that focuses on aspects of a system that do not involve specific behaviors or functions but rather assess the characteristics and attributes of the system.
Performance Testing:
- Load Testing: Evaluating how the system performs under anticipated user loads.

- Stress Testing: Assessing the system's behavior under extreme conditions, pushing it beyond its normal capacity.

- Volume Testing: Verifying the system's ability to handle a large amount of data.

- Scalability Testing: Assessing the system's capability to scale up or down with changing requirements.

Security Testing:
- Vulnerability Assessment: Identifying and addressing potential vulnerabilities in the system.

- Penetration Testing: Simulating real-world cyber attacks to identify and rectify security weaknesses.

- Authentication and Authorization Testing: Ensuring that only authorized users have access to specific functionalities.

Usability Testing:
- User Interface (UI) Testing: Evaluating the graphical user interface for ease of use and consistency.

- User Experience (UX) Testing: Assessing the overall experience of users with the application.

Reliability/Availability Testing:
- Ensuring that the software is available and reliable for use whenever needed.

- Assessing the system's ability to recover from failures and downtime.

Scalability Testing:
- Verifying the system's ability to handle increased load and scale resources accordingly.

Compatibility Testing:
- Ensuring that the software works correctly across different browsers, operating systems, and devices.

Maintainability Testing:
- Assessing how easily the software can be maintained and updated.

- Evaluating the impact of changes on other parts of the system.

Portability Testing:
- Ensuring that the software can be easily transferred from one environment to another.

Compliance Testing:
- Ensuring that the software complies with regulatory and industry standards.

Documentation Testing:
- Verifying that the documentation related to the software is accurate, complete, and up-to-date.

Non-functional testing is crucial for delivering a well-rounded and high-quality software product.

# 🎈Things to Consider Testing as a SDET in AI 🎈
As a Software Development Engineer in Test (SDET) working in the field of Artificial Intelligence (AI), your role is crucial in ensuring the quality, reliability, and performance of AI-driven software applications.
Understand AI Concepts:
- Develop a solid understanding of AI concepts, including machine learning algorithms, neural networks, natural language processing, and other relevant technologies.

Testing AI Models:
- Test the AI models thoroughly to ensure they provide accurate and reliable results.

Data Quality and Preprocessing:
- Assess the quality of training data used for AI models.

Algorithm Testing:
- Test different machine learning algorithms to understand their behavior and performance in different scenarios.

Performance Testing:
- Evaluate the performance of AI models, considering factors such as processing speed, resource utilization, and scalability.

Integration Testing:
- Test the integration of AI components with other software components in the system.

Edge Case Testing:
- Identify and test edge cases that might challenge the AI models.

Robustness and Resilience Testing:
- Assess the robustness of AI systems by subjecting them to unexpected inputs or environmental changes.

Automation:
- Develop and maintain automated testing scripts for AI components.

Security Testing:
- Consider security aspects of AI systems. Test for vulnerabilities related to data privacy, model security, and potential risks associated with adversarial attacks.

Continuous Learning:
- Stay updated on the latest advancements in AI technologies and testing methodologies.

Collaboration with Data Scientists and Developers:
- Work closely with data scientists and developers to understand the AI models, requirements, and changes in the code.


# QA Ticket Comment

---


## This is for Both Lead Gen and R&D Ticket Comment as QA/SDET
SAMPLE FORMAT DEV ENVIRONMENT:

# ✔DEV PASSED Environment ✔
DEV PASSED
QA Result: DEV PASSED
Ticket Number:
Ticket Title:
QA Status: PASSED
Tested By: Polo
Comments:
-
See Video Recording/Screenshot below:
Moving this ticket to FOR DEPLOYMENT
CC: tag PO and DEV

# ❌DEV FAILED ENVIRONMENT❌
QA Result: DEV PASSED
Ticket Number:
Ticket Title:
QA Status: FAILED
Tested By: Polo
Comments:
-
See Video Recording/Screenshot below:
Moving this ticket to TO DO
CC: tag PO and DEV

# 📚USER STORY TICKET COMMENT (Once user story of the ticket has no Major bugs/issues encountered in DEV environment)
QA Result: DEV PASSED
Ticket Number:
Ticket Title:
QA Status: PASSED
Tested By: Polo
Comments/Screenshot of result of Test Case
See Video Recording/Screenshot below for test run:
Moving this ticket to FOR DEPLOYMENT
CC: tag PO and DEV

## AFTER DEPLOYMENT Ticket Process on Bugs when Retested and not encountered in PROD environment, Move the ticket to DONE 🔐

# ✔ PROD PASSED Environment ✔
QA Result: PROD PASSED
Ticket Number:
Ticket Title:
QA Status: PASSED
Tested By: Polo
Comments:
-
See Video Recording/Screenshot below:
Moving this ticket to DONE
CC: tag PO and DEV

# ❌ PROD FAILED ENVIRONMENT ❌
QA Result: PROD PASSED
Ticket Number:
Ticket Title:
QA Status: FAILED
Tested By: Polo
Comments:
-
See Video Recording/Screenshot below:
Moving this ticket to TO DO
CC: tag PO and DEV


# Sprint Patch Versioning for Azure DevOps Releases

---

Goal: Automating tagging of Azure DevOps Builds and have a version naming control of Pipeline builds and releases base on semantic versioning rule.

New Version Name:  ver.1.0.0 == ver.A{Major].B[Minor].C[Patch]

Given a version number MAJOR.MINOR.PATCH, increment the:1.

2. MINOR version when you add functionality in a backward-compatible manner

PATCH version when you make backward-compatible bug fixes Additional labels for pre-release and build metadata are available as extensions to the MAJOR.MINOR.PATCH format.

A and B  = static variables that will be renamed manually for every Major and Minor fixes.
C = auto incremental digits for every revision made, value will reset once major and minor value changes.

SAMPLE OUTPUT:Build Name
ver. Major No. Minor No. Patch No.Automated Tagging Naming Convention
BuildName_BuildID_DateCreation
Automated Release naming Convention
release-$(rev:r)-$(Build.BuildNumber)# IMPLEMENTATION STEPS:
Auto-Tag Build Artifact Versions.
Steps
- Enable auto tag source in Task Tab-> Get Sources.

Include the following tag format:
$(Build.BuildNumber)_$(Build.Buildid)_$(date:yyyyMMdd)Naming Artifacts.
Steps
Add the following variables and their corresponding values:

Variables                Values
Major                   x - (will be assigned value manually)
Minor                   x - (will be assigned value manually)
Patch                   $[counter(format('{0}{1}', variables['Major'], variables['Minor']), 0)]
In the Options Tab include the following build format.
-ver.$(Major).$(Minor).$(Patch)
Naming of Releases
Steps
In release, go to the Options Tab and add the following name format
release-$(rev:r)-$(Build.BuildNumber)
Renaming Flowchart in HR
HR Branching
references: https://piotr.gg/dev-ops/add-tag-to-you-build-in-azure-devops.html
https://learn.microsoft.com/en-us/azure/devops/repos/git/git-tags?view=azure-devops&tabs=browser
Semantic Versioning 2.0.0 | Semantic Versioning (semver.org)https://softwareengineering.stackexchange.com/questions/3199/what-version-naming-convention-do-you-use


# Developers Branching Process

---


# Branching
We are following git flow (refer to the picture below for general understanding)
1. Always make sure that the develop branch is updated before creating a feature branch

2. Feature branch should follow the naming convention <year>_<sprint #>/<team>/<name>/<ticken and short description>

- Example : 2024_1/THETHING/JUSTIN/HR-9609_SearchWithEmpViewing.

1. Include in your commit message the ticket number and short description of what are your changes.

reference:
https://docs.google.com/document/d/1wXa2pJEPuMFIYCLAnVFGVbMiVGUNjmFtMfCiqZqZB9k/edit?usp=sharing


# Release Management

---


# Deployment vs Release

## Deployment
Moving software from one controlled environment to another.
Deployment from Development to QA happens during Cycle 1 testing, QA to Staging deployment occurs during clean pass, and Staging to Production deployment occurs at the end of the Sprint.

### Deployment Categories
- Major: Big updates that introduce substantial new features or functionality.

- Minor: Smaller updates focused on small enhancements, fixing bugs, errors, or other issues reported by users.

- Patch: The process of distributing and installing small updates (patches) to fix specific issues or vulnerabilities in software systems.

Each deployment will follow the version format as stated here.

## Release
A collection of one or more changed services or service components deployed in the live environment as a result of one or more changes as defined in the ISO/IEC 20000.
Release management is more of a business responsibility than a technical responsibility due to the decisions on scheduling releases can be tied to business strategies.

### Release Categories
- End of Sprint Release: feature releases, changes in functionality, non-critical bugfixes released every end of the Sprint.
Will follow the format for Major classification

Maintenance Release: classification for Mid-Sprint releases, critical bugfixes or patches.
- Will follow the format for Minor classification

Feature Activation: classification for enabling a certain feature to clients or group of clients thru batch releases.
- Will not follow Major or Minor since feature activation are done thru a feature flag/firebase with DB script execution.


# Artifacts
- Release Checklist: Comprises all the tasks necessary before, during, and after production deployment.

- Release Notes: Documentation regarding the enhancements or bug fixes implemented in the latest deployment, outlining how these changes affect the client experience.

Following deployment, the mentioned artifacts are forwarded to their designated recipients via email by the Iteration Manager.

# Development to Production
1. Once development is finished, modifications are deployed to the test environment for the initial rounds of testing (C1, C2).

2. After the initial rounds of testing in the test environment and resolution of all reported defects, the changes are deployed to the staging environment for clean pass testing (C3).

3. Upon completion of staging testing, the changes are prepared for promotion to the production environment, in accordance with the team's Definition of Done (DOD).

4. Release Notes and Release Checklist are prepared.
Release Checklist Meeting: An event where all team members, along with support from other teams, gather for a brief walkthrough of the deployment checklist to assess the team's readiness for the upcoming deployment.

5. Sprint Review: A meeting held at the end of an Agile sprint where the team showcases their completed work to stakeholders and gathers feedback.

6. Actual Production Deployment: The specific date and time scheduled for the planned production deployment.

The Iteration Manager will oversee and support the execution of deployment activities, ensuring they run smoothly.

# Patch Deployment
1. When a critical P1 issue arises requiring a production change for resolution, the Iteration Manager takes responsibility for coordinating and informing all relevant individuals and teams about the necessary modifications.

2. The Iteration Manager is required to send an FYI email, notifying recipients of the upcoming production change, detailing the specific issue it resolves, and providing essential information such as the scheduled time for patch deployment and the expected duration of downtime.

3. For patch fixes involving code changes, aside from sending calendar invite of target deployment date and time, it is necessary to prepare release notes and a release checklist as well, which should be sent out via email after the deployment process.

4. Same with planned deployment, during patch, the Iteration Manager will supervise the execution of deployment tasks, ensuring thorough documentation of any encountered issues.


# Deployment Considerations
When scheduling production deployments, it is essential to consider below items to prevent disruption to the client's payroll process, prevent conflicts between products, streamline issue isolation, and reduce the need for repeated client notifications.

## Points To Consider (From CSM)

### 1. Cannot Deploy in Production
- Important Payout dates of 10th, 15th, 25th, 30th

- As much as possible 3 days leading up to payout days

- On Fridays

- When too many consecutive unexpected downtimes

- 2 products in 1 day


### 2. Deployment Exceptions
- Deployment on security vulnerabilities

- When a release affects/impacts the deployment of an important release (feature / bug fix)

- For client comms: if can be less than 90 mins

- Payroll can be down on 10 minutes, 15 minutes, 25 minutes and 30 minutes, but not HR (for payslip viewing).

- Other scenarios, discuss with the team if there are urgent releases.


### 3. For Mid-day Deployments
- Can deploy as long as system is inaccessible (no need for client comms)

- If not urgent, can wait until night starting 9pm (client comms needed if not within maintenance window)


### 4. When Client Comms Are Needed
- Downtime does not fall on maintenance window

- Mid-day urgent deployments

- Downtime is more than 5 mins (comms will be through Pendo)

- Release downtimes nearing payroll processing days for 5th and 20th, since this payout cadence is not covered with the priority payout days.


### 5. No Need For Client Comms When
- Downtime falls under maintenance window

- No downtime (however, be weary about this since this has the risk of post deployment issues.


### 6. Other Notes
- If clock in page is affected, 2-1.5 weeks for client comms

- Although there are not many client that have 5th & 20th payout dates, that something to watch for


## Product Maintenance Dates
 | Product | Maintenance Day | 
 | --- | --- | 
 | HR | Tuesday (API)Wednesday (Web) | 
 | Payroll | Tuesday 11:00 PM | 
 | Instacash | Tuesday 11:00 AM | 
 | Instawage | Daily (Release on demand)
Depends upon coordinating with HR (Mobile) |
 | Benchmark | No fixed maintenance day. As per Sprint end. | 
 | Insight | No fixed maintenance day. As per Sprint end. | 
 | Ecosystem | No fixed maintenance day. As per Sprint end. | 
 | SAIL | Tuesday | 
 | Platform Ops | Thursday 10:00 PM | 

# Deployment Communication
1. All production deployments / activities must be reflected in the ENG-L5-SPRINT-<year>-SprintSchedule document and Production Activity Google Calendar.
1. All end of sprint or end of kanban cycle deployments must be planned ahead (ideally during PI Planning).

2. Patch deployments that requires approval MUST be coordinated initially within the Agile team especially between RTEs.

3. All patch deployment approval request to CSM will be coordinated by the RTEs  thru the Maintenance Blast google space to lessen the number of members coordinating and avoid confusion.


# References
- Deployment and Release Terminologies

- Sprint Patch Versioning for Azure DevOps Releases


# Release Checklist

---

Comprises all the tasks necessary before, during, and after production deployment.

## Parts of a Release Checklist
- Deployment Details: This section of the checklist includes essential deployment details such as the deployment date, version number, developer and QA support, DevOps and DBA support, and post-deployment support information.

- Before Deployment Activities: This section of the checklist outlines the tasks that must be prepared for or completed prior to the actual deployment.

- During Deployment Activities: This section of the checklist enumerates all the essential activities to be carried out during the actual deployment.

- After Deployment Activities: This section of the checklist itemizes all essential post-deployment activities, including conducting necessary smoke testing scenarios to ensure that changes in the production environment do not encounter any issues.

- Timeline: To accurately track and document the duration of each deployment, it is important to record the timing of key activities, including the start and end of the deployment process.

- Issues List: Throughout deployment, it's crucial to document any encountered issues for easy review and retrospective analysis by the team.


## Sample Template
Intended Recipients: Engineering Leads (Primary), Platform Ops and ART Distro (Secondary)
https://docs.google.com/spreadsheets/d/1rD_rgoK9wBfvVNfTDpWLuzwyFqD3LuM38_58wxNQZSw/edit#gid=1421474594


# Release Notes

---

Documentation regarding the enhancements or bug fixes implemented in the latest deployment, outlining how these changes affect the client experience.

## Parts of a Release Notes
- Version: Version number of deployed changes.

- Features/Enhancements: A list detailing the features or enhancements deployed, presenting both the before and after details of the enhancements.

- Bug Fixes: A list of deployed bug fixes that displays both the before and after details of the fixes.


## Sample Template
Intended Recipients: Rockstars Distro
Subject Format: FYI: PRODUCT_NAME Release Notes (DATE_OF_DEPLOYMENT)
Hi Rockstars!
Please be informed that the Engineering Team has deployed in Sprout Payroll. See the list below:

## Sprout Payroll:
Version: 1.57.1
Features / Enhancements:
 | Name | Before Enhancement | After Enhancement | Other Information | 
 | --- | --- | --- | --- | 
 | Schedule 1 & Schedule 2 Alphalist TIN of Employees | Tax Identification Number (Item No. 8) in Alphalist 7.0 Schedules 1 and 2 displays &ldquo;N/A&rdquo; | The field now displays the TIN of the employees as cleared in BIR Alphalist 7.0 specifications. | SP-4388 | 
Bug fixes:
 | Name | Issue | Fix | Other Information | 
 | --- | --- | --- | --- | 
 | Report figures discrepancies in Alphalist 7.0 Schedule 2 | Column 7F yields zero value, causing discrepancies in report figures. | Updated the mapping for column 7F to correct the issue | SPSB-803 | 

PREVIOUS RELEASE :
Please be advised that we&rsquo;re providing a previous version of Payroll prior to our release tonight.
 | URL | payrolltest4.sprout.ph | 
 | Version | 1.57.0 | 
 | Hostfile | 23.97.52.207 | 
In order to access the site, please approach the IT team to set up the IP address in your local host file.
Thank you.


# Security and Compliance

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


# Sprout Payroll

---


# Scalability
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


# Sprout InstaWage

---


# Scalability
 | Name | Scalable | Vertical | Horizontal | Auto Scale | 
 | --- | --- | --- | --- | --- | 
 | Advances API | Yes | Yes | Yes | Yes | 
 | Advance Creation Consumer | Yes | Yes | Yes | Yes | 
 | Advance Computation Consumer | Yes | Yes | Yes | Yes | 


# Sprout InstaCash

---


# Scalability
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


# Single Sign On

---


# Scalability
 | Name | Scalable | Vertical | Horizontal | Auto Scale | 
 | --- | --- | --- | --- | --- | 
 | app-sso-reverseproxy-production | Yes | Yes | Yes | Yes | 
 | app-sprout-idp-prd-instance1-10 | Yes | Yes | Yes | Yes | 


# Ecosystem Dashboard

---

 | Resource | Horizontal Scale | Vertical Scale | 
 | --- | --- | --- | 
 | eco-main-webapp-prod (frontend) | Yes | Yes (manual) | 
 | eco-payroll-report-prod (frontend) | Yes | Yes (manual) | 
 | AKS ecosystem-backend | Yes | Yes (manual) | 
 | linnia-sonarqube-cluster | Yes | Yes (manual) | 


# Documentation and Knowledge Sharing

---

2024 Brownbag and Knowledge Sharing
 |  |  | ##### Date of Presentation | 
 | --- | --- | --- | 
 | ##### HR Brownbag 2024 | ##### HR Devs knowledge sharing done every Friday.

#####  Reference:

##### HR KT & Brownbag Initiative for 2024 | ##### Q2 2024 |
 | ##### HR BuildMaster Brownbag session | ##### HR BuildMaster Brownbag session

##### Presented by Justin
https://drive.google.com/file/d/1uqEwJVCCPVsWAkKpwBgjyPnaQZg9_S0X/view | ##### Ocober 18,2024 |
 | ##### Agile Kanban Brownbag | #####  Video Recording:
https://drive.google.com/file/d/1LE6Koxx8YsN82EwfCNF1GhK-BzWIpvwW/view?usp=drive_web##### | ##### January 16, 2024 |
 | ##### Brownbag: New Engineering Tools: Figma Dev Mode and GitHub CoPilot | ##### Front End Dev Initiative to discuss and introduce the tools that all FEs will be using

#####  Video Recording:
https://drive.google.com/open?id=1DB9dlUZMCZ6pMzIA5OEWavMnYHjVeEQu##### | ##### March 18, 2024 |
 | ##### Brownbag Session: Integration Testing | #####  A part of the Release on Demand Initiative. Archi presented Integration Testing for the engineering devs.

#####  Video Recording:
https://drive.google.com/open?id=1zmOeOI4e54AyF-fIw_crFpRXytBT85r2##### | ##### March 20, 2024 |
 | ##### Brownbag Session: 1st Principles Thinking | ##### Prod Eng Brownbag Initiative, presented by Kevin Sebastian to discuss the principles of thinking.

#####  Video Recording:
https://drive.google.com/file/d/14eW0z76LsY-2htMRjFg4i9Fxeozblmx2/view?usp=drive_web##### | ##### March 25, 2024 |
 | ##### HR Kanban Overview | ##### Kanban Overview that will be implemented in HR

#####  Video Recording:
https://drive.google.com/file/d/1TuFMKgNmeqMSzi3WJ2VU8WxZ41NpH0k2/view?usp=sharing##### Slide Presentation : https://docs.google.com/presentation/d/1gllk3ciOJZX4IgVPWdMXzN9lcfajjwHWClA8cF8Vt0c/edit?usp=sharing | ##### April 4, 2024 |
 | ##### Prod. Eng. Brownbag Session: The Sprout Leadership |  | ##### April 26, 2024 | 
 | ##### Brownbag Session: Balancing Aesthetic & Functionality | #####  Video Recording:
https://drive.google.com/file/d/1O0gTcAZI9WypRT-pKuARbuosZcrbqqL-/view?usp=drive_web##### | ##### April 23, 204 |
 | ##### Prod. Eng. Brownbag Session: The Elite Team | ##### Leads presented what is an Elite Team.

#####  Video Recording:
https://drive.google.com/file/d/1WGzYFAfTkGn9VFK1mNXckKLNU-4fl_5-/view?usp=drive_web##### | ##### May 17, 2024 |
 | ##### Prod. Eng. Brownbag Session: Principles of Management |  | ##### May 8, 2024 | 
 | ##### Brownbag on Agile Frameworks | #####  Video Recording: (Request access from Pau)
https://drive.google.com/file/d/17X6_XPBG3R9cnj4crcf3yfh6DxyUW3Vq/view?usp=drive_web##### | ##### May 10, 2024 |


# Cross Product Integration Guidebook

---

The engineering department consists of multiple Agile Release Trains (ARTs) and teams that operate independently.

##### Please note that this will be a living document and all are welcome to add or update this document. Any changes should be communicated to all ARTs.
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

##### (Client, Finance, Marketing & Legal) | ###### R/A | ###### I/C | ###### I/C | ###### I/C | ###### I | ###### I |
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


##  Feedback & Action Items
 | --- | 
 | - Architect di naguusap , need someone to break the ice
- None backwards compatible change - a tool to check on this?
**Changes in DB - possible masira insight kailangan iloop kay Raffy dahil may binagong datatypeEvents - parang bible na dapat kita ng lahat- Event should be maintained and properly documented
QA within products - pwede kaya magcarve out ng capacity for integration test cases** If automation from other ARTs or Core team na madugtungan at mareuse**We need the devs and tech leads to identify the dependencies-
Technology RoadmapTiff not aware sa client credentialsLead Architect that could manage architect - capacity of architect is kulangTODO: Ask Justin KT for Devs from SMEs |


# Tagging of Advance Work

---

:note:atlassian-note#DEEBFF##### Advance Work is defined as development work completed in one sprint, with testing and release scheduled for the following or a later sprint.
Below is the standard process on tagging advanced works.
Once the ticket has been identified as advance work, add an advance work label on the ticket and update the ticket type to &ldquo;Advance Work&rdquo;
Below are the list of label format used for each ART/Team:
 | ART/Team | Format | Remarks | 
 | --- | --- | --- | 
 | HR ART- Astral
- Heimdall
- Nebula
- Nova | [team].Q224.[Sprint#]_AdvworkSample:- Astral.Q224.S6_AdvWork
- Heimdall.Q224.S7_AdvWork
- Nebula.Q224.S8_AdvWork
- Nova.Q224.S9_AdvWork | Ticket type is changed to &ldquo;For Release&rdquo; once it is ready for testing and release in the following sprint.
 | PAYROLL ART | Tickettype = &ldquo;Advance Work&rdquo; | ECO ART

# HR Build Master Guide

---

noteThis document is based from BuildMaster Guide


### Roles of a BuildMaster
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


### Pre-requsites
- Should be included in all p1 channel

- Should have access in all production app insight

- Should have access in TEST, SANDBOX, PROD VM

- Should have personal db access in TEST (multi db included) DB

- BM DB Update for test environment


### Things to lookout for
PR should look like this
Announcement should be


# Delivery Manager Forecasting & Anticipation Guide

---

Welcome to this training guide. The goal is to help you, as a Delivery Manager, strengthen your ability to
plan ahead, anticipate risks, manage delivery proactively, and make better forecasts.
most critical differentiators between reactive delivery management and strong, stable leadership.

## The Mindset Shift
Old Mindset: - "I manage what happens inside the sprint."
New Mindset: - "I manage the entire delivery system, from backlog to release, always looking several steps ahead."

### The Core Skills You Need:
Forecasting and scenario planning: Being able to estimate and adjust based on data.
Early risk detection: Spot issues while they are still small.
Capacity modeling: Balancing scope with real team availability.
Option thinking: Finding alternate paths when blockers happen.
Data-driven decisions: Using velocity, trends, and signals to guide planning.

### Your Habits to Practice:
Always look 2-3 sprints ahead.
Treat any unrefined work as a risk.
Build buffers into your plans.
Raise risks early, before they grow.
Adjust constantly as new data comes in.

## Situational Coaching Questions You Can

### Practice
In each delivery scenario, you can start asking yourself these challenge questions to train your anticipatory thinking:

### PI Planning (Capacity Issues)
What parts of this work can be moved to later?
Can we deliver a smaller version that still adds value?
Which resource is the constraint? Can we rebalance work?
Are any dependencies at risk?
What lower-priority work can we defer?
Is any scope nice-to-have and removable?

### Sprint Planning (Overcommitment Risks)
How stable is our past velocity?
What surprises might come up this sprint?
Are we leaving enough room for unplanned bugs/support?
What if one story takes longer than expected?
Which stories carry the most unknowns?

### Mid-Sprint (Late Blockers Appear)
When did we first know about this blocker?
Could we have identified it earlier?
Can we continue with other work in parallel?
Can we escalate or fast-track the dependency?
What is our fallback plan if this gets worse?

### Grooming (Poorly Defined Stories)
What unknowns remain for this story?
Is this fully ready to be committed into the sprint?
Can we refine this more before commitment?
Should we delay this work until ready?
How confident are we in sizing it accurately?

### Dependencies (Blocked by Other Teams)
Have we aligned on integration points and timelines?
What if the other team slips?
Can we start any parallel work while waiting?
Can we align earlier to reduce risk?
Should we escalate this dependency risk now?

### Retros (Recurring Issues)
What types of unplanned work keep happening?
Can we better predict these unplanned work items?
Are our buffers sufficient?
Are upstream quality issues causing this?
How can we surface these issues earlier next time?

## Weekly Forecasting Habit
You should install this as a weekly rhythm:
Every Monday or Weekly alignments:
1. Review the committed scope for the current sprint.
2. Check the team&rsquo;s velocity trend (average of last 3 sprints).
3. Compare scope vs velocity to catch overcommitment.
4. Look ahead 2-3 sprints
&mdash; is the backlog refined and ready?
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

## Live Coaching Prompts (You Can Self-Ask or Use in Teams)
Sprint Planning: - "What would make us miss this sprint?" - "Where is our biggest uncertainty?"
Grooming: - "What&rsquo;s the confidence level for this story?" - "What unknowns remain here?"
Daily Standup: - "What risks are emerging today?"
1:1 or Self-Reflection: - "What risks do I see for 2 sprints from now?" - "What blockers might emerge next?"
Retro: - "When could we have spotted this earlier?" - "How do we change our process to catch it sooner?"

## Key Metrics You Should Monitor
% of stories refined 1 sprint ahead
Number of new blockers each sprint
Number of dependencies surfaced before sprint start
Average time tickets stay unassigned
Rollover rate (how many stories move between sprints)
Velocity stability (how much your velocity varies)
Forecast vs actual delivery variance

## Standard Practices To Build Your Habits
Always maintain a rolling 4-sprint plan (PI Plan)
Conduct a weekly forecasting review.
Keep an updated risk log.
Always plan buffers (10-15% capacity for unplanned work).
Regularly check cross-team dependencies.

## How To Maintain a Rolling 4-Sprint Plan
The Goal: You should always have visibility of upcoming work across 4 sprints.

#### Step 1: Build Initial 4-Sprint Draft (During PI or Quarterly Planning)
Fill upcoming 4 sprints with prioritized work.
Include business priorities, feature commitments, and delivery milestones.
Identify dependencies early.

#### Step 2: Weekly Update (Every Monday)
Review current sprint progress.
Check backlog refinement for upcoming sprints.
Flag any unrefined stories or dependencies.
Update scope estimates based on new data.

#### Step 3: Capacity Check
Review team capacity per sprint.
Adjust for leaves, holidays, or other impacts.
Ensure work fits available capacity.

#### Step 4: Risk Register Update
Log new risks as they arise.
Mark risks as mitigated, active, or closed.
Use risk trends for planning adjustments.

#### Step 5: Share With Stakeholders

#### Regularly update leadership and cross-teams.
Use the plan as the source of truth in planning conversations.

#### Key Principle:
The plan always rolls forward. As each sprint finishes, shift the window forward and keep
updating the next 4 sprints.

## Summary Reminder:
Forecasting is not about perfection. It&rsquo;s about constantly improving visibility and managing risks before
they happen. The more you practice looking ahead, scenario planning, and risk identification, the stronger
you will become as a Delivery Manager.
End of Training Guide


# Maintenance and Support

---

Phase 1 rollout presentation: https://docs.google.com/presentation/d/1fC6_5lKnZ7hpWbB9kzBb6vWWD8HnS1KKhHAmqVNCdS4/edit#slide=id.g1f13c8abeff_0_47


# Issue Severity Definition

---

Link to combine here: https://docs.google.com/spreadsheets/d/1_g0YiCMfoN7rf3slBqke33Qztuh-IzYc_QU8Wle2sg0/edit#gid=0
P1 (Critical, Significant)
- Response Time: Immediate attention, with teams expected to begin problem-solving within 1 hour.

- Resolution Time: Aim to resolve within 4 hours or as quickly as possible.

- Example: Complete outage of a customer-facing application, cannot log in, page is down, an error in payroll computation that can have financial impact.

P2 (Important)
- Resolution Time: Within the Sprint and next release date or patch release, depending on the agreement of the concerns departments and stakeholders.

- Example: Misaligned template for BIR that can be reschedule on the next release.

P3: Medium (Low)
- Resolution Time: Within the Sprint and next release date or patch release, depending on the agreement of the concerns departments and stakeholders.

P4:  Minimal (Low)
- Resolution Time: Within the Sprint and next release date or patch release, depending on the agreement of the concerns departments and stakeholders.


### Comprehensive Severity Definitions
Critical (P1)
- Response Time: Immediate attention, with teams expected to begin problem-solving within 1 hour.

- Resolution Time: Aim to resolve within 4 hours or as quickly as possible.

- Scenarios:
Complete Application Outage: Entire application is down, affecting all users.

- Login Failures: Users are unable to log in to critical systems.

- Financial Impact Errors: Errors in payroll computation or billing systems causing significant financial discrepancies.

Examples:
- A complete outage of a customer-facing application.

- Payroll computation error that can have a financial impact.

- A major security breach compromising sensitive data.

Important (P2)
- Resolution Time: Within the Sprint and next release date or patch release, depending on the agreement of the concerned departments and stakeholders.

- Scenarios:
Functionality Impairment: Significant functionality is impaired but a workaround is available.

- Template Misalignment: Critical templates (e.g., for regulatory compliance) are misaligned, but not immediately impacting operations.

Examples:
- Misaligned template for BIR that can be rescheduled on the next release.

- A significant feature not working correctly but not blocking overall operation.

- Access Denied due to Data Mismatch (non-admin roles).

- Missing sub-company in payroll dropdown.

Medium (P3)
- Resolution Time: Within the Sprint and next release date or patch release, depending on the agreement of the concerned departments and stakeholders.

- Scenarios:
Technical Issues: Issues affecting specific users or functionalities but not preventing overall operation.

- Non-Time Sensitive: Issues that do not need immediate attention and can wait for the regular update cycle.

Examples:
- Technical issues affecting specific users, like performance degradation in a non-critical part of the system.

- FAQs answerable by KBs (Knowledge Bases), such as steps on how to navigate the application.

- Minor UI issues that do not affect core functionality.

- Pre-check file requests.

- Activations (Email Notification for SSO).

- Reset password email or other email notifications not received by employees.

- Accessing incorrect URL.

- Account Creation with SSO.

Low (P4)
- Resolution Time: Within the Sprint and next release date or patch release, depending on the agreement of the concerned departments and stakeholders.

- Scenarios:
General Inquiries: Questions or issues that can be resolved with standard information or documentation.

- Minor Feature Requests: Requests for non-critical features or enhancements.

- Non-Support Tickets: Inquiries or tickets that do not require direct support intervention.

Examples:
- Tickets that can be answered with KBs in one response.

- General inquiries such as those related to MLA Computation.

- Minor UI issues that do not impact usability.

- Non-support tickets such as unauthorized contacts or general feedback.


### Application-Specific Examples

#### HR & Payroll
- Low (P4):
Tickets that can be answered with KBs in one response.

- Non-support tickets (e.g., unauthorized contacts).

- Non-time sensitive requests that can be added to the roadmap.

- Examples: Minor UI issue, non-critical feature request.


#### Instacash
- Low (P4):
Tickets that can be answered with KBs in one response.

- Non-support tickets such as inquiries regarding Instacash program.

- Non-time sensitive issues that can wait for the next update cycle.

- General inquiries: MLA Computation inquiries, FAQs.


#### Perf+
- Very Low (P3):
Technical issues affecting specific users, but not critical.

- Not time-sensitive issues with a workaround available.

- FAQs answerable by KBs.

- Examples: Steps on how to navigate certain features, minor bugs.


#### Insight
- Low (P4):
General tickets and inquiries that do not require immediate attention.

- Non-support tickets (e.g., unauthorized contacts).


### SSO-Specific Examples
- Low (P4):
General Inquiries.

- Non-Support Tickets (unauthorized contacts).

Normal (P3):
- Pre-check file requests.

- Activations (Email Notification for SSO).

- Reset password email or other email notifications not received by employees.

- Accessing incorrect URL.

- Account Creation with SSO.

High (P2):
- Access Denied due to Data Mismatch (non-admin roles).

- Missing sub-company in payroll dropdown.

Urgent (P1):
- Downtime - SSO Tier.

- Infinite Loading upon accessing HR and Payroll.

- Access denied due to Data Mismatch for Payroll Processor and Admin.


# Levels of Support Definition

---


### L1: Basic Support (First-line)
- Definition: This level handles initial inquiries and common issues that have straightforward solutions.

- Role: Typically, customer service representatives or help desk personnel.

- Capabilities: Resolves simple issues without needing to escalate, such as password resets, account unlocks, or basic troubleshooting.

- Tools: FAQs, knowledge bases, and scripted responses.

- Example: A customer calls because they cannot log in to their account, and the representative resets their password.


### L2: Advanced Support (Second-line)
- Definition: Handles more complex issues that L1 was unable to resolve.

- Role: Experienced technicians or support specialists with more specialized knowledge.

- Capabilities: Addresses more involved issues requiring detailed analysis and troubleshooting.

- Tools: More sophisticated diagnostic tools, access to deeper system adjustments.

- Example: A user reports that an application is crashing.


### L3: Expert Support (Third-line)
- Definition: Deals with highly technical or escalated issues that require expert analysis and may involve code changes or hardware redesign.

- Role: Senior technicians, developers, or product engineers who created the product or service.

- Capabilities: Capable of redesigning products, optimizing software, and fixing bugs at the code level.

- Tools: Development environments, advanced diagnostic tools, and direct access to the product&rsquo;s core elements.

- Example: A critical bug is identified in software, affecting major functionality.


### L4: Vendor/Manufacturer Support
- Definition: This is typically the highest level of support involving the original manufacturers or external consultants who may need to be brought in for specific expertise or parts.

- Role: External vendors, OEMs (Original Equipment Manufacturers), or specialized consultants.

- Capabilities: Handles issues that are beyond the organization&rsquo;s expertise or control, such as firmware updates or hardware defects.

- Tools: Specialized equipment and software provided by vendors.

- Example: A server is experiencing a hardware failure that requires a manufacturer-specific part or expertise.


### Levels of Support Definition
L1: Basic Support (First-line)
Definition: This level addresses initial inquiries and common issues with straightforward solutions.
L2: Advanced Support (Second-line)
Definition: Manages more complex issues that L1 could not resolve, requiring deeper technical knowledge.
L3: Expert Support (Third-line)
Definition: Handles highly technical or escalated issues that require expert analysis, potentially involving code changes or hardware redesign.
L4: Vendor/Manufacturer Support
Definition: The highest level of support, involving original manufacturers or external consultants brought in for specific expertise or parts.


# P1 Issues Support Guidelines

---

This document aims to provide guidance when supporting P1 issues for different products.

# P1 Reporting
- P1 Channel: A dedicated Google Space has been created to report all P1 issues for Sprout Payroll.

- Jira: All P1 issues must have a corresponding Jira ticket for documentation and tracking purposes.


# P1 Support

## Infra Related Issues
Sample Scenarios: Oops error upon login or executing payroll processes, Payroll site only displays error message upon access.
Primary Facilitator: Iteration Manager
Available Support: DevOps, DBA, Architect or Dev Lead

### Steps to Investigate:
1. Acknowledge the issue in the P1 channel.

2. Raise issue to Platform Ops to request help in checking the following:
Azure metrics

3. Available logs

4. DB status

If needed, get further details from the issue reporter to help fast track investigation.
If multiple discussions or consultations involving more people are needed, immediately create a Google Meet link to facilitate quicker interaction.
Provide updates in the P1 channel in a timely manner to avoid unnecessary panic and provide the following:
1. Initial findings or identified root cause (if available)

2. Current action being done by the team to investigate issue

If the investigation has been ongoing for nearly 30 minutes without a clear permanent fix or root cause identified, direct the team to prioritize identifying the quickest and safest workaround available to restore normal client operations.
If the quickest solution identified involves restarting the application, please provide an FYI in the P1 channel to ensure everyone is informed.
After implementing the workaround, please request confirmation from the reporter to ensure that affected clients can proceed as expected.
If the workaround is confirmed to be effective, further investigation to identify the root cause or implement a permanent fix should resume, and a designated resource must be assigned to continue the process.
If the workaround is confirmed ineffective and the client continues to experience the issue, investigation must proceed to identify any alternative quick workarounds, especially if a permanent fix has not yet been identified at this point.

## Application Level Related Issues
Sample Scenarios: Discrepancy in payroll computation, cannot generate report, cannot access API, etc.
Primary Facilitator: Iteration Manager
Available Support: Developer, DevOps, DBA

### Steps to Investigate:
1. Acknowledge the issue in the P1 channel.

2. Raise the issue to the developer for investigation.

3. Notify the PM about the current investigation and the decision to deprioritize committed work.

4. If needed, get further details from the issue reporter to help fast track investigation.

5. If multiple discussions or consultations involving more people are needed, immediately create a Google Meet link to facilitate quicker interaction.

6. Provide updates in the P1 channel in a timely manner to avoid unnecessary panic and provide the following:
Initial findings or identified root cause (if available)

7. Current action being done by the team to investigate issue

If the investigation has been ongoing for nearly 30 minutes without a clear permanent fix or root cause identified, direct the team to prioritize identifying the quickest and safest workaround available to restore normal client operations.
If the quickest solution identified involves restarting the application, please provide an FYI in the P1 channel to ensure everyone is informed.
After implementing the workaround, please request confirmation from the reporter to ensure that affected clients can proceed as expected.
If the workaround is confirmed to be effective, further investigation to identify the root cause or implement a permanent fix should resume.
If the workaround is confirmed ineffective and the client continues to experience the issue, investigation must proceed to identify any alternative quick workarounds, especially if a permanent fix has not yet been identified at this point.
When handling P1 issues, Incident Managers (IMs) should monitor the timing of events to ensure accurate timelines can be provided when creating the necessary Incident Report and provide better assessment of timeline impact in the team&rsquo;s sprint/cycle deliverables.


# Incident Report Documentation

---


## Document Details:

### File Name Format:
[STATUS]_YYYYMMDD_Summary
 | Status | 
 | --- | 
 | Incident Date | 
 | --- | 
 | Title/Summary | 
 | --- | 

### Incident Report Folder: https://drive.google.com/drive/folders/1ZsKjbVK53gPDhxG7wxKHeWGERfefLchg

### Incident Report Template: https://docs.google.com/document/d/1TS2YSvcLPCs0nscxSGjwDHuwRtcJtjnzI3jE3std6Hg/edit

### Required Details:
 | Field | Description | 
 | --- | --- | 
 | Reported Date | The date when the issue was first reported. | 
 | Resolved Date | The date when the issue was resolved. | 
 | Affected Module | The specific module or system feature impacted by the issue. | 
 | Affected Client | The client or customer affected by the issue. | 
 | Workaround Client Confirmation | A checkbox or dropdown to indicate whether the client has confirmed the workaround. | 
 | Workaround Client Confirmation DateTime | The date and time when the client confirmed the workaround. | 
 | Incident Summary | A brief description of the issue, summarizing the incident. | 
 | Root Cause | Detailed analysis of the underlying cause of the issue. | 
 | Quick Workaround | A temporary solution implemented to address the issue before a permanent fix. | 
 | Long-term Corrective Action | The permanent fix or corrective measures planned or taken to prevent the issue from recurring. | 
 | Prepared By | The name of the individual who prepared the incident report. | 
 | Date Prepared | The date when the incident report was prepared. | 
 | Approved By | The name of the individual who approved the report. | 
 | Date Approved | The date when the report was approved. | 

## Document Approval Process:
- DRAFT
The respective Iteration Manager (IM) of each sub-team will create the initial draft (technical and client version).

- The IM will then submit the draft copy of the IR to the Release Train Engineer (RTE) and Engineering Manager (Agile) for initial review and approval, using the Google Docs approval feature.

- Once approved by the RTE, it will be submitted to the CA Lead for the next review and approval phase, continuing to use the Google Docs approval feature.

APPROVED
- After the CA Lead completes the review and approval of the draft IR, the document will move to the final review and approval stage by Berns and Kislay.

- If the IR passes the final review, the CA Lead will update the status from DRAFT to APPROVED and extract the client version into a separate document, ready to be sent to the client.


## Incident Report Filing:
- Each incident report should have a corresponding ticket as much as possible.

- Incident report name should follow the file name format.

- Initial incident report draft should be provided within the first 3 hours of incident (applicable for P1 related IRs)

- Incident report should be done and ready for review or approval within 3 - 5 days (applicable for P1 related IRs)


## INCIDENT REPORT AGEING DASHBOARD
Incident Report Ageing Dashboard Link: Incident Report
The incident report aging dashboard allows you to visualize the statuses of incident reports reported by iteration managers and includes the following features:
- A heatmap table displaying the record count based on status and ART (Agile Release Train).

- Pie charts illustrating the distribution per status and sub-team.

- An incident report table listing all incident reports with details such as summary, status, file age from creation, corresponding Jira ticket ID, and more.

The dashboard can be filtered by ART (Agile Release Train), sub-team, date (year), and date (month).

## INCIDENT REPORT DASHBOARD RESOURCE DATA
Incident Report Dashboard Resource Link: Product Engineering Incident Reports
 | Column Name | Details | 
 | --- | --- | 
 | File Link | File name of the incident report file, hyperlinked to the file link | 
 | Status | Status of the incident report based on the file name | 
 | Incident Summary | Incident Summary extracted from the file | 
 | Reported Date | Reported Date extracted from the file | 
 | Product | Product extracted from the file | 
 | Module/s | Module/s extracted from the file | 
 | Root Cause | Root Cause extracted from the file | 
 | Quick Workaround | Quick Workaround extracted from the file | 
 | Long-term Fix | Long-term Fix extracted from the file | 
 | Affected Client | Affected Client extracted from the file | 
 | Workaround Confirmation (Client) (Y/N) | Workaround Confirmation (Client) (Y/N) extracted from the file | 
 | Workaround Client Confirmation Date/Time | Workaround Client Confirmation Date/Time extracted from the file | 
 | Jira Ticket | Jira Ticket extracted from the file | 
 | Zendesk Ticket Number/s | Zendesk Ticket Number/s extracted from the file | 
 | Resolved Date | Resolved Date extracted from the file | 
 | Prepared By | Prepared By extracted from the file | 
 | Prepared Date | Prepared Date extracted from the file | 
 | Approved By | Approved By extracted from the file | 
 | Approved Date | Approved Date extracted from the file | 
 | File Age (Days) | Calculated file age from the creation of the file up to the approval date of the incident report. | 


# Issue Severity Definition and SLAs

---

This documentation serves as a comprehensive guide for understanding and applying our severity definitions, service level agreements (SLAs), and escalation procedures.
Included within are sample scenarios designed to aid in classifying the severity of issues, providing practical examples to guide decision-making.
As our processes evolve, additional scenarios and updates will be added to reflect ongoing improvements and to ensure relevance.
 | Priority | Definition | Customer Advocacy SLA | Escalation to Engineering | Support Engineering SLA | Escalation to Dev Team | Dev Team SLA | 
 | --- | --- | --- | --- | --- | --- | --- | 
 | P1 | GENERAL- Complete loss of service / System Inaccessibility
- Issues relating to Data Privacy or Security
- Post-release Issue (subject for re-classification)
- No workaround is available
HR & Payroll- Access issues for HR Admins and Payroll Processors
- Significant impact regardless of number of users impacted (Payout, Payroll Generation, Massive Calculation Discrepancies)
ReadyCash (formerly Instacash)- Error message preventing loan submission (multiple employees/clients)
- Cannot access the ReadyCash widget (multiple employees/clients)
- Double deduction of loan payments
- Unknown maintenance prompts (Outside maintenance, multiple employees/clients)
- No Deduction
ReadyWage- Error message preventing transaction submission
- Cannot access the ReadyWage widget
- Unknown maintenance prompts (Outside maintenance, multiple employees/clients)
- Consistent failed transactions (multiple employees/clients)
- Deduction Error
- Deduction of Failed Transaction
- Success status but no transfer
- No deduction of successful transaction
Insight- Inaccurate data
- Inaccessibility of reports
API- Users can&rsquo;t connect in API Gateway Production | Acknowledgement & Initial Advise on Work-around: Within 30 minutes.
2. Resolution:  Max 4 hours, depending on the investigation and resolution found on the issue | Immediately after receipt of ticket | Immediately after receipt of ticket |
 | P2 | GENERAL- Major functionality is unavailable or severely impaired
- Affecting a significant number of users.
- Access Issues for non-admin users
- Workaround may be available but is not optimal.
- Needs to be resolved at a specific time
HR & Payroll- Logs not being registered or coming into Sprout HR
- Missing sub-company in Payroll Dropdown
ReadyCash- Error message preventing loan submission (1-2 clients/employees affected)Cannot access the ReadyCash widget (1-2 clients/employees affected)
- Non-Deduction of Loan Payments
- Unknown maintenance prompts (Outside maintenance, 1-2 clients/employees affected)
- Stuck to Requested
- SOA Issues
- Repayment Issues
ReadyWage- Error message preventing transaction submission (1-2 clients/employees affected)
- Cannot access the ReadyWage widget (1-2 clients/employees affected)
- Unknown maintenance prompts (Outside maintenance, 1-2 clients/employees affected)
- Consistent failed transactions (1-2 clients/employees affected)
- Repayment Issues
- SOA Issues
Insight- Reports not updated timely
API- Users can&rsquo;t connect in API Gateway Sandbox
- Client&rsquo;s development timeline impacting issues in API Gateway Sandbox | Acknowledgement & Initial Advise on Work-around:- T1, T2, T3: Within 2 hours.
- T4, T5, ST: Within 3 hour. | After 2 hours if not resolved by CAs/PAs, or sooner if required complexity.
2. Resolution / Work-around: Within 2 business days.
** CRFs will follow below SLAs1. If filed before 11AM, resolution will be within the day.
2. If filed after 11AM, resolution will be next day.
2. Resolution: Within 2 business days. |
 | P3 | GENERAL- Non-critical functionality is affected, with a minor impact on users
- A workaround is usually available
- Issue does not stop users from performing their tasks
- Pre-check file requests
HR & Payroll- Reset Password emails or other notifications not received by employees
- Investigation tickets
- New account creation
ReadyCash- No received loan from Netbank
- Account Activation or Configuration Error
- Due Date Issues
- Payments floating as &ldquo;Pending&rdquo; - Non Active User
- Loan Cancellation
- Movement of due dates/Waive of penalties requests
- No movement to Outstanding Balance
ReadyWage- Floating adjustments
API- Other non-access related queries on API Endpoints | Acknowledgement & Initial Advise on Work-around:- T1, T2, T3: Within 1 day.
- T4, T5, ST: Within 1 day. | After 4 hours if not resolved by CAs/PAs.
2. Resolution / Work-around: Within 3 business days.
2. Resolution: Quick-fix / Workaround: Within 3 business days
3. Long-term Fix: Within 1 Sprint |
 | P4 | GENERAL- General FAQs, answerable by KB articles
- Technical issues isolated to minimal number of users
- Minor bugs, or questions that have little to no impact on normal operations
- Not time sensitive (can undergo Sprint Process)
- UI Issues
- Workaround is readily available | Acknowledgement & Initial Advise on Work-around:- T1, T2, T3: Within 1 day.
- T4, T5, ST: Within 1 day. | After 1 business day if not resolved by CAs/PAs.
2. Resolution / Work-around: 5 business days.
2. Resolution: Quick-fix / Workaround: Within 5 business days
3. Long-term Fix: Within 2 Sprints |


# New Account Creation Process

---

The process of provisioning new accounts is a critical step in ensuring that our clients have a seamless and secure experience when interacting with our platform.

### For Sandbox, please file here.

### For Production, please follow steps below.
 | Steps | Notes | Doer | Remarks | 
 | --- | --- | --- | --- | 
 | 1. Requestor to log an Account Creation ticket to SE Board | ** Please put &ldquo;Account Creation -&rdquo; in SummaryInclude below details:1. POC / Admin Email:
2. Preferred URL:
3. Environment: (Prod or Sandbox)
4. Data: (Blank)
5. Payroll Company Code (make sure Address and Tin are saved)
** For API integration purposes:1. Has requested API Key? (Y/N)
2. HR API Credentials needed? Default &ldquo;Yes&rdquo; if Sandbox
3. Payroll API Credentials?

##  Revision History
 | Version | Changes | Updated By | Date | 
 | --- | --- | --- | --- | 
 | version 1.0 | File creation | @@user | 8/22/2024 | 
 | version 1.1 | Updated syncing and payroll details needed | @@user / @@user / @@user | 8/28/2024 | 
 | version 1.2 | Updated Summary field format for automation purposes | @@user / @@user | 10/03/2024 | 
 | version 1.3 | Updated steps to include additional item needed from DBA | @@user | 10/07/2024 | 
 | version 1.4 | Included Staging - to be supported til Q4 2024 | @@user | 10/08/2024 | 
 | version 1.5 | Updated notes for Masked/Unmasked DBs | @@user | 10/27/2024 | 
 | version 1.6 | Included notes on requestor type (Client or Partner) | @@user | 11/25/2024 | 
 | version 1.7 | Removed Staging Support. For Platform Ops moving forward | @@user | 1/15/2025 | 
 | version 2.0 | Simplified request process for Prod Test Accounts | @@user | 2025/10/28 | 


# Product Team: Handover Checklist

---

As our support team plays a crucial role in ensuring the seamless operation of new features and products delivered to our clients, it is imperative that we are fully prepared to maintain, troubleshoot, and enhance these features once they are live.
This handover checklist serves as a critical tool to guarantee that every aspect of the new feature is thoroughly documented, tested, and communicated.
Whenever a product is to go-live (EAP or rollout), kindly file a ticket here.
 | Hand-over Item | Description | Required? | 
 | --- | --- | --- | 
 | Summary / Feature Name | Format: [<ART>] <Feature Name>ex. [Fintech] ReadyWage | RequiredRed | 
 | Rollout Roadmap | Timelines we are seeing for the Go Live | RequiredRed | 
 | Product Documentation | Feature documentation / knowledge base article the team can refer to noting it&rsquo;s purpose and business value. | RequiredRed | 
 | Technical Documentations | For APIs, Swagger / API Documentation should be provided.For major changes, design diagrams would be helpful. | RequiredRed | 
 | Step-by-Step Guide | Technical step-by-step guide to enable the feature. | RequiredRed | 
 | Training Sessions / Knowledge Transfer | Training sessions with the development team to walk through the feature | RequiredRed | 
 | Automation Scripts / Tools | For features with complex settings, automation scripts / tools should be handed over as well. ** Maintenance could be owned by the support team pos... | RequiredRed | 
 | Release Notes | Link to release notes. | OptionalYellow | 
 | Support Scenarios / FAQs | List of common support scenarios and potential issues | OptionalYellow | 
 | Access Needed | What access do we need to maintain the feature?DB? (Y/N)
App VM? (Y/N)
App Service (name of app service)
App Insights (name of app insight)
Others: (LaunchDarkly, Azure Portal APIM, etc.) | RequiredRed |
 | SLA Agreements | <for discussion> | RequiredRed | 
 | Dry-run Needed? | For features with complex settings, a dry-run with the development team is highly advised. | OptionalYellow | 
 | Sandbox Activated | To ensure that Support&rsquo;s test site/s are activated with the feature, if feasible. | RequiredRed | 
 | Early Life Support (ELS) | Agreed period that the development team will provide heightened supportHypercare Duration:
Product Team POCs: | RequiredRed |
 | Post-Implementation Review | <For SE Lead to set as part of the review>1 month after implementation, there will be a review session to discuss any issues or feedbacks after the... | RequiredRed | 
 | Client Support Process Integration | CSM/CA/Implem Product Training Done? (Y/N)
Product Marketing*Please note here as well if there are special agreements done with CSMs/CAs that we need to take note of | RequiredRed |

##  Revision History
 | Version | Changes | Updated By | Date | 
 | --- | --- | --- | --- | 
 | version 1.0 | File creation | @@user | 8/23/2024 | 
 | version 1.1 | Added Automation Tools and Dry-run as a product feedback. | @@user | 9/4/2024 | 
 | version 1.2 | Added link to Jira Board for request tracking | @@user | 9/8/2024 | 
 | version 1.3 | Added Sandbox Activated | @@user | 10/27/2024 | 


# Client Call Guide

---

This guide provides essential details and guidelines for managing client calls&mdash;whether for a product discovery initiative, technical support, or issue resolution.
Important Notes:
- Please try to exhaust all other communication options before setting up a call, as our engineering POCs are managing critical priorities.

- To foster effective collaboration, ensure that everyone involved is aligned.

- Make sure the meeting has a clear agenda and defined duration.

Thank you for helping us make these interactions as smooth and effective as possible.
--
Client Meeting POC - CSM, PM, or other stakeholders organizing external client call
Guide:
- Client Meeting POC to set the preparation meeting at least a day before, for 30 minutes.

- Before the meeting, the Engineering Delivery POC and Client Meeting POC will fill out a quick template and guide for better context.

- After a call, make sure to document action items and send them via Google Chat group chat.

Meeting Date:
Client (who is the client, who is in the call):
List of Attendees (Name, Position):
Meeting Agenda: (Main intent of the meeting to align the team on the agenda and guide the discussions.)
Client Context: (A brief description of recent concerns, discussions, and expectations for the meeting.)
Supporting Documents and Data: (Documents or insights supporting the client context to help gear the discussions towards a productive outcome.
Client Call Flow: (As a group, decide the flow on who will start the call, what will be first aligned, etc.)
Other Notes: (Document other agreements, such as approaches for unexpected situations or alternative call directions.)
During the Meeting:
- Client Meeting POC will introduce the Sprout POCs to the client and vice versa.

- Client Meeting POC will go through the agenda and facilitate the meeting.

- Client Meeting POC will close the meeting by reiterating action items from both parties (if applicable).

> Note: The Client Meeting POC must manage time to avoid exceeding the allotted duration for the meeting.
After the Meeting:
- Client Meeting POC will send the minutes of meeting (MoM) and action items to the group chat.

- Client Meeting POC will monitor the progress of action items and update the client as needed.


# Managing Client Churn in Sprout

---

In the fast-evolving world of Software-as-a-Service (SaaS), client churn&mdash;where a client opts to discontinue their subscription&mdash;is an inevitable yet essential part of business operations.
This document will serve as a detailed reference for internal teams, ensuring that every aspect of the churn process, from the initial submission of a Client Request Form (CRF) to the official deactivation of the client's Sprout URL, is executed efficiently and consistently.
 | Steps | Notes | Doer | Remarks | 
 | --- | --- | --- | --- | 
 | 1. Submission of Change Request Form for deactivation with 30-day access. | This stage involves receiving the client's official intent to opt out, including their reasons for discontinuation, contract status, and any pendin... | CSM | Requirements:1. Max 2 admins to retain access for 30 days. | 
 | 1. Log a ticket to SE Board to process the account deactivation with 30-day admin access. |  | Experts | 1. Log a ticket to DE Board to execute churn scripts |  | SE | 1. [For SSO On] Execute Postman script to disable non-admin accounts in Keycloak |  | L3 | After 30-day admin access | 
 | 1. Submission of Change Request Form for full deactivation. |  | CSM | 1. Log a ticket to SE Board to process the deactivation account deactivation. |  | Experts | 1. Deactivate URL/s |  | L3 | 1. Deactivate client in DB |  | SE ##  Revision History
 | Version | Changes | Updated By | Date | 
 | --- | --- | --- | --- | 
 | version 1.0 | File creation | @@user | 11/18/2024 | 


# Sandbox Account Creation Process

---

This document serves as a comprehensive guide to the steps required for setting up new accounts in sandbox environments.
 | Steps | Notes | Doer | Remarks | 
 | --- | --- | --- | --- | 
 | 1. Requestor to log an Account Creation ticket on this form. | Details needed:1. Requestor: (Live Client, Prospect Client, Partner)
2. Sprout POC Email:
3. Client/Partner Admin Name:
4. Client/Partner Admin Email:
5. Client URL /  Company Name:
6. Data: (Blank Data, With Default Dummy Data, Masked Data)
7. HR API Credentials needed?
8. Payroll API Credentials needed?
9. Payroll Company Code: (please make sure Address and Tin are saved)
10. Request Notes:
11. Attachments | Sprout POC | Notes:1.
2. Masked data may not always be available due to various reasons, such as compatibility issues or storage limitations.
3. By default, masked data will have SSO turned off and will be HR-only. |
 | ** If Masked Data is Requested:1. SE to log a ticket to DBA Board | Include below details:1. Data:
2. DB Name to be set
3. Approval Screenshot | SE | DBA Scope:1. Masked: Copy Client DB, Masking Script |
 | 1. SE to log a ticket to DBA Board for API Credentials. | Include below details:1. Sandbox URL:
2. DB Name:
3. Recipients: @@user  and @@user | SE | 1. SE/L3 to process end-to-end account creation | Scope:- DB and Keycloak Setup
- Department and Location Syncing
- User Upload thru Postman Script / Upload File
- Payroll API if needed
** If Requestor = Partner- DeveloperName in Keycloak (output: Secret) | SE/L3 | ** If Requestor = Partner1.
2. Endpoints: | L3 | Sample Ticket: DE-13032d232e077-5728-37a8-9c94-f53e1d17bf28System Jira |

##   Automation Behavior:

### Upon Form Submission:
- Creates ST Ticket for account creation (main ticket)

- Creates DEV Ticket for expedited approval/creation of Dev Portal subscription, if HR API Credentials needed?
Linked as &ldquo;Relates&rdquo; to ST Ticket


###   Upon Form Edit:
- Edits both ST Ticket and DEV Ticket


##  Revision History
 | Version | Changes | Updated By | Date | 
 | --- | --- | --- | --- | 
 | version 1.0 | File creation | @@user | 12/04/2024 | 
 | version 1.1 | Added steps for ticket creation | @@user | 12/7/2024 | 
 | version 2.0 | Updated entry route from Jira to Google Form | @@user | 12/10/2024 | 
 | version 2.1 | Added Automation Notes | @@user | 12/14/2024 | 
 | version 3.0 | Created a new form to enable feedbacks | @@user | 7/28/2025 | 


# Ecosystem Dashboard, RBAC & NAV Provisioning Requirements

---


# Ecosystem Dashboard, RBAC & NAV Provisioning Requirements
This section outlines the prerequisites and steps needed to successfully provision Ecosystem Dashboard

## 1. Ecosystem Dashboard Provisioning Requirements
The following items must be provided depending on the environment:

### For Lower Environments
- Get requirements from Core Squads


### For Production
- Get requirements from DevOps


### Required Information
 | Item | Description | 
 | --- | --- | 
 | Full Sync | Ensure a full data synchronization is completed. | 
 | SSO On | Enable Single Sign-On integration. | 
 | HR Client ID & Secret | Credentials used to authenticate HR applications. | 
 | HR Client Name | Registered HR client/application name. | 
 | HR Domain | Client domain to be configured in Keycloak/SSO. | 
 | Keycloak Realm Name | Realm where the client will be configured. | 
 | Keycloak Instance Number | Specific Keycloak instance to update. | 
 | Admin Users | List of admin-level accounts requiring access. | 
For Lower Environment route ticket to Ecosystem Team
- Sample ticket request: SE-2560d232e077-5728-37a8-9c94-f53e1d17bf28System Jira

For Production route request to Support Team
Once these requirements are completed and the Ecosystem Dashboard is provisioned, the Ecosystem Team can proceed with NAV provisioning.

## 2. NAV Provisioning Flow
After Ecosystem Dashboard access is set up, the Ecosystem Team will handle:
- Provisioning of NAV

Documentation for reference:
- NAV https://sproutailabs.notion.site/PRD_Olympus-Navigation-2246aa26467c8030a4d2e170c95450d2


## 3. RBAC Template & Knowledge Transfer
To support RBAC provisioning, please refer to the recorded KT session:
RBAC Demo: https://drive.google.com/file/d/1VXVIJa-xCFrDIO_oAloNxjr8hW4Yn0O4/view
RBAC Template Upload KT
Recording: https://drive.google.com/file/d/1-GbzGJonToTxgu6Og3t3YTlvUbzxJrGx/view This video provides guidance on:
- RBAC template structure

- Upload procedures

- Common validation points

For RBAC provisioning, corresponding teams provision their own RBAC
- Provide the individuals to be granted access by he Ecosystem Teams

Documentations for reference:
- RBAC https://sproutailabs.notion.site/PRD_Platform-Role-Based-Access-Control-using-a-Flexible-Permissions-Engine-1936aa26467c80e1876aca340a37dce3?source=copy_link

- SOA https://sproutailabs.notion.site/PRD_Scope-of-Access-2226aa26467c80c8a0f4f32797de0654?source=copy_link


# Maintenance Blast Group Chat Documentation

---


## Purpose
The Maintenance Blast group chat serves as a real-time communication channel where the Delivery Manager posts critical updates on production release activities.

## Responsibilities
- Delivery Manager/ Agile Team: Posts all production release updates in the group.

- Support Team: Monitors updates and proactively communicates with clients if needed.


## Group Chat Etiquette
- Only authorized members (Delivery Manager and designated team leads) should post official updates.

- Use reactions (✅, ❓, ⚠️) to acknowledge updates and escalate concerns.

- Reply in threads for discussions related to a specific update to avoid clutter.

- Release activity should be posted before any release activity.

- Update the posted activity once it is done.


## Types of Updates Posted
The following updates must be shared in the group:
1. Scheduled Production Releases &ndash; Announcements for planned releases, including key details such as date, time, and impacted features.
An automated post which is scheduled every Thursday 9AM that lists all scheduled release

Unplanned Preventive Maintenance &ndash; Urgent fixes or updates necessary for system stability, with justifications and estimated duration.
Uplanned Post-Releases &ndash; Confirmation that a release has been successfully deployed, with any follow-up actions or issues encountered.


# Employee Sync Ownership Table

---

 | Environment |  | Maintenance/ Owner | Remarks | 
 | --- | --- | --- | --- | 
 | Lower | Employee Sync | ART/ Subteam- Depends on the impacted product | ECO: Mav & Iggy- HR to assist | 
 | Sandbox, Staging | 
 | Production | 


# SSO & Keycloak Ownership Table

---

 | Environment |  | Maintenance/ Owner | Remarks | 
 | --- | --- | --- | --- | 
 | Lower | SSO | ART/ Subteam | HR: Build Master
ECO: Tiff and Da |
 | Keycloak | 
 | Sandbox, Staging | SSO | DevOps | Keycloak | Production | SSO | L3/ SE | Keycloak Reference:
- https://docs.google.com/presentation/d/1PbL38f9xzSjZSDoxwYui8xsG6aDGTUpICWMSb3ZZnD0/edit?slide=id.g270051434ff_0_0#slide=id.g270051434ff_0_0

- Keycloak with Okta SAML Provider

- Migrating Sprout HR and Payroll to Single Sign-On Mode (SSO)

- Keycloak Dev guide


# Agile Automation Initiatives

---


### I. Below are the list of Aumation Initiatives from Agile.
 |  |  | Output Type | --- | --- | --- | --- | 
 | #1 | Agile Facilitator- The notifyNextWeekFacilitator function automatically sends weekly Agile Facilitator reminders via Google Chat. It ensures facili... | Automated Notification | #2 | Agile Metrics Automation Tool- The Agile Metrics Automation Tool automatically collects, processes, and shares key Agile performance metrics to hel... | Automated Report | #3 | Agile Operational Report: Patch Release Script- Automation Script automatically fetches patch release events from a Google Calendar and appends the...
- Engineering Dashboard: Patch Report for Operational Metric Script | Automated Report | #4 | Automated Release Notes and Checklist Creator- The current production release notes and checklist automation, hosted on Railway using an n8n workflow, streamlines the creation of release notes and duplication of checklists per ART. Users input fix versions and a release checklist name via a form, which triggers the workflow to duplicate template checklists (maintained by DMs) and generate simplified, business-friendly Jira summaries and solutions using OpenAI&mdash;formatted in valid JSON without technical jargon. Confluence: Engineering Guidebook Agile Bot | Automated Report | #5 | Engineering Guidebook Upload Checklist- This automation streamlines the process of exporting, uploading, and managing knowledge base documents (like the Sprout Engineering Guide Book) into the Sprout Concierge Chatbot via the SAIL platform. Confluence: Engineering Guidebook Agile Bot |  | Automated Report |
 | #6 | Release Activity Notification- Sends Automated Messages About Production Releases. This automation ensures clear communication and alignment about ... | Automated Notification | #7 | Metrics and L10 Highs and Lows Reminder- Metrics data and L10 Highs and Lows Reminder notification sending to Agile space | #8 | Product Team KPI Updates Checker- This automation sends notifications and creates a PDF export that is sent to the Agile space | #9 | Agile L10 Master To-Do reminder- Notification reminder for Agile team regarding pending L10 to-do items ### II. Scheduled Run
1. On Demand
Automated Release Notes and Checklist Creator

2.
Weekly / Daily Run
 |  | Mon | Tues | Wed | Thurs | Fri | 
 | --- | --- | --- | --- | --- | --- | 
 | #### Agile Facilitator Notification
- 4-5PM | #### HR Metric Reminder
- 8-9 AM | Metrics and L10 Highs and Lows Reminder- 4-5 PM | Agile L10 Master To-Do reminder- 10-11 AM | Product Team KPI Updates Checker- 4-5 PM | Engineering Guidebook Upload Checklist- 4-5 PM

# Agile Facilitator Reminder

---

This function, notifyNextWeekFacilitator, sends a notification to Google Chat, reminding the team of the Agile facilitators for the current week, the next week, and the following week.
App Script: https://script.google.com/d/1rLcmfhjPtueD3duQQ1401XueEZaMvQKWsTu7TinsbrEDg63sO3pxy_aq/edit?usp=sharing
Reference File:
https://docs.google.com/spreadsheets/d/1ip-gAfAHMExae0XfWECkJhO7VsdEcDGvreVBnNxwPXs/edit?usp=sharing

### Scheduled Weekly Trigger
The function runs automatically every Thursday at 3:00 PM.

### Function Purpose
Reminder Notification:
- Notifies the team of the current week's facilitator.

- Highlights the facilitator for the next week to ensure they are prepared.

- Lists facilitators for the next three weeks for transparency.

Automation:
- Integrates with Google Chat for seamless communication.

- Updates the team weekly with minimal manual intervention.

:info:atlassian-info#DEEBFFNote: If the facilitator is unavailable, they can arrange a swap with the next available facilitator.

### Parameters and Setup

#### Parameters:
- sheetName: Name of the sheet containing the facilitator data (default: "Monthly Facilitator").


#### Configuration:
- Spreadsheet ID: The script updates the document located here.

- Webhook URL: A global variable (webhookUrl) stores the Google Chat webhook URL for notifications.


#### Column Requirements:
The Monthly Facilitator sheet must have:
- Start Date: The Monday of the facilitation week.

- Facilitator: The name of the facilitator.


### Workflow
Access the Spreadsheet:
- Open the spreadsheet using the provided sheetId.

- Validate the existence of the Monthly Facilitator sheet.

Calculate Dates:
- Compute the current week's Monday.

- Compute the Mondays for the next and following weeks.

Extract Facilitator Data:
- Retrieve all rows of the Monthly Facilitator sheet.

- Map facilitators to the relevant weeks based on the calculated dates.

Compose Message:
- Create a formatted message listing facilitators for the current, next, and following weeks.

Send to Google Chat:
- Send the formatted message to Google Chat using the webhook URL.


### Error Handling
The function:
- Logs any errors using Logger.log.

- Stops execution and provides feedback if:
The sheet or required columns are missing.

- Facilitators for any of the weeks are not found.

- The Chat message fails to send.


### Example Notification Message

### Helper Functions Used

#### getMonday(date)
Returns the Monday of the week for a given date.

#### addDays(date, days)
Adds a specified number of days to a given date.

#### formatDate(date)
Formats a date as YYYY-MM-DD.


# Release Activity Notification

---

Production Release Activity Alignment:
- Responsible Parties: Ims and RTEs.

- Action: IMs and RTEs will send out the production release activity in the maintenance blast group chat.

- Purpose: To align with CAs (Customer Advocates) and CSMs (Customer Success Managers).

Weekly Automation:
- Every Wednesday:
An automated message will be sent to the Agile GC at 9 AM.

- Content: Details of the production release activity.

- Purpose: To validate and update the release details posted in the calendar if necessary.

Every Thursday:
- An automated message will be sent to the Maintenance Blast GC at 10 AM.

- Content: Information on the following week's release activity.

Automation Script:
- The automated message is scheduled using Apps Script and runs:
Every Wednesday at 9 AM & 5 PM (posted on the Agile GC).

- Every Thursday at 10 AM (posted in the Maintenance Blast GC).

Template for the Release Calendar:
- Below is the template to use for the release calendar

:note:atlassian-note#DEEBFFTime:
Downtime Duration:
Affected Clients:
Affected Products:
Summary: -  App Script Reference: https://script.google.com/d/1bVpgvWBnNYbjnPzpDeJpGYdepgZjNl8AV_IZp3k8FAh8t7OmF-uheMBF/edit?usp=sharing

App Script Documentation  ##  App Script Documentation

### Overview
This Google Apps Script is designed to automatically retrieve events from the "Production Activity Calendar" and send them to specific Google Chat groups.
The script is scheduled to run on Wednesdays and Thursdays each week, sending notifications to the respective Google Chat groups.

### Functionalities
1. listTestNextWeekEvents(): For testing mode, this function sends event data for a specific week (October 28, 2024 - November 1, 2024) to a Google Chat testing group.

2. listNextWeekEvents(): This function identifies the upcoming Monday and Friday of the next week and retrieves events for that time range, then sends them to the appropriate Google Chat groups based on the current day of the week.

3. runListNextWeekEvents(): Core function that handles the retrieval and sending of events based on the provided start and end dates.

4. formatEvents(): Formats event details (title, description, and date) into a readable format for the Google Chat message.

5. sendToGoogleChat(): Sends the formatted message to either the Agile or Maintenance Blast chat, appending a clickable documentation link to the message.

6. sendMessageWithLimit(): Handles large messages by splitting them into parts if they exceed Google Chat&rsquo;s message size limit (4090 characters).

7. getNextMonday(): Utility function to compute the date for the upcoming Monday.

8. sanitizeDescription(): Cleans up HTML tags in the event descriptions and converts them into a plain-text format suitable for Google Chat.

9. sendPayload(): Sends the HTTP POST request containing the payload (the message) to Google Chat.


### Key Parameters
- calendarId: The ID of the calendar used to retrieve events.

- now: Current date and time when the script is run.


### Google Chat Notification Logic
- On Wednesdays, the message is sent to the Agile Team's Google Chat group.

- On Thursdays, the message is sent to the Maintenance Blast group.

- On other days, it defaults to sending the message to the Agile Team's chat.


### Testing Mode
- The listTestNextWeekEvents() function can be called for internal testing.


### Google Chat API URLs
- Agile Team Chat (Production): https://chat.googleapis.com/v1/spaces/AAAA0UgX3wU/messages

- Maintenance Blast Chat (Production): https://chat.googleapis.com/v1/spaces/AAAA3qZ-2iw/messages

- Test Scipt Playground (Testing): https://chat.googleapis.com/v1/spaces/AAAAgaeiGYs/messages

- Test Space Chat (Testing): https://chat.googleapis.com/v1/spaces/AAAAKn5i0iE/messages


### Sample Message Format
The message sent to Google Chat is formatted as follows:
- First line: Bold notification (Hi Agile Team ! Please check and update accordingly.)

- Document link: Clickable link to the documentation.

- Event details: A list of events for the upcoming week, formatted with the date, title, and description.

Example message:
html### Error Handling
- The script uses try-catch blocks to log errors if sending messages to Google Chat fails.

This script helps streamline the communication process by automatically notifying the Agile Team and Maintenance about upcoming events, ensuring that no important activities are missed during the week.


# Agile Metrics Automation Tool

---

This document offers an overview of the Agile Metrics Automation Tool, outlining its various components and explaining how the tool functions.
Sample: https://docs.google.com/spreadsheets/d/1lRCS7d3r-Ar-x4P-_1zeKr-H6NqzLsX15561u__oyOg/edit?gid=312803201#gid=312803201

# Pre-requisites:
 | Item | Name | 
 | --- | --- | 
 | Application | Google Sheet | 
 | Data Connection | Jira Cloud for Sheets (Google Sheets Extension) | 
 | Data Source | JIRA | 
 | Logwork Automation | Jira Automation (Refer to Engineering Ticket Management  on how to set up this automation) | 
 | Team Event Calendar | Google Calendar (Refer to Google Calendar Invites Template Doc on the standard formatting) | 
 | Google Automation | App scriptScript ID: 1s1IQoFMKAtc-kV4AHyBKLRQEW3pkNse1KORzWj6LBh64FEc5P3nX9mRz | 

# How It Works:

## Connecting Google Sheet to Jira
1. Open a blank Google Sheet.

2. Navigate to Extensions > Add-ons > Get add-ons.

3. Search for 'JIRA Cloud for Sheets'.

4. Click Install.

5. Restart Google Sheets. The Jira Cloud for Sheets extension will now be available for use.


## Accessing Jira Project to Get Raw Data
1. Open the Jira Cloud for Sheets extension by navigating to Extensions > Jira Cloud for Sheets > Open&hellip;.

2. Click 'Get Issues from Jira' and select your preferred import type under the Issues tab.

:bulb:1f4a1💡#DEEBFFQuick Tip:
For more accurate data results, first create your Jira query directly in Jira Issues.
1. To customize the Jira fields to import, go to the Fields tab and click the Edit option.

 | Tab Name | Required Fields | 
 | --- | --- | 
 | Planned - <subteam> tab | KeyIssue TypeStory PointsAssigneeStatusSummaryCreatedUpdatedLabelsSprintKanban CycleFix versionsTicket Type | 
 | Done - <subteam> tab | KeyIssue TypeStory PointsAssigneeStatusSummaryCreatedUpdatedLabelsSprintKanban CycleFix versionsTicket TypeResolutionResolvedLog Work.started | 
1. To automate updates and avoid manual refreshes, go to the Schedule tab and click Edit.

2. Set the 'Scheduled data refresh' to hourly to automatically update Jira data every hour.

1. Repeat steps based on below list of raw data required and available subteams in the ART.

 | Tab Name | Purpose | Sample JQL | 
 | --- | --- | --- | 
 | Planned <subteam> | Get list of tickets assigned to the subteam regardless of status. Records available will help determine the list of planned tickets at the start of... | project in ("Sprout Payroll", "Engineering Anxiety Board") AND issuetype IN (Story, Task, Bug, Investigation) AND "Product Team[Dropdown]" = "[Payr... | 
 | Done <subteam> | Get list of tickets assigned to the subteam with Done status. Records available will help filter out the list of planned and unplanned tickets that... | project in ("Sprout Payroll", "Engineering Anxiety Board") AND issuetype IN (Story, Task, Bug, Investigation) AND status = Done AND "Product Team[D... | 

## Customizing Tool for Automated Metrics Computation

### Agile Weekly Summary Tab
1. Go to the Agile Weekly Summary tab.

2. In the Report Week column (cell A4), update the initial record to reflect the first Monday of your reporting period based on your needs.

3. For the remaining columns, review the existing formulas.


### Planned - <Subteam>, Done - <subteam> Tab
1. Go to the Planned - <subteam> or Done - <subteam> tab.

2. Open Jira extension for Google Sheets.

3. In the Issues tab, customize JQL for Jira records pulling by following instructions here.


### Sprint or Kanban Names Tab
1. Navigate to the Sprint or Kanban Names tab.

2. Open Extensions > App Script.

3. In the editor, go to Code.gs.

4. On line 40, replace &lsquo;Meliodas&rsquo; and &lsquo;Grand Cross&rsquo; with the names of your available subteams.

1. In the Agile Weekly Summary tab of the google sheet, update team names indicated in row 3 and 57.

1. Go back to the Google App Script.

2. Go to writeSprintDatesToSheetfunction in line 106.

3. In line 118, create another line and add an additional constant that will point to the specific row number of the additional subteam added in the Agile Weekly Summary tab.

1. In lines 123-132, insert an additional else if condition after line 128 to validate the newly created constant.

1. Save the changes done in the App script by clicking the Save project to Drive button.

2. Do a test run to validate script by clicking Run button.

3. Once script is already working as expected, go to Trigger page.

4. Click Add Trigger.

Configure trigger for the app script as below and click Save button.


# Agile Operational Report: Patch Release Script

---

Table of Contents:
12falsenonelisttrue##  Reference
-  https://docs.google.com/spreadsheets/d/1CW8O1aO57z6w2E2Hz_tbQROd2okvNtT3o3jrc5LylZ4/edit?usp=sharing

- App Script: https://script.google.com/d/1EQXLYGb9euT6TPO-Wn9VCm71N9S6bNi0AAHmUGZVbOweCjxx0jY_3LvY/edit?usp=sharing

- DataStudio: https://lookerstudio.google.com/u/0/reporting/58e1956f-a7b9-4c4c-a6c5-d7a0d040fff5/page/p_8b6jcm1aod?utm_source=google-datastudio&utm_medium=email&utm_campaign=scheduled-report


##  How to Use the Script
Set up Google Sheet:
- Create a Google Sheet with the following structure (columns A, B, and C):
Column A: Title

- Column B: Date

- Column C: Calendar ART

1. You can access the Google Sheet here.

Initialize Sheet:
- Run the initializeSheet() function once to create the column headers in your Google Sheet.

Fetch Data for Last Month and Current Month:
- Run the fetchPatchReleases() function. It will automatically get the relevant events from last month to the current month.

Fetch Data for Custom Date Range:
- To fetch data for a specific date range, call the fetchPatchReleasesInDateRange() function with the startDate and endDate in YYYY-MM-DD format:

```
fetchPatchReleasesInDateRange('2024-12-01', '2024-12-31');
```
Copy code
fetchPatchReleasesInDateRange('2024-12-01', '2024-12-31');
Append Data:
- The script will append the filtered events to the Google Sheet, adding the Title, Date, and Team extracted from the event title.


##  Key Features
- Automatic Header Setup: Ensures headers are only added once.

- Date Range Filtering: Fetches events for last month, current month, or any custom date range.

- Data Cleaning: The team name is cleaned by removing special characters from the event title.

- Appending Data: New data is appended to the Google Sheet without overwriting existing rows.


##  Detailed Documentation: Fetch and Append Calendar Data to Google Sheets
This script is designed to extract calendar events from a Google Calendar (specifically a calendar ID) within a specific date range (last month and current month), filter out events that contain the word "Patch" in the title, clean the extracted data (removing special characters from the team name), and then append the data into a Google Sheet.
The script provides several functionalities:
1. Initialize the Sheet with headers.

2. Fetch Patch Releases for last and current months.

3. Fetch Patch Releases in a Custom Date Range.


### Google Sheet:
- Link: Google Sheet - Patch Releases

- Target Sheet Name: calPatchReleases

- Columns:
Column A: Title (Event Title)

- Column B: Date (Event Start Date)

- Column C: Team (Team Name extracted from Event Title)


### Script Functions:

#### 1. initializeSheet()
- Purpose: Initializes the Google Sheet by adding column headers in row 1 if they don't already exist.

- Columns Added:
Column A: Title

- Column B: Date

- Column C: Calendar ART


#### 2. fetchPatchReleases()
- Purpose: Fetches events from last month to the current month, filters out events with "Patch" in the title, and appends the relevant data to the sheet.

- Date Range: Last month to current month.

- Data Filtered: Only events containing "Patch" in the title.

- Append: New rows will be added to the sheet without overwriting existing data.

js event.getTitle().includes("Patch"));

const sheet = SpreadsheetApp.openById(spreadsheetId).getSheetByName(sheetName);
if (!sheet) {
Logger.log(`Sheet with name "${sheetName}" not found.`);
return;
}

filteredEvents.forEach(event => {
const title = event.getTitle();
const date = event.getStartTime();
const team = title.split(" ")[0].replace(/[^a-zA-Z\s]/g, ''); // Clean the team name by removing special characters

sheet.appendRow([title, date, team]);
});

Logger.log(`Added ${filteredEvents.length} events to the sheet.`);
}
]]>#### 3. fetchPatchReleasesInDateRange(startDate, endDate)
- Purpose: Fetches events within a custom date range, filters out events with "Patch" in the title, and appends them to the sheet.

- Parameters:
startDate (string): The start date of the range in the format YYYY-MM-DD.

- endDate (string): The end date of the range in the format YYYY-MM-DD.

event.getTitle().includes("Patch"));

const sheet = SpreadsheetApp.openById(spreadsheetId).getSheetByName(sheetName);
if (!sheet) {
Logger.log(`Sheet with name "${sheetName}" not found.`);
return;
}

filteredEvents.forEach(event => {
const title = event.getTitle();
const date = event.getStartTime();
const team = title.split(" ")[0].replace(/[^a-zA-Z\s]/g, ''); // Clean the team name by removing special characters

sheet.appendRow([title, date, team]);
});

Logger.log(`Added ${filteredEvents.length} events to the sheet.`);
}
]]>


# Engineering Dashboard: Patch Report for Operational Metric Script

---


## Overview
This script extracts patch release information from a specified Google Calendar and populates a Google Sheet.
Calendar Pre-Requisite: Patch Release calendars must follow this naming format: "[ART/Team] Patch Release: [Optional Release Details]" Examples include "PR Celestial Patch Release: Fix in PHIC Field" or "HR Patch Release: Update Access Level."
Scheduled Run: Daily every 2 hours

## Reference Document
- Sheet: https://docs.google.com/spreadsheets/d/1CW8O1aO57z6w2E2Hz_tbQROd2okvNtT3o3jrc5LylZ4/edit?usp=sharing

- DataStudio: Engineering Dashboard: Operational Metrics

- AppScript: Agile Operational - Get Patch Release


## Script Details

### Constants
- CALENDAR_ID: The ID of the Google Calendar to fetch events from.

- SPREADSHEET_ID: The ID of the Google Sheet to populate.

- SHEET_NAME: The name of the sheet within the Google Sheet to populate.


### Functions

#### getOrInitializeSheet()
- Purpose: Fetches or initializes the Google Sheet.

- Returns: The initialized sheet.


#### setFormula()
- Purpose: Sets formulas in the designated columns if not already present.


#### getCalendar()
- Purpose: Fetches the calendar by ID.

- Returns: The calendar object or null if not found.


#### getLastMonday()
- Purpose: Calculates the last Monday.

- Returns: A Date object representing the last Monday.


#### getEndOfWeek()
- Purpose: Calculates the end of the current week.

- Returns: A Date object representing the end of the current week.


#### addEventsToSheet(sheet, events)
- Purpose: Adds events to the sheet, ensuring no duplicates.

- Parameters:
sheet: The Google Sheet to populate.

- events: An array of Google Calendar events to add.


#### fetchEventsInRange(startDate, endDate)
- Purpose: Fetches events in a specific date range.

- Parameters:
startDate: The start date of the range.

- endDate: The end date of the range.


#### fetchPatchReleases()
- Purpose: Fetches patch releases from last month to the current month.


#### fetchPatchReleasesInDateRange(startDate, endDate)
- Purpose: Fetches patch releases within a custom date range.

- Parameters:
startDate: The start date of the range.

- endDate: The end date of the range.


#### fetchPatchReleasesForLastWeekToCurrent()
- Purpose: Fetches patch releases from last week (Monday) to the end of the current week (Sunday).


# Engineering Guidebook Agile Bot

---

The Agile Bot offers real time answers to questions about Agile Product-Engineering processes.

## Sprout AI Labs - Bot Builder
Follow these steps to extract the knowledgebase and upload the Sprout Engineering Guide Book to Sprout AI Labs - Bot Builder - Agile Bot.
Extraction of knowledgebase: Sprout Engineering Guide Book
- Via Agile Team Confluence

- Go to Space settings > General > Export space

- Choose PDF radio button, then click Next

- Choose Select what to export radio button

- Tick checkboxes for Sprout Engineering Guide Book, then click Export

- Wait for the PDF Export, then click Download PDF

Saving document on repo: https://drive.google.com/drive/folders/1xrSVUKlBf8L7rPKTdeD1J0IM93gW11M_?usp=sharing
- Rename the download file to Sprout Engineering Guide Book v?

- Indicate the proper version count

- Upload the file on GDrive

Updating of bot: https://ai.sprout.ph/
- Log in via SAIL Bot Builder

- On the left side toolbar, select Sprout Internal on the dropdown

- Click the Edit button for Agile Bot

- Select the KNOWLEDGE tab

- Click the Add Knowledge + button

- Select File from the options

- Drag the file to the upload box, the click Train Bot

- Wait for the Bot to finish training, then click X to Delete old knowledgebase version

Testing of bot: Sprout Concierge
- Bot is available on mobile app, web, direct chat link

- Log in via Sprout Concierge

- Choose Agile Bot on the bottom left dropdown

- Check if Bot answers questions from the updated knowledgebase

Chatbot KB Best Practices guide: https://docs.google.com/document/d/1WHlFc5chGYyttPdPwjB95xr6q2X5-EvutO9L1JNfirk/edit#heading=h.wdno2v2huo3r


# Production Support Ticket Management

---

This document outlines the standard process for managing production support tickets within the Engineering Anxiety Jira Board.

## 1. Investigation Tickets

### Overview
All support tickets that require development investigation must follow the defined process below to ensure accountability and traceability.

### Process Details
- All support tickets requiring developer investigation must be filed under Task or Investigation type in the Engineering Anxiety Jira Board.

- Upon ticket creation, the support ticket will be assigned by default to the Delivery Manager, depending on the applicable team/squad affected.

- The Delivery Manager will be primarily responsible for triaging the ticket to the appropriate developer.

- The ticket assignee must be updated to reflect the developer&rsquo;s name (refer to Ticket Management Doc for detailed guidance).

- The cycle time of the support ticket will start as soon as the ticket is assigned to a specific developer.


### Completion Criteria
A support ticket may be tagged as Done once all the following criteria are met:
1. Identified Root Cause

Developer Recommendation:
- Code Fix &ndash; if determined as a bug

- Code Enhancement &ndash; if determined as working as designed but should be enhanced to cover related issue scenarios

2. Possible Workaround to advise to the client


### Prioritization
- P1 and P2 tickets, especially those reported from Hyper Care clients, must be prioritized urgently.

- Support tickets blocking payroll processing and impacting multiple clients must also be addressed with high urgency.


## 2. Bugs or Enhancements

### Overview
Support tickets confirmed as actual bugs or requiring enhancements must be properly transitioned to their respective Jira issue types to ensure alignment with product backlog management.

### Process Details
- Investigated support tickets confirmed as actual bugs or enhancements must be cloned to their Bug or Story counterpart in the Jira project of the applicable team/squad.

- Upon ticket creation, the default assignee must be the Delivery Manager.

- The Delivery Manager will be primarily responsible for coordinating with and reminding Product Managers, especially for urgent fixes or enhancements.

- During team planning sessions (e.g., PI Planning, Refinement, Sprint Planning, etc.), highly urgent fixes or enhancement support tickets must be included in team priority discussions.


## Ticket Assignment
In line with the processes outlined above for handling investigation and bug fix support tickets, the diagram below provides a reference for how each ticket should be managed.
 | Core Tribe Squad | Default Assignee | PM | Squad Scope | 
 | --- | --- | --- | --- | 
 | Workforce Management | @@user | Glenda Sevilla | The Workforce Management Tribe owns Sprout&rsquo;s time, attendance, and scheduling engine. It ensures compliant, accurate, and reliable workforce ... | 
 | Employee Lifecycle | @@user | Denise Bogarin | The Employee Lifecycle & Identity Tribe owns the foundational layer of the HR platform: employee records, status transitions, access management, an... | 
 | Employee and Manager Experience | @@user | Diego Ca&ntilde;ezo | The Employee & Manager Experience Tribe serves as the primary experience layer for Sprout HR&rsquo;s platform. While domain-specific tribes handle ... | 
 | Payroll and Benefits Admin | @@user | Chloe Santiago | The Payroll & Benefits Admin Tribe owns Sprout&rsquo;s payroll computation, disbursement, benefits administration, and compliance engine | 
 | Timekeeping and Integrations experience | TBD | TBD | TBD | 
 | People Intelligence | Johanna Brillantes | Johanna Brillantes | The People Intelligence Tribe serves as Sprout&rsquo;s decision-enablement engine. It leverages aggregated data from the Employee Lifecycle Tribe a... | 

## Other Important Reminders
- Delivery Managers are responsible for ensuring timely updates of support tickets, especially those tagged as urgent, to other support teams (e.g., Customer Advocates, Support Engineers).

- Release dates of urgent fixes must be communicated and coordinated in advance with all relevant teams.

- Support ticket management is one of the metrics monitored in the team/squad Product Team KPI.


# Team Structure

---

 | Role | Responsibilities | 
 | --- | --- | 
 | Release Train Engineer | Primarily responsible for facilitating the Agile Release Train (ART) processes and execution. This includes coordinating and supporting teams, ensu... | 
 | Product Management | Tasked with defining the vision and roadmap for a product, prioritizing features, and ensuring alignment with business goals. They collaborate clos... | 
 | Iteration Manager | Responsible for facilitating the Agile Iteration processes within the Agile Release Train (ART). They help ensure that teams adhere to Agile princi... | 
 | Product Owner | Responsible for defining and prioritizing the features of a product or service, ensuring they align with the overall vision and objectives. They re... | 
 | Architect | Plays a crucial role in defining and guiding the technical direction of the Agile Release Train (ART). Their responsibilities include envisioning a... | 
 | Back-End Developer | Specializes in creating and maintaining the server-side logic and databases of a software application. They focus on implementing the functionality... | 
 | Front-End Developer | Focuses on building the user interface and experience of a software application. They work with technologies like HTML, CSS, and JavaScript to crea... | 
 | Mobile Developer | Specializes in creating applications for mobile devices such as smartphones and tablets. They typically work with specific programming languages an... | 
 | Quality Analyst | Responsible for ensuring the quality and reliability of software applications. They work closely with development teams to understand project requi... | 
 | Software Development Engineer in Test | A specialized role that combines software development and testing expertise. They primarily focus on creating and maintaining automated test framew... | 
 | UI/UX Designer | Focuses on creating intuitive and visually appealing user interfaces (UI) and seamless user experiences (UX) for software applications. They work c... | 


# Choosing an Agile Framework

---

 | Factor | Scrum | Kanban | Lean Software Development | Extreme Programming (XP) | Crystal | DSDM | FDD | SAFe | 
 | --- | --- | --- | --- | --- | --- | --- | --- | --- | 
 | Team Size | Small to medium | Any size | Any size | Small to medium | Small to medium | Small to large | Small to medium | Medium to large | 
 | Project Complexity | Medium to high | Any complexity | Medium to high | Medium to high | Any complexity | Medium to high | Medium | High | 
 | Iteration Length | 2-4 weeks (sprints) | Continuous flow | Varies | 1-2 weeks | Varies | Fixed phases | 2 weeks | 8-12 weeks (Program Increment) | 
 | Flexibility | Medium | High | High | Medium | High | Medium | Medium | Low | 
 | Customer Involvement | High | Medium | High | Very high | Medium | High | Medium | High | 
 | Role Definition | Well-defined (PO, SM, Team) | Flexible | Flexible | Well-defined (XP roles) | Varies by method | Well-defined | Well-defined | Well-defined | 
 | Best for | Incremental delivery | Continuous delivery | Efficiency and waste reduction | High-quality code and technical excellence | Tailored to project size and criticality | Full project lifecycle management | Client-valued feature delivery | Scaling Agile across the enterprise | 
 | Core Practices | Sprints, Backlogs, Daily Stand-ups | Visual boards, WIP limits | Value stream mapping, waste elimination | TDD, Pair Programming, CI | Frequent delivery, reflective improvement | Business focus, time-boxed phases | Feature-driven development process | Agile Release Train, PI Planning | 
 | Documentation | Moderate (just enough) | Minimal (visual) | Minimal | Minimal | Varies | Moderate | Moderate | Moderate | 
 | Adaptability | Medium | High | High | Medium | High | Medium | Medium | Low | 
 | Continuous Improvement | Retrospectives | Continuous | Continuous | Continuous | Reflective improvement | Continuous | Continuous | Built-in (Inspect & Adapt sessions) | 
 | Risk Management | Iterative feedback | Visual management | Continuous improvement | Early testing | Varies | Proactive risk assessment | Incremental delivery | Built-in at every level | 
 | Learning Curve | Moderate | Low | Moderate | High | Low | Moderate | Moderate | High | 


# Kanban Events

---

These Kanban events help teams maintain flow, improve collaboration, and continuously enhance their processes.
 | Kanban Event | Purpose | Frequency | 
 | --- | --- | --- | 
 | Daily Stand-up (DSU) | Synchronize team's work, discuss progress, and identify any impediments | Daily | 
 | Replenishment Meeting | Review and prioritize new work items to add to the Kanban board | Regularly scheduled | 
 | Regular Review Meeting | Evaluate workflow, identify bottlenecks, and discuss process improvements | Periodically | 
 | Retrospective | Reflect on team performance and process, and identify areas for improvement | Periodically or as needed | 


# Available Tools or Trackers

---

 | Name | Purpose | Sample Usage | 
 | --- | --- | --- | 
 | JIRA | Project management and issue tracking software used to plan, track, and manage software development projects, tasks, and issues. | Jira project for Team: https://sprouthq.atlassian.net/jira/software/c/projects/SP/boards/230/ Jira project for Support: https://sprouthq.atlassian.... | 
 | Confluence | Collaboration and documentation tool that allows teams to create, share, and collaborate on documents, meeting notes, project plans, and more. | https://sprouthq.atlassian.net/wiki/spaces/SP | 
 | Call Tree | Records the names of resources designated for support during holidays to address production issues promptly. | https://docs.google.com/spreadsheets/d/1o5pNmkl71dILPTo1dW--EKvJcBzvkMuzOc6GQRh-vQ4/edit#gid=0 | 
 | CTO Ledger | Tracks the adjustments of each resource's schedule due to approved out-of-office hours activities. | https://docs.google.com/spreadsheets/d/1uIbpdLG6UssqZlyoDMDv0FJRLQAWSEVDDZyksiZ7q8M/edit#gid=225674396 | 
 | Sprint Schedule | Outlines the scheduled team events for the entire year. | https://docs.google.com/spreadsheets/d/1CB7v4KyKs3d2_NgVS060-m3fTMMwDlSEU6PfdBjpz_s/edit#gid=532694524 | 
 | PI Planning Document | Serves as a record during PI Planning, capturing the objectives, dependencies, and risks of each team. | https://docs.google.com/spreadsheets/d/123dMisJEa8RFQ7LiRihTxwI0yVSoDzAm6R9gEyB-QHk/edit#gid=1731213957 | 
 | Agile Metrics | Monitors the weekly Agile metrics for each team to ensure alignment and enhance transparency. This aids the Iteration Manager in overseeing their t... | https://docs.google.com/spreadsheets/d/1IFz7DHUAPOaTeW-uy7Mwg9OCzXpVaVxiqknHpAo1qYo/edit#gid=0 | 
 | Agile L10 | A document utilized during the weekly alignment meeting of Agile team to record and monitor various agendas, including the following:- team highlig...
- action items from previous meetings
- discussion topics
- quarterly rocks | https://docs.google.com/spreadsheets/d/1i-5zVqNTz-29nJmuwmyF52EfBHexFbT5g56Qz-DzJho/edit#gid=486987046 |
 | Engineering Directory (Google Drive) | Encompasses multiple Google Drive folders containing various documents managed by different departments within the engineering division including t... | https://drive.google.com/drive/folders/0B4vE7cc9a-gHWlRBT1EwN0x4S0U?resourcekey=0-Eyj-7es4fhMw3J__eLcahg | 
 | Looker Studio | Business intelligence and data analytics platform that allows users to explore, analyze, and visualize data from multiple sources to make informed ... | Reports Tracker | 
 | Google Chat | Instant messaging and collaboration tool that allows teams to communicate in real-time through text, voice, and video chats, as well as share files... | Google Mail | Email service that enables teams to send, receive, and manage emails, as well as organize conversations, schedule meetings, and collaborate with co... | Google Meet | Video conferencing and online meeting platform that allows teams to hold virtual meetings, presentations, and workshops, as well as collaborate on ... | Miro | Online collaborative whiteboarding platform that enables teams to brainstorm, plan, and visualize ideas, workflows, and processes in real-time. | https://miro.com/app/board/uXjVNuI6Xu4=/ | 
 | Azure DevOps | Integrated set of development tools used for planning, tracking, building, testing, and deploying software applications, facilitating collaboration...

# Engineering Internal Service Group (ISG)

---


### ISG Team Charter
Team Name: Internal Service Group (ISG)
Date Established: January 2025#### Vision
To empower the company with seamless technology integration and enhanced workflows by bridging gaps through micro tools, automations, and data unification.

#### Mission
The ISG drives efficiency, collaboration, and innovation by addressing critical process gaps that cannot be prioritized within existing team backlogs.

### Objectives
1. Identify Technology Gaps: Proactively analyze pain points and inefficiencies in existing processes across departments.

2. Deliver Practical Solutions: Build micro tools, develop automations, and unify data to address identified gaps.

3. Foster Collaboration: Promote interdepartmental cooperation by engaging volunteers with diverse expertise.

4. Empower Teams: Equip teams with technology-driven solutions to enable them to focus on core priorities.


### Team Composition
- Leadership:
Team Leads: Engineering Managers and Architects will lead initiatives, providing technical direction and ensuring alignment with company objectives.

- Executive Sponsor: CTO to provide strategic oversight.

Core Members:
- Volunteer-based participation from across departments.

- Members are selected for their technical expertise, domain knowledge, or enthusiasm to drive innovative solutions.

Advisors/Reviewers: SMEs (Subject Matter Experts) from relevant domains for guidance and quality assurance.

### Roles and Responsibilities
Team Leads:
- Oversee the planning, development, and deployment of solutions.

- Act as a point of escalation and guidance for team members.

- Report progress to leadership and stakeholders.

Volunteers:
- Contribute skills and time to the creation of tools, automations, or integrations.

- Share feedback from their respective departments for a holistic approach to solving gaps.

- Commit to deliverables within defined timeframes.

Executive Sponsor:
- Approve scope, ensure resource availability, and resolve escalated roadblocks.

Advisors/Reviewers:
- Provide domain-specific expertise.

- Validate the feasibility and effectiveness of proposed solutions.


### Mechanics and Processes
Team Formation and Onboarding:
- Quarterly open calls for volunteers.

- Orientation to align on goals, processes, and expectations.

Idea Collection and Prioritization:
- Regularly gather input from teams via surveys, workshops, or suggestion channels.

- Use scoring criteria to evaluate and prioritize ideas (e.g., ROI, feasibility, impact).

Development Cycle:
- Follow Agile principles with two-week sprints.

- Define deliverables in terms of MVPs (Minimum Viable Products) for rapid feedback loops.

Review and Deployment:
- Conduct peer reviews and validations with SMEs.

- Deploy tools or automations in controlled environments.

Feedback and Continuous Improvement:
- Post-deployment reviews to assess impact.

- Iterate on solutions based on user feedback.


### Initial Team Kickoff
Timeline:
- Week 1: Announcement and recruitment of volunteers.

- Week 2: Onboarding session for team members.

- Week 3-4: Idea collection, initial prioritization, and first sprint planning.

First Deliverables:
- Define and document priority gaps to address.

- Deliver a small MVP, such as a simple workflow automation or data visualization, within the first month.


### Success Metrics
- Number of successful solutions deployed.

- Time saved in processes or workflows addressed by ISG tools.

- Volunteer engagement and satisfaction.

- Feedback from departments using ISG outputs.


# Engineering Quarterly Reward

---

Quarterly gamified rewards and recognition make performance measurement more fun, engaging, and competitive by breaking large goals into manageable tasks, keeping employees motivated throughout the quarter.
Table of Content:
11falsedefaultlisttrue#  Engineering Reward Gamification Goal
The goal of gamification in a workplace setting is to enhance engagement, motivation, and performance by applying game design elements to non-game contexts.

### 1. Aligning Individual and Team Efforts with Organizational Goals
- Purpose: Ensure that daily tasks and long-term objectives contribute directly to the company&rsquo;s KPIs and strategic priorities.

- Example: Assigning points and rewards for achieving specific product KPIs like reduced defect rates or increased velocity.


### 2. Driving Motivation and Engagement
- Purpose: Use intrinsic and extrinsic rewards to sustain interest, inspire creativity, and foster a sense of achievement.

- Example: Providing badges for hosting brown bags or delivering high-value features to encourage participation and learning.


### 3. Promoting Collaboration and Teamwork
- Purpose: Encourage cross-functional collaboration and recognize group achievements to build a cohesive and supportive work culture.

- Example: Team-based challenges like &ldquo;Most Valuable Team&rdquo; for the highest combined contribution to sprint goals.


### 4. Enhancing Productivity and Performance
- Purpose: Create a system that incentivizes meeting deadlines, improving quality, and exceeding performance benchmarks.

- Example: Leaderboards showcasing top performers in various categories like bug detection, sprint planning, or feature delivery.


### 5. Encouraging Continuous Learning and Development
- Purpose: Foster a growth mindset by rewarding knowledge sharing, upskilling, and innovation.

- Example: Quests like &ldquo;Most Frequent Hosts of Brown Bags&rdquo; or &ldquo;Pro Gamer Event&rdquo; for problem-solving and creative thinking.


### 6. Building a Positive and Inclusive Work Culture
- Purpose: Use gamification to create a sense of community and belonging, making work enjoyable and rewarding for diverse teams.

- Example: Seasonal awards like "Holiday Cheer Champion" or &ldquo;High Morale Heroes&rdquo; to celebrate team spirit and inclusivity.


### 7. Increasing Transparency and Fairness
- Purpose: Provide clear, measurable criteria for success that employees can track and understand, ensuring recognition is perceived as fair.

- Example: Normalize scores by team size or task complexity and use automated tools to track performance.


### 8. Reinforcing Healthy Competition
- Purpose: Inspire friendly competition that drives performance without creating undue stress or rivalry.

- Example: Role-based leaderboards (e.g., Developer Leaderboard) or team rankings for challenges.


### 9. Boosting Retention and Satisfaction
- Purpose: Make the workplace more engaging and rewarding to reduce turnover and foster long-term employee satisfaction.

- Example: Gamified rewards such as exclusive privileges, skill-building opportunities, or social recognition.

By gamifying workplace activities, the ultimate goal is to create a productive, collaborative, and enjoyable environment where employees are motivated to perform their best while contributing to shared success.

#  Engineering Reward Mechanics

#### 1. Points System
- Point System is standardized across all ARTs and Teams


#### 2. Badges and Achievements
- Each achievement will earn the individual or team badges every end of quarter
examples:
Leaderboards for "Top Performer in Code Quality" or "Feature Delivery Champion."

- Badges: "Bug-Free Code Master" for fewer than 5 bugs over 3 sprints.


#### 3. Leaderboards
- Individual Role-Specific Leaderboards:
Rank individuals by points within their roles.

- Normalize scores for fairness (e.g., weight achievements by story points or sprint complexity).

Team Leaderboards:
- Rankings based on cumulative team points for collaboration, quality, and sprint success.

Automated Monitoring
- Leaderboard and randking is automatically computed and can be monitored thru automation tools such as Jira, Confluence, DataStudio and others.


#### 4. Challenges and Quests
- Challenges and quests is based on KPI and seasonal quests/achievements can be given.


#### 5. Monitor and Iterate
- Analyze the impact of gamification on performance and morale thru survey.

- Ensure the system remains transparent and does not encourage unhealthy competition.

- Adjust scoring rules periodically to reflect organizational priorities and maintain fairness.
All of this will be assessed through the Engineering Award Survey.


#  Engineering Awards

### I. Team Awards

#### 1. Engineering Delivery Powerhouse
- Criteria:
Highest cumulative points contributions (can be measure thru Velocity and lowest cycle time)

- Highest delivery aligned with business KPIs.

- Highest covered OKRs of Product Engineering (from PMs and Engineering leads)
https://docs.google.com/spreadsheets/d/1h4rG8g1Ae7sqxl101Yz6ukUAKpDfGULVMdU4Qy36Tcg/edit?usp=sharing

Award:
- "----" trophy/badge/certificate

- Major Cash Prize

Ranking Point for each Criteria:
- 1st Place: 50 pts

- 2nd Place: 30 pts

- 3rd Place: 10 pts


#### 2. Defect Slayers Team
- Criteria:
Lowest number of Defects.

- Highest number of defect closure rate.

Award:
- "Defect Slayers" badge/certificate

- Minor Cash Prize?

Ranking Point for each Criteria:
- 1st Place: 50 pts

- 2nd Place: 30 pts

- 3rd Place: 10 pts


#### 3. Synergy Masters
- Criteria:
Team demonstrating exemplary cross-role collaboration (measured by ticket tagged by dependency ticket&rsquo;s story point done- Dependency board).

- Achieving PI Objective with balanced contribution across roles.

Award:
- "Synergy Masters" badge/certificate

- Minor Cash Prize?

Ranking Point for each Criteria:
- 1st Place: 50 pts

- 2nd Place: 30 pts

- 3rd Place: 10 pts


#### 4. Pioneers of Progress Per ART (for Phase 2)
- Mechanics: (Team Rock)
Team will nominate for each ART and one initiative will be nominated to be defended against other ARTs.
Critiria for Judging: Impact (Baseline to Target/New Implem)
OKRS Affected (50%)

- AI Utilization (20%)

- Engineering Wide Implementation Impact (15%)

- Presentation & Clarity (15%)

Criteria:
- Change Management Framework, (Baseline to New Implementation) that will be deliberated by Judges

Award:
- &ldquo;&ldquo; Certificate

- Minor Cash Prize?


#### II. Role-Specific Awards
Developers: Code Champion
- Criteria:
Features delivered on time.

- Code quality (e.g., low defects density).

Award:
- Code Champion Certificate

- Minor Cash Prize?

Ranking Point for each Criteria:
- 1st Place: 50 pts

- 2nd Place: 30 pts

- 3rd Place: 10 pts

QAs: Bug Hunters
- Criteria:
Bugs identified and severity score.

- Test cycle completion rate.

- Number of valid defects

Award:
- Bug Hunter Certificate

- Minor Cash Prize?

Ranking Point for each Criteria:
- 1st Place: 50 pts

- 2nd Place: 30 pts

- 3rd Place: 10 pts

Delivery Manager: Sprint Maestro
- Critiria:
Sprint goal achievement rate (Highest Planned Sprint Completion (%)).

- Highest DORA.

- Highest Team KPI.

- Highest PI Objectives Completion Rate

Award:
- Sprint Maestro Certificate

- Minor Cash Prize?

Ranking Point for each Criteria:
- 1st Place: 50 pts

- 2nd Place: 30 pts

- 3rd Place: 10 pts

Product Owners: Ace Product Pilot
- Critiria:
Backlog prioritization accuracy (e.g., alignment with business value based on KPI&rsquo;s Kickbacks).

- Ticket Readiness (Creation of Tickets - Thru IM Rating). - taken from comments and calendar

- Team Availability (Prompt Response to concerns of team - Thru Team Rating) - Thru ticket comments

Award:
- Ace Product Pilot Certificate

- Minor Cash Prize?

Ranking Point for each Criteria:
- 1st Place: 50 pts

- 2nd Place: 30 pts

- 3rd Place: 10 pts

Developer: EAB Heroes (per ART)
- Critiria:
Highest EAB closure rate per ART

Award:
- Code Champion Certificate

- Minor Cash Prize?

Ranking Point for each Criteria:
- 1st Place: 50 pts

- 2nd Place: 30 pts

- 3rd Place: 10 pts

III. Special Recognition

#### 1. Knowledge-Sharing Challenges
- Most Frequent Hosts of Brown Bags: Knowledge Guru
Recognize individuals or teams hosting knowledge-sharing sessions, workshops, or tech talks.

- Award:
"Knowledge Guru" badge/certificate

- Post in Recognition Board

Highest Attendee of Brown Bags:
- Track attendance at educational sessions, encouraging continuous learning.

- Award:
"Eager Learner" badge/certifications

- Post in Recognition Board


#### 2. Engineering Kudos Board:
- Special Mention on the people recognized by individuals/team
Award:
Special Mention of post in GC.

- Post in Recognition Board

- https://forms.gle/PDcLafNp4wvbCrs16


#  File Prerequisites
-  Agile Metrics

-  DORA Metrics

- EAB Metrics

-  Engineering Product KPI

-  Dev Velocity Report

-  QA Defect Rate Report (Need to update for checking with Kharen)

- Dependency Report/Dashboard

- Engineering Quarterly Perfomance Survey (for award criteria)

-  Engineering Brownbag Survey (TODO to check with GK)

- Engineering Award Process Survey (for process improvement)

- Engineering Award Automation (for criteria computation & Notification) Phase 2

- Engineering Kudos Board

- Engineering Leader Board? (low prio Phase 3)

- Certificates & Badges


#  Timeline
- Finalize all prerequisite by end of Sprint 1 and agreement of Agile by January 24 (Firday)

- Simulate computation by Sprint 2
Scoresheet reference

Cascade to teams by start of Sprint 2 by February 3 (Monday)
Schedule Presentation: Pioneers of Progress Per ART (Phase 2)
Awarding on Q1 Town Hall March 7
==== For Phase 2 & 3 ===

# Engineering Awards (Phase 2 or Archived)

### I. Team Awards

#### 1. 5. SDETs: Automation Trailblazers (Per ART) Phase 2 for further discussion
- Criteria:
Automation coverage (e.g., % of regression automated).

- Test cycle completion rate.

- Number of valid defects

Award:
- Automation Trailblazers certificate

- Minor Cash Prize?

Ranking Point for each Criteria:
- 1st Place: 50 pts

- 2nd Place: 30 pts

- 3rd Place: 10 pts


#### 2 Resilience and Balance Team
- Criteria:
Based on team feedback or engagement surveys (Health Check).

- Highest Planned Development Done.

- No/Least Post Release Issues.

- Lowest number of Defects.

Award:
- "Resilience and Balance" badge/certificate

- Minor Cash Prize?

Ranking Point for each Criteria:
- 1st Place: 50 pts

- 2nd Place: 30 pts

- 3rd Place: 10 pts

1. Other Roles such as Designers, Platforms Ops and Support will be on Phase 2

III. Seasonal Challenges and Quests (optional) for Phase 3

#### 1. Sports and Fitness Challenges
- Most Active in Sports Person: Sports Enthusiast
Track participation in company sports or any events (e.g., badminton, basketball, running clubs).

- Award: "Sports Enthusiast" badge and fitness-related prizes like gym vouchers or gear.

Fitness Quest: Biggest Loser (every Q1):
- Teams or individuals can join step-count challenges or participate in fitness programs.

- Example: "10,000 Steps Daily for 30 Days" challenge.


#### 2. Social Engagement Quests
- Party Animal Challenge:
Recognize individuals or teams attending the most company social events (e.g., team building, town hall, year end party and sprouting) by checking attendance/tracker.

- Award: "Life of the Party" badge and event-host privileges.

Pro Gamer Event:
- Host gaming tournaments (e.g., chess, video games, board games) and award points for participation and wins.

- Award: "Gaming Champion" trophy, gaming vouchers, or gaming merchandise.


#### 3. Engagement and Attendance Quests
- Best Clocker:
Lowest number of COA filed (Pao, Can this be requested from DD?)

- Award: "Best Clocker" badge and priority access to exclusive events.

Team Engagement Award: Unity Champions
- Measure team participation in engagement activities like retrospectives, team-building events, or surveys.

- Award: trophy and team-building resources.


# Kudos Board Mechanics

---


### Objective
The Kudos Board aims to foster a culture of recognition and appreciation within the organization.

### Mechanics

####  Eligibility
- Kudos is available for everyone in the organization.

- Any team member can use the Kudos form to submit recognition for their colleagues.


####  Submission Process
1. Access the Kudos Form: Navigate to the Kudos form using the following link: Kudos Form.

Fill in the Details:
- Recipient Information: Provide the name and team of the individual or group you wish to recognize.

- Message: Write a detailed message explaining why you are giving Kudos.

- Privacy Option: Select one of the following privacy settings:
Public: Allows sharing of the Kudos in newsletters, engineering posts, or other public company channels.

- Private: Shares the Kudos only with the recipient and their leads.

2. Submit the Form: Once all fields are completed, click the "Submit" button to finalize your Kudos.


####  Sharing and Notifications
- Public Kudos:
Public submissions may be featured in company newsletters, engineering posts, or other organizational announcements.

- These submissions will highlight both the recipient and the reason for their recognition to inspire others.

Private Kudos:
- Private submissions will be shared directly with the recipient and their respective leads.

- Aside from the Kudos GC, the content will not be published in any public forum or channel.


####  Management and Oversight
- Review Process:
Submissions are reviewed to ensure they align with organizational values and guidelines.

- Any inappropriate content will be flagged and addressed accordingly.

Archiving:
- Kudos submissions will be stored securely for record-keeping and analytics purposes.

- Historical Kudos data may be used to track recognition trends and highlight high-performing teams.


####  Encouraging Participation
- Managers and leads are encouraged to promote the Kudos Board during team meetings and events.

- Regular reminders about the Kudos form link and its benefits will be shared through internal communication channels.


### Conclusion
The Kudos Board is a simple yet powerful tool to promote a positive workplace culture.


# Dev Metrics

---

1. Cycle Time
Average Cycle Time individually & per sub team

2. Delays in sprint commitment individually & per sub team

Quality Metrics
1. Shift Left
Advance testing results
@@user  Create shift left audit

Unit Testing. Track the results.
Support
1. Cycle Time in investigation

DevOps
1. Incidents


# Agile Team Onboarding

---

When establishing a new team, this document seeks to provide guidance on the essential preparations, factors to consider, and prerequisites.
 | Steps | Definition | Pre-requisite | PIC | Reference | 
 | --- | --- | --- | --- | --- | 
 | 1. Team Structure | Recognizing the diverse roles that will form the team. | This step requires close collaboration with the following:- PM
- Engineering Manager - Development
- Engineering Manager - Test
- Engineering Manager - Agile | IM | Team Structure |
 | 1. Product Roadmap | A strategic plan that outlines the direction, goals, and milestones for a product over time. | This step requires close collaboration with the following:- Different stakeholders from different department related to the product.
- Architect
- UI/UX Designer | PM | 1. Architecture | The overall design and structure of a system or application. It encompasses the high-level decisions and principles that govern how various components of the software interact with each other to achieve desired functionality and performance. | This step requires close collaboration with the following:- PM
- IM
- Platform Ops
- DBA | Architect | 1. Agile Development Framework | A structured method for implementing Agile principles in software development. It outlines specific practices, roles, and tools to help teams deliver high-quality software iteratively and incrementally. | This step requires close collaboration with the following:- The development team | IM | Choosing an Agile Framework |
 | 1. Development Strategy | The approach and best practices developers use to plan, write, test, and maintain code effectively | This step requires close collaboration with the following:- Engineering Manager - Development | Architect, Development Lead | (Ed) Coding Standards and Convention (Belle) Version Control Guide | 
 | 1. Testing Strategy | The planned approach for verifying and validating that software meets its requirements and is free of defects | This step requires close collaboration with the following:- Engineering Manager - Test | QA Lead | (Ed) Quality Assurance | 
 | 1. Team Events | Are regular meetings or ceremonies within Agile methodologies like Scrum or Kanban, designed to foster collaboration, transparency, and continuous ... | This step requires close collaboration with the following:- The development team | IM | Scrum: Agile Workflow in Sprout Engineering Kanban: Kanban Events | 
 | 1. Release to Production | Refers to the deployment of a software version or update to a live environment where end-users can access and use it. This stage marks the culminat... | This step requires close collaboration with the following:- IM
- Platform Ops
- DBA
- Development Leads | Architect | (Jona) Release Management |
 | 1. Support | Involves providing ongoing assistance and maintenance for deployed software to ensure its reliability, security, and optimal performance. This proc... | This step requires close collaboration with the following:- IM
- PM
- Support Teams (CSM, CA, etc.) | IM | (Pao) Maintenance and Support |
 | 1. Metrics | Quantitative measurements used to evaluate the performance, progress, and effectiveness of a development team. These metrics provide valuable insig... | Different metrics being tracked:1. Agile Metrics - weekly Agile metrics for each team to ensure alignment and enhance transparency. This aids the I...
2. Product Team Metrics - comprise a set of metrics tracked quarterly by each team to assess their progress.
This step requires close collaboration with the following:- Engineering Manager - Agile
- The development team | IM | Agile Metrics: https://docs.google.com/spreadsheets/d/1IFz7DHUAPOaTeW-uy7Mwg9OCzXpVaVxiqknHpAo1qYo/edit#gid=0 Product Team Metrics: https://docs.google.com/spreadsheets/d/1Z1GKaerPcZRkHTEkThWVvsqgsdAn54WTzhqGPKeB2l0/edit#gid=425049116 |
 | 1. Tools | project management and issue tracking software used in the software development process to facilitate collaboration, organization, and tracking of ... | This step requires close collaboration with the following:- The development team | IM | Available Tools or Trackers | 


# Engineering Delivery x PeopleOps Alignment

---

Agenda: Set clear expectations and working dynamics to foster better people management in Engineering Delivery.
Domains:
- Performance Management
Engineering Delivery Managers:
Timeliness in completing Performance Evals
Recurring targets:
End of quarter: Encoding of KPIs

- 2 - 3 weeks after the quarter: Finalization
Employee Evaluations

- Manager Evaluations

- One-on-one conducted

Maintain updated org structure for Engineering Delivery
Revisit individual metrics (end-to-end audit)
Enforce 360 feedback
HRBP:
- Revisit employee - lead structure in Perf+

- Retraining on Perf+ Process (all) (Tool, process, cadence, timeline, etc.) - November

- Retraining on metrics and grading (all) - November

- Retraining on performance management inc. conflict and ER (managers, leads) - November
@@user  to set schedule.

Learning & Development
- Delivery Manager:
Requests, ideas, and suggestions

- Training requests

HRBP:
- Logistics will be handled (schedule, materials, speakers)

- Insights on further people development

Employee Engagement & Retention
- Delivery Manager:
Make sure attendance, engagement and participation

HRBP:
- Events ownership, logistics, and initiatives

- Product Engineering GA / Townhall
Awards - November / 1st of of December

- @@user  to create an invite for this next week

Employee Relations & Conflict Resolution
- Performance Improvement Plan
Engineering Delivery Managers:
SMART  objectives

- Preparation of clear data

HRBP:
- Clear guideline on steps and criteria - to be included in metrics workshop

Temporary Job Assignment
- EDM:
Clear and updated performance evaluations

- PDP

- Establish motivation, expectations and grit of the employee

- Consider open hiring

HRBP:
- Leadership workshop with Alex - November

- People Management Training

- People Leader Fellowship (?)

Notice to Explain
- EDM:
Preparation of clear data

- Start practicing this

HRBP:
- Clear guideline on steps and criteria - to be included in metrics workshop

Compensation and Benefits
- EDM:
Pay concerns, increases and coordination, route to DD (temporarily)

HRBP:
- Coordination help

Analytics (Engineering Delivery People Dashboard) (Engineering Managers and PeopleOps)
- Performance Management
Employee Historical Performance

- No. of employees with and without evals given a duration

- No. of TJAs and PIPs and NTEs

- Complete individual profile of metrics
Trainings / certifications completed

- Dev velocity / defects rate / other individual metrics

- 360 feedback

Insights for those people who are going above and beyond
Events / interest feedback and rating
- HRBP: Send survey form
AJ - December

Pao: Create dashboard
RTO Attendance
- Pao: Create dashboard, from the existing tracker

Leaves Tracker
- SLs, VLs, etc.

Communications and alignments:
- Weekly, Friday.
@@user  to set weekly alignment with Engineering Core Leaders a

PeopleOps Calendar and Engineering Calendar
- @@user

Create an overview of Engineering
- @@user

@@user  to create confluence account for AJ


# Automation KB Articles

---


# AI Assisted PI Planning Chatbot/Board

---


## 1. Overview
This document describes the process, architecture, and functional behavior of the PI Planning Stakeholder Chatbot, designed to streamline communication between Delivery Managers (DMs) and stakeholders during and after Product Increment (PI) Planning.
The chatbot enables stakeholders to query the status of PI-planned items&mdash;specifically whether an item is committed and when it is expected to be released&mdash;based on information sourced from a Google Sheet maintained by DMs and JIRA tickets linked to PI-scoped work.

## 2. Objectives
The main goals of this chatbot solution are:
- Streamline stakeholder communication regarding PI-committed items.

- Provide real-time, self-service access to alignment information without needing manual follow-ups.

- Reduce repetitive queries typically handled by DMs during PI planning and execution.

- Ensure transparency on scope commitment, delivery expectations, and release timelines.


## 3. Current Problem
During PI Final Review, stakeholders often need clarity on:
- Which items are committed vs uncommitted.

- What specific features or changes each item includes.

- Expected release timelines for committed work.

- The relationship between PI items and JIRA tickets (scope, fix version, release schedule).

This currently requires manual checking by DMs, repeatedly answering the same questions across many teams.

## 4. Proposed Solution
Introduce a Stakeholder Chatbot that retrieves information from a structured Google Sheet and JIRA to answer stakeholder queries automatically.
Stakeholders can ask questions such as:
- &ldquo;Is Item ABC-123 committed?&rdquo;

- &ldquo;What scope for JIRA ticket XYZ-789?&rdquo;

- &ldquo;When will Item X be released?&rdquo;

The bot returns:
- Commitment item status

- JIRA ticket details

- Item description and scope

- Fix version

- Expected release date


## 5. Process Flow

### 5.1 Input Data Preparation
Delivery Managers will maintain a Google Sheet PI Board with mandatory fields:
 | Field Name | Description | 
 | --- | --- | 
 | Quarter/PI | Quarter and PI of the item | 
 | Team | Team who will be handling the commitment | 
 | Objective Type | Commitment type if Olympus MVP, Olympus Enterprise, DORA, NFR, or BAU | 
 | Objective Name | Objective name on what is committed | 
 | Jira Ticket | Optional brief description | 
This Google Sheet serves as the single source of truth for the chatbot.

### 5.2 Chatbot Workflow
Stakeholder sends a question
Example:- &ldquo;When is the release date for ABC-123?&rdquo;

- &ldquo;Is the Checkout Optimization item committed?&rdquo;

Chatbot attempts to match the query
- Searches in the Google Sheet for the indexed entry.

- Uses item name or JIRA ticket lookup.

Retrieve metadata from Google Sheet
- Quarter/PI

- Team

- Objective Type

- Objective Name

- Associated JIRA ticket ID

Call JIRA API for more details:
- Ticket summary

- Description or acceptance criteria

- Fix version

- Release date associated with the fix version

Return final compiled answer to the stakeholder
Example response:Item ABC-123 &mdash; Checkout Optimization
Status: Committed for PI-2
Scope: Improve checkout flow performance, reduce load time, fix cart persistence issues
Fix Version: Checkout-Q3-2025
Release Date: August 15, 2025## 6. Functional Requirements

### 6.1 Chatbot Requirements
- Must accept natural language questions.

- Must identify referenced items using:
PI Item Name

- JIRA Ticket ID

Must fetch commitment status from Google Sheets.
Must fetch additional metadata from JIRA:
- Ticket summary

- Description / Acceptance Criteria

- Fix version

- Release date

Must return a structured, human-readable response.
Must handle:
- Ambiguous queries

- Typos (optional stretch goal)

- Unavailable items


### 6.2 Delivery Manager Requirements
DMs must:
- Update the Google Sheet this in turn will replace the PI Final Review.

- Ensure:
Committed/uncommitted status is correct.

- JIRA ticket IDs are valid.

- Jira tickets are tagged with the appropriate fix version (if applicable)

Ensure that the fix versions are always updated with the release date

## 7. Technical Architecture

### 7.1 Data Sources
- Google Sheet
Stores commitment status and PI-indexed items.

JIRA Cloud / Server
- Stores detailed metadata and release information.


### 7.2 Components
- Chatbot front-end (n8n)

- Middleware/API layer to:
Read Google Sheet via Google API

- Query JIRA via REST API

- Format responses


## 8. Example Interactions

### Example 1 &mdash; Commitment Check
Stakeholder:
&ldquo;Is the Data Migration item committed?&rdquo;Bot:
> Data Migration (JIRA: MIG-202)
Status: Committed for Q1PI-2
Fix Version: Payroll [API] 1.33.0
Expected Release: March 3, 2026

### Example 2 &mdash; Release Date Inquiry
Stakeholder:
&ldquo;When is DEF-110 releasing?&rdquo;Bot:
> DEF-110 &mdash; User Profile Enhancements
Status: Committed
Fix Version: HR [Web] 1.140
Release Date: June 10, 2025

### Example 3 &mdash; Uncommitted Item Query
Stakeholder:
&ldquo;Is the Payments UI modernization happening this PI?&rdquo;Bot:
> Payments UI Modernization (JIRA PAY-443)
Status: Not committed for this PI
No release date assigned.

## 9. Error Handling
 | Condition | Bot Response | 
 | --- | --- | 
 | Item not found | It looks like the <item> item isn&rsquo;t listed in the current PI‑plan data I just pulled. The plan only shows the committed and uncommitted objec... | 
 | JIRA ticket invalid | "The JIRA ticket seems invalid or inaccessible." | 
 | Fix version missing | "This item does not yet have a fix version assigned." | 
 | Release date missing | "The release date has not yet been published for this fix version." | 

## 10. Roles & Responsibilities
 | Role | Responsibility | 
 | --- | --- | 
 | Delivery Managers | - Maintain Google Sheet accuracy
- Maintain integration code, APIs, and NLP models |
 | Product Managers | Ensure JIRA ticket metadata is correct | 
 | Stakeholders | Use chatbot to retrieve necessary PI-related information | 

## 11. Future Enhancements (Optional)
- Allow subscription to updates (e.g., &ldquo;Notify me if release date changes&rdquo;).

- Lookerstudio dashboard for a broader overview of the Product Increments per Quarter (with filtering per team, Quarter and PI)


# n8n chatbot for JIRA ticket inquiries

---


## Overview
This article explains how to use the n8n AI Agent that provides quick, human readable summaries of JIRA tickets directly from the chat interface.
The KB uses an example JIRA ticket (EAB-898) to demonstrate how the agent responds and how users should interact with it.

## What the AI Agent Does
The n8n AI Agent performs the following tasks:
- Retrieves information from a JIRA ticket based on the ticket key provided by the user.

- Summarizes fields such as status, assignee, last update date, and resolution.

- Creates a plain language explanation of what the ticket means.

- Highlights critical details like root cause, recent changes, and overall outcome.

- Provides the option to request additional details such as change log entries or linked tickets.

This allows team members to get rapid insights without manually reviewing long tickets.

## Example Output
Below is an example of how the AI Agent summarizes a JIRA ticket.
This sample is based on ticket EAB-9999.Key Summary:
EAB-898 - Flexible Schedule per Day - Overtime type not allowed for shift typeCurrent Status:
DoneAssignee:
Arnold JeferssonLast Updated:
19 Oct 2025 22:50 GMT+8Description:
The ticket investigated an error where early overtime for a flexi per day employee was being rejected.
Marked Done. The root cause was identified and the fix was applied.Plain Language Meaning:
- The issue with Early Overtime on flexible per day schedules has been fixed.

- The last update was on 19 Oct 2025 when the ticket was moved to Done.

- You can review the comments and change log in JIRA for deployment details or code level information.


## How to Use the AI Agent in n8n

### 1. Open the n8n Chat Interface
Access the AI Agent through the n8n interface where the chat module is configured.
https://automations.agileatsprout.org/webhook/049a56fd-7cf2-46b6-abe9-b24d41ecc092/chat

### 2. Ask About a JIRA Ticket
Simply type a question such as:
- What is the update on EAB-898

- Give me the status of ticket EAB-1423

- Summarize ticket SHR-552

The agent will fetch the ticket and return a structured summary similar to the example above.

### 3. Request Additional Information (Optional)
You may ask follow up questions, for example:
- Show me the change log

- What version was the fix deployed in

- List the attachments

- What other tickets are linked to this one

The agent will retrieve the requested details if available.

## Requirements and Configuration Notes
To ensure the n8n AI Agent works correctly:
- The JIRA credentials and API access must be configured in n8n.

- The workflow powering the agent must include nodes for authentication, JIRA lookups, and AI response formatting.

- The chat interface must be enabled for user interactions.

You may customize the workflow to adjust formatting, restrict fields, or integrate additional systems.

## Best Practices
- Always provide the ticket key exactly as it appears in JIRA.

- Avoid including confidential content in prompts if your AI workspace has broader visibility.

- If the agent cannot find a ticket, double check the project code and number.

- Encourage users to use follow up questions for deeper details instead of scanning JIRA manually.


# n8n AI Agent for Automated Incident Report Draft Generation

---


## Overview
This Knowledge Base article explains how to use the n8n AI Agent that automatically generates structured Incident Report Drafts directly through the n8n chat interface.
The agent transforms a user prompt (for example, a ticket number or an incident description) into a formatted incident report that can be pasted into Confluence or shared with internal teams.The agent is designed to significantly reduce manual effort in preparing timelines, executive summaries, and impact assessments.

## What the AI Agent Does
The n8n AI Agent performs the following actions:
- Retrieves details from a JIRA ticket or other provided incident information.

- Builds a structured Incident Report in a consistent format.

- Generates the following sections automatically:
Executive Summary

- Detailed Timeline

- Impact Assessment

- Ticket Metadata (ticket, JIRA link, owner, date created, date closed)

Consolidates information from comments, attached screenshots, updates, and user-provided descriptions.
Outputs a clean, formatted draft for review and final editing.
This ensures standardization across incident documentation and reduces the time needed to produce high quality reports.

## Example Output Structure
Below is the format the agent uses when producing an Incident Report Draft.
The example is based on ticket EAB 898 and matches the layout shown in your screenshot.### Incident Report - Draft
Ticket: EAB 898 - Flexible Schedules per Day - Overtime type not allowed for shift type
Jira Link: https://sproutq.atlassian.net/browse/EAB 898
Created: 17 Feb 2025 11:21 UTC+8
Current Status: Done
Assignee: Argie Ca&ntilde;izares### 1. Executive Summary
The agent writes a concise overview of the incident, including who was affected, how long the issue persisted, and the nature of the error.

### 2. Timeline
The timeline is generated with clear columns:
- Date (UTC+8)

- Event

- Owner

The agent extracts details such as:
- Initial report date

- Follow-up actions

- Additional clients reporting the issue

- Workarounds applied

- Fix implementation notes

- Date the incident was resolved

This builds a chronological view similar to the screenshot you shared.

### 3. Impact Assessment
The agent summarizes:
- Number of affected clients

- Volume of errors or failed transactions

- Workarounds used

- Manual effort required

- Internal alignment or escalations

- Any downstream or related system impact

This helps stakeholders quickly understand the scope of the issue.

## How to Use the AI Agent in n8n

### 1. Open the n8n Chat Interface
Go to the n8n instance where the chat interface is enabled for your workspace.

### 2. Request an Incident Report
Type a prompt such as:
- Create an incident report draft for EAB 898

- Generate an incident timeline for ticket PAY 552

- Summarize the incident and produce a draft report for this description: [paste details]

The agent will fetch the required data and generate the formatted document.

### 3. Refine the Output (Optional)
After receiving the draft, you can ask follow up questions:
- Shorten the executive summary

- Add a root cause section

- Include remediation steps

- Convert this into a post mortem format

- Format it for Confluence headings

The agent will update the draft accordingly.

### 4. Copy and Paste to Confluence
Once satisfied, simply copy the output and paste it into the intended Confluence page.

## Configuration Notes
For the AI Agent to function correctly, ensure:
- JIRA API credentials are properly configured in the workflow.

- The workflow includes nodes for:
Ticket lookup

- Timeline extraction

- Prompt formatting

- AI generation

The Incident Report template is set inside the workflow prompt.
The chat interface is enabled for users who need access.
You may modify the base prompt if your team wants additional sections (for example: Root Cause, Action Items, Lessons Learned, or Preventive Measures).

## Best Practices
- Provide a clear ticket number or a detailed incident description.

- Use follow up prompts to refine or expand the draft.

- Validate the timeline against JIRA before publishing.

- Avoid including confidential client details unless required and allowed.

- Review and finalize the draft before sharing externally.


# n8n Automated Release Notes Guide

---


## Links
Form Access: https://automations.agileatsprout.org/form/da9538d7-31bf-460b-a6c9-7380b64dbbfe
Notification space: Agile Automation Notif Space (https://mail.google.com/mail/u/0/#chat/space/AAAAWBF4rx4)
n8n: automations.agileatsprout.org

## Usage guide
1. Access form link and provide the Jira fix version
Note: use the exact string used to name the fix version you are trying to access

Agile Automation Notif Space will have a new message with the confluence page
1. Do not click approved yet

DMs to forward the confluence link to the PMs to check if the release notes are approved on their end
Once approved, DM to click approve
Email will automatically be sent to agile@sprout.ph containing the contents of the confluence page
Forward the email to rockstars@sprout.ph and remove the following lines
---------- Forwarded message ---------
From: <bobra@sprout.ph>
Date: Tue, Nov 25, 2025 at 3:54 PM
Subject: FYI: Production Release Notes - PR [API] [v3] 1.34.0
To: <agile@sprout.ph>This email was sent automatically with n8n

## Flow chart

## Dependency
- Due to the solution is self hosted, usage will be available during working hours (9am-6pm)

- Paid services:
https://htmlcsstoimg.com/ subscription (Php 650 per month) for 1000 conversions
Resorted to paid service due to encountered inconsistent issues with gotenberg, chromium, and other solutions

domain: agileatsprout.org (for 1 year)


# Agile metrics through automation

---


# Sprint Metrics Automation - Documentation

## Overview
This Google Apps Script automates the calculation of comprehensive agile sprint metrics by integrating JIRA API data with Google Sheets.

## Purpose
This automation helps teams:
- Track sprint performance metrics automatically

- Measure team velocity and capacity

- Monitor scope changes and commitment accuracy

- Analyze work patterns (planned vs. unplanned vs. advance work)

- Generate data-driven insights for sprint planning and retrospectives


## Metrics Calculated
The automation calculates 20 comprehensive metrics for each sprint:

### Basic Sprint Information (Columns A-E)

#### A: Sprint Name
- Source: JIRA Sprint name

- Example: "Sprint 16", "Sprint 17"

- Purpose: Unique identifier for the sprint


#### B: Start Date
- Source: JIRA Sprint start date

- Format: ISO 8601 (e.g., "2024-10-15T08:00:00.000Z")

- Purpose: When the sprint officially began


#### C: End Date
- Source: JIRA Sprint planned end date

- Format: ISO 8601 (e.g., "2024-10-29T17:00:00.000Z")

- Purpose: Scheduled completion date


#### D: Complete Date
- Source: JIRA Sprint actual completion date

- Format: ISO 8601 (e.g., "2024-10-29T17:22:23.622Z")

- Purpose: When the sprint was actually closed

- Note: Empty for active sprints


#### E: Total Issues
- Calculation: Count of all issues in the sprint that match allowed issue types

- Allowed Types: Story, Bug, Task, Investigation

- Example: 25

- Purpose: Total volume of work items processed


### Lead Time & Cycle Time (Columns F-G)

#### F: Average Lead Time
- Definition: Average time from issue creation to completion

Calculation:
- Format: Human-readable (e.g., "14 days, 19 hours, 55 minutes, 23 seconds")

- Example: "14 days, 8 hours, 23 minutes, 12 seconds"

- Purpose: Measures total time in the system

- Use Case: Predict delivery timelines for new features


#### G: Average Cycle Time
- Definition: Average time from when work starts to when it's completed

Calculation:
- In Progress Statuses: "In Progress", "Ready For QA", "Testing", "Ready For Staging"

- Done Statuses: "Done"

- Format: Human-readable (e.g., "10 days, 2 hours, 34 minutes, 12 seconds")

- Example: "8 days, 5 hours, 15 minutes, 30 seconds"

- Purpose: Measures actual work time (excluding queue time)

- Use Case: Identify bottlenecks in the development process

Note: Uses JIRA changelog to track status transitions. Requires ?expand=changelog in API calls.

### Commitment Metrics (Columns H-J)

#### H: Committed Planned Ticket Count
- Definition: Number of "For Release" tickets committed at sprint start

Calculation:
- Ticket Type Source: JIRA customfield_10064

- Example: 20

- Purpose: What the team committed to deliver

- Use Case: Compare against what was actually delivered


#### I: Committed Planned Total Story Points
- Definition: Sum of story points for committed planned tickets

Calculation:
- Story Points Source: JIRA customfield (10016, 10026, or 10089)

- Example: 45

- Purpose: Planned capacity for the sprint

- Use Case: Sprint planning for future iterations


#### J: % Planned Development Done
- Definition: Percentage of committed tickets that were actually started during the sprint

Calculation:
- Example: 85.0 (means 85% of planned work was started)

- Format: Decimal with 1 decimal place

- Purpose: Measures planning accuracy and commitment

- Healthy Range: >80%

- Use Case: Identify if team over-commits or if priorities shift mid-sprint


### Scope Change Metrics (Columns K-L)

#### K: Added Tickets
- Definition: Tickets added to the sprint after it started

Calculation:
sprint_start_date
]]>- Example: 5

- Purpose: Measures scope creep

- Healthy Range: <3 per sprint

- Use Case: Identify patterns of mid-sprint additions


#### L: Dropped Planned Tickets
- Definition: Committed "For Release" tickets that were not completed during the sprint

Calculation:
- Example: 3

- Purpose: Tracks work that was de-scoped or incomplete

- Healthy Range: <3 per sprint

- Use Case: Retrospective discussions on why work was dropped


### Completion Metrics (Columns M-P)

#### M: Velocity (Story Points)
- Definition: Total story points completed for "For Release" tickets during the sprint

Calculation:
- Example: 38

- Purpose: Primary metric for sprint planning

- Use Case:
Historical velocity = average of last 3-5 sprints

- Use to predict capacity for next sprint

- Track team performance over time


#### N: Number of Tickets Done
- Definition: Total count of tickets completed during the sprint (all types)

Calculation:
- Example: 22

- Purpose: Throughput measurement

- Use Case: Track team productivity independent of story points


#### O: Total Done Planned Tickets
- Definition: Count of committed planned tickets that were completed

Calculation:
- Example: 17

- Purpose: Commitment vs. delivery comparison

- Formula Check: Committed (H) = Done Planned (O) + Dropped (L)


#### P: Total Planned Story Points Completed
- Definition: Story points from completed committed planned tickets

Calculation:
- Example: 38

- Purpose: Should match or be close to Velocity (M)

- Note: May differ from Velocity if non-"For Release" work was completed


### Additional Tracking (Column Q)

#### Q: Total Added Tickets Count
- Definition: Duplicate of column K (Added Tickets)

- Purpose: Redundant column for backward compatibility

- Recommendation: Can be hidden or removed


### Work Type Breakdown (Columns R-S)

#### R: Total Unplanned Ticket Story Points
- Definition: Story points from tickets marked as "Unplanned Work"

Calculation:
- Ticket Type Source: JIRA customfield_10064

- Example: 8

- Purpose: Quantify reactive work (bugs, incidents, urgent requests)

- Use Case:
Track interruption patterns

- Reduce unplanned work over time

- Plan capacity for known unplanned work


#### S: Total Advance Work Story Points
- Definition: Story points from tickets that are NOT "For Release" but had status updates during the sprint

Calculation:
- Ticket Types Included: "Advance Work", "Technical Task", "Admin Task", "For Investigation"

- Example: 12

- Purpose: Track work done ahead of schedule or outside normal sprint planning

- Use Case:
Balance advance work with committed work

- Identify proactive technical debt reduction


### Duplicate Tracking (Column T)

#### T: Total Dropped Planned Tickets
- Definition: Duplicate of column L (Dropped Planned Tickets)

- Purpose: Redundant column for backward compatibility

- Recommendation: Can be hidden or removed


## 🔧 Technical Implementation

### Data Sources

#### Input: Sprint Details Sheet
- Location: Google Sheets

- Sheet Name: "Sprint Details"

- Columns Required:
sprintId

- sprintName

- startDate

- endDate

- completeDate

- state (active, closed, future)

- goal

- boardId

- boardName

- projectKey


#### External API: JIRA
- Base URL: https://sprouthq.atlassian.net

- Authentication: Basic Auth (Email + API Token)

- Endpoints Used:
/rest/agile/1.0/sprint/{sprintId}/issue - Get sprint issues

- /rest/agile/1.0/issue/{issueKey}?expand=changelog - Get issue details with history


#### Output: Sprint Metrics Sheet
- Location: Google Sheets

- Sheet Name: "Sprint Metrics"

- Columns: 20 columns (A-T) as documented above


### JIRA Custom Fields

#### Required Custom Fields:
customfield_10064 - Ticket Type
- Values:
"For Release" - Planned sprint work

- "Unplanned Work" - Reactive work (bugs, incidents)

- "Advance Work" - Proactive work ahead of schedule

- "Admin Task" - Administrative tasks

- "Technical Task" - Technical tasks

- "For Investigation" - Investigation work

customfield_10016 / 10026 / 10089 - Story Points
- Type: Numeric

- Purpose: Effort estimation

- Note: Script tries multiple common field IDs


### Status Workflow Mapping

#### In Progress Statuses (Start of Cycle Time)
- "In Progress"

- "Ready For QA"

- "Testing"

- "Ready For Staging"


#### Done Statuses (End of Lead/Cycle Time)
- "Done"

Configuration: Update these arrays in Config.gs if your JIRA uses different status names.

### Processing Modes

#### Mode 1: active_only
- Processes only currently active sprints

- Use Case: Minimal processing, only current sprint


#### Mode 2: active_and_recently_closed ⭐ Recommended
- Processes active sprints + recently closed sprints

- Default Window: 7 days

- Use Case: Catches late ticket updates after sprint closure

- Performance: Processes 1-3 sprints typically


#### Mode 3: all
- Processes all sprints in the Sprint Details sheet

- Use Case: Initial data backfill or historical recalculation

- Warning: Slow for many sprints

Configuration: Set in Config.gs PROCESS_MODE variable

## Calculation Examples

### Example Sprint Data
Sprint: Sprint 16
Duration: Oct 15 - Oct 29 (2 weeks)
Team Size: 5 developers### Scenario:
Committed at Sprint Start (Oct 15 8am):
- 20 "For Release" tickets

- 45 total story points

During Sprint:
- 17 committed tickets completed (38 points)

- 3 committed tickets dropped (7 points)

- 5 tickets added mid-sprint (8 points)

- 4 added tickets completed (8 points)

- 2 "Unplanned Work" tickets (3 points)


### Resulting Metrics:
 | Metric | Value | Calculation | 
 | --- | --- | --- | 
 | Committed Planned Ticket Count (H) | 20 | Count of "For Release" added &le; Oct 15 | 
 | Committed Planned Story Points (I) | 45 | Sum of story points for above | 
 | % Planned Dev Done (J) | 85.0% | 17/20 tickets started | 
 | Added Tickets (K) | 5 | Tickets added after Oct 15 | 
 | Dropped Planned Tickets (L) | 3 | 20 committed - 17 done | 
 | Velocity (M) | 38 | Story points from completed "For Release" | 
 | Number of Tickets Done (N) | 21 | 17 planned + 4 added | 
 | Total Done Planned Tickets (O) | 17 | Committed tickets completed | 
 | Total Planned Story Points Completed (P) | 38 | Same as Velocity | 
 | Total Unplanned Ticket Story Points (R) | 3 | "Unplanned Work" tickets | 

## Use Cases & Insights

### Sprint Planning
Use Velocity (M) for Capacity Planning:
wide760Use % Planned Dev Done (J) for Commitment Accuracy:
wide760 95%:
→ Team might be under-committing
→ Can take on more work
]]>### Retrospectives
Analyze Scope Changes:
wide760Review Work Distribution:
wide760### Performance Tracking
Monitor Lead Time Trends:
wide760Compare Cycle Time vs Lead Time:
wide760## Setup & Maintenance

### Initial Setup
Create Google Sheets:
- Sheet 1: "Sprint Details" (10 columns)

- Sheet 2: "Sprint Metrics" (20 columns)

Install Apps Script:
- Copy Code.gs and Config.gs to Apps Script editor

- Set JIRA credentials via custom menu

Configure Status Names:
- Run "Discover JIRA Statuses" from menu

- Update IN_PROGRESS_STATUSES and DONE_STATUSES in Config.gs

Test:
- Run "Calculate Sprint Metrics" from menu

- Verify output in Sprint Metrics sheet

Schedule:
- Set up daily trigger for 6pm execution


### Maintenance Tasks

#### Weekly:
- Verify automation ran successfully

- Spot-check metrics accuracy


#### Monthly:
- Review status name mappings (if JIRA workflow changes)

- Verify custom field IDs still valid


#### Quarterly:
- Review processing mode settings

- Clean up old sprint data if needed


### Troubleshooting

#### Problem: All metrics show 0
Cause: Status names don't match JIRA
Solution:1. Run "Discover JIRA Statuses" from menu

2. Update IN_PROGRESS_STATUSES and DONE_STATUSES in Config.gs

3. Re-run calculation


#### Problem: Story points are all 0
Cause: Wrong custom field ID
Solution:1. Check JIRA for story points field ID

2. Update getStoryPoints() function in Code.gs

3. Add your field ID to the list


#### Problem: "No sprints to process"
Cause: Filter mode too restrictive
Solution:1. Check Sprint Details sheet has data

2. Verify "state" column values (should be: active, closed, or future)

3. Temporarily change PROCESS_MODE to 'all' in Config.gs


## Formulas (Next Iteration)

### Commitment Accuracy
wide760### Scope Change Rate
wide760### Predictability Index
wide760### Work Distribution
wide760### Improving Trends:
-  Lead time decreasing over time

- Cycle time decreasing over time

- Velocity stabilizing (less variance)

- Dropped tickets trending down

- % Planned Dev Done trending up

 | Metric Columns | Definition | Jira requirement | 
 | --- | --- | --- | 
 | Committed Planned Tickets (CT) | Number of tickets committed to the sprint or cycle (must meet definition of done) | Ticket must have fix version added within cycle or sprint duration | 
 | Committed planned SP | Total SP of committed items | % planned development done | Tickets marked as development done as of current day | (tickets marked as status after in progress / total number of committed items) * 100 | 
 | Added tickets (scrum) | tickets added to the sprint after sprint start | changelog reflect sprint added after sprint start | 
 | Added tickets (kanban) | Dropped Planned Tickets | Tickets reverted back to (To-Do) within Sprint or Cycle Duration | Dropped tickets SHOULD ALWAYS go back to to-do since this should reflect missing requirements and ticket needs to be reinspected | 
 | Velocity SP | total SP marked as done at sprint or cycle end | ticket type: bug, user story- has fix version | 
 | no. of tickets done | total number of tickets marked as done at cycle or sprint end | all tickets done by team | 
 | planned sprint completion %

# 2026 Agile Metrics Automation

---

Scrum vs Kanban Projects
- If a team will be using kanban, the project should have a scrum board where the sprints will be created (this can be done through automation)
The scrum board will primarily be used ONLY for tracking PI commitments and planned items

- kanban team&rsquo;s sprints will be of [PI details] [Team Name]: Cycle [cycle number]

This will be used to get the Committed Planned Tickets, Dropped Planned Tickets, Planned Completion %
Due to the nature of Kanban, any tickets moved to in-progress and not part of the sprint on or before cycle start, it will automatically be tagged as added ticket (velocity will only be counted if the ticket is marked done within the cycle as per DoD)
Automation will only check for scrum boards, regardless if a team is using kanban or scrum, since the index of the automation will always be the sprint ID
Automation and PI Planning Process
- During every start of year, Bulk sprint create will be done on the scrum board to create sprints
Format will be [YearQuarter] Team Name: Cycle Number
Delivery Manager can then create necessary changes on the sprint name pertaining to that cycle

Every PI planning, declared items per cycle will be added to the necessary cycle
Metrics Columns, Definition, and Requirements
 | Metric Columns | Definition | Jira requirement | 
 | --- | --- | --- | 
 | Committed Planned Tickets (CT) | Number of tickets committed to the sprint | Ticket must have fix version added within cycle or sprint duration | 
 | Committed planned SP | Total SP of committed items | % planned development done | Tickets marked as development done as of current day | (tickets marked as status after in progress / total number of committed items) * 100 | 
 | Added tickets | tickets added to the sprint after sprint start | changelog reflect sprint added after sprint start | 
 | Dropped Planned Tickets | Tickets reverted back to (To-Do) within Sprint or Cycle Duration | Dropped tickets SHOULD ALWAYS go back to to-do since this should reflect missing requirements and ticket needs to be reinspected | 
 | Velocity SP | total SP marked as done at sprint or cycle end | ticket type: bug, user story- has fix version | 
 | no. of tickets done | total number of tickets marked as done at cycle or sprint end | all tickets done by team | 
 | planned sprint completion %

# Complete Column Documentation & JIRA Data Requirements for Sprint Metrics

---


# Complete Column Documentation & JIRA Data Requirements

## Table of Contents
1. Sprint Details Sheet

2. Consolidated Metrics Sheet

3. JIRA Data Requirements

4. How Data Flows

5. Troubleshooting


# Sprint Details Sheet
This sheet tracks metadata about each sprint discovered from JIRA.

## Column 1: Sprint ID
Purpose: Unique identifier for the sprint
Data Type: Number
Source: JIRA Agile API /rest/agile/1.0/sprint/{sprintId}
Example: 123, 456, 789  How it works:
- Primary key for identifying sprints

- Used to link Sprint Details to Consolidated Metrics

- Never changes for a sprint

JIRA Field: sprint.id
```
updateSprintStatus(sprintId, 'CALCULATED', new Date());
```

## Column 10: Calculation Status
Purpose: Current state of metric calculation
Data Type: Text (enum)
Source: Script (generated)
Possible Values:- "PENDING" - Not yet calculated

- "CALCULATED" - Closed sprint, final metrics done

- "ACTIVE_CALCULATED" - Active sprint, metrics up-to-date

- "DISCOVERED" - Sprint found, never calculated

- "ERROR" - Calculation failed

How it works:
- Controls whether sprint needs recalculation

- Closed sprints with "CALCULATED" are skipped

- Active sprints always recalculated

- Errors can be retried

Calculation Rules:
```
% Planned Done = (Planned Done SP / Committed Planned SP) × 100
```
Example:
```
Planned Completion % = (Planned Tickets Done / Committed Planned Tickets) × 100
```
Example:
```
Planned % of Velocity = ((Velocity - Unplanned SP) / Velocity) × 100
```
Interpretation:
- 90-100%: Excellent planning

- 80-89%: Good planning

- 70-79%: Needs improvement

- <70%: Critical - too much unplanned work

Example:
```
/rest/agile/1.0/sprint/123/issue?expand=changelog&fields=created,status,resolutiondate,customfield_10089,fixVersions,issuetype,summary
```

### 3. Data Processing Example
Sprint 123 has 3 issues:
Issue ABC-1:
jsonwide760Script Processing:
jswide760# Troubleshooting

## Common Issues

### Issue 1: Story Points Not Appearing
Symptom: All story point columns show 0
Cause: Wrong story point field ID
Solution:
1. Find your story point field ID

2. Update in script:

jswide760### Issue 2: Lead/Cycle Times Always Empty
Symptom: Time columns always blank
Cause: Status names don't match
Solution:
Update status detection:jswide760### Issue 3: No Sprints Discovered
Symptom: Sprint Details sheet empty
Cause:
- Wrong project keys

- No permissions

- No sprints in JIRA

Solution:
1. Check Script Properties: PROJECT_KEYS

2. Verify API token permissions

3. Check JIRA has sprints


### Issue 4: All Tickets Show as "Added"
Symptom: Committed Planned Tickets = 0
Cause: Changelog not showing sprint additions before start date
Solution:
- Ensure tickets were actually added before sprint start

- Check JIRA changelog manually

- Verify sprint start date is correct


### Issue 5: Subtasks Inflating Counts
Symptom: Ticket counts seem too high
Cause: Subtasks being counted
Solution:
Already handled! Script filters out subtasks:jswide760 {
return issue.fields.issuetype.subtask !== true;
});]]>## Data Validation Checklist
Before running script, verify:
JIRA Setup:
- ✅ Scrum/Kanban board exists

- ✅ Sprints created and have tickets

- ✅ Story point field configured

- ✅ Status workflow has categories

- ✅ Changelog enabled

Script Configuration:
- ✅ JIRA_BASE_URL set correctly

- ✅ JIRA_EMAIL set correctly

- ✅ JIRA_API_TOKEN valid

- ✅ PROJECT_KEYS correct

- ✅ Story point field ID correct

Permissions:
- ✅ API token has board access

- ✅ API token has issue access

- ✅ API token has changelog access


## Summary
Sprint Details Sheet:
- 10 columns

- Tracks sprint metadata

- Updated every run

- Source: JIRA Agile API

Consolidated Metrics Sheet:
- 25 columns

- Calculates sprint performance

- Uses changelog analysis

- Source: JIRA issues + changelog

Key JIRA Requirements:
- Agile boards with sprints

- Story point field

- Status categories

- Changelog enabled

- Proper permissions

Data Flow:
1. Discover sprints → Sprint Details

2. Get sprint issues → JIRA API

3. Analyze changelog → Extract dates

4. Calculate metrics → Consolidated Metrics

5. Update status → Sprint Details

This comprehensive documentation covers all columns and JIRA data requirements

## Key Changes from Previous Logic

### Old Logic (Date-only based):
- Only checked if ticket was added before/at sprint start

- Simple date comparison: addedDate <= sprintStartDate


### New Logic (Ticket Type + Date based):
- Primary: Checks Ticket Type field first
If Type is set and NOT "Unplanned Work" or "Advance Work" → Counted as Committed Planned

- This allows tickets added mid-sprint to still be counted as planned if properly categorized

Fallback: Uses date comparison when Ticket Type is empty/null
- Falls back to original logic: addedDate <= sprintStartDate


### Benefits of New Logic:
1. More accurate classification - Respects your team's ticket categorization

2. Handles mid-sprint planning adjustments - Properly categorized tickets can be added mid-sprint and still count as planned

3. Backward compatible - Works with tickets that don't have Ticket Type set

4. Separates unplanned work clearly - "Unplanned Work" and "Advance Work" are explicitly excluded


### Impact on % Planned Development Done:
The same logic is applied when calculating % Planned Development Done, ensuring consistency across all metrics:
javascript
wide760 0) {
const plannedDoneSP = currentIssues
.filter(i => {
if (wasIssueDropped(i, sprintId)) return false;
if (i.fields.status.statusCategory.key !== 'done') return false;

// Same Ticket Type + Date logic
const ticketType = i.fields.customfield_10064 ? i.fields.customfield_10064.value : null;
const isPlanned = (ticketType && ticketType !== 'Unplanned Work' && ticketType !== 'Advance Work') ||
(getSprintAddedDate(i, sprintId)  sum + (i.fields[config.storyPointsField] || 0), 0);

metrics.percentPlannedDevDone = (plannedDoneSP / metrics.committedPlannedStoryPoints) * 100;
}]]>


# DM Agent Automation Deployment

---

Automated Deployment Process
Technical Documentation

# 1. Overview
This document describes the automated deployment pipeline that monitors the dm-agent and support-agent Git repository for changes and automatically rebuilds and restarts the Docker containers when a new commit is detected.

 | The system uses Windows Task Scheduler to trigger a Bash script (via Git Bash) at regular intervals and on system events. If a change is detected i... | 


# 2. Script Files
All scripts are located in the following directory:
C:\Users\sprintcalendar_sprou\Desktop\Scripts\

 | File | Location | Purpose | 
 | check-and-deploy-dm-agent.sh | Desktop\Scripts\ | Change detection &mdash; compares local vs remote Git commit hashes | 
 | deploy-dashboard.sh | Desktop\Scripts\ | Deployment &mdash; pulls latest code and rebuilds Docker containers | 
 | register-task.ps1 | Desktop\Scripts\ | One-time setup &mdash; registers the Windows Scheduled Task | 
 | deploy.log | Desktop\Scripts\ | Auto-generated log file of all runs and outcomes | 


# 3. How It Works

## 3.1 Change Detection (check-and-deploy-dm-agent.sh)
This is the main script triggered by the Windows Scheduled Task. It follows this logic:

 | # | Step | Description | 
 | 1 | git fetch | Fetches the latest commit info from origin/main without modifying local files | 
 | 2 | Compare hashes | Compares the local HEAD commit hash against the remote origin/main hash | 
 | 3 | Decide | If hashes match &mdash; no changes, logs 'No changes detected' and exits | 
 | 4 | Deploy | If hashes differ &mdash; logs 'Change detected' and calls deploy.sh | 
 | 5 | Log result | Logs the outcome and timestamp to deploy.log | 

 | git fetch is used deliberately instead of git pull. Fetching only downloads metadata and does not modify working files, making it safe for change d... | 


## 3.2 Deployment (deploy.sh)
This script is called only when a change is detected. It performs the following actions in sequence:

- Step 1 &mdash; Navigates to the dm-agent-dashboard repository folder

- Step 2 &mdash; Runs git pull to apply the latest commits from origin/main

- Step 3 &mdash; Navigates to the n8n folder

- Step 4 &mdash; Runs docker compose down dashboard to stop the running container

- Step 5 &mdash; Runs docker compose build dashboard to rebuild the Docker image

- Step 6 &mdash; Runs docker compose up -d dashboard to start the container in detached mode


# 4. Windows Scheduled Task
The task named AutoDeploy-DM-Dashboard is registered in Windows Task Scheduler and is configured with three triggers:

 | Trigger | When It Fires | Purpose | 
 | AtLogOn | Every time the user logs in | Covers restarts and new sessions | 
 | AtStartup | When Windows boots | Safety net for system restarts | 
 | Every 15 minutes | Continuously throughout the day | Ensures changes are caught without manual intervention | 

 | The task runs at the highest privilege level (Run as Administrator) and is configured to retry up to 3 times with a 1-minute interval if it fails. ... | 


# 5. Logging
Every run of check-and-deploy.sh appends a timestamped entry to deploy.log located in the Scripts folder.

[Fri Feb 27 08:00:01 2026] No changes detected.
[Fri Feb 27 08:15:01 2026] No changes detected.
[Fri Feb 27 08:30:01 2026] Change detected. Running deploy...
[Fri Feb 27 08:31:45 2026] Deploy finished.


# 6. Prerequisites
The following must be installed and running for the deployment pipeline to work:

- Git Bash &mdash; Git for Windows (Git Bash) installed at C:\Program Files\Git\

- Docker Desktop &mdash; Docker Desktop must be running before the task fires (set Docker Desktop to start on Windows login)

- Repository &mdash; The dm-agent-dashboard repository must already be cloned locally

- Remote tracking &mdash; git fetch origin main must have been run at least once manually to initialize the remote tracking branch


# 7. Managing the Scheduled Task

## Register / Update the Task
Run register-task.ps1 in PowerShell as Administrator.
cd C:\Users\sprintcalendar_sprou\Desktop\Scripts
.\register-task.ps1


## Verify the Task
Get-ScheduledTask -TaskName "AutoDeploy-DM-Dashboard"


## Run the Task Manually
Start-ScheduledTask -TaskName "AutoDeploy-DM-Dashboard"


## Remove the Task
Unregister-ScheduledTask -TaskName "AutoDeploy-DM-Dashboard" -Confirm:$false


# Azure Cost Management Google Sheets Integration Technical Implementation Guide

---

@@user @@user
Please refer to this documentation on how we will be able to export Azure Costs and store the data in google sheets to ensure that we will be able to retain historical data of our infrastructure costs and can be used as reference for any reporting neededGoogle sheet: https://docs.google.com/spreadsheets/d/1aSxiCZoTtFjAf7FY2j9P_fYF8K2gFrwPXpCBADgpUt0/edit?usp=sharing
Transition Recording:
https://drive.google.com/file/d/19DwRuGa0xfiqNrnSE1HvTcJfqX_oDbUX/view

# 1. Overview
This document describes the implementation of an automated monthly Azure cost export solution using Google Apps Script.


## 1.1 Purpose
The primary goals of this implementation are:
- Provide monthly visibility into Azure infrastructure spend across all subscriptions

- Track actual costs against configured budgets per subscription

- Eliminate manual cost reporting by automating data extraction on a scheduled basis

- Maintain a historical cost record within Google Sheets for trend analysis


## 1.2 Architecture Overview

 | Component | Tool / Platform | Purpose | 
 | Authentication | Azure AD App Registration | Service principal used to authenticate API calls | 
 | Data Source | Azure Cost Management REST API | Provides cost, usage, and budget data | 
 | Automation | Google Apps Script | Executes the data pull and writes to Sheets | 
 | Scheduler | Apps Script Time-Based Trigger | Runs automatically on the 3rd of every month | 
 | Output | Google Sheets | Stores monthly cost and budget data in dedicated tabs | 


# 2. Prerequisites

## 2.1 Azure Requirements
Before setting up the script, the following must be configured in Azure:


### Azure AD App Registration
1. Go to Azure Portal > Azure Active Directory > App Registrations

1. Click New Registration and provide a name (e.g. cost-export-service)

1. Note down the Tenant ID and Client ID from the Overview page

1. Go to Certificates & Secrets > New Client Secret

1. Set an expiry period and note down the Client Secret value immediately after creation


### Role Assignment
1. Go to each Subscription > Access Control (IAM)

1. Click Add Role Assignment

1. Select the Cost Management Reader role

1. Assign it to your App Registration

10.  Repeat for each subscription you want to include in the export

 | Important: Client Secret ExpiryAzure Client Secrets have an expiry date. When the secret expires, the script will fail to authenticate.Set a calend... | 


## 2.2 Google Requirements
- A Google account with access to Google Sheets and Google Apps Script

- A blank Google Spreadsheet where the script will write data

- Editor access to the spreadsheet


# 3. Setup & Configuration

## 3.1 Script Properties
All credentials and configuration values are stored securely in Apps Script Script Properties.
To add Script Properties manually, go to Apps Script Editor > Project Settings (gear icon on the left sidebar) > Script Properties > Add Script Property.

Add the following properties:

 | Property Key | Description | Example Value | 
 | TENANT_ID | Azure Active Directory Tenant ID | xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx | 
 | CLIENT_ID | App Registration Client ID | xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx | 
 | CLIENT_SECRET | App Registration Client Secret value | your-secret-value | 
 | SUBSCRIPTION_IDS | Comma-separated subscription IDs | sub-id-1,sub-id-2 | 
 | SHEET_NAME | Name of the target Google Spreadsheet | Azure Costs | 

 | Multiple SubscriptionsIf you have multiple Azure subscriptions, enter all subscription IDs in SUBSCRIPTION_IDS separated by commas with no spaces.E... | 


## 3.2 Initial Setup Steps
11.  Open the target Google Spreadsheet
12.  Go to Extensions > Apps Script
13.  Paste the full script into the editor
14.  Go to Project Settings > Script Properties and add all properties listed above
15. Run viewScriptProperties() to verify all values are stored correctly (values are partially masked in the log)
16.  Run syncAzureCosts() once manually to test and authorize the script
17.  Run createMonthlyTrigger() once to activate the automated schedule


# 4. How It Works

## 4.1 Execution Flow

 | Step | Function | Description | 
 | 1 | syncAzureCosts() | Main entry point. Orchestrates all steps. | 
 | 2 | getAzureAccessToken() | Authenticates with Azure AD using client credentials and retrieves a bearer token. | 
 | 3 | queryCostManagement() | Calls the Azure Cost Management Query API for each subscription to retrieve monthly cost data. | 
 | 4 | fetchBudgets() | Calls the Azure Consumption Budgets API to retrieve budget vs actual data for each subscription. | 
 | 5 | writeToGoogleSheets() | Writes cost data and budget data to their respective monthly tabs in Google Sheets. | 


## 4.2 Schedule
The script runs automatically via a time-based trigger on the 3rd of every month at 8:00 AM.

Example: When the trigger fires on February 3, 2025, it pulls all cost data for January 1 to January 31, 2025.


## 4.3 Authentication
The script uses OAuth 2.0 Client Credentials flow to authenticate with Azure AD.


# 5. Data Dictionary
Each monthly run creates two tabs in the Google Spreadsheet.


## 5.1 Cost Data Tab (e.g. 2025-01)
Contains the full monthly cost breakdown for all resources across all configured subscriptions.

 | Column | Source | Description | 
 | SubscriptionId | Script-injected | The Azure subscription ID the cost row belongs to. Added by the script before writing to the sheet. | 
 | Cost | API Aggregation | Total billed cost for the resource in the subscription's local billing currency for the month. | 
 | CostUSD | API Aggregation | Total cost converted to USD. Will match Cost if billing currency is already USD. | 
 | ResourceId | API Dimension | Full Azure resource ID path. Contains the resource name. Example: /subscriptions/{id}/resourceGroups/rg-prod/providers/Microsoft.Compute/virtualMac... | 
 | ResourceType | API Dimension | Azure resource type in namespace format. Example: microsoft.compute/virtualmachines | 
 | ResourceGroupName | API Dimension | The resource group the resource belongs to. | 
 | ServiceName | API Dimension | The Azure service category. Example: Virtual Machines, Azure SQL Database, Azure Kubernetes Service. | 
 | ResourceLocation | API Dimension | The Azure region where the resource is hosted. Example: eastus, southeastasia, westeurope. | 
 | MeterCategory | API Dimension | Top-level billing meter category. Example: Compute, Networking, Storage. | 
 | MeterSubCategory | API Dimension | Sub-level billing meter classification. Example: D-Series, LRS Redundancy, Single Database. | 
 | MeterName | API Dimension | The specific billing meter. Example: D2s v3, 10K Read Operations, vCore Hours. | 
 | BillingMonth | API Auto | The billing month the cost covers. Returned as the first day of the month. Example: 2025-01-01. | 


## 5.2 Budget vs Actual Tab (e.g. 2025-01 - Budgets)
Contains budget configuration and current spend data for each configured subscription.

 | Column | Source | Description | 
 | SubscriptionId | Script-injected | The Azure subscription ID the budget belongs to. | 
 | BudgetName | API | The name of the budget as configured in Azure Cost Management. | 
 | TimeGrain | API | The budget period. Values: Monthly, Quarterly, or Annually. | 
 | BudgetAmount | API | The total budget threshold amount configured in Azure. | 
 | Currency | API | The billing currency of the budget (e.g. USD, PHP, EUR). | 
 | CurrentSpend | API | The actual spend recorded so far against this budget. | 
 | Variance | Calculated | Remaining budget. Calculated as BudgetAmount minus CurrentSpend. Negative value means budget has been exceeded. | 
 | UtilizationPct | Calculated | Percentage of the budget consumed. Calculated as (CurrentSpend / BudgetAmount) x 100. | 
 | BudgetStartDate | API | The start date of the budget period. | 
 | BudgetEndDate | API | The end date of the budget period. | 


# 6. Sample Output

## 6.1 Cost Data Tab Sample

 | SubscriptionId | Cost | CostUSD | ResourceId (truncated) | ResourceType | ResourceGroupName | ServiceName | ResourceLocation | MeterCategory | MeterSubCategory | MeterName | BillingMonth | 
 | sub-id-1 | 450.00 | 450.00 | .../virtualMachines/vm-app-01 | microsoft.compute/virtualmachines | rg-production | Virtual Machines | eastus | Compute | D-Series | D2s v3 | 2025-01-01 | 
 | sub-id-1 | 185.20 | 185.20 | .../servers/sql-prod-01 | microsoft.sql/servers | rg-data | Azure SQL Database | eastus | Databases | Single Database | vCore | 2025-01-01 | 
 | sub-id-1 | 95.40 | 95.40 | .../storageAccounts/stprod01 | microsoft.storage/storageaccounts | rg-data | Storage | eastus | Storage | LRS Redundancy | 10K Read Ops | 2025-01-01 | 
 | sub-id-2 | 320.00 | 320.00 | .../virtualMachines/vm-staging-01 | microsoft.compute/virtualmachines | rg-staging | Virtual Machines | westeurope | Compute | D-Series | D2s v3 | 2025-01-01 | 
 | sub-id-2 | 110.30 | 110.30 | .../managedClusters/aks-staging-01 | microsoft.containerservice/managedclusters | rg-staging | Azure Kubernetes Service | westeurope | Compute | AKS | vCore Hours | 2025-01-01 | 


## 6.2 Budget vs Actual Tab Sample

 | SubscriptionId | BudgetName | TimeGrain | BudgetAmount | Currency | CurrentSpend | Variance | UtilizationPct | BudgetStartDate | BudgetEndDate | 
 | sub-id-1 | production-monthly-budget | Monthly | 2000.00 | USD | 1096.90 | 903.10 | 54.85% | 2025-01-01 | 2025-12-31 | 
 | sub-id-2 | staging-monthly-budget | Monthly | 800.00 | USD | 430.30 | 369.70 | 53.79% | 2025-01-01 | 2025-12-31 | 


# 7. Google Sheets Structure
The script automatically creates and manages tabs in the target spreadsheet.


## 7.1 Auto-Generated Tabs
Each monthly run creates exactly 2 new tabs. After several months of operation, the spreadsheet will look like this:

 | Tab Name | Type | Contents | 
 | 2025-01 | Cost Data | Full resource cost breakdown for January 2025 | 
 | 2025-01 - Budgets | Budget Data | Budget vs actual for January 2025 | 
 | 2025-02 | Cost Data | Full resource cost breakdown for February 2025 | 
 | 2025-02 - Budgets | Budget Data | Budget vs actual for February 2025 | 
 | 2025-03 | Cost Data | Full resource cost breakdown for March 2025 | 
 | 2025-03 - Budgets | Budget Data | Budget vs actual for March 2025 | 


## 7.2 Optional Manual Tabs
These tabs are not generated by the script but are recommended to add manually for reporting purposes:

 | Tab Name | Purpose | 
 | Summary | Formula-driven overview aggregating total costs across all monthly tabs for trend analysis and executive reporting. | 
 | Instructions | Internal documentation tab describing script properties, setup steps, and tab naming conventions for team reference. | 


# 8. Azure API Reference

## 8.1 APIs Used

 | API | Endpoint | Purpose | 
 | Azure AD Token | login.microsoftonline.com/{tenantId}/oauth2/v2.0/token | Obtain bearer token for authenticating API calls | 
 | Cost Management Query | management.azure.com/subscriptions/{id}/providers/Microsoft.CostManagement/query | Pull monthly cost and usage data | 
 | Consumption Budgets | management.azure.com/subscriptions/{id}/providers/Microsoft.Consumption/budgets | Pull budget configuration and current spend | 


## 8.2 API Version
- Cost Management Query API: 2023-11-01

- Consumption Budgets API: 2023-05-01


## 8.3 Rate Limits
The Azure Cost Management Query API is limited to approximately 14 calls per minute per subscription.


## 8.4 Cost of API Usage
There is no charge for calling the Azure Cost Management REST API.


# 9. Utility Functions
The script includes several utility functions that can be run manually from the Apps Script editor when needed:

 | Function | How to Run | Description | 
 | syncAzureCosts() | Run manually or via trigger | Main function. Pulls previous month cost and budget data and writes to Google Sheets. | 
 | createMonthlyTrigger() | Run once during setup | Creates a time-based trigger that runs syncAzureCosts() on the 3rd of every month at 8am. Deletes any existing trigger for the same function before... | 
 | viewScriptProperties() | Run for verification | Logs all stored script properties to the Apps Script execution log. Sensitive values (TENANT_ID, CLIENT_ID, CLIENT_SECRET) are partially masked. | 


# 10. Maintenance & Troubleshooting

## 10.1 Routine Maintenance

 | Task | Frequency | Steps | 
 | Rotate Client Secret | Before expiry date | Create new secret in Azure AD App Registration > Update CLIENT_SECRET in Script Properties > Delete old secret in Azure. | 
 | Verify trigger is active | Quarterly | In Apps Script editor, go to Triggers (clock icon on left sidebar) and confirm the syncAzureCosts monthly trigger is listed. | 
 | Review execution logs | Monthly after run | In Apps Script editor, go to Executions (list icon on left sidebar) to confirm the monthly run completed successfully. | 


## 10.2 Common Issues

 | Error / Symptom | Likely Cause | Resolution | 
 | Token error: invalid_client | CLIENT_ID or CLIENT_SECRET is incorrect or the secret has expired | Verify values in Script Properties. Rotate the secret in Azure if expired. | 
 | API error: Authorization_RequestDenied | App Registration does not have Cost Management Reader role on the subscription | Go to the subscription in Azure Portal > IAM > add role assignment for Cost Management Reader to the App Registration. | 
 | API error: 404 Not Found | SUBSCRIPTION_ID is incorrect or subscription does not exist | Verify the subscription ID in Script Properties matches the actual subscription in Azure Portal. | 
 | No budget data found | No budgets configured in Azure Cost Management for that subscription | Create budgets in Azure Portal > Cost Management > Budgets. The script will pick them up on the next run. | 
 | Tab not created in Sheets | Script execution failed silently | Check the Executions log in Apps Script editor for error details. | 
 | Script runs but sheet is empty | API returned zero rows (no cost data for the period) | Verify the subscription has active resources and the App Registration has the correct role assignment. | 


# 11. Known Limitations

 | Limitation | Detail | Workaround | 
 | Tags not exported | The Azure Cost Management Query API does not return resource tag values as columns in the query response. | Tags can be fetched separately via the Azure Resource Graph API. This can be added as an enhancement in a future version. | 
 | Cost data delay | Azure may take 2-3 days to fully settle costs from the last few days of a month. | The trigger runs on the 3rd of the month to allow time for costs to be finalized. | 
 | ResourceId length | The full ResourceId path is long and may appear truncated in Google Sheets cells. | Use the ResourceGroupName and ServiceName columns for readability. Apply column width adjustment in Sheets if needed. | 
 | Apps Script execution timeout | Google Apps Script has a maximum execution time of 6 minutes. | This is unlikely to be hit for typical subscription sizes. If you have thousands of resources, consider splitting subscriptions across multiple scr... | 


# 12. Change Log

 | Version | Date | Author | Changes | 
 | 1.0 | February 2025 | Delivery Management | Initial implementation. Monthly cost and budget export for multiple subscriptions using Google Apps Script and Azure Cost Management REST API. | 


# Agile Tower Aurora Process

---


# Agile Ceremonies Guide
Purpose: Define recurring Agile ceremonies within the Triad operating model, including purpose, inputs, outputs, and facilitation.

## 1. Backlog Review
What is this Ceremony?
A prioritization session to evaluate backlog items based on business value, urgency, and risk before they enter refinement.Participants:
- Product Managers (PMs)

- Delivery Managers (DMs)

- CSMs

- Alpha Representatives

Inputs:
- Updated backlog tickets

- Risk assessment

- Urgency indicators

- Business impact context

Goal / Output:
- Ordered and prioritized backlog

- Agreement on what moves to refinement

- Clear top-priority items

Facilitator:
- Product Manager / Delivery Manager


## 2. Team / Triad Refinement & Core Refinement
What is this Ceremony?
A two-part refinement ceremony to prepare work for the sprint and coordinate across Triads:- Part 1 &ndash; Team/Triad Refinement: Triads refine backlog items individually.

- Part 2 &ndash; Core Refinement: Triads present refined items to the Core group for feedback, dependency discussion, and alignment.


### Part 1: Team / Triad Refinement
Purpose:
Internal refinement where each Triad clarifies, estimates, and prepares backlog items.Schedule:
1 Hour per TriadParticipants:
Full Triad TeamInputs:
- Prioritized backlog

- Complete technical details for tickets

- Acceptance criteria

Goal / Output:
- Tickets refined with story points

- Technical risks identified

- Items prepared for Core Refinement

Facilitator:
Triad Team Lead or rotation within the team### Part 2: Core Refinement
Purpose:
Cross-triad session to present refined items, discuss dependencies, and align scope.Schedule:
30 Minutes per Triad presentationParticipants:
- 1 Representative per Triad

- Delivery Managers

- Product Managers

Inputs:
- Triad-refined backlog items

- Declared dependencies

- Story points assigned

Goal / Output:
- Cross-triad dependencies identified

- Feedback incorporated

- Scope and priorities aligned for the sprint

- Triad backlog items finalized

Facilitator:
- Delivery Manager (Primary)

- Product Manager (for clarifications or business decisions)


## 3. Team Daily Standup (DSM)
Purpose:
Daily alignment within each Triad to track progress and surface blockers.Participants:
All Triad MembersInputs:
- Updated Jira tickets

- Clear task ownership

- Blocker visibility

Goal / Output:
- Daily alignment

- Blockers identified

- Clear next steps

Facilitator:
Rotational within the team## 4. Core DSM (All Triads)
Purpose:
Cross-triad alignment meeting to manage dependencies and escalations.Participants:
- 1 Representative per Triad

- Delivery Managers

Inputs:
- Team updates

- Dependency concerns

- Cross-team blockers

Goal / Output:
- Visibility of cross-team risks

- Early escalation of blockers

- Coordinated resolution actions

Facilitator:
Delivery Manager## 5. Replenishment
Schedule:
Monday, 11:30 AM &ndash; 12:00 NNPurpose:
Selection and confirmation of the 1-week Sprint Backlog.Participants:
- Triad Team

- PM

- DM

Inputs:
- Refined backlog

- Capacity visibility

- Current sprint context

Goal / Output:
- Finalized 1-week Sprint Backlog

- Backlog list shared with PMs/DMs

Facilitator:
Rotation within the team## 6. Release Preparation
Purpose:
Pre-release alignment to ensure readiness before deployment.Participants:
- Developers

- Platform Operations

- Delivery Managers

Inputs:
- Completed tickets

- Updated release checklist

- Release notes draft

- Deployment schedule

Goal / Output:
- Confirmed release readiness

- Approved release checklist

- Finalized release notes and summary

Facilitator:
Delivery Manager## 7. Release Execution
Purpose:
Deployment of product updates to production.Participants:
- Developers

- Platform Operations

Inputs:
- Approved release checklist

- Final code merge

- Deployment plan

Goal / Output:
- Successful deployment

- Production validation

- Updated release documentation

Facilitator:
Platform Operations Lead## 8. Monthly Core Retrospective
Schedule:
Every 25th of the MonthPurpose:
Structured reflection to evaluate team performance, metrics, and improvement areas.Participants:
- All Triads

- PMs

- DMs

Inputs:
- Sprint metrics (Health Check)

- Issue/Concern log

- Previous retro action items

Agenda:
- Ice Breaker (optional, rotating)

- Metric Review (Team Presentations)

- Issues & Concerns

- Action Items & Owners

Goal / Output:
- Clear improvement action items

- Assigned accountability

- Tracked follow-through

Facilitator:
Rotational (starts with DMs, rotates monthly)## 9. Roles & Responsibilities

### Delivery Manager (DM)
- Oversees Agile process adherence

- Facilitates ceremonies such as Core Refinement, Core DSM, and Release Preparation

- Tracks progress, escalates blockers, and ensures cross-triad alignment


### Developers
Sub-Roles:
- Build Master: Handles deployment coordination, build validation, and release execution

- Support Master: Rotational role managing ticket triage, urgent fixes, and support handoffs

Responsibilities:
- Develop, test, and deliver assigned tickets

- Update Jira tickets regularly

- Collaborate with QA, Product, and UI/UX


### QA
- Validate functionality against acceptance criteria

- Create and execute test cases

- Report defects and verify fixes


### Product Owner (PO)
- Define and prioritize backlog items

- Clarify requirements and business value

- Accept completed stories based on Definition of Done


### UI/UX
- Design user interfaces and user experiences

- Provide design specifications and assets for development

- Review implemented features for adherence to design standards


# What&rsquo;s Next?
- Ticket preparation - 2026/3/2 c/o Jona, Belle

- Claude setup - until March 3 c/o ALL

- Core Aurora Refinement - 2026/3/3

- Development start - 2026/3/4
