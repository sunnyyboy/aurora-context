# Release Checklist and Release Notes

## Release Checklist

Comprises all tasks necessary before, during, and after production deployment.

### Parts of a Release Checklist

- **Deployment Details** — deployment date, version number, developer/QA/DevOps/DBA support, post-deployment support info
- **Before Deployment Activities** — tasks to prepare or complete prior to actual deployment
- **During Deployment Activities** — essential activities to carry out during deployment
- **After Deployment Activities** — post-deployment activities including smoke testing scenarios
- **Timeline** — record start and end time of key deployment activities
- **Issues List** — document any issues encountered during deployment for retrospective review

### Intended Recipients
Engineering Leads (Primary), Platform Ops and ART Distro (Secondary)

### Sample Template
https://docs.google.com/spreadsheets/d/1rD_rgoK9wBfvVNfTDpWLuzwyFqD3LuM38_58wxNQZSw/edit#gid=1421474594

---

## Release Notes

Documentation of enhancements or bug fixes implemented in the latest deployment and how changes affect client experience.

### Parts of Release Notes

- **Version** — version number of deployed changes
- **Features/Enhancements** — list of features/enhancements with before and after details
- **Bug Fixes** — list of deployed bug fixes with before and after details

### Intended Recipients
Rockstars Distro

### Subject Format
`FYI: PRODUCT_NAME Release Notes (DATE_OF_DEPLOYMENT)`

### Sample Template

```
Hi Rockstars!

Please be informed that the Engineering Team has deployed in [PRODUCT NAME]. See the list below:

[PRODUCT NAME]:
Version: [VERSION]

Features / Enhancements:
Name               | Before Enhancement | After Enhancement | Other Information
[FEATURE NAME]     | [BEFORE]           | [AFTER]           | [JIRA LINK]

Bug fixes:
Name               | Issue | Fix | Other Information
[BUG NAME]         | [ISSUE] | [FIX] | [JIRA LINK]

PREVIOUS RELEASE:
Please be advised that we're providing a previous version of [PRODUCT] prior to our release tonight.
URL:     [URL]
Version: [PREVIOUS VERSION]

Thank you.
```

### Example (Sprout Payroll)

**Version:** 1.57.1

**Features/Enhancements:**

| Name | Before | After | Ticket |
| --- | --- | --- | --- |
| Schedule 1 & Schedule 2 Alphalist TIN | TIN displays "N/A" in Alphalist 7.0 Schedules 1 and 2 | Now displays actual employee TIN per BIR Alphalist 7.0 specs | SP-4388 |

**Bug Fixes:**

| Name | Issue | Fix | Ticket |
| --- | --- | --- | --- |
| Report figures discrepancies in Alphalist 7.0 Schedule 2 | Column 7F yields zero value causing report discrepancies | Updated mapping for column 7F | SPSB-803 |
