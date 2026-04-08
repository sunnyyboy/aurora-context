# Performance and Agile Metrics

## Product Team KPI

---

A Product Team Key Performance Indicator (KPI) is a measurable value that reflects how effectively a product team is achieving key business objectives.

| Metrics | Description | Weight % |
| --- | --- | --- |
| Average Deployment Frequency | Measures the number of production deployments completed for the quarter by the product team. Measured at DORA level of planned and patch deployments per quarter. | 20% |
| Average Cycle Time | Measures the average cycle time of done tickets. Measured at DORA level of average cycle time per quarter. | — |
| Average Mean Time to Recover | Measures the average duration on how fast client reported P1s are addressed from the time it was reported. Measured at DORA level of average mean time per quarter. | — |
| Average Change Failure Rate | Measures the average change failure rate of an ART per quarter. Measured at DORA level of average change failure rate per quarter. | — |
| PI Objective Completion | Measures how the team was able to deliver the planned PI objectives. Formula: Count of undelivered objective / Total # of objectives. Scoring: 121%-130% = 3.75, 100% = 3, 80%-90% = 2.5, 70% and below = 1.75 | 25% |
| Kickbacks | Measures tickets with still unclear requirements after Sprint Planning. Team to tag tickets with "Kickback" label. Scoring: 98.1%-100% = 4, 90.1%-92% = 3, 80.1%-82% = 1.75 | 10% |
| Defect Rate | Measures the team's defect management. Formula: Closed defects / Total defects reported. Scoring: 99%-100% = 4, 95% = 3, 90% = 1.75 | 5% |
| Defect Density | Measures the total number defect rate over committed tasks. Formula: Total Valid Defect / Total Committed Story Points (excluding reject status). Scoring: 0-4% = 4, 20%-24% = 3, 45%+ = 1.75 | 5% |
| Compliance to Process | Measures the # of penalties made by the team during each Sprint. Major: Missed steps in release operations or code review/QA processes that led to post release issues. Minor: Late in meetings, non-compliance to team documents. Scoring: 0 major, 0 minor = 4 | 10% |
| AI Adaptation | Measures AI adaptation and how the team integrates, evolves, and optimizes its use of AI technologies. Scoring: 7-8 process hit = 3.75, 1-2 process hit = 3, 0 initiatives = 2.75 | 5% |
| Remaining Unique Metrics for the Team | Team-Specific Metrics — allows the team to determine their own specific metrics to enhance their progress and effectiveness. | 20% |

These KPIs help product teams make data-driven decisions, prioritize their work, and ultimately enhance the product's success in the market.

---

## DORA Metrics

---

| Dora Metric | Definition | Formula |
| --- | --- | --- |
| Deployment Frequency (DF) | How many deployments or production changes in a month | Manual count: Go to Current Sprint Schedule. Manually count the releases dates in the month. Special cases: For API release and Web release, count as 1 if they are connected. Platform Ops Deployments are counted as 1, even if performed in same time of Product release |
| Lead Time for Changes | The time between a commit and its deployment | As approved by Sam, we are using the resolution report generator of JIRA. HR, Payroll, Analytics (get the Average of the 2 values), The Force, Rouge One, Fintech, Ecosystem. For Infrastructure, Not yet computed, still in talks how to compute SLA for both DBA and Devops |
| Mean Time to Recovery | The time between a failure is detected and its full recovery. Not only related to failures but to any interruptions | TIR - TDSC = Mean Time to Recovery. Sample ticket: SPSB-1743. Note: If there is more than 1 Patch release, get the average hours |
| Change Failure Rate | The rate at which the team's hotfixes or changes lead to failure after code has been deployed. | Number of Patch Release (NPR) / Deployment frequency (DF). Sample: If HR had 3 releases for the month and 1 patch release: (NPR) 1 / (DF) 3 = 33.33% |

---

## Agile Metrics

---

Agile metrics are used to measure the efficiency, productivity, and overall health of an Agile development process.

1. **Performance Measurement:** Agile metrics help measure the performance of teams and individuals, providing insights into productivity, quality of work, and the speed of delivering features.
2. **Predictability and Planning:** Metrics like velocity and burn-down charts help teams predict future performance and plan their sprints more effectively.
3. **Process Improvement:** By tracking metrics such as cycle time and lead time, teams can identify bottlenecks and inefficiencies in their processes, enabling continuous improvement and optimization.
4. **Quality Assurance:** Metrics like defect density and escape rate help teams monitor the quality of their products, ensuring that issues are identified and addressed promptly.
5. **Stakeholder Communication:** Agile metrics provide a transparent way to communicate progress and performance to stakeholders.
6. **Team Empowerment and Motivation:** By providing teams with data on their performance, Agile metrics can empower and motivate team members to take ownership of their work.
7. **Alignment with Business Goals:** Metrics such as business value delivered and customer satisfaction help ensure that the work done aligns with the broader business objectives and delivers value to customers.

