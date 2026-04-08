# HR Sandbox and APIM Release Process

## HR Sandbox Releases Process

### Sandbox
- Sandbox environments are production-like setups shared with clients for testing products.
- For HR, deployments to the API and Web in Sandbox are approved by IMs, initially validated by developers and IMs, and finally verified through automated testing.

### APIM Release Process
- APIM changes are made at the request of product teams, typically to update, expose, hide, or modify descriptions of API fields in the Sandbox.
- APIM deployments are managed through the CI/CD pipeline and tested using APIM-specific testing methods.

---

## HR APIM Release Process

**When do we release?** APIM releases are made on-demand rather than following a scheduled sprint release.

### Process

1. The product team submits a ticket to developers to update the APIM.
2. Once all change details are applied, IMs approve the PR.
3. IMs endorse the PR to DevOps for deployment.
4. Developers validate the deployed changes.

### List of APIMSs

| Environment | APIs | Remarks |
| --- | --- | --- |
| Test Environment | Auth Client, Auth Token, Employee Service, Time & Attendance, HR Gen (via apim-spr-services-dev.azure-api.net) | BM Responsible for change |
| Staging Environment | Auth, Employee Service, T&A, HR Gen (via apim-spr-services-staging.azure-api.net) | BM Responsible for change |
| Production Environment | 1. Auth: https://api.sprout.ph/auth/connect/token 2. Employee Service: https://api.sprout.ph/empservice/api/v1/ 3. T&A: https://api.sprout.ph/timeattendance/api/v1/ 4. HR Gen: https://api.sprout.ph/hrgen/api/v1/ | DevOps & DBA Responsible |
| Sandbox Environment | 1. Auth: https://gateway-sb.sprout.ph/auth/connect/token 2. Employee Service: https://gateway-sb.sprout.ph/empservice/api/v1/ 3. T&A: https://gateway-sb.sprout.ph/timeattendance/api/v1/ 4. HR Gen: https://gateway-sb.sprout.ph/hrgen/api/v1/ | DevOps & DBA Responsible |

### References
- https://docs.google.com/document/d/1PyWbhHRxM2ofnL6ePRCnFHe2iHbu8nsI0X0rL5CqxpU/edit?usp=sharing
- https://docs.google.com/presentation/d/1DacYDP0RlANQ00M7uQ0P-IpjDPtYZs7wcUhMiO8olL4/edit
