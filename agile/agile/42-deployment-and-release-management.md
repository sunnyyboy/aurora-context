# Deployment and Release Management

## Deployment vs Release

### Deployment
Moving software from one controlled environment to another.

**Environment Flow:**
- Development → QA: during Cycle 1 testing
- QA → Staging: after Clean Pass
- Staging → Production: end of Sprint

**Deployment Categories:**
- **Major** — substantial new features or functionality (e.g., Web 1.78 → 1.79)
- **Minor** — small enhancements or bug fixes (e.g., Web 1.79.1)
- **Patch** — small updates to fix specific issues or vulnerabilities

### Release
Making products or features available to users. Release management is primarily a business responsibility tied to scheduling strategies.

**Release Categories:**
- **End of Sprint Release** — feature releases, functionality changes, non-critical bugfixes; follows Major format
- **Maintenance Release** — mid-sprint releases, critical bugfixes or patches; follows Minor format
- **Feature Activation** — enabling features via feature flag/firebase with DB script; no version change

---

## Artifacts

- **Release Checklist** — all tasks necessary before, during, and after production deployment
- **Release Notes** — documentation of enhancements or bug fixes and their client impact

Both artifacts are sent to designated recipients via email by the Iteration Manager after deployment.

---

## Development to Production Flow

1. Development done → deployed to test environment for C1, C2 testing
2. After C1/C2 and defect resolution → deployed to staging for clean pass (C3)
3. Staging testing complete → prepared for production per team's Definition of Done
4. Release Notes and Release Checklist prepared
5. **Release Checklist Meeting** — team walkthrough of deployment checklist for readiness check
6. **Sprint Review** — showcases completed work to stakeholders
7. **Actual Production Deployment** — scheduled date/time for production release

The Iteration Manager oversees and supports execution of all deployment activities.

---

## Patch Deployment

1. When a critical P1 issue arises, the IM coordinates and informs all relevant individuals.
2. IM sends an FYI email with: upcoming production change details, issue description, scheduled deployment time, estimated downtime.
3. For patch fixes with code changes: prepare and send release notes and release checklist after deployment.
4. IM supervises execution and documents all issues encountered.

---

## Deployment Considerations

### Cannot Deploy in Production
- Important payout dates: 10th, 15th, 25th, 30th (and 3 days leading up to each)
- On Fridays
- When too many consecutive unexpected downtimes
- 2 products in 1 day

### Deployment Exceptions
- Security vulnerability deployments
- Release affects/impacts an important feature/bug fix deployment
- Client comms can be limited to less than 90 mins
- Payroll can go down at :10, :15, :25, :30 minutes — but not HR (payslip viewing)
- Other urgent scenarios: discuss with the team

### Mid-day Deployments
- Can deploy if system is inaccessible (no client comms needed)
- If not urgent, wait until night starting 9pm (client comms needed if outside maintenance window)

### When Client Comms Are Needed
- Downtime outside maintenance window
- Mid-day urgent deployments
- Downtime > 5 minutes (via Pendo)
- Release downtime nears 5th and 20th payroll processing days

### No Client Comms Needed
- Downtime falls within maintenance window
- No downtime (note: risk of post-deployment issues)

### Other Notes
- If clock-in page is affected: 2–1.5 weeks for client comms
- Watch for clients with 5th & 20th payout dates

### Product Maintenance Dates

| Product | Maintenance Day |
| --- | --- |
| HR | Tuesday (API), Wednesday (Web) |
| Payroll | Tuesday 11:00 PM |
| Instacash | Tuesday 11:00 AM |
| Instawage | Daily (Release on demand), depends on HR Mobile coordination |
| Benchmark | No fixed day — as per Sprint end |
| Insight | No fixed day — as per Sprint end |
| Ecosystem | No fixed day — as per Sprint end |
| SAIL | Tuesday |
| Platform Ops | Thursday 10:00 PM |

---

## Deployment Communication

1. All production deployments must be reflected in the ENG-L5-SPRINT Sprint Schedule document and Production Activity Google Calendar.
2. All end-of-sprint deployments must be planned ahead (ideally during PI Planning).
3. Patch deployments requiring approval must be coordinated within the Agile team, especially between RTEs.
4. All patch deployment approval requests to CSM are coordinated by RTEs via the Maintenance Blast Google Space.
