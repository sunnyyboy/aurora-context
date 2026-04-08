# E-mail Templates

Templates for commonly-sent e-mails by Iteration Managers.

---

## FYI: PRODUCT_NAME Major / Minor Release Summary (SPRINT_NAME - TEAM_NAME)

```
Hi Team,

Please be informed that the TEAM_NAME Team has successfully deployed the <SPRINT_NAME / HOTFIX_NAME> items. See the summary of the production release below:

DATE:           [DATE]
APPLICATION:    [PRODUCT NAME]
ITEMS:          [List of deployed items]
VERSION:        [VERSION]
RELEASE DEV:    [Names]
QAs:            [Names]
DBA, DevOps:    [Names]
POST-RELEASE DEV:       [Names]
POST-RELEASE DBA/DEVOPS: [Names]

ACTUAL TIMELINE OF THE RELEASE:
EVENT               | TIME      | PERSON IN-CHARGE  | NOTES
Approval to Staging | [TIME]    | [NAME]            |
Smoke test Staging  | [TIME]    | [QA Names]        |
Approval to Prod    | [TIME]    | [Names]           |
Smoke Test in Prod  | [TIME]    | [QA Names]        |
Check Release Chk   | [TIME]    | IM                |

ISSUES HAPPENED DURING THE RELEASE:
# | ISSUE | START TIME | END TIME | DETAILS | FILED BY | PIC | STATUS

For more information, see the Release Checklist here.
--
```

---

## REMINDER: Release Schedule for DATE_RANGE

```
Hi All,

In order to have a more manageable release operations and handling of Post Release issues if any, we will schedule the releases of our products on different days within the week. By doing so, we can isolate the issues per product and handle them accordingly.

Below is the Deployment dates and time of the different products. Please take note that this might still change depending on what will be discussed during the respective deployment meetings of each product.

[DATE] ([DAY])
- [PRODUCT]
  Deployment Start Time: [TIME]
  Maintenance: Yes/No (max of [X] minutes)
  Note: [ADDITIONAL NOTES]

<additional special notes for the release>

For any questions or concerns, please feel free to contact us.
Thank you.
```

---

## FYI: Incident Report on TITLE_OF_THE_ISSUE

```
Hi Team,

See the attached file for the incident report created by [TEAM NAME] for the [SHORT DESCRIPTION OF THE ISSUE] encountered on [DATE].

Rest assured that the team is committed in implementing the corrective actions identified in the report to prevent this from happening again.

For any questions or concerns, please feel free to contact us.
Thank you.

<attach the Incident Report document>
```

---

## FYI: PRODUCT_NAME Sprint Scope (SPRINT_NAME - TEAM_NAME)

```
Hi All,

Here is the projected list that will be included in the release of [Name_Of_Sprint] for [Sprout HR / Payroll] ([Date_of_release]):

Features / Enhancements:
- [Name of the item] ([ticket link])
  Story points: [X]

Issue Fixes:
- [Name of the item] ([ticket link])
  Story points: [X]

Other Tasks:
- [Name of the item] ([ticket link])
  Story points: [X]

Any changes will be communicated in this thread for [Sprout HR / Payroll].
For any concerns, please contact the Product Manager / Owner.

Thanks!
```

---

## Scope Change (Same thread of Sprint Scope)

```
Hi All,

Updates regarding [NAME_OF_THE_SPRINT] for [NAME_OF_PRODUCT]:

Scope changes:

Removed items in [NAME_OF_THE_SPRINT]:
- [NAME_OF_THE_ITEM] ([ticket link])
  Story points: [X]
  Reason for removal: [REASON]

Added items in [NAME_OF_THE_SPRINT]:
- [Name of the item] ([ticket link])
  Story points: [X]
  Reason for being added: [REASON]

For any concerns, please contact the Product Manager / Owner.
Thanks!
```

---

## NEEDS APPROVAL/FYI: PRODUCT_NAME Minor Release Request (PRODUCT_TEAM_NAME)

```
Hi Team,

[TEAM_NAME] Team will be having a Hotfix Deployment on [DATE], fixing the urgent issue on [SHORT_DESCRIPTION_OF_THE_ISSUE].

See the details of the request below:
  Issue:                  [TITLE_OF_THE_ISSUE] ([ticket link])
  Summary of issue:       [BRIEF SUMMARY]
  Reason of hotfix:       [REASON]
  Affected Clients:       All / [SPECIFIC CLIENTS]

Deployment Plan:
  Date and Time:          [DATE AND TIME]
  Downtime:               [ESTIMATED DOWNTIME]
  Total Dev Hours:        [HOURS]
  Total QA Hours:         [HOURS]
  Dependencies:           [NONE / DETAILS]

For your approval.
For any questions or concerns, please feel free to contact us. Thank you.
```

---

## FYI: EVENT_TITLE Minutes Of The Meeting

```
Hi,

See the notes for [EVENT TITLE] below:

Time:        [TIME]
Date:        [DATE]
Participants: [NAMES]

Agenda           | Discussion
-----------------|------------
[AGENDA ITEM]    | [DISCUSSION NOTES]

Action Items:
[ACTION ITEM] | PIC: [NAME] | Target: [DATE]

For any questions or concerns, please feel free to contact us.
```

---

## FYI: PRODUCT_NAME Patch Release on DATE_OF_THE_HOTFIX

```
Hi Team,

[TEAM_NAME] Team will be having a Hotfix Deployment on [DATE_OF_THE_HOTFIX], fixing the issue on [SHORT_DESCRIPTION_OF_THE_SUMMARY].

See the details of the hotfix below:
  Issue:              [TITLE_OF_THE_ISSUE] ([Jira ticket link])
  Summary of issue:   [ISSUE_BRIEF_SUMMARY]
  Reason of hotfix:   [REASON_OF_HOTFIX]
  Affected Clients:   All / [NAME_OF_AFFECTED_CLIENTS]

Deployment Plan:
  Date and Time:      [DATE_AND_TIME]
  Downtime:           [ESTIMATED_DOWNTIME]
  Total Dev Hours:    [TOTAL_DEV_HOURS]
  Total QA Hours:     [TOTAL_QA_HOURS]
  Dependencies:       [DEPENDENCY_REQUESTS]

[ADDITIONAL_HOTFIX_NOTES_AND_REQUESTS]

For any questions or concerns, please feel free to contact us. Thank you.
```

---

## FYI: PRODUCT_NAME Release Notes (DATE_OF_DEPLOYMENT)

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
[BUG NAME]         | [ISSUE DESCRIPTION] | [FIX DESCRIPTION] | [JIRA LINK]

PREVIOUS RELEASE:
Please be advised that we're providing a previous version of [PRODUCT] prior to our release tonight.
URL:     [URL]
Version: [PREVIOUS VERSION]

Thank you.
```
