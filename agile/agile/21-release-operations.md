# Release Operations

## Release Operations Checklist

| Activity | Timing |
|---|---|
| Release checklist | 1 week before Actual Release Date |
| Dry Run Activity (if needed) | 1 week before Actual Release Date |
| Pre-Deployment Meeting | 3 days before Actual Release Date |
| Before Release Items Completion | 1 day before Actual Release Date — Check Needed Manpower Contact Number |
| Inform Support about the Release | 1 day before Actual Release Date |
| Revert Plan Approval | 1 day before Actual Release Date |
| Send Email request | 1 day before Actual Release Date |
| Run through all steps in team before deploying | During release |
| Note all procedure done in Release time | During release |
| Send Release notes | After release |
| Send Release Summary Notes | After release |

---

## HR ART Release Process

1. Set Calendar for Build Master Pre-deployment items Meeting
2. Meeting for Release Checklist and Items in Release (10:30 AM meeting)
3. Use Defect Triage Time
4. Staging release with Build Masters
5. Staging testing
6. Production API/Mobile
7. Production Web
8. Create Release Checklist (copy the previous sprint release checklist)

---

## Google Chat: Team Space Creation

**Objective:** Standardize the creation of Google Spaces across all Agile teams within Product Engineering.

**Steps:**

1. Install Google Chat for desktop.
2. Go to **Spaces** section and click the **+** button to create a new space.
3. Choose **Create space**.
4. Input space name following the specified naming convention.
5. Enable threaded replies by clicking the checkbox for **Use threaded replies**.
6. Click **Create**.
7. Add members. When possible, use specific **email distros** when adding groups of members — this allows automatic add/delete of members when the email distro is updated.

---

## Deployment and Release Terminologies

### Deployment
Moving software from one controlled environment to another.

**Environments in the Engineering Department:**
- Development → QA: during Cycle 1
- QA → Staging: after Clean Pass
- Staging → Production: at end of Sprint

**Categories:**

| Category | Description | Version Format |
|---|---|---|
| **Major** | Significant code/feature changes | Web 1.78 → 1.79 / Mobile 2.24 → 2.25 |
| **Minor** | Smaller patch releases | Web 1.79.1 / Mobile 2.25.1 |

### Release
Making products or features available to users. Release management is more of a business responsibility than a technical one — scheduling decisions are tied to business strategies (e.g., batch releases to selected clients).

**Categories:**

| Category | Description | Classification |
|---|---|---|
| **End of Sprint Release** | Feature releases, functionality changes, non-critical bugfixes released every end of Sprint. Includes App Store release. | Follows Major format |
| **Maintenance Release** | Mid-Sprint releases, critical bugfixes or patches | Follows Minor format |
| **Feature Activation** | Enabling a feature to clients or groups of clients via batch releases (thru feature flag/firebase with DB script execution) | Does not follow Major/Minor — no version change |

> **Note:** Operational tasks (PlatformOps) are **not** considered as deployment or release.
