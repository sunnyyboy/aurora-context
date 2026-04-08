## 33. Support and Maintenance

### 33.1 Maintenance and Support

---

Phase 1 rollout presentation: https://docs.google.com/presentation/d/1fC6_5lKnZ7hpWbB9kzBb6vWWD8HnS1KKhHAmqVNCdS4/edit#slide=id.g1f13c8abeff_0_47


### 33.2 Issue Severity Definition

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


##### Comprehensive Severity Definitions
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


##### Application-Specific Examples

###### HR & Payroll
- Low (P4):
Tickets that can be answered with KBs in one response.

- Non-support tickets (e.g., unauthorized contacts).

- Non-time sensitive requests that can be added to the roadmap.

- Examples: Minor UI issue, non-critical feature request.


###### Instacash
- Low (P4):
Tickets that can be answered with KBs in one response.

- Non-support tickets such as inquiries regarding Instacash program.

- Non-time sensitive issues that can wait for the next update cycle.

- General inquiries: MLA Computation inquiries, FAQs.


###### Perf+
- Very Low (P3):
Technical issues affecting specific users, but not critical.

- Not time-sensitive issues with a workaround available.

- FAQs answerable by KBs.

- Examples: Steps on how to navigate certain features, minor bugs.


###### Insight
- Low (P4):
General tickets and inquiries that do not require immediate attention.

- Non-support tickets (e.g., unauthorized contacts).


##### SSO-Specific Examples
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


### 33.3 Levels of Support Definition

---


##### L1: Basic Support (First-line)
- Definition: This level handles initial inquiries and common issues that have straightforward solutions.

- Role: Typically, customer service representatives or help desk personnel.

- Capabilities: Resolves simple issues without needing to escalate, such as password resets, account unlocks, or basic troubleshooting.

- Tools: FAQs, knowledge bases, and scripted responses.

- Example: A customer calls because they cannot log in to their account, and the representative resets their password.


##### L2: Advanced Support (Second-line)
- Definition: Handles more complex issues that L1 was unable to resolve.

- Role: Experienced technicians or support specialists with more specialized knowledge.

- Capabilities: Addresses more involved issues requiring detailed analysis and troubleshooting.

- Tools: More sophisticated diagnostic tools, access to deeper system adjustments.

- Example: A user reports that an application is crashing.


##### L3: Expert Support (Third-line)
- Definition: Deals with highly technical or escalated issues that require expert analysis and may involve code changes or hardware redesign.

- Role: Senior technicians, developers, or product engineers who created the product or service.

- Capabilities: Capable of redesigning products, optimizing software, and fixing bugs at the code level.

- Tools: Development environments, advanced diagnostic tools, and direct access to the product's core elements.

- Example: A critical bug is identified in software, affecting major functionality.


##### L4: Vendor/Manufacturer Support
- Definition: This is typically the highest level of support involving the original manufacturers or external consultants who may need to be brought in for specific expertise or parts.

- Role: External vendors, OEMs (Original Equipment Manufacturers), or specialized consultants.

- Capabilities: Handles issues that are beyond the organization's expertise or control, such as firmware updates or hardware defects.

- Tools: Specialized equipment and software provided by vendors.

- Example: A server is experiencing a hardware failure that requires a manufacturer-specific part or expertise.


##### 33.3 Levels of Support Definition
L1: Basic Support (First-line)
Definition: This level addresses initial inquiries and common issues with straightforward solutions.
L2: Advanced Support (Second-line)
Definition: Manages more complex issues that L1 could not resolve, requiring deeper technical knowledge.
L3: Expert Support (Third-line)
Definition: Handles highly technical or escalated issues that require expert analysis, potentially involving code changes or hardware redesign.
L4: Vendor/Manufacturer Support
Definition: The highest level of support, involving original manufacturers or external consultants brought in for specific expertise or parts.


### 33.4 P1 Issues Support Guidelines

---

This document aims to provide guidance when supporting P1 issues for different products.

### 33.5 P1 Reporting
- P1 Channel: A dedicated Google Space has been created to report all P1 issues for Sprout Payroll.

- Jira: All P1 issues must have a corresponding Jira ticket for documentation and tracking purposes.


### 33.6 P1 Support

#### Infra Related Issues
Sample Scenarios: Oops error upon login or executing payroll processes, Payroll site only displays error message upon access.
Primary Facilitator: Iteration Manager
Available Support: DevOps, DBA, Architect or Dev Lead

##### Steps to Investigate:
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

#### Application Level Related Issues
Sample Scenarios: Discrepancy in payroll computation, cannot generate report, cannot access API, etc.
Primary Facilitator: Iteration Manager
Available Support: Developer, DevOps, DBA

##### Steps to Investigate:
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
When handling P1 issues, Incident Managers (IMs) should monitor the timing of events to ensure accurate timelines can be provided when creating the necessary Incident Report and provide better assessment of timeline impact in the team's sprint/cycle deliverables.


### 33.7 Incident Report Documentation

---


#### Document Details:

##### File Name Format:
[STATUS]_YYYYMMDD_Summary
| Status | 
| --- | 
| Incident Date | 
| --- | 
| Title/Summary | 
| --- | 

