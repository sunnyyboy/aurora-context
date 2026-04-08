## 35. AI and Automation Tools

### 35.1 Automation KB Articles

---


### 35.2 AI Assisted PI Planning Chatbot/Board

---


#### 35.21 1. Overview
This document describes the process, architecture, and functional behavior of the PI Planning Stakeholder Chatbot, designed to streamline communication between Delivery Managers (DMs) and stakeholders during and after Product Increment (PI) Planning.
The chatbot enables stakeholders to query the status of PI-planned itemsâ€”specifically whether an item is committed and when it is expected to be releasedâ€”based on information sourced from a Google Sheet maintained by DMs and JIRA tickets linked to PI-scoped work.

#### 2. Objectives
The main goals of this chatbot solution are:
- Streamline stakeholder communication regarding PI-committed items.

- Provide real-time, self-service access to alignment information without needing manual follow-ups.

- Reduce repetitive queries typically handled by DMs during PI planning and execution.

- Ensure transparency on scope commitment, delivery expectations, and release timelines.


#### 3. Current Problem
During PI Final Review, stakeholders often need clarity on:
- Which items are committed vs uncommitted.

- What specific features or changes each item includes.

- Expected release timelines for committed work.

- The relationship between PI items and JIRA tickets (scope, fix version, release schedule).

This currently requires manual checking by DMs, repeatedly answering the same questions across many teams.

#### 4. Proposed Solution
Introduce a Stakeholder Chatbot that retrieves information from a structured Google Sheet and JIRA to answer stakeholder queries automatically.
Stakeholders can ask questions such as:
- "Is Item ABC-123 committed?"

- "What scope for JIRA ticket XYZ-789?"

- "When will Item X be released?"

The bot returns:
- Commitment item status

- JIRA ticket details

- Item description and scope

- Fix version

- Expected release date


#### 5. Process Flow

##### 5.1 Input Data Preparation
Delivery Managers will maintain a Google Sheet PI Board with mandatory fields:
| Field Name | Description | 
| --- | --- | 
| Quarter/PI | Quarter and PI of the item | 
| Team | Team who will be handling the commitment | 
| Objective Type | Commitment type if Olympus MVP, Olympus Enterprise, DORA, NFR, or BAU | 
| Objective Name | Objective name on what is committed | 
| Jira Ticket | Optional brief description | 
This Google Sheet serves as the single source of truth for the chatbot.

##### 5.2 Chatbot Workflow
Stakeholder sends a question
Example:- "When is the release date for ABC-123?"

- "Is the Checkout Optimization item committed?"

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
Example response:Item ABC-123 â€” Checkout Optimization
Status: Committed for PI-2
Scope: Improve checkout flow performance, reduce load time, fix cart persistence issues
Fix Version: Checkout-Q3-2025
Release Date: August 15, 2025## 6. Functional Requirements

##### 6.1 Chatbot Requirements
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


##### 6.2 Delivery Manager Requirements
DMs must:
- Update the Google Sheet this in turn will replace the PI Final Review.

- Ensure:
Committed/uncommitted status is correct.

- JIRA ticket IDs are valid.

- Jira tickets are tagged with the appropriate fix version (if applicable)

Ensure that the fix versions are always updated with the release date

#### 7. Technical Architecture

##### 7.1 Data Sources
- Google Sheet
Stores commitment status and PI-indexed items.

JIRA Cloud / Server
- Stores detailed metadata and release information.


##### 7.2 Components
- Chatbot front-end (n8n)

- Middleware/API layer to:
Read Google Sheet via Google API

- Query JIRA via REST API

- Format responses


#### 8. Example Interactions

##### Example 1  Commitment Check
Stakeholder:
"Is the Data Migration item committed?"Bot:
> Data Migration (JIRA: MIG-202)
Status: Committed for Q1PI-2
Fix Version: Payroll [API] 1.33.0
Expected Release: March 3, 2026

##### Example 2  Release Date Inquiry
Stakeholder:
"When is DEF-110 releasing?"Bot:
> DEF-110 â€” User Profile Enhancements
Status: Committed
Fix Version: HR [Web] 1.140
Release Date: June 10, 2025

##### Example 3  Uncommitted Item Query
Stakeholder:
"Is the Payments UI modernization happening this PI?"Bot:
> Payments UI Modernization (JIRA PAY-443)
Status: Not committed for this PI
No release date assigned.

#### 9. Error Handling
| Condition | Bot Response | 
| --- | --- | 
| Item not found | It looks like the <item> item isn't listed in the current PI‑plan data I just pulled. The plan only shows the committed and uncommitted objec... | 
| JIRA ticket invalid | "The JIRA ticket seems invalid or inaccessible." | 
| Fix version missing | "This item does not yet have a fix version assigned." | 
| Release date missing | "The release date has not yet been published for this fix version." | 

#### 10. Roles & Responsibilities
| Role | Responsibility | 
| --- | --- | 
| Delivery Managers | - Maintain Google Sheet accuracy
- Maintain integration code, APIs, and NLP models |
| Product Managers | Ensure JIRA ticket metadata is correct | 
| Stakeholders | Use chatbot to retrieve necessary PI-related information | 

