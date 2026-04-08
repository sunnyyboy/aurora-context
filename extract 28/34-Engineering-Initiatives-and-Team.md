## 34. Engineering Initiatives and Team

### 34.1 Agile Automation Initiatives

---


##### I. Below are the list of Aumation Initiatives from Agile.
|  |  | Output Type | --- | --- | --- | --- | 
| #1 | Agile Facilitator- The notifyNextWeekFacilitator function automatically sends weekly Agile Facilitator reminders via Google Chat. It ensures facili... | Automated Notification | #2 | Agile Metrics Automation Tool- The Agile Metrics Automation Tool automatically collects, processes, and shares key Agile performance metrics to hel... | Automated Report | #3 | Agile Operational Report: Patch Release Script- Automation Script automatically fetches patch release events from a Google Calendar and appends the...
- Engineering Dashboard: Patch Report for Operational Metric Script | Automated Report | #4 | Automated Release Notes and Checklist Creator- The current production release notes and checklist automation, hosted on Railway using an n8n workflow, streamlines the creation of release notes and duplication of checklists per ART. Users input fix versions and a release checklist name via a form, which triggers the workflow to duplicate template checklists (maintained by DMs) and generate simplified, business-friendly Jira summaries and solutions using OpenAIâ€”formatted in valid JSON without technical jargon. Confluence: Engineering Guidebook Agile Bot | Automated Report | #5 | Engineering Guidebook Upload Checklist- This automation streamlines the process of exporting, uploading, and managing knowledge base documents (like the Sprout Engineering Guide Book) into the Sprout Concierge Chatbot via the SAIL platform. Confluence: Engineering Guidebook Agile Bot |  | Automated Report |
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

### 34.2 Agile Facilitator Reminder

---

This function, notifyNextWeekFacilitator, sends a notification to Google Chat, reminding the team of the Agile facilitators for the current week, the next week, and the following week.
App Script: https://script.google.com/d/1rLcmfhjPtueD3duQQ1401XueEZaMvQKWsTu7TinsbrEDg63sO3pxy_aq/edit?usp=sharing
Reference File:
https://docs.google.com/spreadsheets/d/1ip-gAfAHMExae0XfWECkJhO7VsdEcDGvreVBnNxwPXs/edit?usp=sharing

##### Scheduled Weekly Trigger
The function runs automatically every Thursday at 3:00 PM.

##### Function Purpose
Reminder Notification:
- Notifies the team of the current week's facilitator.

- Highlights the facilitator for the next week to ensure they are prepared.

- Lists facilitators for the next three weeks for transparency.

Automation:
- Integrates with Google Chat for seamless communication.

- Updates the team weekly with minimal manual intervention.

:info:atlassian-info#DEEBFFNote: If the facilitator is unavailable, they can arrange a swap with the next available facilitator.

##### Parameters and Setup

###### Parameters:
- sheetName: Name of the sheet containing the facilitator data (default: "Monthly Facilitator").


###### Configuration:
- Spreadsheet ID: The script updates the document located here.

- Webhook URL: A global variable (webhookUrl) stores the Google Chat webhook URL for notifications.


###### Column Requirements:
The Monthly Facilitator sheet must have:
- Start Date: The Monday of the facilitation week.

- Facilitator: The name of the facilitator.


##### Workflow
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


##### Error Handling
The function:
- Logs any errors using Logger.log.

- Stops execution and provides feedback if:
The sheet or required columns are missing.

- Facilitators for any of the weeks are not found.

- The Chat message fails to send.


##### Example Notification Message

##### Helper Functions Used

###### getMonday(date)
Returns the Monday of the week for a given date.

###### addDays(date, days)
Adds a specified number of days to a given date.

###### formatDate(date)
Formats a date as YYYY-MM-DD.


### 34.3 Release Activity Notification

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

##### Overview
This Google Apps Script is designed to automatically retrieve events from the "Production Activity Calendar" and send them to specific Google Chat groups.
The script is scheduled to run on Wednesdays and Thursdays each week, sending notifications to the respective Google Chat groups.

##### Functionalities
1. listTestNextWeekEvents(): For testing mode, this function sends event data for a specific week (October 28, 2024 - November 1, 2024) to a Google Chat testing group.

