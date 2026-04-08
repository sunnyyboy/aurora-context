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