#### 11. Future Enhancements (Optional)
- Allow subscription to updates (e.g., "Notify me if release date changes").

- Lookerstudio dashboard for a broader overview of the Product Increments per Quarter (with filtering per team, Quarter and PI)


### 35.3 n8n chatbot for JIRA ticket inquiries

---


#### Overview
This article explains how to use the n8n AI Agent that provides quick, human readable summaries of JIRA tickets directly from the chat interface.
The KB uses an example JIRA ticket (EAB-898) to demonstrate how the agent responds and how users should interact with it.

#### What the AI Agent Does
The n8n AI Agent performs the following tasks:
- Retrieves information from a JIRA ticket based on the ticket key provided by the user.

- Summarizes fields such as status, assignee, last update date, and resolution.

- Creates a plain language explanation of what the ticket means.

- Highlights critical details like root cause, recent changes, and overall outcome.

- Provides the option to request additional details such as change log entries or linked tickets.

This allows team members to get rapid insights without manually reviewing long tickets.

#### Example Output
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


#### How to Use the AI Agent in n8n

##### 1. Open the n8n Chat Interface
Access the AI Agent through the n8n interface where the chat module is configured.
https://automations.agileatsprout.org/webhook/049a56fd-7cf2-46b6-abe9-b24d41ecc092/chat

##### 2. Ask About a JIRA Ticket
Simply type a question such as:
- What is the update on EAB-898

- Give me the status of ticket EAB-1423

- Summarize ticket SHR-552

The agent will fetch the ticket and return a structured summary similar to the example above.

##### 3. Request Additional Information (Optional)
You may ask follow up questions, for example:
- Show me the change log

- What version was the fix deployed in

- List the attachments

- What other tickets are linked to this one

The agent will retrieve the requested details if available.

#### Requirements and Configuration Notes
To ensure the n8n AI Agent works correctly:
- The JIRA credentials and API access must be configured in n8n.

- The workflow powering the agent must include nodes for authentication, JIRA lookups, and AI response formatting.

- The chat interface must be enabled for user interactions.

You may customize the workflow to adjust formatting, restrict fields, or integrate additional systems.

#### 26.12 Best Practices
- Always provide the ticket key exactly as it appears in JIRA.

- Avoid including confidential content in prompts if your AI workspace has broader visibility.

- If the agent cannot find a ticket, double check the project code and number.

- Encourage users to use follow up questions for deeper details instead of scanning JIRA manually.


### 35.4 n8n AI Agent for Automated Incident Report Draft Generation

---


#### Overview
This Knowledge Base article explains how to use the n8n AI Agent that automatically generates structured Incident Report Drafts directly through the n8n chat interface.
The agent transforms a user prompt (for example, a ticket number or an incident description) into a formatted incident report that can be pasted into Confluence or shared with internal teams.The agent is designed to significantly reduce manual effort in preparing timelines, executive summaries, and impact assessments.

#### What the AI Agent Does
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

#### Example Output Structure
Below is the format the agent uses when producing an Incident Report Draft.
The example is based on ticket EAB 898 and matches the layout shown in your screenshot.### Incident Report - Draft
Ticket: EAB 898 - Flexible Schedules per Day - Overtime type not allowed for shift type
Jira Link: https://sproutq.atlassian.net/browse/EAB 898
Created: 17 Feb 2025 11:21 UTC+8
Current Status: Done
Assignee: Argie Ca&ntilde;izares### 1. Executive Summary
The agent writes a concise overview of the incident, including who was affected, how long the issue persisted, and the nature of the error.

##### 2. Timeline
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

##### 3. Impact Assessment
The agent summarizes:
- Number of affected clients

- Volume of errors or failed transactions

- Workarounds used

- Manual effort required

- Internal alignment or escalations

- Any downstream or related system impact

This helps stakeholders quickly understand the scope of the issue.

#### How to Use the AI Agent in n8n

##### 1. Open the n8n Chat Interface
Go to the n8n instance where the chat interface is enabled for your workspace.

##### 2. Request an Incident Report
Type a prompt such as:
- Create an incident report draft for EAB 898

- Generate an incident timeline for ticket PAY 552

- Summarize the incident and produce a draft report for this description: [paste details]

The agent will fetch the required data and generate the formatted document.

##### 3. Refine the Output (Optional)
After receiving the draft, you can ask follow up questions:
- Shorten the executive summary

- Add a root cause section

- Include remediation steps

- Convert this into a post mortem format

- Format it for Confluence headings

The agent will update the draft accordingly.

##### 4. Copy and Paste to Confluence
Once satisfied, simply copy the output and paste it into the intended Confluence page.

#### Configuration Notes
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

#### 26.12 Best Practices
- Provide a clear ticket number or a detailed incident description.

- Use follow up prompts to refine or expand the draft.

- Validate the timeline against JIRA before publishing.

- Avoid including confidential client details unless required and allowed.

- Review and finalize the draft before sharing externally.


### 35.5 n8n Automated Release Notes Guide

---