2. listNextWeekEvents(): This function identifies the upcoming Monday and Friday of the next week and retrieves events for that time range, then sends them to the appropriate Google Chat groups based on the current day of the week.

3. runListNextWeekEvents(): Core function that handles the retrieval and sending of events based on the provided start and end dates.

4. formatEvents(): Formats event details (title, description, and date) into a readable format for the Google Chat message.

5. sendToGoogleChat(): Sends the formatted message to either the Agile or Maintenance Blast chat, appending a clickable documentation link to the message.

6. sendMessageWithLimit(): Handles large messages by splitting them into parts if they exceed Google Chat's message size limit (4090 characters).

7. getNextMonday(): Utility function to compute the date for the upcoming Monday.

8. sanitizeDescription(): Cleans up HTML tags in the event descriptions and converts them into a plain-text format suitable for Google Chat.

9. sendPayload(): Sends the HTTP POST request containing the payload (the message) to Google Chat.


##### Key Parameters
- calendarId: The ID of the calendar used to retrieve events.

- now: Current date and time when the script is run.


##### Google Chat Notification Logic
- On Wednesdays, the message is sent to the Agile Team's Google Chat group.

- On Thursdays, the message is sent to the Maintenance Blast group.

- On other days, it defaults to sending the message to the Agile Team's chat.


##### Testing Mode
- The listTestNextWeekEvents() function can be called for internal testing.


##### Google Chat API URLs
- Agile Team Chat (Production): https://chat.googleapis.com/v1/spaces/AAAA0UgX3wU/messages

- Maintenance Blast Chat (Production): https://chat.googleapis.com/v1/spaces/AAAA3qZ-2iw/messages

- Test Scipt Playground (Testing): https://chat.googleapis.com/v1/spaces/AAAAgaeiGYs/messages

- Test Space Chat (Testing): https://chat.googleapis.com/v1/spaces/AAAAKn5i0iE/messages


##### Sample Message Format
The message sent to Google Chat is formatted as follows:
- First line: Bold notification (Hi Agile Team ! Please check and update accordingly.)

- Document link: Clickable link to the documentation.

- Event details: A list of events for the upcoming week, formatted with the date, title, and description.

Example message:
html### Error Handling
- The script uses try-catch blocks to log errors if sending messages to Google Chat fails.

This script helps streamline the communication process by automatically notifying the Agile Team and Maintenance about upcoming events, ensuring that no important activities are missed during the week.


### 34.4 Agile Metrics Automation Tool

---

This document offers an overview of the Agile Metrics Automation Tool, outlining its various components and explaining how the tool functions.
Sample: https://docs.google.com/spreadsheets/d/1lRCS7d3r-Ar-x4P-_1zeKr-H6NqzLsX15561u__oyOg/edit?gid=312803201#gid=312803201

### 34.5 Pre-requisites:
| Item | Name | 
| --- | --- | 
| Application | Google Sheet | 
| Data Connection | Jira Cloud for Sheets (Google Sheets Extension) | 
| Data Source | JIRA | 
| Logwork Automation | Jira Automation (Refer to Engineering Ticket Management  on how to set up this automation) | 
| Team Event Calendar | Google Calendar (Refer to Google Calendar Invites Template Doc on the standard formatting) | 
| Google Automation | App scriptScript ID: 1s1IQoFMKAtc-kV4AHyBKLRQEW3pkNse1KORzWj6LBh64FEc5P3nX9mRz | 

### 34.6 How It Works:

#### Connecting Google Sheet to Jira
1. Open a blank Google Sheet.

2. Navigate to Extensions > Add-ons > Get add-ons.

3. Search for 'JIRA Cloud for Sheets'.

4. Click Install.

5. Restart Google Sheets. The Jira Cloud for Sheets extension will now be available for use.


#### Accessing Jira Project to Get Raw Data
1. Open the Jira Cloud for Sheets extension by navigating to Extensions > Jira Cloud for Sheets > Openâ€¦.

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

#### Customizing Tool for Automated Metrics Computation

##### Agile Weekly Summary Tab
1. Go to the Agile Weekly Summary tab.

2. In the Report Week column (cell A4), update the initial record to reflect the first Monday of your reporting period based on your needs.

