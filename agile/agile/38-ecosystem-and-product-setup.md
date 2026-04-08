# Ecosystem and Product Setup

## Ecosystem Dashboard Setup

### Ecosystem Only

| Steps | Notes | Doer |
| --- | --- | --- |
| 1. Create a payroll company. | Take note of Company Code (ex: SAI01\admin) | Requestor |
| 2. Request for HR account with SSO enabled | Follow steps in: HR and Payroll (FULL-SYNC with SSO) | Requestor |
| 3. File a request ticket to Ecosystem Task Board for provisioning in Keycloak and Database | For Prioritization by: Ecosystem ART RTE | Requestor |
| 4. Manually insert product record to database for the provisioned account. | When new marketplace is available, this step can be skipped | DBA |
| 5. Run Database migration | | DBA |
| 6. Turn ON Feature Flag | | DBA |

### Ecosystem and Onboarding without Manatal

Same as Ecosystem Only, plus:

| Step | Notes | Doer |
| --- | --- | --- |
| 7. Setup client ID and secret key from HR in the database | Allows Ecosystem dashboard to call save employee API from HR | DBA |

### Ecosystem and Onboarding with Manatal

Same as above, plus:

| Step | Notes | Doer |
| --- | --- | --- |
| 8. Get Manatal API key | | DBA |
| 9. Register Webhook | | DBA |
| 10. Setup Ecosystem events for Manatal | | DBA |
| 11. Setup workflow for Manatal | | DBA |

---

## Benchmark Setup

| Steps | Notes | Doer |
| --- | --- | --- |
| 1. Create a benchmark account. | Click Sign Up for Free and fill in necessary details. Upon submitting, requestor will receive confirmation. | Requestor |

---

## Instacash Setup

### Instacash Only

| Steps | Notes | Doer |
| --- | --- | --- |
| 1. Create a payroll company. | Take note of Company Code | Requestor |
| 2. Request for HR account | Follow steps based on need: HR Half-Sync, Full-Sync, or Full-Sync with SSO | Requestor |
| 3. File a request ticket to Loans Task Support Board for enabling the InstaCash widget. | For Prioritization by: Fintech ART IM | Requestor |

### Instacash Setup with Netbank

Same as Instacash Only, plus:

| Step | Notes | Doer |
| --- | --- | --- |
| 3. File a request ticket to Loans Task Support Board for onboarding company with Netbank | Provide: Company code, HR site URL. For Prioritization by: Fintech ART IM / PM | Requestor |

---

## Instawage Setup

| Steps | Notes | Doer |
| --- | --- | --- |
| 1. Create a payroll company. | Take note of Company Code | Requestor |
| 2. Request for HR account with SSO enabled | Follow steps in: HR and Payroll (FULL-SYNC with SSO) | Requestor |
| 3. File a request ticket to Liberica Kanban Board for whitelisting of account | Accounts without pending InstaCash loans are eligible. For Prioritization by: Fintech ART IM | Requestor |

---

## SAIL Chatbot Setup

| Steps | Notes | Doer |
| --- | --- | --- |
| 1. Request for HR account with SSO enabled | Follow steps in: HR and Payroll (FULL-SYNC with SSO) | Requestor |
| 2. Request for account whitelisting and tagging to Admin via email or Google Chat to SAIL team | Specific project will be enabled to the account requested. For Prioritization by: SAIL ART RTE | Requestor |
| 3. Login to account via SSO to access dashboard and create bot | Bot setup and PDF upload for knowledge base done here. | Requestor |
| 4. Get API key for chatbot integration | API key available in the dashboard. Provide to integrator developer for chatbot API calling. | Requestor |