#### Links
Form Access: https://automations.agileatsprout.org/form/da9538d7-31bf-460b-a6c9-7380b64dbbfe
Notification space: Agile Automation Notif Space (https://mail.google.com/mail/u/0/#chat/space/AAAAWBF4rx4)
n8n: automations.agileatsprout.org

#### Usage guide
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

#### Flow chart

#### Dependency
- Due to the solution is self hosted, usage will be available during working hours (9am-6pm)

- Paid services:
https://htmlcsstoimg.com/ subscription (Php 650 per month) for 1000 conversions
Resorted to paid service due to encountered inconsistent issues with gotenberg, chromium, and other solutions

domain: agileatsprout.org (for 1 year)


### 35.6 Agile metrics through automation

---


### 35.7 Sprint Metrics Automation - Documentation

#### Overview
This Google Apps Script automates the calculation of comprehensive agile sprint metrics by integrating JIRA API data with Google Sheets.

#### Purpose
This automation helps teams:
- Track sprint performance metrics automatically

- Measure team velocity and capacity

- Monitor scope changes and commitment accuracy

- Analyze work patterns (planned vs. unplanned vs. advance work)

- Generate data-driven insights for sprint planning and retrospectives


#### Metrics Calculated
The automation calculates 20 comprehensive metrics for each sprint:

##### Basic Sprint Information (Columns A-E)

###### A: Sprint Name
- Source: JIRA Sprint name

- Example: "Sprint 16", "Sprint 17"

- Purpose: Unique identifier for the sprint


###### B: Start Date
- Source: JIRA Sprint start date

- Format: ISO 8601 (e.g., "2024-10-15T08:00:00.000Z")

- Purpose: When the sprint officially began


###### C: End Date
- Source: JIRA Sprint planned end date

- Format: ISO 8601 (e.g., "2024-10-29T17:00:00.000Z")

- Purpose: Scheduled completion date


###### D: Complete Date
- Source: JIRA Sprint actual completion date

- Format: ISO 8601 (e.g., "2024-10-29T17:22:23.622Z")

- Purpose: When the sprint was actually closed

- Note: Empty for active sprints


###### E: Total Issues
- Calculation: Count of all issues in the sprint that match allowed issue types

- Allowed Types: Story, Bug, Task, Investigation

- Example: 25

- Purpose: Total volume of work items processed


##### Lead Time & Cycle Time (Columns F-G)

###### F: Average Lead Time
- Definition: Average time from issue creation to completion

Calculation:
- Format: Human-readable (e.g., "14 days, 19 hours, 55 minutes, 23 seconds")

- Example: "14 days, 8 hours, 23 minutes, 12 seconds"

- Purpose: Measures total time in the system

- Use Case: Predict delivery timelines for new features


###### G: Average Cycle Time
- Definition: Average time from when work starts to when it's completed

Calculation:
- In Progress Statuses: "In Progress", "Ready For QA", "Testing", "Ready For Staging"

- Done Statuses: "Done"

- Format: Human-readable (e.g., "10 days, 2 hours, 34 minutes, 12 seconds")

- Example: "8 days, 5 hours, 15 minutes, 30 seconds"

- Purpose: Measures actual work time (excluding queue time)

- Use Case: Identify bottlenecks in the development process

Note: Uses JIRA changelog to track status transitions. Requires ?expand=changelog in API calls.

##### Commitment Metrics (Columns H-J)

###### H: Committed Planned Ticket Count
- Definition: Number of "For Release" tickets committed at sprint start

Calculation:
- Ticket Type Source: JIRA customfield_10064

- Example: 20

- Purpose: What the team committed to deliver

- Use Case: Compare against what was actually delivered


###### I: Committed Planned Total Story Points
- Definition: Sum of story points for committed planned tickets

Calculation:
- Story Points Source: JIRA customfield (10016, 10026, or 10089)

- Example: 45

- Purpose: Planned capacity for the sprint

- Use Case: Sprint planning for future iterations


###### J: % Planned Development Done
- Definition: Percentage of committed tickets that were actually started during the sprint

Calculation:
- Example: 85.0 (means 85% of planned work was started)

- Format: Decimal with 1 decimal place

- Purpose: Measures planning accuracy and commitment

- Healthy Range: >80%

- Use Case: Identify if team over-commits or if priorities shift mid-sprint


##### Scope Change Metrics (Columns K-L)

###### K: Added Tickets
- Definition: Tickets added to the sprint after it started

Calculation:
sprint_start_date
]]>- Example: 5

- Purpose: Measures scope creep

- Healthy Range: <3 per sprint

- Use Case: Identify patterns of mid-sprint additions


###### L: Dropped Planned Tickets
- Definition: Committed "For Release" tickets that were not completed during the sprint

Calculation:
- Example: 3

- Purpose: Tracks work that was de-scoped or incomplete

- Healthy Range: <3 per sprint

- Use Case: Retrospective discussions on why work was dropped


##### Completion Metrics (Columns M-P)

###### M: Velocity (Story Points)
- Definition: Total story points completed for "For Release" tickets during the sprint

Calculation:
- Example: 38

- Purpose: Primary metric for sprint planning

- Use Case:
Historical velocity = average of last 3-5 sprints

- Use to predict capacity for next sprint

- Track team performance over time