3. For the remaining columns, review the existing formulas.


##### Planned - <Subteam>, Done - <subteam> Tab
1. Go to the Planned - <subteam> or Done - <subteam> tab.

2. Open Jira extension for Google Sheets.

3. In the Issues tab, customize JQL for Jira records pulling by following instructions here.


##### Sprint or Kanban Names Tab
1. Navigate to the Sprint or Kanban Names tab.

2. Open Extensions > App Script.

3. In the editor, go to Code.gs.

4. On line 40, replace 'Meliodas' and 'Grand Cross' with the names of your available subteams.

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


### 34.7 Agile Operational Report: Patch Release Script

---

Table of Contents:
-  https://docs.google.com/spreadsheets/d/1CW8O1aO57z6w2E2Hz_tbQROd2okvNtT3o3jrc5LylZ4/edit?usp=sharing

- App Script: https://script.google.com/d/1EQXLYGb9euT6TPO-Wn9VCm71N9S6bNi0AAHmUGZVbOweCjxx0jY_3LvY/edit?usp=sharing

- DataStudio: https://lookerstudio.google.com/u/0/reporting/58e1956f-a7b9-4c4c-a6c5-d7a0d040fff5/page/p_8b6jcm1aod?utm_source=google-datastudio&utm_medium=email&utm_campaign=scheduled-report


#### How to Use the Script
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


#### Key Features
- Automatic Header Setup: Ensures headers are only added once.

- Date Range Filtering: Fetches events for last month, current month, or any custom date range.

- Data Cleaning: The team name is cleaned by removing special characters from the event title.

- Appending Data: New data is appended to the Google Sheet without overwriting existing rows.


#### Detailed Documentation: Fetch and Append Calendar Data to Google Sheets
This script is designed to extract calendar events from a Google Calendar (specifically a calendar ID) within a specific date range (last month and current month), filter out events that contain the word "Patch" in the title, clean the extracted data (removing special characters from the team name), and then append the data into a Google Sheet.
The script provides several functionalities:
1. Initialize the Sheet with headers.

2. Fetch Patch Releases for last and current months.

3. Fetch Patch Releases in a Custom Date Range.


##### Google Sheet:
- Link: Google Sheet - Patch Releases

- Target Sheet Name: calPatchReleases

- Columns:
Column A: Title (Event Title)

- Column B: Date (Event Start Date)

- Column C: Team (Team Name extracted from Event Title)


##### Script Functions:

###### 1. initializeSheet()
- Purpose: Initializes the Google Sheet by adding column headers in row 1 if they don't already exist.

- Columns Added:
Column A: Title

- Column B: Date

- Column C: Calendar ART


###### 2. fetchPatchReleases()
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


### 34.8 Engineering Dashboard: Patch Report for Operational Metric Script

---


#### Overview
This script extracts patch release information from a specified Google Calendar and populates a Google Sheet.
Calendar Pre-Requisite: Patch Release calendars must follow this naming format: "[ART/Team] Patch Release: [Optional Release Details]" Examples include "PR Celestial Patch Release: Fix in PHIC Field" or "HR Patch Release: Update Access Level."
Scheduled Run: Daily every 2 hours

#### Reference Document
- Sheet: https://docs.google.com/spreadsheets/d/1CW8O1aO57z6w2E2Hz_tbQROd2okvNtT3o3jrc5LylZ4/edit?usp=sharing

- DataStudio: Engineering Dashboard: Operational Metrics

- AppScript: Agile Operational - Get Patch Release


#### Script Details

##### Constants
- CALENDAR_ID: The ID of the Google Calendar to fetch events from.

- SPREADSHEET_ID: The ID of the Google Sheet to populate.

- SHEET_NAME: The name of the sheet within the Google Sheet to populate.


##### Functions

###### getOrInitializeSheet()
- Purpose: Fetches or initializes the Google Sheet.

- Returns: The initialized sheet.


###### setFormula()
- Purpose: Sets formulas in the designated columns if not already present.


###### getCalendar()
- Purpose: Fetches the calendar by ID.

- Returns: The calendar object or null if not found.


###### getLastMonday()
- Purpose: Calculates the last Monday.

- Returns: A Date object representing the last Monday.