##### Incident Report Folder: https://drive.google.com/drive/folders/1ZsKjbVK53gPDhxG7wxKHeWGERfefLchg

##### Incident Report Template: https://docs.google.com/document/d/1TS2YSvcLPCs0nscxSGjwDHuwRtcJtjnzI3jE3std6Hg/edit

##### Required Details:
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

#### Document Approval Process:
- DRAFT
The respective Iteration Manager (IM) of each sub-team will create the initial draft (technical and client version).

- The IM will then submit the draft copy of the IR to the Release Train Engineer (RTE) and Engineering Manager (Agile) for initial review and approval, using the Google Docs approval feature.

- Once approved by the RTE, it will be submitted to the CA Lead for the next review and approval phase, continuing to use the Google Docs approval feature.

APPROVED
- After the CA Lead completes the review and approval of the draft IR, the document will move to the final review and approval stage by Berns and Kislay.

- If the IR passes the final review, the CA Lead will update the status from DRAFT to APPROVED and extract the client version into a separate document, ready to be sent to the client.


#### Incident Report Filing:
- Each incident report should have a corresponding ticket as much as possible.

- Incident report name should follow the file name format.

- Initial incident report draft should be provided within the first 3 hours of incident (applicable for P1 related IRs)

- Incident report should be done and ready for review or approval within 3 - 5 days (applicable for P1 related IRs)


#### INCIDENT REPORT AGEING DASHBOARD
Incident Report Ageing Dashboard Link: Incident Report
The incident report aging dashboard allows you to visualize the statuses of incident reports reported by iteration managers and includes the following features:
- A heatmap table displaying the record count based on status and ART (Agile Release Train).

- Pie charts illustrating the distribution per status and sub-team.

- An incident report table listing all incident reports with details such as summary, status, file age from creation, corresponding Jira ticket ID, and more.

The dashboard can be filtered by ART (Agile Release Train), sub-team, date (year), and date (month).

#### INCIDENT REPORT DASHBOARD RESOURCE DATA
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


### 33.8 Issue Severity Definition and SLAs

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
API- Users can't connect in API Gateway Production | Acknowledgement & Initial Advise on Work-around: Within 30 minutes.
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
API- Users can't connect in API Gateway Sandbox
- Client's development timeline impacting issues in API Gateway Sandbox | Acknowledgement & Initial Advise on Work-around:- T1, T2, T3: Within 2 hours.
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
- Payments floating as "Pending" - Non Active User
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


### 33.9 New Account Creation Process

---

The process of provisioning new accounts is a critical step in ensuring that our clients have a seamless and secure experience when interacting with our platform.

##### For Sandbox, please file here.

##### For Production, please follow steps below.
| Steps | Notes | Doer | Remarks | 
| --- | --- | --- | --- | 
| 1. Requestor to log an Account Creation ticket to SE Board | ** Please put "Account Creation -" in SummaryInclude below details:1. POC / Admin Email:
2. Preferred URL:
3. Environment: (Prod or Sandbox)
4. Data: (Blank)
5. Payroll Company Code (make sure Address and Tin are saved)
** For API integration purposes:1. Has requested API Key? (Y/N)
2. HR API Credentials needed? Default "Yes" if Sandbox
3. Payroll API Credentials?

#### Revision History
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


### 33.10 Product Team: Handover Checklist

---

As our support team plays a crucial role in ensuring the seamless operation of new features and products delivered to our clients, it is imperative that we are fully prepared to maintain, troubleshoot, and enhance these features once they are live.
This handover checklist serves as a critical tool to guarantee that every aspect of the new feature is thoroughly documented, tested, and communicated.
Whenever a product is to go-live (EAP or rollout), kindly file a ticket here.
| Hand-over Item | Description | Required? | 
| --- | --- | --- | 
| Summary / Feature Name | Format: [<ART>] <Feature Name>ex. [Fintech] ReadyWage | RequiredRed | 
| Rollout Roadmap | Timelines we are seeing for the Go Live | RequiredRed | 
| Product Documentation | Feature documentation / knowledge base article the team can refer to noting it's purpose and business value. | RequiredRed | 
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
| Sandbox Activated | To ensure that Support's test site/s are activated with the feature, if feasible. | RequiredRed | 
| Early Life Support (ELS) | Agreed period that the development team will provide heightened supportHypercare Duration:
Product Team POCs: | RequiredRed |
| Post-Implementation Review | <For SE Lead to set as part of the review>1 month after implementation, there will be a review session to discuss any issues or feedbacks after the... | RequiredRed | 
| Client Support Process Integration | CSM/CA/Implem Product Training Done? (Y/N)
Product Marketing*Please note here as well if there are special agreements done with CSMs/CAs that we need to take note of | RequiredRed |

#### Revision History
| Version | Changes | Updated By | Date | 
| --- | --- | --- | --- | 
| version 1.0 | File creation | @@user | 8/23/2024 | 
| version 1.1 | Added Automation Tools and Dry-run as a product feedback. | @@user | 9/4/2024 | 
| version 1.2 | Added link to Jira Board for request tracking | @@user | 9/8/2024 | 
| version 1.3 | Added Sandbox Activated | @@user | 10/27/2024 | 