###### N: Number of Tickets Done
- Definition: Total count of tickets completed during the sprint (all types)

Calculation:
- Example: 22

- Purpose: Throughput measurement

- Use Case: Track team productivity independent of story points


###### O: Total Done Planned Tickets
- Definition: Count of committed planned tickets that were completed

Calculation:
- Example: 17

- Purpose: Commitment vs. delivery comparison

- Formula Check: Committed (H) = Done Planned (O) + Dropped (L)


###### P: Total Planned Story Points Completed
- Definition: Story points from completed committed planned tickets

Calculation:
- Example: 38

- Purpose: Should match or be close to Velocity (M)

- Note: May differ from Velocity if non-"For Release" work was completed


##### Additional Tracking (Column Q)

###### Q: Total Added Tickets Count
- Definition: Duplicate of column K (Added Tickets)

- Purpose: Redundant column for backward compatibility

- Recommendation: Can be hidden or removed


##### Work Type Breakdown (Columns R-S)

###### R: Total Unplanned Ticket Story Points
- Definition: Story points from tickets marked as "Unplanned Work"

Calculation:
- Ticket Type Source: JIRA customfield_10064

- Example: 8

- Purpose: Quantify reactive work (bugs, incidents, urgent requests)

- Use Case:
Track interruption patterns

- Reduce unplanned work over time

- Plan capacity for known unplanned work


###### S: Total Advance Work Story Points
- Definition: Story points from tickets that are NOT "For Release" but had status updates during the sprint

Calculation:
- Ticket Types Included: "Advance Work", "Technical Task", "Admin Task", "For Investigation"

- Example: 12

- Purpose: Track work done ahead of schedule or outside normal sprint planning

- Use Case:
Balance advance work with committed work

- Identify proactive technical debt reduction


##### Duplicate Tracking (Column T)

###### T: Total Dropped Planned Tickets
- Definition: Duplicate of column L (Dropped Planned Tickets)

- Purpose: Redundant column for backward compatibility

- Recommendation: Can be hidden or removed


#### Technical Implementation

##### Data Sources

###### Input: Sprint Details Sheet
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


###### External API: JIRA
- Base URL: https://sprouthq.atlassian.net

- Authentication: Basic Auth (Email + API Token)

- Endpoints Used:
/rest/agile/1.0/sprint/{sprintId}/issue - Get sprint issues

- /rest/agile/1.0/issue/{issueKey}?expand=changelog - Get issue details with history


###### Output: Sprint Metrics Sheet
- Location: Google Sheets

- Sheet Name: "Sprint Metrics"

- Columns: 20 columns (A-T) as documented above


##### JIRA Custom Fields

###### Required Custom Fields:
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


##### Status Workflow Mapping

###### In Progress Statuses (Start of Cycle Time)
- "In Progress"

- "Ready For QA"

- "Testing"

- "Ready For Staging"


###### Done Statuses (End of Lead/Cycle Time)
- "Done"

Configuration: Update these arrays in Config.gs if your JIRA uses different status names.

##### Processing Modes

###### Mode 1: active_only
- Processes only currently active sprints

- Use Case: Minimal processing, only current sprint


###### Mode 2: active_and_recently_closed  Recommended
- Processes active sprints + recently closed sprints

- Default Window: 7 days

- Use Case: Catches late ticket updates after sprint closure

- Performance: Processes 1-3 sprints typically


###### Mode 3: all
- Processes all sprints in the Sprint Details sheet

- Use Case: Initial data backfill or historical recalculation

- Warning: Slow for many sprints

Configuration: Set in Config.gs PROCESS_MODE variable

#### Calculation Examples

##### Example Sprint Data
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


##### Resulting Metrics:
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

#### Use Cases & Insights

##### 23.2 Sprint Planning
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

##### Initial Setup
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


##### Maintenance Tasks

###### Weekly:
- Verify automation ran successfully

- Spot-check metrics accuracy


###### Monthly:
- Review status name mappings (if JIRA workflow changes)

- Verify custom field IDs still valid


###### Quarterly:
- Review processing mode settings

- Clean up old sprint data if needed


##### Troubleshooting

###### Problem: All metrics show 0
Cause: Status names don't match JIRA
Solution:1. Run "Discover JIRA Statuses" from menu

2. Update IN_PROGRESS_STATUSES and DONE_STATUSES in Config.gs

3. Re-run calculation


###### Problem: Story points are all 0
Cause: Wrong custom field ID
Solution:1. Check JIRA for story points field ID

2. Update getStoryPoints() function in Code.gs

3. Add your field ID to the list


###### Problem: "No sprints to process"
Cause: Filter mode too restrictive
Solution:1. Check Sprint Details sheet has data

2. Verify "state" column values (should be: active, closed, or future)

3. Temporarily change PROCESS_MODE to 'all' in Config.gs


#### Formulas (Next Iteration)

##### Commitment Accuracy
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

### 35.8 2026 Agile Metrics Automation

---

Scrum vs Kanban Projects
- If a team will be using kanban, the project should have a scrum board where the sprints will be created (this can be done through automation)
The scrum board will primarily be used ONLY for tracking PI commitments and planned items