###### getEndOfWeek()
- Purpose: Calculates the end of the current week.

- Returns: A Date object representing the end of the current week.


###### addEventsToSheet(sheet, events)
- Purpose: Adds events to the sheet, ensuring no duplicates.

- Parameters:
sheet: The Google Sheet to populate.

- events: An array of Google Calendar events to add.


###### fetchEventsInRange(startDate, endDate)
- Purpose: Fetches events in a specific date range.

- Parameters:
startDate: The start date of the range.

- endDate: The end date of the range.


###### fetchPatchReleases()
- Purpose: Fetches patch releases from last month to the current month.


###### fetchPatchReleasesInDateRange(startDate, endDate)
- Purpose: Fetches patch releases within a custom date range.

- Parameters:
startDate: The start date of the range.

- endDate: The end date of the range.


###### fetchPatchReleasesForLastWeekToCurrent()
- Purpose: Fetches patch releases from last week (Monday) to the end of the current week (Sunday).


### 34.9 Engineering Guidebook Agile Bot

---

The Agile Bot offers real time answers to questions about Agile Product-Engineering processes.

#### Sprout AI Labs - Bot Builder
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


### 34.10 Production Support Ticket Management

---

This document outlines the standard process for managing production support tickets within the Engineering Anxiety Jira Board.

#### 1. Investigation Tickets

##### Overview
All support tickets that require development investigation must follow the defined process below to ensure accountability and traceability.

##### Process Details
- All support tickets requiring developer investigation must be filed under Task or Investigation type in the Engineering Anxiety Jira Board.

- Upon ticket creation, the support ticket will be assigned by default to the Delivery Manager, depending on the applicable team/squad affected.

- The Delivery Manager will be primarily responsible for triaging the ticket to the appropriate developer.

- The ticket assignee must be updated to reflect the developer's name (refer to Ticket Management Doc for detailed guidance).

- The cycle time of the support ticket will start as soon as the ticket is assigned to a specific developer.


##### Completion Criteria
A support ticket may be tagged as Done once all the following criteria are met:
1. Identified Root Cause

Developer Recommendation:
- Code Fix â€“ if determined as a bug

- Code Enhancement â€“ if determined as working as designed but should be enhanced to cover related issue scenarios

2. Possible Workaround to advise to the client


##### Prioritization
- P1 and P2 tickets, especially those reported from Hyper Care clients, must be prioritized urgently.

- Support tickets blocking payroll processing and impacting multiple clients must also be addressed with high urgency.


#### 2. Bugs or Enhancements

##### Overview
Support tickets confirmed as actual bugs or requiring enhancements must be properly transitioned to their respective Jira issue types to ensure alignment with product backlog management.

##### Process Details
- Investigated support tickets confirmed as actual bugs or enhancements must be cloned to their Bug or Story counterpart in the Jira project of the applicable team/squad.

- Upon ticket creation, the default assignee must be the Delivery Manager.

- The Delivery Manager will be primarily responsible for coordinating with and reminding Product Managers, especially for urgent fixes or enhancements.

- During team planning sessions (e.g., PI Planning, Refinement, Sprint Planning, etc.), highly urgent fixes or enhancement support tickets must be included in team priority discussions.


#### Ticket Assignment
In line with the processes outlined above for handling investigation and bug fix support tickets, the diagram below provides a reference for how each ticket should be managed.
| Core Tribe Squad | Default Assignee | PM | Squad Scope | 
| --- | --- | --- | --- | 
| Workforce Management | @@user | Glenda Sevilla | The Workforce Management Tribe owns Sprout's time, attendance, and scheduling engine. It ensures compliant, accurate, and reliable workforce ... | 
| Employee Lifecycle | @@user | Denise Bogarin | The Employee Lifecycle & Identity Tribe owns the foundational layer of the HR platform: employee records, status transitions, access management, an... | 
| Employee and Manager Experience | @@user | Diego Ca&ntilde;ezo | The Employee & Manager Experience Tribe serves as the primary experience layer for Sprout HR's platform. While domain-specific tribes handle ... | 
| Payroll and Benefits Admin | @@user | Chloe Santiago | The Payroll & Benefits Admin Tribe owns Sprout's payroll computation, disbursement, benefits administration, and compliance engine | 
| Timekeeping and Integrations experience | TBD | TBD | TBD | 
| People Intelligence | Johanna Brillantes | Johanna Brillantes | The People Intelligence Tribe serves as Sprout's decision-enablement engine. It leverages aggregated data from the Employee Lifecycle Tribe a... | 

