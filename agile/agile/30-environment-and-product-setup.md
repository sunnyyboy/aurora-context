## 28. Environment and Product Setup

### 28.1 Environment Setup

---


#### HR (HALF-SYNC)
| ### Steps | ### Notes | ### Doer | 
| --- | --- | --- | 
| 1. File a request ticket to DBA Board for a blank db, HR-Only setup. | Request for the following:1. DB Name
2. API Creds (Client Secret and ID) ** as needed
For Prioritization by: Platform Ops IM (@@user/ @@user ) | Requestor |
| 1. File a request ticket to HR Eternals Board for the HR Site setup | Note the following in the ticket:1. Same URL with above request (ex. eco.hrtest.ph)
2. DB Name
For Prioritization by: HR ART RTE (@@user) | Requestor |

#### Payroll (PAYROLL ONLY)
| ### Steps | ### Notes | ### Doer | 
| --- | --- | --- | 
| 1. Create a payroll company here. | Requestor will receive login credentials. Take note of Company Code (ex: SAI01\admin) | Requestor | 

#### HR and Payroll (FULL-SYNC)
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

#### HR and Payroll (FULL-SYNC with SSO)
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

### 28.2 Ecosystem Dashboard Setup

#### Ecosystem Only
| ### Steps | ### Notes | ### Doer | 
| --- | --- | --- | 
| 1. Create a payroll company here. | Requestor will receive login credentials. Take note of Company Code (ex: SAI01\admin) | Requestor | 
| 1. Request for HR account with SSO enabled | Follow steps listed under HR and Payroll (FULL-SYNC with SSO) | Requestor | 
| 1. File a request ticket to Ecosystem Task Board for the provisioning of ecosystem in Keycloak and Database | For Prioritization by: Ecosystem ART RTE (@@user ) | Requestor | 
| 1. Manually insert product record to database for the provisioned account. | Note: When new marketplace is available, this manual step can already be skipped | @@user/ @@user | 
| 1. Run Database migration |  | @@user / @@user | 
| 1. Turn ON Feature Flag |  | @@user | 

#### Ecosystem and Onboarding without Manatal
| ### Steps | ### Notes | ### Doer | 
| --- | --- | --- | 
| 1. Create a payroll company here. | Requestor will receive login credentials. Take note of Company Code (ex: SAI01\admin) | Requestor | 
| 1. Request for HR account with SSO enabled | Follow steps listed under HR and Payroll (FULL-SYNC with SSO) | Requestor | 
| 1. File a request ticket to Ecosystem Task Board for the provisioning of ecosystem in Keycloak and Database | For Prioritization by: Ecosystem ART RTE (@@user ) | Requestor | 
| 1. Manually insert product record to database for the provisioned account. | Note: When new marketplace is available, this manual step can already be skipped | @@user/ @@user | 
| 1. Run Database migration |  | @@user / @@user | 
| 1. Turn ON Feature Flag |  | @@user | 
| 1. Setup client ID and secret key from HR in the database | This is a manual step to allow Ecosystem dashboard to call save employee API from HR. | @@user/ @@user | 

#### Ecosystem and Onboarding with Manatal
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

### 28.3 Benchmark Setup
| ### Steps | ### Notes | ### Doer | 
| --- | --- | --- | 
| 1. Create a benchmark account here. | Requestor will need to click the Sign Up for Free button and fill necessary details to create an account.Upon submitting sign up form, Requestor wi... | Requestor | 
Insight Setup

### 28.4 Instacash Setup

#### Instacash Only
| ### Steps | ### Notes | ### Doer | 
| --- | --- | --- | 
| 1. Create a payroll company here. | Requestor will receive login credentials. Take note of Company Code (ex: SAI01\admin) | Requestor | 
| 1. Request for HR account | Follow steps listed under the following based on what is needed.- HR (HALF-SYNC)
- HR and Payroll (FULL-SYNC)
- HR and Payroll (FULL-SYNC with SSO) | Requestor |
| 1. File a request ticket to Loans Task Support Board for the enabling of InstaCash widget. | For Prioritization by: Fintech ART IM (@@user ) | Requestor | 

#### Instacash Setup with Netbank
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

### 28.5 Instawage Setup
| ### Steps | ### Notes | ### Doer | 
| --- | --- | --- | 
| 1. Create a payroll company here. | Requestor will receive login credentials. Take note of Company Code (ex: SAI01\admin) | Requestor | 
| 1. Request for HR account with SSO enabled | Follow steps listed under HR and Payroll (FULL-SYNC with SSO) | Requestor | 
| 1. File a request ticket to Liberica Kanban Board for the whitelisting of account | Note that, currently, accounts without pending InstaCash loans will be eligible.For Prioritization by: Fintech ART IM (@@user ) | Requestor | 

### 28.6 SAIL Chatbot Setup
| ### Steps | ### Notes | ### Doer | 
| --- | --- | --- | 
| 1. Request for HR account with SSO enabled | Follow steps listed under HR and Payroll (FULL-SYNC with SSO) | Requestor | 
| 1. Request for account whitelisting and tagging to Admin via email or google chat to SAIL team | As part of the setup process, specific project will also be done and enable to the account requested.For Prioritization by: SAIL ART RTE (@@user ) | Requestor | 
| 1. Login to account via SSO login to access dashboard and create bot | Bot setup and population of data/knowledge via PDF upload will be done here. | Requestor | 
| 1. Get API key for chatbot integration | API key is readily available in the dashboard. Copy paste and provide to integrator developer to allow chatbot API calling. | Requestor | 

### 31.11 References
- SSO Sites: Request Setup Process


### 28.8 HR Process: How to Request to create a new HR Site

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


### 28.9 SSO Sites: Request Setup Process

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

#### Checklist Template

Dev Document: https://docs.google.com/document/d/1XQsH_C4vmupXmqyeXI2RdiB8qgHMIjBfPE8UokLC1aY/edit

##### For QA Environment Requests (From Scratch)

###### HALF-SYNC (HR-Only)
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

##### For Staging/UAT Environment Requests (From Scratch)

###### HALF-SYNC (HR-Only)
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

##### For Staging/UAT Environment Requests (With Existing HR and/or Payroll Sites)
--- to follow

#### Revision History
| Version | Changes | Updated By | Date | 
| --- | --- | --- | --- | 
| version 1.0 | - QA Environment Requests (From Scratch): Half-Sync and Full-Sync
- Staging/UAT Requests (From Scratch): Half-Sync and Full-Sync | @@user | 12/20/23 |
| version 1.1 | - Updated assignees and boards from Ops to L3 | @@user | 3/19/24 | 


### 28.10 HR Sandbox Releases Process

---

For Sandbox:
- Sandbox environments are production-like setups shared with clients for testing our products.

- For HR, deployments to the API and Web in the Sandbox are approved by IMs, initially validated by developers and IMs, and finally verified through automated testing.

For APIM:
- APIM Release Process

- APIM changes are made at the request of product teams, typically to update, expose, hide, or modify the descriptions of API fields in the Sandbox.

- APIM deployments are managed through the CI/CD pipeline and are tested using APIM-specific testing methods.

HR Test Sites and Credentials: HR Environments & Links


### 28.11 HR APIM Release Process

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