- kanban team's sprints will be of [PI details] [Team Name]: Cycle [cycle number]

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

### 35.9 Complete Column Documentation & JIRA Data Requirements for Sprint Metrics

---


### 35.10 Complete Column Documentation & JIRA Data Requirements

#### Table of Contents
1. Sprint Details Sheet

2. Consolidated Metrics Sheet

3. JIRA Data Requirements

4. How Data Flows

5. Troubleshooting


### 35.11 Sprint Details Sheet
This sheet tracks metadata about each sprint discovered from JIRA.

#### Column 1: Sprint ID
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

#### Column 10: Calculation Status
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

##### 3. Data Processing Example
Sprint 123 has 3 issues:
Issue ABC-1:
jsonwide760Script Processing:
jswide760# Troubleshooting

#### Common Issues

##### Issue 1: Story Points Not Appearing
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


##### Issue 4: All Tickets Show as "Added"
Symptom: Committed Planned Tickets = 0
Cause: Changelog not showing sprint additions before start date
Solution:
- Ensure tickets were actually added before sprint start

- Check JIRA changelog manually

- Verify sprint start date is correct


##### Issue 5: Subtasks Inflating Counts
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


#### Summary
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

#### Key Changes from Previous Logic

##### Old Logic (Date-only based):
- Only checked if ticket was added before/at sprint start

- Simple date comparison: addedDate <= sprintStartDate


##### New Logic (Ticket Type + Date based):
- Primary: Checks Ticket Type field first
If Type is set and NOT "Unplanned Work" or "Advance Work" → Counted as Committed Planned

- This allows tickets added mid-sprint to still be counted as planned if properly categorized

Fallback: Uses date comparison when Ticket Type is empty/null
- Falls back to original logic: addedDate <= sprintStartDate


##### Benefits of New Logic:
1. More accurate classification - Respects your team's ticket categorization

2. Handles mid-sprint planning adjustments - Properly categorized tickets can be added mid-sprint and still count as planned

3. Backward compatible - Works with tickets that don't have Ticket Type set

4. Separates unplanned work clearly - "Unplanned Work" and "Advance Work" are explicitly excluded


##### Impact on % Planned Development Done:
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


### 35.12 DM Agent Automation Deployment

---

Automated Deployment Process
Technical Documentation

### 35.21 1. Overview
This document describes the automated deployment pipeline that monitors the dm-agent and support-agent Git repository for changes and automatically rebuilds and restarts the Docker containers when a new commit is detected.

| The system uses Windows Task Scheduler to trigger a Bash script (via Git Bash) at regular intervals and on system events. If a change is detected i... | 


### 35.14 2. Script Files
All scripts are located in the following directory:
C:\Users\sprintcalendar_sprou\Desktop\Scripts\

| File | Location | Purpose | 
| check-and-deploy-dm-agent.sh | Desktop\Scripts\ | Change detection â€” compares local vs remote Git commit hashes | 
| deploy-dashboard.sh | Desktop\Scripts\ | Deployment â€” pulls latest code and rebuilds Docker containers | 
| register-task.ps1 | Desktop\Scripts\ | One-time setup â€” registers the Windows Scheduled Task | 
| deploy.log | Desktop\Scripts\ | Auto-generated log file of all runs and outcomes | 


### 35.15 3. How It Works

#### 3.1 Change Detection (check-and-deploy-dm-agent.sh)
This is the main script triggered by the Windows Scheduled Task. It follows this logic:

| # | Step | Description | 
| 1 | git fetch | Fetches the latest commit info from origin/main without modifying local files | 
| 2 | Compare hashes | Compares the local HEAD commit hash against the remote origin/main hash | 
| 3 | Decide | If hashes match â€” no changes, logs 'No changes detected' and exits | 
| 4 | Deploy | If hashes differ â€” logs 'Change detected' and calls deploy.sh | 
| 5 | Log result | Logs the outcome and timestamp to deploy.log | 

| git fetch is used deliberately instead of git pull. Fetching only downloads metadata and does not modify working files, making it safe for change d... | 


#### 3.2 Deployment (deploy.sh)
This script is called only when a change is detected. It performs the following actions in sequence:

- Step 1 â€” Navigates to the dm-agent-dashboard repository folder

- Step 2 â€” Runs git pull to apply the latest commits from origin/main

- Step 3 â€” Navigates to the n8n folder

- Step 4 â€” Runs docker compose down dashboard to stop the running container

- Step 5 â€” Runs docker compose build dashboard to rebuild the Docker image

- Step 6 â€” Runs docker compose up -d dashboard to start the container in detached mode


### 35.16 4. Windows Scheduled Task
The task named AutoDeploy-DM-Dashboard is registered in Windows Task Scheduler and is configured with three triggers:

| Trigger | When It Fires | Purpose | 
| AtLogOn | Every time the user logs in | Covers restarts and new sessions | 
| AtStartup | When Windows boots | Safety net for system restarts | 
| Every 15 minutes | Continuously throughout the day | Ensures changes are caught without manual intervention | 

| The task runs at the highest privilege level (Run as Administrator) and is configured to retry up to 3 times with a 1-minute interval if it fails. ... | 