#### Other Important Reminders
- Delivery Managers are responsible for ensuring timely updates of support tickets, especially those tagged as urgent, to other support teams (e.g., Customer Advocates, Support Engineers).

- Release dates of urgent fixes must be communicated and coordinated in advance with all relevant teams.

- Support ticket management is one of the metrics monitored in the team/squad Product Team KPI.


### 34.11 Team Structure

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


### 34.12 Choosing an Agile Framework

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


### 34.13 Kanban Events

---

These Kanban events help teams maintain flow, improve collaboration, and continuously enhance their processes.
| Kanban Event | Purpose | Frequency | 
| --- | --- | --- | 
| Daily Stand-up (DSU) | Synchronize team's work, discuss progress, and identify any impediments | Daily | 
| Replenishment Meeting | Review and prioritize new work items to add to the Kanban board | Regularly scheduled | 
| Regular Review Meeting | Evaluate workflow, identify bottlenecks, and discuss process improvements | Periodically | 
| Retrospective | Reflect on team performance and process, and identify areas for improvement | Periodically or as needed | 


### 34.14 Available Tools or Trackers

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

### 34.15 Engineering Internal Service Group (ISG)

---


##### ISG Team Charter
Team Name: Internal Service Group (ISG)
Date Established: January 2025#### Vision
To empower the company with seamless technology integration and enhanced workflows by bridging gaps through micro tools, automations, and data unification.

###### Mission
The ISG drives efficiency, collaboration, and innovation by addressing critical process gaps that cannot be prioritized within existing team backlogs.

##### Objectives
1. Identify Technology Gaps: Proactively analyze pain points and inefficiencies in existing processes across departments.

2. Deliver Practical Solutions: Build micro tools, develop automations, and unify data to address identified gaps.

3. Foster Collaboration: Promote interdepartmental cooperation by engaging volunteers with diverse expertise.

4. Empower Teams: Equip teams with technology-driven solutions to enable them to focus on core priorities.


##### Team Composition
- Leadership:
Team Leads: Engineering Managers and Architects will lead initiatives, providing technical direction and ensuring alignment with company objectives.

- Executive Sponsor: CTO to provide strategic oversight.

Core Members:
- Volunteer-based participation from across departments.

- Members are selected for their technical expertise, domain knowledge, or enthusiasm to drive innovative solutions.

Advisors/Reviewers: SMEs (Subject Matter Experts) from relevant domains for guidance and quality assurance.

##### 26.3 Roles and Responsibilities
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


##### Mechanics and Processes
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


##### Initial Team Kickoff
Timeline:
- Week 1: Announcement and recruitment of volunteers.

- Week 2: Onboarding session for team members.

- Week 3-4: Idea collection, initial prioritization, and first sprint planning.

First Deliverables:
- Define and document priority gaps to address.

- Deliver a small MVP, such as a simple workflow automation or data visualization, within the first month.


##### Success Metrics
- Number of successful solutions deployed.

- Time saved in processes or workflows addressed by ISG tools.

- Volunteer engagement and satisfaction.

- Feedback from departments using ISG outputs.


### 34.16 Engineering Quarterly Reward

---

Quarterly gamified rewards and recognition make performance measurement more fun, engaging, and competitive by breaking large goals into manageable tasks, keeping employees motivated throughout the quarter.
Table of Content:
The goal of gamification in a workplace setting is to enhance engagement, motivation, and performance by applying game design elements to non-game contexts.

##### 1. Aligning Individual and Team Efforts with Organizational Goals
- Purpose: Ensure that daily tasks and long-term objectives contribute directly to the company's KPIs and strategic priorities.

- Example: Assigning points and rewards for achieving specific product KPIs like reduced defect rates or increased velocity.


##### 2. Driving Motivation and Engagement
- Purpose: Use intrinsic and extrinsic rewards to sustain interest, inspire creativity, and foster a sense of achievement.

