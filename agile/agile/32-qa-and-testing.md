## 30. QA and Testing

### 30.1 Defect Workflow V2.0

---

New Defect Workflow


### 30.2 Defect Statuses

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


### 30.3 What is Severity?

---

- Bug Severity or Defect Severity in testing is a degree of impact a bug or a Defect has on the software application under test.
Classifications:
Critical - blocks testing of the product/ feature and there is no workaround.

- Major - any Major feature implemented that is not meeting its requirements/use case(s) and behaves differently than expected

- Minor - any Major feature implemented that is not meeting its requirements/use case(s) and behaves differently than expected but does not have major impact on the application

- Low - any cosmetic defects including spelling mistakes or alignment issues or font casing, almost no impact on the functionality but it should be corrected

QA Engineer is the one who will determine the level of severity of the defect.
Mandatory field.


### 30.4 What is Priority?

---

- Priority is defined as the order in which a defect should be fixed.

- Classifications:
P1 - This problem will block progress.

- P2 - Serious problem that could block progress.

- P3 - Has the potential to affect progress.

- P4 - Minor problem or easily worked around.

- Product Manager is the one who assess and decide on the priority of each defect.

- Currently a not mandatory field.


### 30.5 QA Status Report Template

---


### 30.6 QA Automation Daily Status Report - (DATE)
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

#### RAG Guide
|  | Green | Amber | Red | 
| --- | --- | --- | --- | 
| Overall | 
| --- | 


### 30.7 HR ART Daily Regression Report as of February 2024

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


### 30.18 Version History
| Version | Author | Issue Date | Change Summary | 
| --- | --- | --- | --- | 
| 0.1 |  |  | Initial Version | 


### [AGILE COPY] HR Astral | Q1PI1-S1: Test Completion Report

---

1

### 30.9 Document Acceptance

###### Note to Approvers
Approving this document confirms that you have read and accepted the outstanding risks and issues as well as the conclusions and recommendations identified before deciding to proceed to the next test phase or deploy to production.

###### Note to Reviewers
Accepting this document confirms that you believe the document represents the results of this current test phase.

### 30.10 Status
| Author | 
| --- | 
| Status | 
| --- | 
Status Values: BlueDraft Yellowunder review GreenApproved

### 30.11 Test Summary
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

### 30.12 Defect Summary
Summary of defects from System Testing to Regression
System JIRAissuekey,summary,issuetype,assignee,reporter,status,created,updated,resolutionkey,summary,type,assignee,reporter,status,created,updated,resolution20key in (HR-10148, HR-10156, HR-10162, HR-10193, HR-10194, HR-10195, HR-10196, HR-10197, HR-10249, HR-10271, HR-10281)      d232e077-5728-37a8-9c94-f53e1d17bf28

### 30.13 Statistical Summary of Defects
Number of defects identified and their Status & Severity


### 30.14 Outstanding Defects
- HR-10194 - This issue was moved to the backlog; Low risk and users have another way of displaying the tooltip by tapping credits field
- HR-10249 - This issue was moved to the backlog; It is already in production and no escalations have yet been presented.
- HR-10281 - This issue was moved to the backlog; Due to the setup of how we'll present the AIAH Chatbot solution as a package, the API key is expected to be provided for the company that will activate the bot


### 30.15 Successes
The table below shows the test metrics upon completion of test execution for Asgardians: Sprint 1 release
| Test Cycle | No. of Test Scenarios | Test Completion Rate | Test Passed Rate | Comments | 
| --- | --- | --- | --- | --- | 
| System Testing | 188 | 100% | 95.7% | There were eight defects found during Cycle 1. Most defects were related to Leave and AIAH chatbot tickets. | 
| Regression | 323 | 100% | 84.5% | There were a few defects found during Cycle 2. The blocked scenarios were related to the tickets that have been reverted | 


### 30.16 Test Cycle Details
The following table outlines the status of the test phases that were identified in the Test Plan for this project.
| Test Cycle | Status | Comments | --- | --- | --- | --- | 
| 1 - System Testing | Completed | - Original Test execution is on  2024/1/15 - 2024/1/22 | Sprint 1: Astral - Zephyr | 
| 2 - Regression | Completed | - Original schedule for Test execution is on 2024/1/23 - 2024/1/25 | 
| 3 - Staging | Completed | - Test execution is on 2024/1/29  and extended until 2024/1/30 | 

### 30.17 Distribution
| Role | Names | Responsibility (Owner, Reviewer, Approver, Information) | 
| --- | --- | --- | 
| Chief Technology Officer |  | Information | 
| Engineering Manager - Agile |  | Information | 
| Engineering Manager - QA |  | Reviewer | 
| Iteration Manager |  | Reviewer | 
| Product Manager |  | Approver | 
| Developers |  | Information | 
| QAs |  | Owner/Reviewer | 