### 35.17 5. Logging
Every run of check-and-deploy.sh appends a timestamped entry to deploy.log located in the Scripts folder.

[Fri Feb 27 08:00:01 2026] No changes detected.
[Fri Feb 27 08:15:01 2026] No changes detected.
[Fri Feb 27 08:30:01 2026] Change detected. Running deploy...
[Fri Feb 27 08:31:45 2026] Deploy finished.


### 35.18 6. Prerequisites
The following must be installed and running for the deployment pipeline to work:

- Git Bash â€” Git for Windows (Git Bash) installed at C:\Program Files\Git\

- Docker Desktop â€” Docker Desktop must be running before the task fires (set Docker Desktop to start on Windows login)

- Repository â€” The dm-agent-dashboard repository must already be cloned locally

- Remote tracking â€” git fetch origin main must have been run at least once manually to initialize the remote tracking branch


### 35.19 7. Managing the Scheduled Task

#### Register / Update the Task
Run register-task.ps1 in PowerShell as Administrator.
cd C:\Users\sprintcalendar_sprou\Desktop\Scripts
.\register-task.ps1


#### Verify the Task
Get-ScheduledTask -TaskName "AutoDeploy-DM-Dashboard"


#### Run the Task Manually
Start-ScheduledTask -TaskName "AutoDeploy-DM-Dashboard"


#### Remove the Task
Unregister-ScheduledTask -TaskName "AutoDeploy-DM-Dashboard" -Confirm:$false


### 35.20 Azure Cost Management Google Sheets Integration Technical Implementation Guide

---

@@user @@user
Please refer to this documentation on how we will be able to export Azure Costs and store the data in google sheets to ensure that we will be able to retain historical data of our infrastructure costs and can be used as reference for any reporting neededGoogle sheet: https://docs.google.com/spreadsheets/d/1aSxiCZoTtFjAf7FY2j9P_fYF8K2gFrwPXpCBADgpUt0/edit?usp=sharing
Transition Recording:
https://drive.google.com/file/d/19DwRuGa0xfiqNrnSE1HvTcJfqX_oDbUX/view

### 35.21 1. Overview
This document describes the implementation of an automated monthly Azure cost export solution using Google Apps Script.


#### 1.1 Purpose
The primary goals of this implementation are:
- Provide monthly visibility into Azure infrastructure spend across all subscriptions

- Track actual costs against configured budgets per subscription

- Eliminate manual cost reporting by automating data extraction on a scheduled basis

- Maintain a historical cost record within Google Sheets for trend analysis


#### 1.2 Architecture Overview

| Component | Tool / Platform | Purpose | 
| Authentication | Azure AD App Registration | Service principal used to authenticate API calls | 
| Data Source | Azure Cost Management REST API | Provides cost, usage, and budget data | 
| Automation | Google Apps Script | Executes the data pull and writes to Sheets | 
| Scheduler | Apps Script Time-Based Trigger | Runs automatically on the 3rd of every month | 
| Output | Google Sheets | Stores monthly cost and budget data in dedicated tabs | 


### 35.22 2. Prerequisites

#### 2.1 Azure Requirements
Before setting up the script, the following must be configured in Azure:


##### Azure AD App Registration
1. Go to Azure Portal > Azure Active Directory > App Registrations

1. Click New Registration and provide a name (e.g. cost-export-service)

1. Note down the Tenant ID and Client ID from the Overview page

1. Go to Certificates & Secrets > New Client Secret

1. Set an expiry period and note down the Client Secret value immediately after creation


##### Role Assignment
1. Go to each Subscription > Access Control (IAM)

1. Click Add Role Assignment

1. Select the Cost Management Reader role

1. Assign it to your App Registration

10.  Repeat for each subscription you want to include in the export

| Important: Client Secret ExpiryAzure Client Secrets have an expiry date. When the secret expires, the script will fail to authenticate.Set a calend... | 


#### 2.2 Google Requirements
- A Google account with access to Google Sheets and Google Apps Script

- A blank Google Spreadsheet where the script will write data

- Editor access to the spreadsheet


### 35.23 3. Setup & Configuration

#### 3.1 Script Properties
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


#### 3.2 Initial Setup Steps
11.  Open the target Google Spreadsheet
12.  Go to Extensions > Apps Script
13.  Paste the full script into the editor
14.  Go to Project Settings > Script Properties and add all properties listed above
15. Run viewScriptProperties() to verify all values are stored correctly (values are partially masked in the log)
16.  Run syncAzureCosts() once manually to test and authorize the script
17.  Run createMonthlyTrigger() once to activate the automated schedule


### 35.24 4. How It Works

#### 4.1 Execution Flow

| Step | Function | Description | 
| 1 | syncAzureCosts() | Main entry point. Orchestrates all steps. | 
| 2 | getAzureAccessToken() | Authenticates with Azure AD using client credentials and retrieves a bearer token. | 
| 3 | queryCostManagement() | Calls the Azure Cost Management Query API for each subscription to retrieve monthly cost data. | 
| 4 | fetchBudgets() | Calls the Azure Consumption Budgets API to retrieve budget vs actual data for each subscription. | 
| 5 | writeToGoogleSheets() | Writes cost data and budget data to their respective monthly tabs in Google Sheets. | 


