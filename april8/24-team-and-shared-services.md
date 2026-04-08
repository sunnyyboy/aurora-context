# Team and Shared Services

## Manpower Movement Process

---

This document serves as a guide for managing manpower transitions between various teams or ARTs.

### Expectation
For each manpower transition between teams or ARTs, the Immediate Supervisor is responsible for determining which personnel should be assigned to which team and scheduling their onboarding.

### Different Types of Movement
1. **Newly Onboarding Resource:** A newly hired employee joining the current product engineering team.
2. **Existing Resource:** A current team member from the product engineering team transferring to another team as an additional resource.

### RACI for Manpower Movement
- **Responsible (R):** The person who performs the task or ensures it gets done.
- **Accountable (A):** The person who is ultimately accountable for the correct and thorough completion of the task.
- **Consulted (C):** The person(s) who provides input or expertise.
- **Informed (I):** The person(s) who needs to be kept updated on progress or decisions.

| Activity | Immediate Supervisor | Product Manager | Iteration Manager | Product Team |
| --- | --- | --- | --- | --- |
| Identify personnel to be moved or onboarded | R | I | I | I |
| Determine the timing of the transition | R | I | I | I |
| Communicate transition details to team members | A | I | R | I |
| Update team structure and roles | A | I | RA | I |
| Facilitate onboarding process | I | I | R | I |
| Assign new tasks or responsibilities | I | R | A | I |
| Monitor integration and performance | A | I | R | I |

---

## Shared Services: Autobots Request Process

---

This step-by-step guide ensures clear communication and efficient handling of testing requests for the Autobots team.

## Steps for Submitting and Managing Testing Requests

**Step 1: Create a JIRA Ticket**
- Submit your testing request by creating a JIRA ticket.
- For detailed instructions on how to properly create ticket requests, refer to the Ticket Management documentation.

**Step 2: Forward JIRA Ticket for Prioritization**
- The requestor's assigned IM must forward the ticket request to the Autobots IM.
- The Autobots IM will review the ticket to ensure all required details (as outlined in the Ticket Management Documentation) are provided.

**Step 3: Assess and Prioritize the Request**
- If the ticket meets the Definition of Ready, the Autobots team, under the guidance of the Technical PM, will refine the request and assess the effort required to complete the work.
- If the team's capacity cannot accommodate the request, it will remain in the backlog and be reassessed during the next Kanban cycle.

**Step 4: Urgency and Priority Negotiation**
- If the requestor's product team considers their request more urgent than others, they can initiate a negotiation.
- The Product Team's QA Lead will help guide the teams in determining priorities.
- The final decision will be communicated to the Autobots IM/Tech PM.

---

## Shared Services: Autobots Product Issue Management

---

This step-by-step guide ensures clear communication and efficient handling of product issues by the Autobots team.

## Steps for Managing Product Issues (Investigation)

**Step 1: Create an Investigation JIRA Ticket**
- If the Autobots team identifies an issue with any supported product (e.g., HR, Payroll, Ecosystem), they must create an investigation ticket.
- Refer to the Ticket Management Documentation for detailed instructions on creating issue tickets.

**Step 2: Assign the Investigation Ticket to the IM Team**
- The affected product team's Iteration Manager (IM) should triage the ticket based on its severity level (P1, P2, P3, P4).
- After triaging, the IM must assign the ticket to the appropriate development support team for further investigation.

**Step 3: Developer Investigation and Root Cause Analysis**
- The assigned developer must analyze the issue and provide:
  - **Root Cause:** What is causing the issue?
  - **Issue Categorization:** Is it a confirmed bug? Functioning as designed but needs enhancement? Or functioning as designed with no enhancement needed?
  - **Proposed Solution:** What is the recommended fix?
  - **Workaround:** Is there an alternative solution available in the meantime?
- For issues that can be fixed easily, the investigation task ticket can include effort for the actual fixing. The ticket can be re-assigned to the Autobots team for re-testing and confirmation of fix.

**Step 4: Close the Investigation Ticket**
- Once the investigation is complete and all required details are provided, the ticket can be marked as Done.

## Steps for Managing Product Issues (Bugs, Enhancements)

**Step 1: Create a Ticket in the Autobots JIRA Board**
- For confirmed bugs, create a Bug ticket.
- For confirmed enhancement needs, create a Story ticket.
- Alternatively, clone the existing investigation ticket if applicable.

**Step 2: Assign the Ticket to the Product Team's PM**
- Assign the ticket to the Product Manager (PM) of the affected product team for review and prioritization.

**Step 3: Prioritize and Refine Based on Urgency**
- The product team should assess the ticket's urgency, prioritize it accordingly, and refine the details as needed.

---

## Team Health Check: Guide & Documentation

---

### 1. Overview & Purpose
The Team Health Check is a self-assessment tool designed to provide a "temperature check" of the squad's environment, processes, and morale.

**Why we do this:**
- **Identify Friction Early:** Spot "Red Lights" (blockers) before they impact delivery or cause burnout.
- **Empower the Team:** It gives every member a voice to shape how the team works.
- **Data-Driven Retrospectives:** Instead of guessing what to talk about, we use actual team sentiment to drive our improvement actions.
- **Psychological Safety:** By keeping the survey anonymous, we ensure that everyone feels safe to be 100% honest without fear of judgment.

> **Privacy Reminder:** This survey is anonymous. Individual responses are not tracked.

### 2. When to Use the Survey
Consistency is key to tracking trends. We use this survey in two primary scenarios:
1. **Standard Cadence:** Every Sprint.
2. **On-Demand (Ad-hoc):** The Scrum Master (DM) or any team member can request a health check if:
   - There is a significant change in team composition (new members).
   - The team has just come off a particularly stressful release or "crunch."
   - Morale or velocity seems to be dipping unexpectedly.

### 3. How to Get the Results
Using Google Forms:
1. Open your Form: Go to your Google Form Link.
2. Click "Responses": At the top of the editor, click the Responses tab.
3. View Summary: Google automatically generates pie charts and bar graphs.
4. Export to Sheets (Optional): Click the green Google Sheets icon to see a timestamped spreadsheet of all answers.

### 4. How to Interpret the Results
During the Retrospective, look at the visual charts and categorize them:

| Result Visualization | Interpretation | Action Required |
| --- | --- | --- |
| Mostly 🟢 Green | Healthy State. The team is satisfied. | Keep doing what we're doing. Don't spend much time here. |
| Mostly 🟡 Yellow | Warning State. There are "cracks in the foundation" or minor frustrations. | Investigate. Ask: "What one thing would move this from Yellow to Green?" |
| Any 🔴 Red | Critical State. This is an immediate blocker to team success. | Prioritize. This must be the primary topic of the Retrospective. |
| Mixed (Red & Green) | Lack of Alignment. Half the team is happy, half is not. | Facilitate. There may be a hidden conflict or different expectations within the team. |

### 5. Turning Results into Action
A survey without action is just a "venting session." To make this effective:
- **Pick the "Shortest Leg":** Don't try to fix 5 things.
- **Create a "Sprint Improvement" Ticket:** Once the team agrees on a solution, create a ticket in your Jira/ADO backlog.
- **Follow Up:** In the next health check, look specifically at that category to see if the score improved.