### 30.18 Version History
| Version | Author | Issue Date | Change Summary | 
| --- | --- | --- | --- | 
| 0.1 |  |  | Initial Version | 


### 30.19 Employee Service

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


### 30.21 Request and Approval

---


### 30.21 Request and Approval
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

### 30.22 Official Business

---


### 30.23 POST Official Business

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


### 30.24 Overtime

---


### 30.25 POST Overtime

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


### 30.26 Schedule Adjustment

---


### 30.27 POST Schedule Adjustment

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

### 30.28 API Contract: POST Schedule Adjustment V2

---


#### API/Endpoint Details:
- Method: POST

- API URL: /api/v2/Requests/ScheduleAdjustments

- Ticket Reference:

https://sprouthq.atlassian.net/browse/SHR-3317:-  This creates a schedule adjustment on a default schedule via shift center.


#### Description
This creates a schedule adjustment on a default schedule via shift center.

#### Request Headers
```
Content-Type: application/json
```

#### Request Body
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
|  | Notes |  |  | N | String | Alphanumeric + "-,._+'&#@"include space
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

#### Response Schema

##### Success Response (201)
jsonwide1800## Error Responses

##### 422 Unprocessable Entity
jsonwide1800### 500 Server Error
jsonwide1800## Notes
- There will no break schedule limitation in minutes

- 9 hour limitation with 1 hour break is removed

- Core hour validation is removed.


### 30.29 API Contract: GET Schedule Adjustment V2

---


#### API/Endpoint Details:
- Method: GET

- API URL: /api/v2/ScheduleAdjustment/<id>

- Ticket Reference:

https://sprouthq.atlassian.net/browse/SHR-3317:-  This creates a schedule adjustment on a default schedule via shift center.


#### Description
This gets a Schedule Adjustment request based on ID

#### cURL Example
```
curl --location 'https://app-spr-timeandattedance-qa.azurewebsites.net/api/v2/ScheduleAdjustment/99999'
```

#### Request Parameters
| Parameter | Details | 
| --- | --- | 
| Id | Id | 

#### Response Schema

##### Success Response (200)
jsonwide1800## Error Responses

##### 404 Not Found

##### 404 Not Found
wide1800### 422 Unprocessable Entity
wide1800


### 30.30 Certificate Of Attendance

---


### 30.31 POST Certificate of Attendance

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


### 30.32 Undertime

---


### 30.33 POST Undertime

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


### 30.34 Company Policy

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


### 30.35 Timesheet Lock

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


### 30.36 Schedule Retriever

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


### 30.37 Attendance Logs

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


### 30.38 Automation Testing

---


#### 1. Architecture

#### 2. Goals
Our main goal is not 100% automation but to maximize benefit while minimizing cost / effort and all QA should be able to automate in-sprint tests.

###### 2.1 Long-Term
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

#### 4. Current State or Set Up
- 1 QA per product team is allocated to automation testing

- Weekly internal brown-bags for automation and other related topics are on-going.

- Except for the Veterans team, the backlog for test automation is being managed or maintained by the product teams.

- Automated tests are being executed at every testing phase (except unit testing) for PayDay, Polaris and Mobile Team.

- The last development done in HR automation prior to 2021Q3 was in August - 2020.


#### 6. Improvements:
- PM and Architect to provide executable examples of what "done" looks like to achieve the in-sprint automation (can be a prototype, API specification etc.)


### 30.39 Security Checklist

---

1

### 30.40 Legacy Apps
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

### 30.41 API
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


### 30.42 Azure Automation Pipeline In Sprout

---

Implement continuous integration and continuous delivery (CI/CD) for the app and platform of your choice.

### 30.43 What is Azure Pipelines?
Azure Pipelines automatically builds and tests code projects to make them available to others.

#### What is CI/CD in Pipeline
Continuous Integration (CI) is the practice used by development teams of automating merging and testing code.
Continuous Delivery (CD) is a process by which code is built, tested, and deployed to one or more test and production environments.
Continuous Testing (CT) on-premises or in the cloud is the use of automated build-deploy-test workflows, with a choice of technologies and frameworks, that test your changes continuously in a fast, scalable, and efficient manner.

#### Version control systems
The starting point for configuring CI and CD for your applications is to have your source code in a version control system.
We are using here Azure Repos. Once any new code is merged to the Develop or Master Branch Pipeline will build automatically and Validate the new changes.

