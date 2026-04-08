# Sprout Agile Workflow & Ceremonies

## Overview

| Ceremony | Output | Duration & Frequency | Attendees |
|----------|--------|----------------------|-----------|
| **Sprint Refinement** | Refined / Sprint-Ready Work Item | 1.5 hrs; twice a week or more | Product Manager, Iteration Manager, Development Team |
| **Sprint Planning** | Sprint Backlog | 1.5 hrs; once at start of sprint | Product Manager, Iteration Manager, Development Team |
| **Daily Standup (DSM)** | — | 15 min; daily | Iteration Manager, Development Team, Product Manager |
| **Sprint Review** | — | 1.5 hrs; on release day | Product Manager, Stakeholders, Iteration Manager (optional) |
| **Sprint Retrospective (L10)** | Action Plan | 1.5 hrs; once at end of sprint | Iteration Manager, Development Team, Product Manager |
| **Sprint Release** | Product Increment | Varies per team; after sprint | Iteration Manager, Development Team, DevOps & DBA |

---

## Sprint Refinement

**Expected Output:** Refined or Sprint-Ready Work Item

### Iteration Manager Guidelines

**Before the meeting:**
- Send calendar invite to development team, product manager, product team, and architect
- Confirm if there are items to refine from PM, product team, and architect
- May cancel if no items confirmed; PM can request additional sessions

**During the meeting:**
- Facilitate the discussion — keep it on-topic and timed
- Ensure items have a filled refinement checklist and are estimated (noted in the ticket)
- Note all tickets and highlights in the Confluence refinement checklist
- Team can use **poker planning** to get estimations

**After the meeting:**
- Publish the Confluence refinement checklist

---

## Daily Standup Meeting (DSM)

**Expected Output:** Team alignment

**Three questions answered by each member:**
1. What has been done the previous day?
2. What are they planning to do today?
3. Do they have any impediments?

**Rules:**
- Hold for exactly **15 minutes**
- Iteration Manager takes note of impediments and helps resolve them
- **Defect Triage** is usually done after DSM to discuss issues/impediments further
- If a team member is late, they must relay updates via Slack
- No side discussions — focus on team goals
- Clarifications raised in DSM should be discussed in a table topic or side discussion

**Participants:**

| Participant | Attendance |
|-------------|------------|
| Iteration Manager | Optional — ensures DSM happens |
| Product Owner | Optional |
| Developers | Required |
| QAs | Required |
| Designers | Optional |

---

## Sprint Planning

**Expected Output:** Sprint Backlog

**Before the meeting:**
- Items/tickets should already be listed in the Sprint Workplan before Sprint Planning (confirm from PM)
- Calendar invite must already be sent to the team and PM

**During the meeting:**
- Follow Sprint Planning Document for detailed steps
- Complete the Sprint Backlog with items assigned and schedules plotted

**After Sprint Planning:**
- Add all sprint items to the upcoming sprint section in Jira
- Fill story and bug sprint items with agreed Story Points (needed for Sprint Velocity Chart)
- Send Sprint Scope Document to:
  - product@sprout.ph
  - cs@sprout.ph
  - agile@sprout.ph
  - sproutqa@sprout.ph
  - Product Team email

---

## Sprint Review

**Expected Output:** Feedback, Product Backlog update

**Before the meeting:**
- All items to be released should be demoed to the PM before the Sprint Review
- Calendar invite must be sent to all attendees

**During the meeting:**
- PM will present and demonstrate all release items to stakeholders

**Rules:**
- Everyone must agree on scope — if anyone disapproves an actual work item, it must be removed from the Sprint
- Items removed from scope require additional effort (dev, testing, or rescheduling) — all negotiated with the Product Owner

**Attendees:**

| Participant | Attendance |
|-------------|------------|
| Product Owner | Required |
| Iteration Manager | Required |
| Development Team (Devs, QAs, Designers) | Optional |
| Customer Support Manager (CSM) | Required |
| Support | Required |
| HR Implementation / Payroll Team | Required |

---

## Sprint Retrospective (L10)

**Expected Output:** Action Plan

At Sprout, we follow the **L10 meeting pattern** for Sprint Retrospectives.

**Iteration Manager responsibilities:**
- Prepare and update the L10 Retro Document
- Share the document beforehand so the team can review previous discussions
- Follow L10 guidelines
- Ensure the team identifies actionable items

**Discussion structure:**
1. What went well?
2. What can be improved?
3. What can be our action items?

**Output:** Action items to implement in the next or future sprints.

After the meeting: IM creates a Confluence page with a summary of the discussion using the retrospective template.

---

## Sprint Release

**Expected Output:** Product Increment

**Release Guidelines (for Iteration Managers):**
- Prepare a Release Checklist document
- Hold a release meeting with the Development Team, DevOps, and DBA
  - Discuss and plan all tasks needed for release
  - Note alignment and action items with other teams in the checklist
- Ensure the checklist is followed and timed accordingly
- All downtime must be done as scheduled and within the **90-minute window**
- Monitor for any post-release issues
