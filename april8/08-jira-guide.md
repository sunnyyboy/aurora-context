# Jira Guide

## Why Use Jira?

Jira is the single repository for all tasks across all teams at Sprout Solutions. It provides the transparency required by the Scrum Guide — ensuring the Product Backlog, Sprint Backlog, and Increment are visible and understood by everyone.

---

## Project Types

| Type | Best For |
|------|----------|
| **Scrum** | Iteration-based teams releasing on a regular schedule |
| **Kanban** | Service-based teams with a continuous workflow (Operations, Maintenance, etc.) |

---

## Scrum Board Views

| View | Description |
|------|-------------|
| **Backlog** | Shows issues grouped into backlog and sprints. Use for planning, ranking, and assigning issues to sprints/epics/versions. |
| **Active Sprints** | Shows issues currently being worked on. Drag and drop to transition through the workflow. |
| **Reports** | Reports covering projects, versions, epics, sprints, and issues. |

---

## Board Settings

Access: **Board → `•••` (more) → Board settings**

| Setting | Description |
|---------|-------------|
| **Issue Filters** | A JQL query specifying which issues appear on the board. Can span one or multiple projects. |
| **Columns** | Represent workflow stages. Default Scrum columns: `To Do → In Progress → For Testing → Done`. Can be added, renamed, moved, or deleted. |
| **Swimlanes** | Horizontal categorization of issues — distinguishes tasks by workstream, user, or area. |
| **Quick Filters** | Further filters to show specific issue types (e.g., only bugs, only stories, team-specific views). |

---

## Issue Types at Sprout Solutions

| Issue Type | Description |
|------------|-------------|
| **Epic** | Large chunk of work broken down into multiple Stories. May span several sprints. |
| **Story** | User-facing feature written from the end user's perspective. Small enough to complete within a single sprint (Dev → Testing → Release). |
| **Task** | Engineering task that does not require testing. |
| **Bug** | Defect found during Regression, Smoke Testing, or Production. |
| **Defect** | Bug found specifically during the testing of a Story. |
| **Subtask** | Breakdown of work within a Story or Task. |

> Issue Types help distinguish work and avoid confusion when tracking items across sprints.

---

*Source: https://www.atlassian.com/agile*