#### 4.2 Schedule
The script runs automatically via a time-based trigger on the 3rd of every month at 8:00 AM.

Example: When the trigger fires on February 3, 2025, it pulls all cost data for January 1 to January 31, 2025.


#### 4.3 Authentication
The script uses OAuth 2.0 Client Credentials flow to authenticate with Azure AD.


### 35.25 5. Data Dictionary
Each monthly run creates two tabs in the Google Spreadsheet.


#### 5.1 Cost Data Tab (e.g. 2025-01)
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


#### 5.2 Budget vs Actual Tab (e.g. 2025-01 - Budgets)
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


### 35.26 6. Sample Output

#### 6.1 Cost Data Tab Sample

| SubscriptionId | Cost | CostUSD | ResourceId (truncated) | ResourceType | ResourceGroupName | ServiceName | ResourceLocation | MeterCategory | MeterSubCategory | MeterName | BillingMonth | 
| sub-id-1 | 450.00 | 450.00 | .../virtualMachines/vm-app-01 | microsoft.compute/virtualmachines | rg-production | Virtual Machines | eastus | Compute | D-Series | D2s v3 | 2025-01-01 | 
| sub-id-1 | 185.20 | 185.20 | .../servers/sql-prod-01 | microsoft.sql/servers | rg-data | Azure SQL Database | eastus | Databases | Single Database | vCore | 2025-01-01 | 
| sub-id-1 | 95.40 | 95.40 | .../storageAccounts/stprod01 | microsoft.storage/storageaccounts | rg-data | Storage | eastus | Storage | LRS Redundancy | 10K Read Ops | 2025-01-01 | 
| sub-id-2 | 320.00 | 320.00 | .../virtualMachines/vm-staging-01 | microsoft.compute/virtualmachines | rg-staging | Virtual Machines | westeurope | Compute | D-Series | D2s v3 | 2025-01-01 | 
| sub-id-2 | 110.30 | 110.30 | .../managedClusters/aks-staging-01 | microsoft.containerservice/managedclusters | rg-staging | Azure Kubernetes Service | westeurope | Compute | AKS | vCore Hours | 2025-01-01 | 


#### 6.2 Budget vs Actual Tab Sample

| SubscriptionId | BudgetName | TimeGrain | BudgetAmount | Currency | CurrentSpend | Variance | UtilizationPct | BudgetStartDate | BudgetEndDate | 
| sub-id-1 | production-monthly-budget | Monthly | 2000.00 | USD | 1096.90 | 903.10 | 54.85% | 2025-01-01 | 2025-12-31 | 
| sub-id-2 | staging-monthly-budget | Monthly | 800.00 | USD | 430.30 | 369.70 | 53.79% | 2025-01-01 | 2025-12-31 | 


### 35.27 7. Google Sheets Structure
The script automatically creates and manages tabs in the target spreadsheet.


#### 7.1 Auto-Generated Tabs
Each monthly run creates exactly 2 new tabs. After several months of operation, the spreadsheet will look like this:

| Tab Name | Type | Contents | 
| 2025-01 | Cost Data | Full resource cost breakdown for January 2025 | 
| 2025-01 - Budgets | Budget Data | Budget vs actual for January 2025 | 
| 2025-02 | Cost Data | Full resource cost breakdown for February 2025 | 
| 2025-02 - Budgets | Budget Data | Budget vs actual for February 2025 | 
| 2025-03 | Cost Data | Full resource cost breakdown for March 2025 | 
| 2025-03 - Budgets | Budget Data | Budget vs actual for March 2025 | 


#### 7.2 Optional Manual Tabs
These tabs are not generated by the script but are recommended to add manually for reporting purposes:

| Tab Name | Purpose | 
| Summary | Formula-driven overview aggregating total costs across all monthly tabs for trend analysis and executive reporting. | 
| Instructions | Internal documentation tab describing script properties, setup steps, and tab naming conventions for team reference. | 


### 35.28 8. Azure API Reference

#### 8.1 APIs Used

| API | Endpoint | Purpose | 
| Azure AD Token | login.microsoftonline.com/{tenantId}/oauth2/v2.0/token | Obtain bearer token for authenticating API calls | 
| Cost Management Query | management.azure.com/subscriptions/{id}/providers/Microsoft.CostManagement/query | Pull monthly cost and usage data | 
| Consumption Budgets | management.azure.com/subscriptions/{id}/providers/Microsoft.Consumption/budgets | Pull budget configuration and current spend | 


#### 8.2 API Version
- Cost Management Query API: 2023-11-01

- Consumption Budgets API: 2023-05-01


#### 8.3 Rate Limits
The Azure Cost Management Query API is limited to approximately 14 calls per minute per subscription.


#### 8.4 Cost of API Usage
There is no charge for calling the Azure Cost Management REST API.


### 35.29 9. Utility Functions
The script includes several utility functions that can be run manually from the Apps Script editor when needed:

| Function | How to Run | Description | 
| syncAzureCosts() | Run manually or via trigger | Main function. Pulls previous month cost and budget data and writes to Google Sheets. | 
| createMonthlyTrigger() | Run once during setup | Creates a time-based trigger that runs syncAzureCosts() on the 3rd of every month at 8am. Deletes any existing trigger for the same function before... | 
| viewScriptProperties() | Run for verification | Logs all stored script properties to the Apps Script execution log. Sensitive values (TENANT_ID, CLIENT_ID, CLIENT_SECRET) are partially masked. | 


### 35.30 10. Maintenance & Troubleshooting

#### 10.1 Routine Maintenance

| Task | Frequency | Steps | 
| Rotate Client Secret | Before expiry date | Create new secret in Azure AD App Registration > Update CLIENT_SECRET in Script Properties > Delete old secret in Azure. | 
| Verify trigger is active | Quarterly | In Apps Script editor, go to Triggers (clock icon on left sidebar) and confirm the syncAzureCosts monthly trigger is listed. | 
| Review execution logs | Monthly after run | In Apps Script editor, go to Executions (list icon on left sidebar) to confirm the monthly run completed successfully. | 


#### 10.2 Common Issues

| Error / Symptom | Likely Cause | Resolution | 
| Token error: invalid_client | CLIENT_ID or CLIENT_SECRET is incorrect or the secret has expired | Verify values in Script Properties. Rotate the secret in Azure if expired. | 
| API error: Authorization_RequestDenied | App Registration does not have Cost Management Reader role on the subscription | Go to the subscription in Azure Portal > IAM > add role assignment for Cost Management Reader to the App Registration. | 
| API error: 404 Not Found | SUBSCRIPTION_ID is incorrect or subscription does not exist | Verify the subscription ID in Script Properties matches the actual subscription in Azure Portal. | 
| No budget data found | No budgets configured in Azure Cost Management for that subscription | Create budgets in Azure Portal > Cost Management > Budgets. The script will pick them up on the next run. | 
| Tab not created in Sheets | Script execution failed silently | Check the Executions log in Apps Script editor for error details. | 
| Script runs but sheet is empty | API returned zero rows (no cost data for the period) | Verify the subscription has active resources and the App Registration has the correct role assignment. | 


### 35.31 11. Known Limitations

| Limitation | Detail | Workaround | 
| Tags not exported | The Azure Cost Management Query API does not return resource tag values as columns in the query response. | Tags can be fetched separately via the Azure Resource Graph API. This can be added as an enhancement in a future version. | 
| Cost data delay | Azure may take 2-3 days to fully settle costs from the last few days of a month. | The trigger runs on the 3rd of the month to allow time for costs to be finalized. | 
| ResourceId length | The full ResourceId path is long and may appear truncated in Google Sheets cells. | Use the ResourceGroupName and ServiceName columns for readability. Apply column width adjustment in Sheets if needed. | 
| Apps Script execution timeout | Google Apps Script has a maximum execution time of 6 minutes. | This is unlikely to be hit for typical subscription sizes. If you have thousands of resources, consider splitting subscriptions across multiple scr... | 


### 35.32 12. Change Log

| Version | Date | Author | Changes | 
| 1.0 | February 2025 | Delivery Management | Initial implementation. Monthly cost and budget export for multiple subscriptions using Google Apps Script and Azure Cost Management REST API. | 


### 35.33 Agile Tower Aurora Process

---


### 35.34 Agile Ceremonies Guide
Purpose: Define recurring Agile ceremonies within the Triad operating model, including purpose, inputs, outputs, and facilitation.

#### 1. Backlog Review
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


#### 2. Team / Triad Refinement & Core Refinement
What is this Ceremony?
A two-part refinement ceremony to prepare work for the sprint and coordinate across Triads:- Part 1 â€“ Team/Triad Refinement: Triads refine backlog items individually.

- Part 2 â€“ Core Refinement: Triads present refined items to the Core group for feedback, dependency discussion, and alignment.


##### Part 1: Team / Triad Refinement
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


#### 3. Team Daily Standup (DSM)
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
Monday, 11:30 AM â€“ 12:00 NNPurpose:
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

##### Delivery Manager (DM)
- Oversees Agile process adherence

- Facilitates ceremonies such as Core Refinement, Core DSM, and Release Preparation

- Tracks progress, escalates blockers, and ensures cross-triad alignment


##### Developers
Sub-Roles:
- Build Master: Handles deployment coordination, build validation, and release execution

- Support Master: Rotational role managing ticket triage, urgent fixes, and support handoffs

Responsibilities:
- Develop, test, and deliver assigned tickets

- Update Jira tickets regularly

- Collaborate with QA, Product, and UI/UX


##### QA
- Validate functionality against acceptance criteria

- Create and execute test cases

- Report defects and verify fixes


##### Product Owner (PO)
- Define and prioritize backlog items

- Clarify requirements and business value

- Accept completed stories based on Definition of Done


##### UI/UX
- Design user interfaces and user experiences

- Provide design specifications and assets for development

- Review implemented features for adherence to design standards


### 35.35 What's Next?
- Ticket preparation - 2026/3/2 c/o Jona, Belle

- Claude setup - until March 3 c/o ALL

- Core Aurora Refinement - 2026/3/3

- Development start - 2026/3/4