#### Languages
You can use many languages with Azure Pipelines, including Python, Java, JavaScript, PHP, Ruby, C#, C++, and Go.
We are using here JAVA in our Automation Framework.

#### Continuous Testing
Whether your app is on-premises or in the cloud, you can automate build-deploy-test workflows and choose the technologies and frameworks, then test your changes continuously in a fast, scalable, and efficient manner.
- Maintain quality and find problems as you develop.

- Any test type and any test framework. Choose the test technologies and frameworks you prefer to use.

- Rich analytics and reporting. When your build is done, review your test results to start resolving the problems you find.


#### What do I need to use Azure Pipelines?
To use Azure Pipelines, you need:
- An organization in Azure DevOps.

- To have your source code stored in a version control system.


#### Why should I use Azure Pipelines?
Implementing CI and CD pipelines helps to ensure consistent and quality code that's readily available to users.
Use Azure Pipelines because it supports the following scenarios:
- Works with any language or platform

- Deploys to different types of targets at the same time

- Integrates with Azure deployments

- Builds on Windows, Linux, or Mac machines

- Integrates with GitHub or Other Repos.

- Works with open-source projects.


#### What are we using?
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


#### Agent and Agent Pools
1. YAML pipeline jobs run on Agents (Microsoft Hosted or Self Hosted Agents)

2. Agent Pools available by default:
- Azure Pipelines: Pool for Microsoft Hosted Agent  > Ubuntu, MacOS, Windows Server

- Pool for Selfhosted Agent : Linux, MacOS, Windows. Docker Container

We can add more pools with self hosted agents,.
In our Pipeline We are using Self Hosted Agent in Windows and we can check the status either it Online and Offline.

#### For Sprout Cucumber Java Maven Project
Since we are using the Cucumber Java and Maven project we need to setup additional things to run our test scripts.
1. We need to mention the Pom.xml file path

2. We need to Setup Maven goals

3. Setup M2Home Variable and Java Home variables

4. Set Java Variable

5. Options to send maven commands and variables


#### Trigger Types
We can trigger the pipeline in many ways such as
1. CI Triggers :

- Trigger whenever a push is made to specific branch or special tag is pushed.

- Possible to batch CI builds

2. Scheduled Triggers:
We can schedule a build on periodic builds/ Deployments.

#### Other Factors to know
1.  We can run Pipeline in different Environments like Dev, QA, Staging , Production.

2.  We can Add Build Labels

3. Service Hook or Notification

4. Parallel Jobs for Microsoft Hosted Agents and Self Hosted Agent

Email Notifications:

#### After Trigger the pipeline:
Once we started trigger the pipeline it will started executing all the step which we mention in YAML file.
You can view All the runs and Status
We can check build status as per the branch level.
We can see the full analytic report
After go inside the runs you can see full summary
In the JOBS section we can see all the steps which are executed.
and Test Results:
And the Related artifacts which we can use in Release Pipeline for checking the existing Pipeline results and Reports.


### 30.44 QA Best Practices

---

💡 This template explains our QA process for shipping bug-free software.

### 30.45 QA Philosophy
Write about your approach to QA and why it's critical to success.

### 30.46 Automation Tool

##### Selenium Gherkin, Cucumber, Java
- Type: Web Application Testing