---

## Release Metrics

---

| Metrics | Definition / Purpose |
| --- | --- |
| Deployment Date | Actual date of deployment |
| No. of Downtime | Downtime during a release is often measured in total minutes that a system is unavailable because of changes being released. |
| Release Downtime (in minutes) | Duration of downtime of the product (in minutes) |
| Duration of Deployment (in minutes) | From downtime / maintenance until testing is done |
| Total Number of Days Late (in days) | No. of days that the release date was changed/moved |
| No. of Post Release Issues (Setup and missed process) | No. of issues resulted from missed steps in deployment (Azure configuration, database, app settings) |
| No. of Post Release Issues (Code) | No. of issues resulted from code post release issues |
| Jira Release Link | Link to Jira Release consolidating the release items |

---

## Operational Metrics

---

| Metrics | Definition / Purpose |
| --- | --- |
| Number of Client Reported P1 | Count of client reported P1 within the week |
| Patch Releases | Count of patch releases within the week |
| Total Pending Investigation Tickets | Count of total pending Investigation tickets for the ART |

---

## Sprint End Metrics

---

| Metrics | Definition / Purpose |
| --- | --- |
| Velocity (SP) | Total sum of story points completed within the sprint or cycle. (Planned and unplanned) |
| Committed Planned SP | Total sum of story points for release tickets committed within the sprint or cycle. (Planned release items) Identified during sprint planning. |
| Planned (Total) (SP) | Total story points of committed release items already DONE. |
| Unplanned (Total) (SP) | Total story points of unplanned items already DONE. |
| Unplanned - For Release (SP) | Total story points of unplanned release tickets already DONE. |
| Unplanned - Advanced work (SP) | Total story points of unplanned items tagged as advance development work that is already development DONE. |
| Number of Tickets Done (CT) | Total no. of tickets completed within the sprint or cycle. (Planned and unplanned) |
| Total Dropped Planned Tickets (CT) | Total no. of committed/planned release tickets dropped/deprioritized after the completion of sprint/cycle. |
| Total Added Tickets (CT) | Total no. of unplanned tickets added after the sprint/cycle completion |
| Average Lead Time (Planned) (Duration) | Average time taken for planned tickets from creation to completion. |
| Average Lead Time (Unplanned) (Duration) | Average time taken for unplanned tickets from creation to completion. |
| Average Cycle Time (Planned) (Duration) | Average time taken for planned tickets from start of work to completion. |
| Average Cycle Time (Unplanned) (Duration) | Average time taken for unplanned tickets from start of work to completion. |
| No. of Devs (CT) | No. of developers available |
| No. of QAs (CT) | No. of QAs available |
| Team Satisfaction Score | Team's satisfaction score of recently completed/concluded sprint/cycle |
| Sprint Extended (Y/N) | Was the sprint/cycle extended from the original planned schedule? |
| Planned Sprint Completion (%) | Total percentage of story points for committed/planned release tickets completed within a sprint/cycle. |
| Planned vs Unplanned (%) | Total percentage of the sum of story points for done planned tickets compared to completed total velocity. |

---

## Weekly Agile Metrics

---

| Metrics | Definition / Purpose |
| --- | --- |
| Date | Reporting date |
| Sprint Number | Please add the sprint number ONLY. ex. "1" |
| Sprint Start | Start date of Sprint |
| Sprint End | End date of Sprint |
| % Planned Development Done (%) | Total percentage of story points for committed/planned release tickets that have reached development completion, regardless of whether the ticket is staging-ready. |
| Added Tickets (CT) | No. of tickets added to the sprint/cycle after sprint planning/replenishment. |
| Dropped Planned Tickets (CT) | No. of committed/planned release tickets dropped/deprioritized. |

---

## Lean-Agile Center of Excellence

---

| Pillar | Focus Areas |
| --- | --- |
| **Pillar #1: High Performing Organization** | - Communicating the business need, urgency, and vision for change |
| **Pillar #2: Transparency** | - Establishing the metrics; Communicating progress; Implementing Lean-Agile focus days with guest speakers; Presenting internal case studies; Extending Lean-Agile practices to other areas of the company |
| **Pillar #3: Teams of Excellence** | - Developing the implementation plan and managing the transformation backlog; Facilitating Value Stream Identification Workshops; Helping define and launch Agile Release Trains; Participating in critical events like PI Planning and I&A; Helping establish relentless improvement |
| **Pillar #4: Continuous Education and Innovation** | - Conducting or sourcing training for executives, managers, leaders, Agile teams, and specialty roles; Providing coaching and training to ART stakeholders and teams; Fostering SAFe Communities of Practice (CoPs); Benchmarking and connecting with the external community; Promoting continuing Lean-Agile education |

*Source: https://www.scaledagileframework.com/lace/*
