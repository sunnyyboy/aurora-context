# Team Culture & Norms

> Sources:
> - "Team Health Check: Guide & Documentation" (2026-02-03) — most recent
> - "Mental Frameworks" (2025-10-07) — framework library
> - "Mastering Feedback: The COIN Model" (2025-08-19)
> - "Transforming from Agile to Agile Delivery Management" (2025-01-10)

---

## Core Values

- **Accountability for delivery** — teams own commitments end-to-end.
- **Psychological safety** — every member has a voice; feedback is anonymous where possible.
- **Continuous improvement** — retrospectives drive real change, not just venting.
- **Outcome orientation** — focus on business impact, not process compliance.
- **Collaboration over silos** — DMs, PMs, and dev work as one triad.

---

## Team Health Check

The Health Check is a self-assessment survey run every cycle (1-week for HR, 2-week for Regional), sent 1–2 days before the retrospective.

### Interpretation
| Signal | State | Action |
|---|---|---|
| Mostly Green | Healthy | Keep doing it. Don't over-discuss. |
| Mostly Yellow | Warning / Cracks forming | Ask: "What one thing moves this to Green?" |
| Any Red | Critical blocker | **This must be the primary retro topic.** |
| Mixed Red + Green | Misalignment | Facilitate — there's a hidden conflict or differing expectations. |

### Turning Results into Action
- Fix the **one** category with the most Red/Yellow — don't try to fix five things.
- Create a **Jira improvement ticket** for the agreed solution.
- In the next health check, check that specific category for improvement.

Survey is **anonymous** — individual responses are never tracked. Goal is to improve the system, not evaluate the individual.

---

## Mental Frameworks in Use

These frameworks are used across the team for thinking, decision-making, and communication.

| Framework | Application |
|---|---|
| **Iron Triangle** (Scope / Time / Resource) | Constraint trade-off conversations with stakeholders |
| **Eisenhower Matrix** (Do / Schedule / Delegate / Delete) | Task prioritization for DMs and individuals |
| **5 Whys** | Root cause analysis for bugs, incidents, and process failures |
| **COIN Model** (Context / Observation / Impact / Next Step) | Giving structured feedback — replaces "sandwich" method |
| **BLUF** (Bottom Line Up Front) | All reporting and escalations — lead with the key point |
| **Elevator Pitch** | Presenting to stakeholders: Hook → Problem → Solution → Value → CTA |
| **Maslow's Hierarchy of Needs** | Team motivation and needs assessment |
| **People, Process, Tools** | Diagnosing team or squad dysfunction |

### COIN Feedback Model (how to give feedback)
1. **Context** — set the scene ("In yesterday's standup...")
2. **Observation** — factual behavior only, no judgment ("I noticed you didn't mention the blocker...")
3. **Impact** — effect on team or delivery ("This meant the DM couldn't re-route the ticket in time...")
4. **Next Step** — actionable ask ("Going forward, can you flag blockers in the standup itself?")

### BLUF Reporting (all agent reports should follow this)
1. Key Metrics
2. Highlights
3. Risks & Mitigations
4. Next Actions / Asks

---

## Delivery Manager Norms

The Delivery Manager role replaced Scrum Master as of 2025. Key differences:

| | Scrum Master (old) | Delivery Manager (now) |
|---|---|---|
| Focus | Framework + team dynamics | Delivery outcomes + stakeholder goals |
| Accountability | Team process adherence | End-to-end value delivery |
| Stakeholder Management | Limited | Broad, cross-team |
| Risk Management | Facilitation | Proactive management + escalation |

DMs are measured on:
- Cycle completion rate (% of planned work delivered)
- Cycle time (ticket start → done)
- Team predictability (committed vs delivered variance)
- Stakeholder satisfaction
- Team health score (from Health Check)

---

## Rules for Agents

1. When generating reports, always use **BLUF format** — key metric first, then detail.
2. When surfacing a team risk or blocker, include an **Iron Triangle trade-off** if applicable (scope, time, or resource must give).
3. Retrospective action items must always produce **a Jira ticket** — not just a discussion note.
4. Health Check results are anonymous — never attribute a Red flag to a specific individual.
5. Feedback in any agent output should follow the **COIN model** structure.