- Key Features: Supports multiple programming languages (Java, C#, Python, etc.), works with various browsers, and allows for parallel test execution.

When selecting an automation tool, it's essential to consider factors such as the type of application (web, mobile, API), programming languages used in the project, team expertise, and the specific testing requirements.

### 30.47 QA TICKET PROCESS in user story for AZURE DEVEOPS For Lead Gen Products

### 30.48 QA BUG PROCESS CYCLE For Lead Gen

### 30.49 QA BUG CYCLE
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

### 30.50 Software Development Life Cycle (SDLC)
The Software Development Life Cycle (SDLC) is a structured process or framework that defines the tasks, stages, and activities involved in the development of software applications or systems.

##### Objective of SDLC
- Ensure Efficient use of resources

- Minimizes risks

- Improves communication among teams

- Enhances software Quality

- Support effective project management


##### SDLC Phases
- Planning and Requirement Analysis

- Design

- Building or Developing The software

- Testing the Software

- Deployment

- Maintenance


### 30.51 QA Priority vs Severity
- Severity is the degree of impact that a defect has on the development or operation of a component or system.
Critical - A defect that has completely blocked the functionality of an application where the user or the tester cannot proceed or test anything.

- High - When a bug isn't affecting the whole application but still prevents significant system functionalities from working, it becomes a Major defect.

- Medium - The behavior of an application is different than expected, but this does not affect functionality.

- Low - Defects of cosmetic nature that don't affect the application functionality or UX.

Priority meaning the level of (business) importance assigned to an item, e.g., defect.
- High - If a defect directly affects the bottom line or UX, it is marked as a high priority.

- Medium - The defects which don't affect business and customers typically get Medium priority.

- Low - The defects that have the least priority for getting fixed are fixed after all the high and medium-priority defects are fixed.


### 30.52 USER ACCEPTANCE TESTING (UAT)
User Acceptance Testing (UAT) is a crucial phase in software development where the end users assess and validate whether a system meets their requirements and expectations.
During UAT, real-world scenarios are simulated to test the system's functionality, usability, and overall performance.
Key aspects of UAT include:
1. Test Planning: Creating a detailed plan outlining test scenarios, acceptance criteria, roles and responsibilities, and the testing schedule.

2. Test Execution: Users follow predefined test cases to interact with the system and validate its features.

3. Issue Identification: Users report any discrepancies, defects, or deviations from the expected behavior.

4. Feedback and Iteration: Continuous communication between users and developers is vital.

5. Sign-off: Once users are confident that the system meets their requirements, they provide formal approval or sign-off, indicating readiness for deployment.

Testers perform real-world scenarios to validate the software's usability, functionality, and overall performance.

### 30.53 REGRESSION TESTING (RT)
- Perform regression testing to ensure that new changes do not adversely affect existing functionalities.


##### 1. Understand the Code Changes:
- Before starting regression testing, thoroughly understand the changes made in the codebase.


##### 2. Identify Critical Test Cases:
- Determine which test cases are critical for the areas of the application affected by the recent changes.


##### 3. Prioritize Test Cases:
- Prioritize test cases based on business impact, frequently used functionalities, and areas that are more prone to issues.


##### 4. Create Regression Test Suite:
- Build a regression test suite that includes the identified critical and high-priority test cases.


##### 5. Automation for Regression Tests:
- Automate repetitive and time-consuming regression test cases.


##### 6. Execute Regression Tests:
- Execute the regression test suite after each code change or release.


##### 7. Monitor and Analyze Results:
- Monitor the regression test results closely. If any test case fails, investigate the cause and report defects to the development team.


##### 8. Continuous Integration (CI) and Continuous Deployment (CD):
- Integrate regression testing into the CI/CD pipeline.


##### 9. Rebaseline Test Cases:
- Periodically review and update the regression test suite.


##### 10. Collaborate with Development Team:
- Work closely with the development team to understand the changes, discuss potential risks, and address any issues identified during regression testing.


##### 11. Record and Document:
- Document the results of regression tests, including any defects found and their resolutions.


##### 12. Performance Regression Testing:
- Include performance-related regression tests to ensure that code changes do not degrade the system's performance.


##### 13. Parallel Testing:
- Consider parallel testing to reduce the overall regression testing time.


##### 14. Version Control Integration:
- Integrate regression testing with version control systems.


##### 15. Feedback Loop:
- Establish a feedback loop with the development team.

By incorporating regression testing into your QA process, you contribute to the stability and reliability of the software, providing confidence that new changes do not adversely impact existing functionality.

### 30.54 UI TESTING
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

### 30.55 White-Box vs Black-Box testing
Testing of completed units of functional code is known as black-box testing because testers treat the object as a black-box.
User Acceptance Testing (UAT) and Systems Testingare classic example of black-box testing.
White-box or glass-box testing relies on analysing the code itself and the internal logic of the software.

### 30.56 Functional Testing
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

### 30.57 Non-Functional Testing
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

### 30.58 Things to Consider Testing as a SDET in AI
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


### 30.59 QA Ticket Comment

---


#### This is for Both Lead Gen and R&D Ticket Comment as QA/SDET
SAMPLE FORMAT DEV ENVIRONMENT:

### 30.60 DEV PASSED Environment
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

### 30.61 DEV FAILED ENVIRONMENT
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

### 30.62 USER STORY TICKET COMMENT (Once user story of the ticket has no Major bugs/issues encountered in DEV environment)
QA Result: DEV PASSED
Ticket Number:
Ticket Title:
QA Status: PASSED
Tested By: Polo
Comments/Screenshot of result of Test Case
See Video Recording/Screenshot below for test run:
Moving this ticket to FOR DEPLOYMENT
CC: tag PO and DEV

#### AFTER DEPLOYMENT Ticket Process on Bugs when Retested and not encountered in PROD environment, Move the ticket to DONE

### 30.63 PROD PASSED Environment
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

### 30.64 PROD FAILED ENVIRONMENT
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
