# Escalation & Incident Response

> Sources:
> - "Production Support Ticket Management" (2025-10-14) — governs ticket flow
> - "Incident Report Documentation" (2024-10-17) — governs IR filing

---

## Production Support Ticket Flow

### Investigation Tickets
1. All tickets requiring developer investigation are filed as **Task** or **Investigation** in the **Engineering Anxiety Jira Board**.
2. Default assignee on creation: **Delivery Manager** of the affected squad.
3. DM triages to the appropriate developer. SLA clock starts on developer assignment.
4. Ticket is **Done** only when ALL three criteria are met:
   - Root cause identified
   - Developer recommendation given (Code Fix or Code Enhancement)
   - Possible workaround documented for client

### Bugs and Enhancements (confirmed)
- Investigated tickets confirmed as bugs/enhancements → **cloned** to Bug or Story in the responsible squad's Jira project.
- Default assignee on clone: Delivery Manager.
- DM coordinates with PM for prioritization, especially for urgent fixes.
- Urgent fixes must surface in planning sessions (replenishment, refinement).

### Squad Ownership (Support Ticket Routing)

| Squad | Default DM | PM | Scope |
|---|---|---|---|
| Workforce Management | Jan Reyes | Glenda Sevilla | Time, attendance, scheduling engine |
| Employee Lifecycle | Gian Karlo Villaluz | Denise Bogarin | Employee records, status transitions, access management |
| Employee & Manager Experience | Brylle Angelo Obra | Diego Cañezo | Platform UX layer — how users navigate and complete work |
| Payroll & Benefits Admin | Renzo Barcela | Chloe Santiago | Payroll computation, disbursement, benefits, compliance |
| People Intelligence | Johanna Brillantes | Johanna Brillantes | AI-powered insights, decision-enablement |

### Priority Rules for Support Tickets
- **P1 and P2** (especially Hyper Care clients): prioritize urgently.
- **Payroll processing blockers** + **multi-client impact**: high urgency regardless of stated priority.
- DMs must ensure timely updates to Customer Advocates and Support Engineers on urgent tickets.
- Release dates for urgent fixes must be communicated in advance to all relevant teams.

---

## Incident Report (IR) Process

### When IR is Required
- Any P1 incident that affects clients and requires a documented root cause and corrective action.
- Each IR must have a corresponding Jira ticket.

### Filing Timeline (P1)
- Initial draft: within **3 hours** of incident
- Final draft ready for review/approval: within **3–5 business days**

### File Naming
```
[STATUS]_YYYYMMDD_Summary
```
Status values: `DRAFT` | `APPROVED`

### Required Fields
| Field | Description |
|---|---|
| Reported Date | When first reported |
| Resolved Date | When resolved |
| Affected Module | Specific module/feature impacted |
| Affected Client | Client(s) affected |
| Workaround Client Confirmation | Yes/No + DateTime of confirmation |
| Incident Summary | Brief description |
| Root Cause | Detailed root cause analysis |
| Quick Workaround | Temporary fix implemented |
| Long-term Corrective Action | Permanent fix or prevention plan |
| Prepared By / Date | Author details |
| Approved By / Date | Approver details |

### Approval Flow
```
DM creates DRAFT
  → Submitted to RTE + Engineering Manager (Agile) [via Google Docs approval]
    → Submitted to CA Lead
      → Final review by leadership
        → CA Lead updates status to APPROVED
          → Client version extracted and sent to client
```

### IR Storage
- Folder: Google Drive → Engineering Incident Reports folder
- Dashboard: Looker Studio (IR Ageing Dashboard) — tracks status, age, sub-team
- Source data: Google Sheets (Product Engineering Incident Reports)

---

## Rules for Agents

1. Any ticket mentioning "production issue" + multiple clients → assume P1 until investigated.
2. If a support ticket has no root cause → it is NOT done, regardless of workaround.
3. Never close an investigation ticket without a developer recommendation (Fix or Enhancement).
4. IRs are mandatory for P1 incidents — flag if a P1 Jira ticket has no linked IR within 3 hours.
5. All IR drafts must name the affected module and client — vague summaries block approval.