- Example: Providing badges for hosting brown bags or delivering high-value features to encourage participation and learning.


##### 3. Promoting Collaboration and Teamwork
- Purpose: Encourage cross-functional collaboration and recognize group achievements to build a cohesive and supportive work culture.

- Example: Team-based challenges like "Most Valuable Team" for the highest combined contribution to sprint goals.


##### 4. Enhancing Productivity and Performance
- Purpose: Create a system that incentivizes meeting deadlines, improving quality, and exceeding performance benchmarks.

- Example: Leaderboards showcasing top performers in various categories like bug detection, sprint planning, or feature delivery.


##### 5. Encouraging Continuous Learning and Development
- Purpose: Foster a growth mindset by rewarding knowledge sharing, upskilling, and innovation.

- Example: Quests like "Most Frequent Hosts of Brown Bags" or "Pro Gamer Event" for problem-solving and creative thinking.


##### 6. Building a Positive and Inclusive Work Culture
- Purpose: Use gamification to create a sense of community and belonging, making work enjoyable and rewarding for diverse teams.

- Example: Seasonal awards like "Holiday Cheer Champion" or "High Morale Heroes" to celebrate team spirit and inclusivity.


##### 7. Increasing Transparency and Fairness
- Purpose: Provide clear, measurable criteria for success that employees can track and understand, ensuring recognition is perceived as fair.

- Example: Normalize scores by team size or task complexity and use automated tools to track performance.


##### 8. Reinforcing Healthy Competition
- Purpose: Inspire friendly competition that drives performance without creating undue stress or rivalry.

- Example: Role-based leaderboards (e.g., Developer Leaderboard) or team rankings for challenges.


##### 9. Boosting Retention and Satisfaction
- Purpose: Make the workplace more engaging and rewarding to reduce turnover and foster long-term employee satisfaction.

- Example: Gamified rewards such as exclusive privileges, skill-building opportunities, or social recognition.

By gamifying workplace activities, the ultimate goal is to create a productive, collaborative, and enjoyable environment where employees are motivated to perform their best while contributing to shared success.

### 34.17 Engineering Reward Mechanics

###### 1. Points System
- Point System is standardized across all ARTs and Teams


###### 2. Badges and Achievements
- Each achievement will earn the individual or team badges every end of quarter
examples:
Leaderboards for "Top Performer in Code Quality" or "Feature Delivery Champion."

- Badges: "Bug-Free Code Master" for fewer than 5 bugs over 3 sprints.


###### 3. Leaderboards
- Individual Role-Specific Leaderboards:
Rank individuals by points within their roles.

- Normalize scores for fairness (e.g., weight achievements by story points or sprint complexity).

Team Leaderboards:
- Rankings based on cumulative team points for collaboration, quality, and sprint success.

Automated Monitoring
- Leaderboard and randking is automatically computed and can be monitored thru automation tools such as Jira, Confluence, DataStudio and others.


###### 4. Challenges and Quests
- Challenges and quests is based on KPI and seasonal quests/achievements can be given.


###### 5. Monitor and Iterate
- Analyze the impact of gamification on performance and morale thru survey.

- Ensure the system remains transparent and does not encourage unhealthy competition.

- Adjust scoring rules periodically to reflect organizational priorities and maintain fairness.
All of this will be assessed through the Engineering Award Survey.


### 34.18 Engineering Awards

##### I. Team Awards

###### 1. Engineering Delivery Powerhouse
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


###### 2. Defect Slayers Team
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