### 33.11 Client Call Guide

---

This guide provides essential details and guidelines for managing client callsâ€”whether for a product discovery initiative, technical support, or issue resolution.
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


### 33.12 Managing Client Churn in Sprout

---

In the fast-evolving world of Software-as-a-Service (SaaS), client churnâ€”where a client opts to discontinue their subscriptionâ€”is an inevitable yet essential part of business operations.
This document will serve as a detailed reference for internal teams, ensuring that every aspect of the churn process, from the initial submission of a Client Request Form (CRF) to the official deactivation of the client's Sprout URL, is executed efficiently and consistently.
| Steps | Notes | Doer | Remarks | 
| --- | --- | --- | --- | 
| 1. Submission of Change Request Form for deactivation with 30-day access. | This stage involves receiving the client's official intent to opt out, including their reasons for discontinuation, contract status, and any pendin... | CSM | Requirements:1. Max 2 admins to retain access for 30 days. | 
| 1. Log a ticket to SE Board to process the account deactivation with 30-day admin access. |  | Experts | 1. Log a ticket to DE Board to execute churn scripts |  | SE | 1. [For SSO On] Execute Postman script to disable non-admin accounts in Keycloak |  | L3 | After 30-day admin access | 
| 1. Submission of Change Request Form for full deactivation. |  | CSM | 1. Log a ticket to SE Board to process the deactivation account deactivation. |  | Experts | 1. Deactivate URL/s |  | L3 | 1. Deactivate client in DB |  | SE ##  Revision History
| Version | Changes | Updated By | Date | 
| --- | --- | --- | --- | 
| version 1.0 | File creation | @@user | 11/18/2024 | 


### 33.13 Sandbox Account Creation Process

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

#### Automation Behavior:

##### Upon Form Submission:
- Creates ST Ticket for account creation (main ticket)

- Creates DEV Ticket for expedited approval/creation of Dev Portal subscription, if HR API Credentials needed?
Linked as "Relates" to ST Ticket


##### Upon Form Edit:
- Edits both ST Ticket and DEV Ticket


#### Revision History
| Version | Changes | Updated By | Date | 
| --- | --- | --- | --- | 
| version 1.0 | File creation | @@user | 12/04/2024 | 
| version 1.1 | Added steps for ticket creation | @@user | 12/7/2024 | 
| version 2.0 | Updated entry route from Jira to Google Form | @@user | 12/10/2024 | 
| version 2.1 | Added Automation Notes | @@user | 12/14/2024 | 
| version 3.0 | Created a new form to enable feedbacks | @@user | 7/28/2025 | 


### 33.15 Ecosystem Dashboard, RBAC & NAV Provisioning Requirements

---


### 33.15 Ecosystem Dashboard, RBAC & NAV Provisioning Requirements
This section outlines the prerequisites and steps needed to successfully provision Ecosystem Dashboard

#### 1. Ecosystem Dashboard Provisioning Requirements
The following items must be provided depending on the environment:

##### For Lower Environments
- Get requirements from Core Squads


##### For Production
- Get requirements from DevOps


##### Required Information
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

#### 2. NAV Provisioning Flow
After Ecosystem Dashboard access is set up, the Ecosystem Team will handle:
- Provisioning of NAV

Documentation for reference:
- NAV https://sproutailabs.notion.site/PRD_Olympus-Navigation-2246aa26467c8030a4d2e170c95450d2


#### 3. RBAC Template & Knowledge Transfer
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


### 33.16 Maintenance Blast Group Chat Documentation

---


#### Purpose
The Maintenance Blast group chat serves as a real-time communication channel where the Delivery Manager posts critical updates on production release activities.

#### Responsibilities
- Delivery Manager/ Agile Team: Posts all production release updates in the group.

- Support Team: Monitors updates and proactively communicates with clients if needed.


#### Group Chat Etiquette
- Only authorized members (Delivery Manager and designated team leads) should post official updates.

- Use reactions (✅, ❓, ⚠️) to acknowledge updates and escalate concerns.

- Reply in threads for discussions related to a specific update to avoid clutter.

- Release activity should be posted before any release activity.

- Update the posted activity once it is done.


#### Types of Updates Posted
The following updates must be shared in the group:
1. Scheduled Production Releases â€“ Announcements for planned releases, including key details such as date, time, and impacted features.
An automated post which is scheduled every Thursday 9AM that lists all scheduled release

Unplanned Preventive Maintenance â€“ Urgent fixes or updates necessary for system stability, with justifications and estimated duration.
Uplanned Post-Releases â€“ Confirmation that a release has been successfully deployed, with any follow-up actions or issues encountered.


### 33.17 Employee Sync Ownership Table

---

| Environment |  | Maintenance/ Owner | Remarks | 
| --- | --- | --- | --- | 
| Lower | Employee Sync | ART/ Subteam- Depends on the impacted product | ECO: Mav & Iggy- HR to assist | 
| Sandbox, Staging | 
| Production | 


### 33.18 SSO & Keycloak Ownership Table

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

---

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
