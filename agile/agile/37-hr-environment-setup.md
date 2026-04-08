# HR Environment Setup

## HR (HALF-SYNC)

| Steps | Notes | Doer |
| --- | --- | --- |
| 1. File a request ticket to DBA Board for a blank db, HR-Only setup. | Request for: 1. DB Name 2. API Creds (Client Secret and ID) as needed. For Prioritization by: Platform Ops IM | Requestor |
| 2. File a request ticket to HR Eternals Board for the HR Site setup | Note: 1. Same URL with above request (ex. eco.hrtest.ph) 2. DB Name. For Prioritization by: HR ART RTE | Requestor |

---

## Payroll (PAYROLL ONLY)

| Steps | Notes | Doer |
| --- | --- | --- |
| 1. Create a payroll company. | Requestor will receive login credentials. Take note of Company Code (ex: SAI01\admin) | Requestor |

---

## HR and Payroll (FULL-SYNC)

| Steps | Notes | Doer |
| --- | --- | --- |
| 1. Create a payroll company. | Take note of Company Code (ex: SAI01\admin) | Requestor |
| 2. File a request ticket to DBA Board for a blank db, full-sync setup. | Note: 1. Company Code 2. Use Default Company in HR (CompanyID = 1) for syncing. Request: DB Name, API Creds. For Prioritization by: Platform Ops IM | Requestor |
| 3. File a request ticket to HR Eternals Board for the HR Site setup | Note: 1. Same URL (ex. eco.hrtest.ph) 2. DB Name. For Prioritization by: HR ART RTE | Requestor |
| 4. File a request ticket to DBA Board for connection of HR and Payroll sites. | For Prioritization by: Platform Ops IM | Requestor |

---

## HR and Payroll (FULL-SYNC with SSO)

| Steps | Notes | Doer |
| --- | --- | --- |
| 1. Create a payroll company. | Take note of Company Code (ex: SAI01\admin) | Requestor |
| 2. File a request ticket to DBA Board for a blank db, full-sync setup. | Note: Company Code, CompanyID = 1. Request: DB Name, API Creds. For Prioritization by: Platform Ops IM | Requestor |
| 3. File a request ticket to L3 Board for the realm creation | Note: Preferred URL (ex. eco.hrtest.ph). For Prioritization by: L3 Lead | Requestor |
| 4. File a request ticket to HR Eternals Board for the HR Site setup | Note: Same URL, DB Name. For Prioritization by: HR ART RTE | Requestor |
| 5. File a request ticket to Payroll Ops Board for the Payroll Site setup | Note: Realm, Preferred payroll site name. For Prioritization by: Platform Ops IM | Requestor |
| 6. File a request ticket to Payroll Board for DB validation | Check: 1. Feature flag for SSO is ON 2. URL is added to PayrollMasterClient table. For Prioritization by: Payroll ART RTE | Requestor |