###### 3. Synergy Masters
- Criteria:
Team demonstrating exemplary cross-role collaboration (measured by ticket tagged by dependency ticket's story point done- Dependency board).

- Achieving PI Objective with balanced contribution across roles.

Award:
- "Synergy Masters" badge/certificate

- Minor Cash Prize?

Ranking Point for each Criteria:
- 1st Place: 50 pts

- 2nd Place: 30 pts

- 3rd Place: 10 pts


###### 4. Pioneers of Progress Per ART (for Phase 2)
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
- "" Certificate

- Minor Cash Prize?


###### II. Role-Specific Awards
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
Backlog prioritization accuracy (e.g., alignment with business value based on KPI's Kickbacks).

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

###### 1. Knowledge-Sharing Challenges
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


###### 2. Engineering Kudos Board:
- Special Mention on the people recognized by individuals/team
Award:
Special Mention of post in GC.

- Post in Recognition Board

- https://forms.gle/PDcLafNp4wvbCrs16


### 34.19 File Prerequisites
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


### 34.20 Timeline
- Finalize all prerequisite by end of Sprint 1 and agreement of Agile by January 24 (Firday)

- Simulate computation by Sprint 2
Scoresheet reference

Cascade to teams by start of Sprint 2 by February 3 (Monday)
Schedule Presentation: Pioneers of Progress Per ART (Phase 2)
Awarding on Q1 Town Hall March 7
==== For Phase 2 & 3 ===

### 34.21 Engineering Awards (Phase 2 or Archived)

##### I. Team Awards

###### 1. 5. SDETs: Automation Trailblazers (Per ART) Phase 2 for further discussion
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


###### 2 Resilience and Balance Team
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

###### 1. Sports and Fitness Challenges
- Most Active in Sports Person: Sports Enthusiast
Track participation in company sports or any events (e.g., badminton, basketball, running clubs).

- Award: "Sports Enthusiast" badge and fitness-related prizes like gym vouchers or gear.

Fitness Quest: Biggest Loser (every Q1):
- Teams or individuals can join step-count challenges or participate in fitness programs.

- Example: "10,000 Steps Daily for 30 Days" challenge.


###### 2. Social Engagement Quests
- Party Animal Challenge:
Recognize individuals or teams attending the most company social events (e.g., team building, town hall, year end party and sprouting) by checking attendance/tracker.

- Award: "Life of the Party" badge and event-host privileges.

Pro Gamer Event:
- Host gaming tournaments (e.g., chess, video games, board games) and award points for participation and wins.

- Award: "Gaming Champion" trophy, gaming vouchers, or gaming merchandise.


###### 3. Engagement and Attendance Quests
- Best Clocker:
Lowest number of COA filed (Pao, Can this be requested from DD?)

- Award: "Best Clocker" badge and priority access to exclusive events.

Team Engagement Award: Unity Champions
- Measure team participation in engagement activities like retrospectives, team-building events, or surveys.

- Award: trophy and team-building resources.


### 34.22 Kudos Board Mechanics

---


##### 24.8 Objective
The Kudos Board aims to foster a culture of recognition and appreciation within the organization.

##### Mechanics

###### Eligibility
- Kudos is available for everyone in the organization.

- Any team member can use the Kudos form to submit recognition for their colleagues.


###### Submission Process
1. Access the Kudos Form: Navigate to the Kudos form using the following link: Kudos Form.

Fill in the Details:
- Recipient Information: Provide the name and team of the individual or group you wish to recognize.

- Message: Write a detailed message explaining why you are giving Kudos.

- Privacy Option: Select one of the following privacy settings:
Public: Allows sharing of the Kudos in newsletters, engineering posts, or other public company channels.

- Private: Shares the Kudos only with the recipient and their leads.

2. Submit the Form: Once all fields are completed, click the "Submit" button to finalize your Kudos.


###### Sharing and Notifications
- Public Kudos:
Public submissions may be featured in company newsletters, engineering posts, or other organizational announcements.

- These submissions will highlight both the recipient and the reason for their recognition to inspire others.

Private Kudos:
- Private submissions will be shared directly with the recipient and their respective leads.

- Aside from the Kudos GC, the content will not be published in any public forum or channel.


###### Management and Oversight
- Review Process:
Submissions are reviewed to ensure they align with organizational values and guidelines.

- Any inappropriate content will be flagged and addressed accordingly.

Archiving:
- Kudos submissions will be stored securely for record-keeping and analytics purposes.

- Historical Kudos data may be used to track recognition trends and highlight high-performing teams.


###### Encouraging Participation
- Managers and leads are encouraged to promote the Kudos Board during team meetings and events.

- Regular reminders about the Kudos form link and its benefits will be shared through internal communication channels.


##### Conclusion
The Kudos Board is a simple yet powerful tool to promote a positive workplace culture.


### 34.23 Dev Metrics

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


### 34.24 Agile Team Onboarding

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


### 34.25 Engineering Delivery x PeopleOps Alignment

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