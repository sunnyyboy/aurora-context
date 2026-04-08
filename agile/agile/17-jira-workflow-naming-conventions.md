# Jira Workflow Naming Conventions

This page provides details and information about the naming convention of Workflows in Jira.

## Background

Previously, projects under Product Engineering Department used standard/generic workflows shared across all products (HR, Payroll, Mobile, etc.). Currently, since teams follow a product-centric approach, each product has its own workflow.

## Naming Conventions

**A. Generic workflow for a department (one workflow for all issue types)**

Format: `Sprout <Department Name>`

| Workflow Name | Usage |
|---|---|
| Sprout Development | Generic dev workflow for all products |
| Sprout QA | Generic QA workflow |
| Sprout Support | Generic support workflow |

---

**B. Workflow for a specific project only (copied and modified from a generic)**

Format: `Sprout <Department Name> - <Name of Product Team>`

| Workflow Name | Notes |
|---|---|
| Sprout Development - Veterans | Copy of Sprout Development with minor changes for Veterans team only |

---

**C. Workflow for a specific issue type (used by common projects)**

Format: `<Department Name> - <Issue Type>`

| Workflow Name | Issue Type |
|---|---|
| Sprout Development - Task | Task only, different from Bug/Story workflow |

---

**D. Workflow for a specific issue type AND specific project**

Format: `<Department Name> - <Issue Type> - <Name of Product Team>`

| Workflow Name | Notes |
|---|---|
| Sprout Development - Task - Mobile | Task workflow specific to Mobile team |

---

**E. Software Simplified Workflow (for projects with unassigned issue types only)**

Format: `Software Simplified Workflow for Project <Project Name>`

| Workflow Name |
|---|
| Software Simplified Workflow for Project TBT |

---

## Import Rules to Follow

1. **Avoid versioning or adding version in workflow names.**
   - Wrong: `Sprout QA Automation - Tasks - V2`
   - Correct: `Sprout QA Automation - Tasks`

2. **Do not duplicate a workflow by adding "Updated" or "Revised" at the end of the name.**
   - Wrong: `Sprout Development - Updated`
   - Correct: `Sprout Development`
   - Note: You may create a back-up copy temporarily. After one week, delete inactive back-up copies.

## Department Names Reference

| Short Name | Full Name |
|---|---|
| Development | Product Engineering department - Development |
| Product | Product Engineering - Product |
| QA | Product Engineering department - QA |
| Agile | Product Engineering department - Agile |
| Support | Support Team / CSM department |
