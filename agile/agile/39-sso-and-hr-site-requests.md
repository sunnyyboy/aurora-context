# SSO Sites and HR Site Request Process

## HR Process: How to Request a New HR Site

### Steps

1. **Identify the Environment**
   - QA/Test sites → managed by the HR team; created by HR Build Masters or Developers
   - Staging and Production → managed by the Platforms team

2. **Create a Ticket Request**
   - For QA/Test Sites: Create a ticket for HR Eternals, forward to an HR IM
   - For Staging or Production: Create a ticket for the DevOps team

3. **Ticket Details Template** — use the standard ticket details template

4. **Database Setup** — if a new or blank DB is needed, create a ticket for the DBA team; indicate domain name in the request

---

## SSO Sites: Request Setup Process

Covers request setup for SSO-On Sites in QA and Staging/UAT Environments.

### For QA Environment Requests (From Scratch)

#### HALF-SYNC (HR-Only)

| Steps | Notes | Doer | Status |
| --- | --- | --- | --- |
| 1. File a request ticket to DBA Board for a blank db, HR-Only setup. | Request: DB Name, API Creds. For Prioritization by: Platform Ops IM | Requestor | |
| 2. File a request ticket to L3 Board for realm creation | Note preferred URL. For Prioritization by: L3 Lead | Requestor | |
| 3. File a request ticket to HR Eternals Board for the HR Site setup | Note URL, DB Name. For Prioritization by: HR ART RTE | Requestor | |

#### FULL-SYNC (HR and Payroll)

| Steps | Notes | Doer | Status |
| --- | --- | --- | --- |
| 1. Create a payroll company. | Take note of Company Code | Requestor | |
| 2. File a request ticket to DBA Board for a blank db, full-sync setup. | Note: Company Code, CompanyID = 1. Request: DB Name, API Creds. For Prioritization by: Platform Ops IM | Requestor | |
| 3. File a request ticket to L3 Board for realm creation | Note preferred URL. For Prioritization by: L3 Lead | Requestor | |
| 4. File a request ticket to HR Eternals Board for the HR Site setup | Note URL, DB Name. For Prioritization by: HR ART RTE | Requestor | |
| 5. File a request ticket to Payroll Ops Board for Payroll Site setup | Note: Realm, preferred payroll site name. For Prioritization by: Platform Ops IM | Requestor | |
| 6. File a request ticket to Payroll Board for DB validation | Check: Feature flag for SSO ON, URL in PayrollMasterClient table. For Prioritization by: Payroll ART RTE | Requestor | |

### For QA Environment Requests (With Existing HR and/or Payroll Sites)

— to follow

### For Staging/UAT Environment Requests (From Scratch)

#### HALF-SYNC (HR-Only)

| Steps | Notes | Doer | Status |
| --- | --- | --- | --- |
| 1. File a request ticket to DBA Board for a blank db, HR-Only setup. | Request: DB Name, API Creds. For Prioritization by: Platform Ops IM | Requestor | |
| 2. File a request ticket to L3 Board for HR site setup and realm creation | Note: HR only, Environment (Staging/UAT), Preferred URL, DB Name. For Prioritization by: L3 Lead | Requestor | |

#### FULL-SYNC (HR and Payroll)

| Steps | Notes | Doer | Status |
| --- | --- | --- | --- |
| 1. Create a payroll company (Staging/UAT). | Requestor will receive login credentials. | Requestor | |
| 2. File a request ticket to DBA Board for a blank db, full-sync setup. | Note: Company Code, CompanyID = 1. Request: DB Name, API Creds. For Prioritization by: Platform Ops IM | Requestor | |
| 3. File a request ticket to L3 Board for HR and Payroll site setup and realm creation | Note: Full-sync, Environment, Preferred URL, DB Name. For Prioritization by: L3 Lead | Requestor | |

### For Staging/UAT Environment Requests (With Existing HR and/or Payroll Sites)

— to follow

### Revision History

| Version | Changes | Updated By | Date |
| --- | --- | --- | --- |
| 1.0 | QA Environment Requests (From Scratch): Half-Sync and Full-Sync; Staging/UAT Requests (From Scratch): Half-Sync and Full-Sync | — | 12/20/23 |
| 1.1 | Updated assignees and boards from Ops to L3 | — | 3/19/24 |

### Reference
- Dev Document: https://docs.google.com/document/d/1XQsH_C4vmupXmqyeXI2RdiB8qgHMIjBfPE8UokLC1aY/edit
