# Agile Training — Sprout Solutions Knowledge Base

> Source: Sprout Confluence — SAP (Agile Team) Space  
> Compiled for: Agile Sprout Agent

---

## Table of Contents

1. [What is Agile?](#1-what-is-agile)
2. [History of Agile](#2-history-of-agile)
3. [Agile Manifesto and Principles](#3-agile-manifesto-and-principles)
4. [Misconceptions on Agile](#4-misconceptions-on-agile)
5. [Agile in Sprout Solutions](#5-agile-in-sprout-solutions)
   - [Scrum Theory and Values](#51-scrum-theory-and-values)
   - [Scrum Artifacts](#52-scrum-artifacts)
   - [Scrum Team](#53-scrum-team)
   - [Scrum Ceremonies](#54-scrum-ceremonies)
   - [Sprint Iteration](#55-sprint-iteration)
   - [Jira](#56-jira)
6. [SAFe](#6-safe)
   - [SAFe: Inspect & Adapt](#61-safe-inspect--adapt)
7. [Agile Workflow in Sprout Engineering](#7-agile-workflow-in-sprout-engineering)
   - [Sprint Refinement](#71-sprint-refinement)
   - [DSM / Daily Standup Meeting](#72-dsm--daily-standup-meeting)
   - [Sprint Planning](#73-sprint-planning)
   - [Sprint Review (PM)](#74-sprint-review-pm)
   - [Sprint Retrospective (L10)](#75-sprint-retrospective-l10)
   - [Sprint Release](#76-sprint-release)
8. [Sprout University — Agile Training](#8-sprout-university--agile-training)
   - [Agile Course in Sprout University — Speaker Notes](#81-agile-course-in-sprout-university--speaker-notes)
9. [Iteration Manager Onboarding](#9-iteration-manager-onboarding)
   - [Sprint Schedule Document](#91-sprint-schedule-document)
   - [Work Plan Document](#92-work-plan-document)
   - [Sprint Planning Document](#93-sprint-planning-document)
   - [Daily Stand-Up Document](#94-daily-stand-up-document)
   - [Sprint Review](#95-sprint-review)
   - [Sprint Release Document](#96-sprint-release-document)
   - [Sprint Retrospective Document](#97-sprint-retrospective-document)
   - [L10 Document](#98-l10-document)
   - [Revolving Fund Document](#99-revolving-fund-document)
10. [References and Other Good Reads](#10-references-and-other-good-reads)
11. [Lean-Agile Center of Excellence](#11-lean-agile-center-of-excellence)
12. [Jira Screen Templates](#12-jira-screen-templates)
13. [Jira x Azure DevOps Integration](#13-jira-x-azure-devops-integration)
14. [E-mail Templates](#14-e-mail-templates)
15. [Jira Workflow Naming Conventions](#15-jira-workflow-naming-conventions)
16. [Accessing Microsoft Teams for the First Time](#16-accessing-microsoft-teams-for-the-first-time)
17. [Document Templates](#17-document-templates)
18. [Processes and Workflows](#18-processes-and-workflows)
    - [Defect Management Workflow](#181-defect-management-workflow)
    - [Defect Workflow V2](#182-defect-workflow-v2)
    - [Severity and Priority](#183-severity-and-priority)
    - [Sprout Development Workflow](#184-sprout-development-workflow)
    - [Support - Engineering Workflow](#185-support---engineering-workflow)
    - [P1 Incident Management Process](#186-p1-incident-management-process)
    - [Agile Metrics for Operational Teams](#187-agile-metrics-for-operational-teams)
19. [Release Operations](#19-release-operations)
    - [Release Operations Checklist](#191-release-operations-checklist)
    - [HR ART Release Process](#192-hr-art-release-process)
    - [Google Chat: Team Space Creation](#193-google-chat-team-space-creation)
    - [Deployment and Release Terminologies](#194-deployment-and-release-terminologies)

---

## 1. What is Agile?

The term **"Agile"** means the ability to create and respond to change. From this term, we want a framework where we can adapt to changes even in late development to cater to business needs.

**Agile** in software development is a set of frameworks and practices based on the values and principles expressed in the Manifesto for Agile Software Development. It emphasizes:
- Collaboration between teams and stakeholders
- Self-organization of teams
- Frequent delivery of business values
- Adaptability to change

> Source: https://www.agilealliance.org/agile101/

---

### How Agile Differs from Waterfall

Agile and Waterfall are two distinct models of software development. The **Waterfall model** was first developed by Winston W. Royce in 1970 as a linear, sequential process:

1. Preparation
2. Analysis
3. Planning
4. Design
5. Implementation
6. Verification
7. Maintenance

Once a stage is completed in Waterfall, the team moves on to the next — there is no room for going back without scrapping the whole plan.

**Agile**, in contrast, takes an iterative approach:

1. Plan
2. Build
3. Release
4. Learn
5. Repeat

**Key takeaway:** Waterfall is a linear process while Agile is an iterative process.

> **Note:** Neither Agile nor Waterfall is inherently better. Waterfall tends to work well for static projects with few changes; Agile tends to suit projects where changes are likely.

---

## 2. History of Agile

- **Pre-2001:** Various practitioners developed their own methodologies, giving rise to frameworks like Scrum, Extreme Programming (XP), Feature-Driven Development (FDD), and Dynamic Systems Development Method (DSDM).

- **February 11–13, 2001:** Seventeen people met in the mountains of Utah to discuss, ski, relax — and most importantly, talk through where their approaches to software development had commonalities and differences. On the things they did agree, the **Manifesto for Agile Software Development** was born.

- **A few months later:** The 17 individuals authored the Agile Manifesto along with 12 Principles behind these values.

> Source: https://agilemanifesto.org/history.html

---

## 3. Agile Manifesto and Principles

### A. Agile Manifesto

The four core values:

1. **Individuals and interactions** over processes and tools
2. **Working software** over comprehensive documentation
3. **Customer collaboration** over contract negotiation
4. **Responding to change** over following a plan

> *Note: While there is value in the items on the right, we value the items on the left more.*

---

### B. 12 Principles of Agile

1. Our highest priority is to satisfy the customer through early and continuous delivery of valuable software.
2. Welcome changing requirements, even late in development. Agile processes harness change for the customer's competitive advantage.
3. Deliver working software frequently, from a couple of weeks to a couple of months, with a preference to the shorter timescale.
4. Business people and developers must work together daily throughout the project.
5. Build projects around motivated individuals. Give them the environment and support they need, and trust them to get the job done.
6. The most efficient and effective method of conveying information to and within a development team is face-to-face conversation.
7. Working software is the primary measure of progress.
8. Agile processes promote sustainable development. The sponsors, developers, and users should be able to maintain a constant pace indefinitely.
9. Continuous attention to technical excellence and good design enhances agility.
10. Simplicity — the art of maximizing the amount of work not done — is essential.
11. The best architectures, requirements, and designs emerge from self-organizing teams.
12. At regular intervals, the team reflects on how to become more effective, then tunes and adjusts its behavior accordingly.

---

## 4. Misconceptions on Agile

**Misconception 1: Agile only works for developers and software**
- It did first start in the technology industry, but it is also broadly used in non-software industries like manufacturing, healthcare, communication, and more.

**Misconception 2: Agile is faster and cheaper**
- Agile is about frequent delivery of working software, but it also means more rooms for changes. The better set of words to describe Agile is **"small and early"** rather than "fast and cheap."

**Misconception 3: Agile teams do not have plans or write documentation**
- In Agile, the long-term plan is divided into different iterations reviewed regularly.
- Documentation, if deemed necessary and will benefit members of the Scrum Team, should be created.

**Misconception 4: Agile doesn't need managers**
- Being Agile means teams being self-managing, but they still need managers to keep track of progress and keep them within Agile values and principles.

**Misconception 5: Agile alone will fix all of our problems**
- Agile is only a framework for the company to follow; products still need dedication and hard work from everyone to be successful.

---

## 5. Agile in Sprout Solutions

Agile has many frameworks under it. The most common frameworks are **Kanban**, **XP**, and **Scrum**. All follow the same Agile values and principles but differ greatly from an implementation standpoint.

### Kanban Framework
Allows the development team to visualize their entire workflow rather than just viewing the outcome of every process. The development process is broken down into multiple problems managed using a task board. A **Work-In-Progress (WIP) limit** is initially set.

> Reference: https://medium.com/the-super-serious-lab/beginners-guide-to-kanban-6d1ed3babe86

### Extreme Programming (XP) Framework
A software-development discipline that organizes people to produce higher-quality software more productively. Key practices derived from XP:
- Test-driven development
- Focus on automated testing
- Pair programming
- Simple design
- Refactoring

**Scrum-XP** combines Scrum's management practices and XP's engineering practices.

> Reference: http://www.extremeprogramming.org/

### Scrum Framework
According to the Scrum Guide, Scrum is a framework within which people can address complex adaptive problems, while productively and creatively delivering products of the highest possible value.

Scrum is:
- Lightweight
- Simple to understand
- Difficult to master

**Why Sprout Solutions uses Scrum:**
Scrum follows an incremental product development approach, which helps optimize the software product and easily accepts changes in the development process. It embodies two of Sprout's core company values: **Agility** and **Innovation**.

---

## 5.1 Scrum Theory and Values

### Scrum Theory

Scrum is founded on **empirical process control theory (empiricism)**. Empiricism asserts that knowledge comes from experience and making decisions based on what is known. Scrum employs an iterative, incremental approach to optimize predictability and control risk.

**Three pillars of empirical process control:**

1. **Transparency** — Significant aspects of the process must be visible to those responsible for the outcome. Transparency requires a common standard so observers share a common understanding.

2. **Inspection** — The team must frequently inspect Scrum artifacts and progress toward a Sprint Goal to detect undesirable outcomes. Inspections are most beneficial when performed diligently by skilled inspectors at the point of work.

3. **Adaptation** — If a Scrum Team determines that one or more aspects of a process are not working, that aspect must be adjusted. This is also commonly known as "continuous improvement."

---

### Scrum Values

The five Scrum values:
- **Commitment** — People personally commit to achieving the goals of the Scrum Team.
- **Courage** — The Scrum Team members have the courage to do the right thing and work on tough problems.
- **Focus** — Everyone focuses on the work of the Sprint and the goals of the Scrum Team.
- **Openness** — The Scrum Team and its stakeholders agree to be open about all the work and the challenges with performing the work.
- **Respect** — Scrum Team members respect each other to be capable, independent people.

When these values are embodied and lived by the Scrum Team, the pillars of transparency, inspection, and adaptation come to life and build trust.

> Source: Scrum Guide (2017) — https://www.scrum.org/resources/scrum-guide

---

## 5.2 Scrum Artifacts

According to the Scrum Guide, Scrum Artifacts represent work or value to provide transparency and opportunities for inspection and adaptation. They are designed to maximize transparency of key information.

**The three Scrum Artifacts:**

1. **Product Backlog** — An ordered single list of features and tasks known to be needed in the product. It is the only single source of requirements for any changes to be made to the product. The **Product Owner** is responsible for the Product Backlog, including its content, availability, and priority.

2. **Sprint Backlog** — The set of groomed Product Backlog items selected for the upcoming Sprint, plus a plan for delivering the Product Increment and identifying the Sprint Goal. It is a forecast by the Development Team about what functionality will be in the next Increment.

3. **Increment** — The sum of all Product Backlog items completed during a Sprint and the value of increments of all previous Sprints. At the end of a Sprint, the new Increment must be "Done" — in useable condition and meeting the Scrum Team's definition of "Done."

---

### Groomed Backlog

Once a Product Backlog Item has been groomed, it will be moved to the **Groomed Backlog** in the Jira Project. A Groomed Item means:
- Well coordinated and well discussed across all members
- Split in a way that it can be done in one Sprint Iteration
- Contains all necessary information (Requirements, Definition of Done, Story Points)

---

### Definition of Done

When a Product Backlog item or an Increment is described as "Done," everyone must understand what "Done" means. This may vary per Scrum Team, but members must have a shared understanding of when work is complete to ensure transparency.

> Source: Scrum Guide (2017)

---

## 5.3 Scrum Team

With traditional companies, employees are separated by departments according to their expertise. In Scrum, a team is composed of members with different expertise to accomplish work within a short duration.

The **Scrum Team** consists of:
- **Product Owner**
- **Development Team**
- **Scrum Master**

Scrum Teams are **self-organizing** (choose how best to accomplish their work) and **cross-functional** (have all competencies needed without depending on others outside the team).

---

### Product Owner (PO)

Responsible for maximizing the value of the product. The PO is the sole person responsible for managing the Product Backlog. Responsibilities include:

- Ensuring Product Backlog items are well-coordinated and understood
- Ordering items according to business needs
- Optimizing the value of the work the Development Team performs
- Ensuring the Product Backlog is visible, transparent, and clear to all

**At Sprout Solutions:** Product Owners are part of the Product Team (Business Analysts, UI/UX Designers). They create concept ideas, feature designs, and feature definitions based on business needs.

> If the Product Owner is unavailable, a Business Analyst will temporarily stand in.

---

### Development Team

Consists of professionals who deliver a potentially releasable Increment of "Done" product at the end of each Sprint. Characteristics:

- **Self-organizing** — No one tells the Development Team how to turn Product Backlog into Increments.
- **Cross-functional** — Has all skills needed as a team.
- **No titles** — Scrum recognizes no titles for Development Team members.
- **No sub-teams** — Scrum recognizes no sub-teams regardless of domains.

**Recommended team size:** 3 to 9 members.

**At Sprout Solutions:** Development Teams are composed of Developers and Quality Assurance Testers.

---

### Scrum Master (SM)

Responsible for promoting and supporting Scrum as defined in the Scrum Guide. The Scrum Master is a **servant-leader** for the Scrum Team.

Scrum Master main responsibilities:
- **Impediment Remover** — Helps the Development Team achieve Sprint Goals by removing impediments
- **Facilitator** — Scrum Events and other important meetings
- **Team Coach** — Coaching the Development Team on self-organization and cross-functionality
- **Team Teacher** — Teaches basics of Scrum and Agile values and principles
- **Servant Leader** — Empowers and encourages the Development Team to be collaborative, transparent, and builds trust
- **Change Agent** — Introduces new techniques or experiments to help the team improve

> Source: Scrum Guide (2017)

---

## 5.4 Scrum Ceremonies

According to the Scrum Guide, prescribed ceremonies are used in Scrum to create regularity and to minimize the need for meetings not defined in Scrum. All events are **time-boxed**.

---

### Daily Scrum Meeting

A **15-minute** time-boxed event for the Development Team, held every day at the same time and same place. The Development Team discusses:

- What did I do yesterday that helped the Development Team meet the Sprint Goal?
- What will I do today to help the Development Team meet the Sprint Goal?
- Do I see any impediment that prevents me or the Development Team from meeting the Sprint Goal?

The Scrum Master ensures the meeting happens; the Development Team is responsible for conducting it.

---

### Product Backlog Grooming (Refinement)

During this meeting, the Scrum Team reviews items to ensure they contain all necessary information, are well discussed and well coordinated. Activities include:

- Removing Sprint Items that are obsolete or no longer needed
- Creating new Sprint Items to adapt to changes from the previous Sprint
- Re-assessing the relative priority of Sprint Items

**At Sprout Solutions:** All groomed items are moved to the Groomed Backlog. Time-boxed to **one hour**.

---

### Sprint Planning

The work to be performed in the upcoming Sprint is planned at Sprint Planning. Items must be selected from the Groomed Backlog.

Sprint Planning answers:
- What can be delivered in the Increment resulting from the upcoming Sprint?
- How will the needed Increment be achieved?

**At Sprout Solutions:** Time-boxed to **one hour** due to short sprint duration. The whole Scrum Team must attend. This is where the Scrum Team concludes their Sprint Goals and commits Sprint Items for the upcoming sprint.

---

### Sprint Review

Held after the **Clean Pass** of a Sprint to inspect the Increment and adapt the Product Backlog if needed. The Scrum Team and Customer Success team collaborate about what was done in the Sprint.

**Key elements:**
- Attendees include Scrum Team and key stakeholders invited by the Product Owner
- Development Team explains and demonstrates "Done" work and answers questions
- Product Owner discusses the Product Backlog as it stands
- The entire group collaborates on what to do next

**At Sprout Solutions:** Time-boxed to at most **one hour**. After the Sprint Review, an Experience-Based Testing (EBT) is usually held.

---

### Sprint Retrospective

An opportunity for the Scrum Team to inspect itself and create a plan for improvements.

**At Sprout Solutions:** Happens after the Release and prior to Sprint Planning of next sprint. Time-boxed by **one hour**. Scrum Masters start the discussion based on:

1. What went well?
2. What can be improved?
3. What can be our action items?

By the end, the Scrum Team should have identified action items for the next sprint.

---

## 5.5 Sprint Iteration

The heart of Scrum is a **Sprint** — a time-box of one month or less during which a potentially releasable product Increment is created. Sprints should have consistent durations. A new sprint starts immediately after the conclusion of the previous one.

**At Sprout Solutions, Sprints consist of:**
- Product Backlog Grooming
- Sprint Planning
- Daily Scrums
- Development work
- Sprint Review
- Sprint Retrospective

**During the Sprint:**
- Sprint Duration should not be changed; only the Product Owner can decide if Sprint Items must be scoped out.
- All changes that may endanger Sprint Goals should be communicated and discussed with the Product Owner.
- All Sprint Items developed must be visible to the Scrum Team with status updated regularly.

---

### Sprint Iteration Workflow (Sprout Solutions)

**Part I — Product Backlog Grooming**
Before Sprint Planning can begin, a Product Backlog Grooming should happen. The Scrum Team reviews and identifies all necessary information for each feature to be potentially releasable. Should be attended by the whole Scrum Team (technical people outside the team may be invited if their expertise is needed).

**Part II — Sprint Planning**
Usually done after the Release of the previous sprint and prior to Day 1 of development. The Scrum Master ensures the team sets and understands the Sprint Goal. All committed Sprint Items are moved to Sprint Backlog.

**Part III — Iteration**
Start right after Sprint Planning. This is where the Development Team executes all necessary actions to complete all Sprint Items. All Sprint Items must be projected in the Project's Board in Jira. Daily Scrum Meetings start on Day 1.

After development:
- 1-day Regression → 1-day Clean Pass

**Part IV — Sprint Review**
Held after the Clean Pass. The Scrum Team and Customer Success team collaborate about what was done. Followed by EBT and then the Release.

**Part V — Sprint Retrospective**
After Sprint Review. Starts with three discussion points:
1. What went well?
2. What can be improved?
3. What can be our action items?

---

## 5.6 Jira

### Why Use Jira?

According to the Scrum Guide, the Scrum Team must make sure that the Product Backlog, Sprint Backlog, and the Increment are transparent. For Sprout Solutions to have one repository of all tasks under all teams, Jira was chosen for its great transparency and high customizability.

---

### Jira Project Types

A **Jira Project** is a collection of issues (features, bugs, tasks, etc.) representing development work. Two project types:

1. **Scrum** — Ideal for teams working on iteration-based projects with regular release schedules.
2. **Kanban** — Ideal for teams with continuous workflow, like service-based teams (Operations, Maintenance, etc.).

---

### Scrum Board Sections

| Section | Description |
|---|---|
| **Backlog** | Shows issues grouped into a backlog and sprints. Use for planning, ranking, and assigning issues to sprints/epics/versions. |
| **Active Sprints** | Displays issues currently being worked on. You can create, update, and drag issues to transition through a workflow. |
| **Reports** | Range of reports for project, versions, epics, sprints, and issues. |

---

### Board Settings

Access: Board → `•••` → Board Settings

1. **Configuring Issue Filters** — Specifies which issues are included on the board (via JQL query).
2. **Configuring Columns** — Represents the workflow. Default Scrum columns: To Do, In Progress, For Testing, Done. You can add, delete, rename, or move columns.
3. **Configuring Swimlanes** — Horizontal categorization of issues to distinguish tasks of different categories (workstreams, users, application areas, etc.).
4. **Configuring Quick Filters** — Further filter issues by type (e.g., only bugs, only stories).

---

### Issue Types at Sprout Solutions

| Issue Type | Description |
|---|---|
| **Epics** | Large chunk of work broken down into smaller Stories. May take several sprints. |
| **Story** | Features written from the perspective of an end user; small enough and potentially releasable within a single sprint. |
| **Task** | Engineering tasks that do not require Testing. |
| **Bugs** | Bugs found during Regression, Smoke Testing, or Production. |
| **Defect** | Bugs found during testing of a Story. |
| **Subtask** | Breakdown of works of a Story or Task. |

> Source: https://www.atlassian.com/agile

---

## 6. SAFe

### What is SAFe?

SAFe (Scaled Agile Framework) is a freely revealed knowledge base of integrated, proven patterns for enterprise Lean-Agile development. It synchronizes alignment, collaboration, and delivery for a large number of teams.

---

### Scrum vs. SAFe Activities

| Scrum | SAFe |
|---|---|
| **Sprint** (~2–3 weeks) | **Iteration** — same duration, different term |
| **Sprint Planning** (4 hrs / 2-week sprint) | **Iteration Planning** — same purpose; team breaks stories into tasks |
| **Daily Scrum** (15 min) | **Daily Stand-Up** — same structure |
| **Refinement** (1–2 hrs) | **Backlog Refinement** — same structure |
| **Sprint Review** (1.5 hrs / 2-week sprint) | **Iteration Review** — shows working stories to PO and stakeholders |
| **Sprint Retrospective** (2 hrs / 2-week sprint) | **Iteration Retrospective** (1 hr or less) |
| — | **Program Increment (PI)** — usually 6–8 iterations / 3–4 months |
| — | **PI Planning** — 2-day activity; everyone attends |
| — | **PO Sync** — 30–60 min |
| — | **Scrum of Scrums** — 30–60 min |

---

### SAFe Different Configurations

- **Essential** — Core SAFe for a single ART
- **Large Solution** — For complex solutions requiring multiple ARTs
- **Portfolio** — For managing a portfolio of ARTs
- **Full** — Combines all levels

---

### SAFe Core Values

- Built-In Quality
- Program Execution
- Alignment
- Transparency

---

### SAFe House of Lean

| Pillar | Description |
|---|---|
| **Purpose** | Achieve the sustainably shortest lead time with best quality and value to people and society, high morale, safety and customer delight |
| **Respect for people and culture** | People do all the work; don't overload them, don't make them wait, don't force them to do wasteful work. Cultural change comes last, not first. |
| **Flow** | Optimize continuous and sustainable throughput of value; avoid start-stop-start delays; build quality in |
| **Innovation** | Producers innovate; customers validate; provide time and space for creativity |

---

### SAFe Lean-Agile Principles

1. Take an economic view
2. Apply systems thinking
3. Assume variability; preserve options
4. Build incrementally with fast, integrated learning cycles
5. Base milestones on objective evaluation of working systems
6. Visualize and limit WIP, reduce batch sizes, and manage queue lengths
7. Apply cadence, synchronize with cross-domain planning
8. Unlock the intrinsic motivation of knowledge workers
9. Decentralize decision-making

---

### The Agile Release Train (ART)

- A virtual organization of **5–12 teams (50–125+ individuals)** that plans, commits, and executes together
- **Program Increment (PI)** is a fixed time box; default is 10 weeks.
  - *At Sprout Solutions: 6 weeks — 4 sprints + 1 innovation sprint*
- Synchronized Iterations and PIs
- Aligned to a common mission via a single Program Backlog
- Operates under architectural and UX guidance

---

### The ART Roles

**Primary Roles:**

1. **Release Train Engineer (RTE)** — Servant leader who facilitates and guides the work of the ART; acts like a Chief Scrum Master.
2. **Product Management** — Main content authority; owns and prioritizes the Program Backlog.
3. **System Architect/Engineer** — Technical responsibility for the overall architectural and engineering design.

**Other Roles:**

| Role | Responsibilities |
|---|---|
| **Development Team** | Creates and refines user stories; defines/builds/tests/delivers Stories; commits to Team PI Objectives and Iteration plans |
| **Product Owner** | Defines and accepts Stories; works with Product Management; owns and manages Team Backlog |
| **Scrum Master** | Runs team meetings; coaches Agile mindset; removes impediments; attends Scrum of Scrums |
| **System Team** | Provides processes and tools to integrate and evaluate assets early and often |

---

### Planning the Iteration

**Prepare the Backlog:**
- Define solution features for the **Program Backlog** — features have benefits and acceptance criteria.
- Fill the **Team Backlog** with User Stories and Enabler Stories.
  - Use **INVEST** for good user stories: **I**ndependent, **N**egotiable, **V**aluable, **E**stimable, **S**mall, **T**estable
  - 4 types of Enabler Stories: Infrastructure, Architecture, Exploration, Compliance

**Iteration Planning Flow:**

| Step | Description |
|---|---|
| **Purpose** | Define and commit to what will be built in the Iteration |
| **Process** | PO defines **What**, Team defines **How Much** (4 hrs max) |
| **Result** | Iteration Goals and backlog of the team's commitment |
| **Reciprocal commitment** | Team commits to delivering specific value; Business commits to leaving priorities unchanged |

**Iteration Goals** serve three purposes:
1. Align team members to a common purpose
2. Align program teams to common PI Objectives and manage dependencies
3. Provide continuous management information

---

### Executing the Iteration

**Visualize the flow of work** — Set WIP limits.

**Built-In Quality practices:**
- Continuous Integration (CI)
- Test-First / Test-Driven Development
- Refactoring
- Pair work
- Collective ownership
- Model-Based Systems Engineering (MBSE)
- Set-Based Design

**6 Recommended Practices for Continuous Deployment:**
1. Maintain development and test environments to better match production
2. Maintain a staging environment that emulates production
3. Deploy to staging every iteration
4. Automate testing of features and non-functional requirements
5. Automate deployment
6. Decouple deployment from release

**DevOps — CALMR Approach:**
- **C**ulture — Shared responsibility for development, deployment, and operations
- **A**utomation — Automate the continuous delivery pipeline
- **L**ean flow — Keep batch sizes small, limit WIP, provide extreme visibility
- **M**easurement — Measure the flow through the pipeline
- **R**ecovery — Enable low-risk releases, fast recovery, fast reversion, fast fix-forward

---

### Executing the Program Increment (PI)

**PI Planning — "Alignment to a common mission!"**

Goal: Gain alignment and commitment around a clear set of prioritized objectives.

**Day 1 Agenda:**

| Time | Activity |
|---|---|
| 8:00–9:00 | Business Context |
| 9:00–10:30 | Product/Solution Vision |
| 10:30–11:30 | Architecture Vision & Development Practices |
| 11:30–1:00 | Planning context and lunch |
| 1:00–4:00 | Team Breakout (draft plans, identify risks) |
| 4:00–5:00 | Draft plan review |
| 5:00–6:00 | Management review & problem solving |

**Day 2 Agenda:**

| Time | Activity |
|---|---|
| 8:00–9:00 | Planning adjustments |
| 9:00–11:00 | Team Breakout (final plans) |
| 11:00–1:00 | Final plan review & lunch |
| 1:00–2:00 | Program risks |
| 2:00–2:15 | PI confidence vote |
| 2:15+ | Plan rework if necessary |
| After commitment | Planning retrospective & moving forward |

**SMART Team PI Objectives:**
- **S**pecific, **M**easurable, **A**chievable, **R**ealistic, **T**ime-bound

**ROAMing Risks:**
- **R**esolved — No longer a concern
- **O**wned — Someone has taken responsibility
- **A**ccepted — Nothing more can be done
- **M**itigated — Team has a plan to adjust

**Inspect and Adapt (end of PI):**

| Event | Description |
|---|---|
| PI System Demo | Presents all Features the ART developed during the PI |
| Quantitative and qualitative measurement | Teams review metrics and discuss data trends |
| Retrospective and problem-solving workshop | 30-minute retrospective + structured problem-solving |

---

## 6.1 SAFe: Inspect & Adapt

The **Inspect and Adapt (I&A)** is a significant event held at the end of each PI, where the current state of the Solution is demonstrated and evaluated. Teams reflect and identify improvement backlog items via a structured problem-solving workshop.

**Participants:**
- Agile teams
- Release Train Engineer (RTE)
- System and Solution Architects
- Product Management, Business Owners, and other stakeholders
- (Optional) Solution Train stakeholders

| I&A Event | Description |
|---|---|
| **PI System Demo** | Presents all Features the ART developed during the PI |
| **Quantitative and qualitative measurement** | Teams review agreed metrics, discuss data and trends |
| **Retrospective and problem-solving workshop** | Brief retrospective (30 min or less) to identify significant issues |

---

### Problem Solving Workshop

A structured, root-cause problem-solving workshop to address systemic problems.

**Steps:**

1. **Agree on the Problem(s) to Solve** — Teams discuss and select one problem. Clearly state the problem highlighting: What, Where, When, and Impact.

2. **Perform Root Cause Analysis** — Use tools like the Fishbone (Ishikawa) Diagram and the "5 Whys."

3. **Identify the Biggest Root Cause** — Team members vote (dot voting) on the most significant contributing factor.

4. **Restate the New Problem** — Clearly restate the selected root cause as a problem.

5. **Brainstorm Solutions** — 15–30 minute timebox. Rules of brainstorming apply:
   - Generate as many ideas as possible
   - Do not allow criticism or debate
   - Let the imagination soar
   - Explore and combine ideas

6. **Create Improvement Backlog Items** — Vote on up to 3 most viable solutions. Write them as improvement stories and features, to be planned in the following PI Planning event.

> Reference: https://scaledagileframework.com/inspect-and-adapt/

---

## 7. Agile Workflow in Sprout Engineering

Defines the agile scrum events in Sprout: Sprint Refinement, Sprint Planning, DSM, Sprint Review, Retrospective (L10), and Sprint Release.

| | Sprint Refinement | Sprint Planning | DSM | Sprint Review | Retrospective (L10) | Sprint Release |
|---|---|---|---|---|---|---|
| **What (output)** | Refined / Sprint-Ready Work Item | Sprint Backlog | — | — | Action Plan | Product Increment |
| **Why (objective)** | Understand and break down large epics into smaller sprints; split, classify, and estimate items | Define what can be delivered in the sprint and how the work will be achieved | 15-minute alignment event for Developers, held daily | Collaborate on what was done in the Sprint; optimize value for next steps | Inspect the team and create a plan for improvements; follows L10 meeting format | Deploy a potentially releasable increment at the end of every sprint |
| **Who (attendees)** | Product Manager, Iteration Manager, Development Team | Product Manager, Iteration Manager, Development Team | Iteration Manager, Development Team, Product Manager | Product Manager, Stakeholders, Iteration Manager (Optional) | Iteration Manager, Development Team, Product Manager | Iteration Manager, Development Team, DevOps & DBA |
| **When (duration & frequency)** | 1.5 hours; can be twice a week or more | 1.5 hours; once, at start of sprint | 15 minutes; daily | 1.5 hours; done on release day | 1.5 hours; once, at end of sprint | Varies per team |

---

## 7.1 Sprint Refinement

| | |
|---|---|
| **Expected Output** | Refined or Sprint Ready Work Item |
| **Why** | To understand and break down large epics into smaller sprints; split, classify, and estimate items |
| **Attendees** | Product Manager, Iteration Manager, Development Team |
| **When** | Depending on the team, twice a week or more. Duration: 1.5 hours |

### Sprint Refinement Guideline (for Iteration Managers)

**Before the meeting, confirm:**
- Calendar invite sent to development team, product manager, product team, and architect
- Confirm if there are items to be refined from PM, product team, and architect
- May cancel refinement if no items confirmed; PM can request additional sessions

**During the meeting:**
- Facilitate the refinement — keep discussion within topic and timed
- Ensure items refined have filled the refinement checklist and are estimated (noted in the ticket)
- Note all tickets and highlights of discussion in the Confluence refinement checklist
- Team can use poker planning to get estimations

**After the meeting:**
- Make sure to publish the Confluence refinement checklist

---

## 7.2 DSM / Daily Standup Meeting

| | |
|---|---|
| **Expected Output** | — |
| **Why** | 15-minute event for Developers; held at the same time and place every working day of the Sprint |
| **Attendees** | Iteration Manager, Development Team, Product Manager |
| **When** | 15 minutes; daily |

### DSM Guideline (for Iteration Managers)

The team communicates and answers:
1. What has been done the previous day?
2. What are they planning to do today?
3. Do they have any impediments?

- DSM should be held for **15 minutes**
- As Iteration Manager, take note of any impediments and help resolve them — whether to iterate, seek help, or give another venue to discuss further
- **Defect Triage** is usually done to discuss further the issues or impediments declared on DSM

---

## 7.3 Sprint Planning

| | |
|---|---|
| **Expected Output** | Sprint Backlog |
| **Why** | Kicks off the sprint; defines what can be delivered and how; Sprint Items selected from Refined Backlog |
| **Attendees** | Product Manager, Scrum Master, Development Team |
| **When** | 1.5 hours; once, at start of sprint (may extend if needed) |

### Sprint Planning Guideline (for Iteration Managers)

**Before the meeting, confirm:**
- Items/tickets should already be listed in the Sprint Workplan before Sprint Planning (confirm from PM)
- Calendar invite must already be sent to the team and PM

**During the meeting:**
- See Sprint Planning Document for detailed steps
- A Sprint Backlog should be completed with items assigned and schedules plotted

---

## 7.4 Sprint Review (PM)

| | |
|---|---|
| **Expected Output** | — |
| **Why** | Collaborate on what was done in the Sprint; optimize value based on changes to Product Backlog |
| **Attendees** | Product Manager, Stakeholders, Iteration Manager (Optional) |
| **When** | 1.5 hours; done on the day of the release |

### Sprint Review Guideline (for Iteration Managers)

**Before the meeting, confirm:**
- All items to be released should first be demoed to the PM before the Sprint Review
- A calendar invite should be sent to all attendees

**During the meeting:**
- The PM will present and demonstrate all release items to all present stakeholders

---

## 7.5 Sprint Retrospective (L10)

| | |
|---|---|
| **Expected Output** | Action Plan |
| **Why** | Opportunity for the Sprout Team to inspect itself and create a plan for improvements; follows L10 meeting format |
| **Attendees** | Iteration Manager, Development Team, Product Manager |
| **When** | 1.5 hours; once, at end of sprint |

### Sprint Retrospective Guideline (for Iteration Managers)

At Sprout, we follow the **L10 meeting pattern** for Sprint Retrospective:

- Prepare and update the L10 Retro Document
- Share the document beforehand so the team can update and check previous discussions
- Follow the L10 guidelines (see L10 Document section)
- Ensure the team identifies actionable items and updates on the following L10

---

## 7.6 Sprint Release

| | |
|---|---|
| **Expected Output** | Product Increment |
| **Why** | After end of every sprint, there should be a potentially releasable increment |
| **Attendees** | Iteration Manager, Development Team, DevOps & DBA |
| **When** | After sprint; schedule depends on team |

### Sprint Release Guideline (for Iteration Managers)

- A Release Checklist document should be prepared
- A release meeting should be held with the Development Team, DevOps, and DBA
  - All tasks needed for release should be discussed and planned out
  - Alignment and action items with other teams should be noted in the checklist
- IM must ensure the checklist is followed and timed accordingly
- All downtime must be done as scheduled and within the **90-minute window**
- Monitor for any post-release issues

---

## 8. Sprout University — Agile Training

*(Parent page — content housed in child pages below)*

---

## 8.1 Agile Course in Sprout University — Speaker Notes

**Objectives:**
The main objective of this course is to discuss what Agile is and to introduce how Agile is used in Sprout Solutions:

- What and Why Agile (Agile and Waterfall)
- Introduce the processes of Sprout Teams
- Introduce how Sprout Teams prioritize and refine each feature/bug request from different departments
- Discuss the expectations of the Engineering Department to other Departments (Sales, HR Implem, Payroll Implem)

---

### Agile and Waterfall (Speaker Guide)

- **Companies using Agile** — Explain that other companies are adopting Agile, not just Sprout. Cite "wow factor" feedback from clients.
- **Agile and Waterfall** — Waterfall is sequential; Agile uses "Cycles" for parallel process rather than sequential.
- **Waterfall Methodology (Part 1)** — Example with 4 requests across 5 departments estimated at ~1 year. A Business Document always completed first.
- **Waterfall Methodology (Part 2)** — Design not ready in month 7 → re-planning → scope change document → delivered in month 13 (1-month delay) → feedback that "Like" feature should be replaced with "Heart."
- **Agile Methodology** — In Agile, requirements, design, development, and testing done in parallel. Jira tickets replace big Business Documents.
  - Sprint 1: Post feature committed and delivered
  - Sprint 2: Commence immediately + implement collected feedback
- **The Agile Mona Lisa (Part 1)** — Incremental approach: per segment done (sketched, colored, polished). Feedback at end of Segment 3 requires starting from scratch.
- **The Agile Mona Lisa (Part 2)** — Iterative approach: each step done first (Sketch, Color, Polish), with feedback collected after each. Less rework when feedback comes after Sketch stage.

**Benefits of Agile Methodology (at Sprout Solutions):**
- **Increase Project Control** — Jira as the single online project management tool; teams synchronized and transparent
- **Better Productivity** — Dedicated Sprout Teams per product; encourages team communication, no queuing
- **Better Quality** — Dedicated teams with testing incorporated in each iteration
- **Higher Customer Satisfaction** — Engage stakeholders by collecting and implementing feedback
- **Higher ROI** — Flows from higher customer satisfaction

**Agile Values (for non-engineering audience):**
- Individuals and Interactions → Faster turnaround, no queuing
- Working Software → Start software ASAP instead of wasting effort on Business Documents
- Customer Collaboration → Collect customer feedback every iteration
- Responding to Change → Implement feedback from customers

---

### Agile in Sprout Solutions (Speaker Guide)

- **Sprout Team's Workflow** — Introduce and tease for upcoming slides
- **Sprout Important Terms** — Backlog as a "container"; Product Backlog (bigger) vs. Sprint Backlog (smaller). Show Jira visuals.
- **Sprout Teams and Roles** — Development Team may be composed of Developers, QAs, or Designers depending on product needs.

**Sprout Ceremonies (Speaker Guide):**

- **Daily Stand-Up Meeting** — Also called Daily Scrum Meeting / DSM. Answer 3 questions.
- **Refinement Meeting** — Opportunity to ask questions about requested feature/bug fix. Product Owner facilitates and does prioritization.
- **Sprint Planning Meeting** — Team commits refined backlog items for the upcoming iteration and plans how to complete them.
- **Sprint Review Meeting** — Product Owner demonstrates "Done" items. Shows how to set up, use, and troubleshoot the items.
- **Sprint Retrospective Meeting** — Answer 2 questions; output = Action Items.

---

### Collaboration with Other Departments (Speaker Guide)

For Feature Enhancement/Bug-Fix requests, CS/Sales/Implem Teams coordinate requests to the Product Owner (PO). Once validated by the PO:

- If requested, requestors attend Sprint Refinement to collaborate with the Sprout Team
- Prioritization is discussed between the PO, Requesters, and Development Team — final decision is with the PO
- Once highly prioritized, the request will be included in the Sprint Backlog

---

## 9. Iteration Manager Onboarding

*(Parent page — content housed in child pages below)*

---

## 9.1 Sprint Schedule Document

### Definition of Terms

| Term | Definition |
|---|---|
| **Development Execution** | Period in which Developers are developing features or bug fixes in a sprint |
| **Cycle 1** | Period in which QA team executes functional testing (Test Creation + Test Execution) |
| **Cycle 2** | Change-related testing to detect defects introduced in unchanged areas |
| **Clean Pass** | 3rd cycle: system testing and regression testing. Code freeze stage. Encountered defects should be moved to backlog unless critical. |
| **Sprint Review** | Held at end of Sprint to inspect the Increment and adapt Product Backlog. Scrum Team and stakeholders collaborate. |
| **Release** | Event in which potentially releasable items are deployed to Production |
| **Sprint Retrospective** | Occurs after Sprint Review; opportunity for Scrum Team to inspect itself and plan improvements |

---

### Sprint Schedule

**Total Length of Sprint = 12 days (3 weeks)**

| Activity | Duration | Participants |
|---|---|---|
| Sprint Planning | 1 hour (max 2 hours) | Sprout Team |
| Development Execution | 8 days | Developers |
| Cycle 1 (TC + TE) | 8 days | QA (Dev* only for defects) |
| Regression | 2 days | QA (Dev* only for regression defects) |
| Clean Pass | 2 days | QA |
| Sprint Review | 1 hour (max 2 hours) | Product Owner, Iteration Manager, CSM, Support, Implem |
| Release | ~3 hours average | Sprout Team, IT Rep, DBA Rep |
| Sprint Retrospective | 1 hour | Sprout Team |
| Product Backlog Refinement | 1 hour | Sprout Team, Support, CSM |

### Rules and Facts

No deployment during:
- 11th–15th of the month
- 26th–30th/31st of the month
- Sprint Retrospective allowable days: maximum of 2 days

---

## 9.2 Work Plan Document

### Definition of Terms

**Sprint Work Plan** — A documented information of work plan consisting of Sprint items to be scoped in, days of execution for development and testing which is filled up by the team during Sprint Planning.

- Named as: `IC-Agile-Project-Plan-<Name of Sprint>`
- A new work plan should be created every Sprint Planning

---

### Contents of the Work Plan

Each of the following should be populated by the Iteration Manager:

- Agenda
- Sprint Goal
- Definition of Done
- Development Team
- Leaves
- Requestor
- Task
- Jira Ticket
- Story Points
- Name of Developer assigned to Sprint item
- Name of QA assigned to Sprint item
- Plotted effort for Development execution
- Plotted effort for QA/Testing execution
- Sprint Dates for Sprint Schedule

---

### Rules and Facts

1. Collect and list all leaves of team members
2. Fill out the number of development and testing days per team member
3. Determine the Sprint Goal and overall Definition of Done
4. Prioritize and list all items to be included in the upcoming sprint
5. Fill out necessary details of all sprint items
6. Ask the team's estimates of sprint items and fill out the runner
7. Once team member's remaining hours are filled, proceed with summarization of planning and estimations

> After Sprint Planning, IMs should update the project's Jira board and start the Sprint Scope document. The Sprint Work Plan should be shared with the team (Scrum Team, Product, and Support) after Sprint Planning.

---

## 9.3 Sprint Planning Document

The work to be performed in the upcoming Sprint is planned at Sprint Planning. Sprint Items must be selected from the Refined Backlog.

**Sprint Planning answers:**
1. What can be delivered in the Increment resulting from the upcoming Sprint?
2. How will the needed Increment be achieved?

**At Sprout Solutions:** Time-boxed to **1–2 hours** (depending on team size). Duration: 3-week sprints. Attendees: the whole Sprout Team + required stakeholders.

---

### Work Plan Steps

During Sprint Planning, Iteration Managers (IMs) should:

1. Discuss the upcoming Sprint Schedule (holidays, critical days, development/testing/regression/clean pass days)
2. Collect all leaves affecting the Sprint Schedule
3. Proceed with prioritizations, planning, and estimations
4. Collect and list all leaves
5. Fill out number of development and testing days per team member
6. Determine Sprint Goal and overall Definition of Done
7. Prioritize and list all items to be included
8. Fill out necessary details for all sprint items
9. Ask team estimates and fill out the runner
10. Once filled, proceed with summarization of planning and estimations

---

### After Sprint Planning

**Jira Board:** Add all sprint items to the upcoming sprint section. All story and bug sprint items should be filled with agreed Story Points (SP) prior to starting the sprint (needed for Sprint Velocity Chart).

**Sprint Scope Document:** Use the templated document. Sent to:
- product@sprout.ph
- cs@sprout.ph
- agile@sprout.ph
- sproutqa@sprout.ph
- Product Team email

---

## 9.4 Daily Stand-Up Document

### Definition of Terms

**Daily Stand-Up Meeting (DSM)** — A 15-minute time-boxed event for the Sprout Team to synchronize activities and create a plan for the next 24 hours.

**Objective — 3 Questions:**
- What did I do yesterday?
- What will I do today?
- Do I see any impediment?

**Location:** Same time and same place every day. Meeting room should be the actual venue. If there is a scheduled client meeting, the team should give way and hold DSM at respective workplace of the project.

---

### Rules and Facts

1. Each member of the Sprout Team should attend DSM on time
2. If a team member will arrive late, they must relay their update via Slack
3. No side discussions — focus on the team goal
4. Roadblocks should be removed by the Iteration Manager
5. Clarifications raised during DSM should be discussed in table topic or side discussion

### Participants

| Participant | Attendance |
|---|---|
| Iteration Manager | Optional — ensures the DSM happens |
| Product Owner | Optional |
| Developers | Required |
| QAs | Required |
| Designers | Optional |

---

## 9.5 Sprint Review

### Definition of Terms

**Sprint Review** — Held at the end of the Sprint to inspect the Increment and adapt the Product Backlog if needed. This is an informal meeting, not a status meeting; the presentation of the Increment is intended to elicit feedback and foster collaboration.

**Schedule:** A day before the Sprint Release or the same day as the Sprint Release.

**Location:** Meeting Room

---

### Rules and Facts

1. Each member of the team should attend the Sprint Review (per attendees list below)
2. Sprint items to be released should be part of the Sprint Review document plan — document should be sent to the team as reference
3. Product Owner should discuss each Sprint item and answer inquiries of Stakeholders
4. Everyone must agree on the scope — if anyone disapproves an actual work item, it must be removed from the Sprint and remaining items proceed to Production

> **Note:** Items removed from Sprint scope result in additional effort (development, testing, or rescheduling) — all under negotiation with Product Owner.

### Attendees

| Participant | Attendance |
|---|---|
| Product Owner | Required |
| Iteration Manager | Required |
| Development Team (Devs, QAs, Designers) | Optional |
| Customer Support Manager (CSM) | Required |
| Support | Required |
| HR Implementation / Payroll Team | Required |

**Duration:** 1–2 hours

---

## 9.6 Sprint Release Document

*(Page exists but has no body content — serves as a placeholder/reference page)*

---

## 9.7 Sprint Retrospective Document

The Sprint Retrospective is an opportunity for the Sprout Team to inspect itself and create a plan for improvements to be enacted during the next sprint.

**At Sprout Solutions:** Happens after the Release. Time-boxed to **1–1.5 hours**. Attendees: whole Sprout Team + other stakeholders of the project.

The **Iteration Manager (IM)** ensures:
- The meeting takes place
- Attendants understand its purpose
- The meeting is constructive, productive, and time-boxed

**Purpose of the Sprint Retrospective:**
- Inspect how the last Sprint went (team, relationships, processes, tools)
- Identify and order major items that went well and can be improved
- Create action plans for implementing improvements across the Scrum Team

**Discussion structure (IMs start with previous action items, then):**
1. What went well?
2. What can be improved?
3. What can be our action items?

**By end of the meeting:** The Sprout Team should have identified action items to implement in the next or future sprints (ideally doable in the next sprint).

After the meeting: IM creates a Confluence page with a summary of the discussion using the retrospective template.

---

## 9.8 L10 Document

### What is an L10 Meeting?

**Level 10 meeting** follows a strict agenda to make sure meetings are focused and actionable.

Meetings are held for **90 minutes every Thursday**, starting at 10:45 AM.

---

### L10 Meeting Agenda

**Good News/Segue** *(5 minutes)*
Starts with personal or team good news — positive kick-off to the meeting.

**Scorecard** *(5 minutes)*
Discuss metrics practiced in Jira: Velocity, Cycle Time, Avg. Days to Prod., Sprint Completion.

**Rock Review** *(5 minutes)*
"Rocks" are tasks that will take a quarter's worth of work. Check whether each rock is on track or off track. If off track, create an issue to discuss during the Issues portion.

**Client/Employee Headlines** *(5 minutes)*
Share employee and client feedback that others can learn from or celebrate.

**To-Do List** *(5 minutes)*
Run through the to-do list (carries over from meeting to meeting) — check off what's done, not done, and in progress. If there's an issue, add it to the discussion list.

**Issues List: Identify, Discuss, Solve** *(60 minutes)*
Focus on understanding the root of problems and constructively solving them. Attendees vote on top priorities and focus on tackling them.

**Rate the Meeting** *(5 minutes)*
Recap the to-do list and rate the meeting.

---

## 9.9 Revolving Fund Document

For any allowances to be charged under the revolving fund, receipts must be provided with the correct date of the approved activity.

- For receipts **₱1,000 and above**: receipt should be named to **Sprout Solutions Inc.** and must include Sprout Solutions TIN number: **009-026-948-00000**

Iteration Managers are responsible for collecting receipts and submitting the Revolving Fund document to the Finance Team.

**Steps for filing the Revolving Fund Document:**

1. Collect all receipts from eligible project members
2. Compile receipts and attach them in the receipt template
3. Fill out the Revolving Fund document using the details of the collected receipts
4. Print the Revolving Fund Document and Receipt Template documents
5. Ensure the Revolving Fund Document is signed by the creator and the budget owner
6. Once signed, secure scanned copies of the documents
7. Email scanned copies to: payables@sprout.ph

---

## 10. References and Other Good Reads

### Agile, Scrum, and Jira References

- **Agile Manifesto and Principles:** https://agilemanifesto.org/
- **Agile vs. Waterfall:**
  - https://www.process.st/waterfall-vs-agile/
  - https://www.upwork.com/hiring/development/agile-vs-waterfall/
  - https://medium.com/@101/waterfall-vs-agile-9da25daf18e8
- **Scrum:** https://www.scrum.org/resources/scrum-guide
- **Extreme Programming (XP):** http://www.extremeprogramming.org/
- **Scrum-XP:** https://www.scaledagileframework.com/scrumxp/
- **Kanban:** https://medium.com/the-super-serious-lab/beginners-guide-to-kanban-6d1ed3babe86
- **Jira:**
  - https://blog.hubstaff.com/jira-project-management-guide-beginners/
  - https://confluence.atlassian.com/jirasoftwareserver/what-is-a-board-938845235.html

### Other Good Reads — Agile Coaching

- **The Agilist Field Guide** by Juan Miguel Roxas: https://leanpub.com/theagilistfieldguide
- **Coaching Agile Teams** by Lyssa Adkins: https://www.lyssaadkins.com/coaching-agile-teams-book

---

## 11. Lean-Agile Center of Excellence

The Lean-Agile Center of Excellence (LACE) is built on four pillars:

| Pillar | Responsibilities |
|---|---|
| **Pillar 1: High Performing Organization** | Communicating the business need, urgency, and vision for change |
| **Pillar 2: Transparency** | Establishing metrics; communicating progress; implementing Lean-Agile focus days with guest speakers and internal case studies; extending Lean-Agile practices to other areas (Lean Budgets, Lean Portfolio Management, contracts, HR) |
| **Pillar 3: Teams of Excellence** | Developing the implementation plan and managing the transformation backlog; facilitating Value Stream Identification Workshops; helping define and launch Agile Release Trains; participating in PI Planning and Inspect & Adapt; helping establish relentless improvement |
| **Pillar 4: Continuous Education and Innovation** | Conducting or sourcing training for executives, managers, leaders, Agile teams, and specialty roles (PO, PM, Scrum Master, RTE); providing coaching and training to ART stakeholders and teams; fostering SAFe Communities of Practice (CoPs); benchmarking and connecting with the external community; promoting continuing Lean-Agile education |

> Source: https://www.scaledagileframework.com/lace/

---

## 12. Jira Screen Templates

### Sprout Bug Screen
**Issue Type:** Bug

| Field | Description | Required |
|---|---|---|
| Summary | Title of the card | Required |
| Issue Type | Can be Story, Bug, Task, and other sub-tasks | Required |
| Reporter | Person who created the card | Required |
| Priority | Matrix to follow | |
| Severity | Matrix to follow | |
| Problem | Discuss the problem raised by the reporter. Be as concise as possible. | Required |
| Solution / Expected Results | Expected result or scenario. Work with Product team if unsure. | Required |
| Client | Clients that are affected (can be all or specific client) | Required |
| Steps to Replicate | Step by step or screenshot of how the issue can be found or replicated | Required |
| Sample Computation | Formula if computation needed; N/A if not | Required |
| Workaround | Workaround if available; "No Workaround" if none | Required |
| Zoho Desk Ticket | Zoho bugtracker link if available | |
| Component/s | No standard use as of the moment | |
| Fix Version/s | Version where this card will be deployed | |
| Sprint | Sprint wherein this card is being done | |
| Story Points | Estimated effort needed | |
| Labels | No standard use as of the moment | |
| Assignee | Main person this card is assigned to | |
| Epic Link | No standard use as of the moment | |
| Description | Free-form field for other pertinent information | |
| Attachment | Files needed to develop the items | |
| Linked Issues | Cards related to other cards | |

---

### Sprout Product Screen
**Issue Type:** Story, Epic

| Field | Description | Required |
|---|---|---|
| Summary | Title of the card | Required |
| Issue Type | Can be Story, Bug, Task, and other sub-tasks | Required |
| Reporter | Person who created the card | |
| Priority | Matrix to follow | |
| Problem | Discuss the problem raised by the reporter. Be as concise as possible. | Required |
| Story | [USER STORY / BUSINESS REQUIREMENT / SYSTEM REQUIREMENT] — State requirements. Use "user story" if applicable. Otherwise state in imperative manner. | Required |
| Solution / Expected Results | Expected result or scenario. Work with Product team if unsure. | Required |
| Tracking | List down tracking requirements — Google analytics, audit trail, or whatever is applicable | Required |
| DPA & Security Check | Any DPA concerns or security issues all stakeholders should be aware of? | Required |
| User Acceptance Criteria | Criteria provided by the user to accept that this story is done | Required |
| Computation Matrix / General Formula | Computation Matrix if needed; N/A if not | Required |
| Existing Bugs / Open Issues | List all open bugs, known issues, and limitations | Required |
| Refinement Checklist | Default checklist (can be changed per product): Modules affected, Feature Flag, Company Policy, Access Level, Customization, Migration Plan, Configuration, Validation, Test environment | |
| Features in / out (scope) | Things that will NOT be included in the development | Required |
| Workflow and Design | Step-by-step User/UI experience; can be a graph or visual | Required |
| Specs of Frontend | Specs needed by Frontend; N/A if not needed | |
| Component/s | No standard use as of the moment | |
| Fix Version/s | Version where this card will be deployed | |
| Sprint | Sprint wherein this card is being done | |
| Story Points | Estimated effort needed | |
| Labels | No standard use as of the moment | |
| Assignee | Main person this card is assigned to | |
| Epic Link | No standard use as of the moment | |
| Description | Free-form field for other pertinent information | |
| Attachment | Files needed to develop the items | |
| Linked Issues | Cards related to other cards | |

---

### Sprout Task Screen
**Issue Type:** Task, Incident Report

| Field | Description | Required |
|---|---|---|
| Summary | Title of the card | Required |
| Issue Type | Can be Story, Bug, Task, and other sub-tasks | Required |
| Reporter | Person who created the card | |
| Priority | Matrix to follow | |
| Zoho Desk Ticket | Zoho bugtracker link if available | Required |
| Problem | Discuss the problem raised by the reporter. Be as concise as possible. | Required |
| Client | Clients that are affected | Required |
| Solution / Expected Results | Expected result or scenario | Required |
| Description | Free-form field for other pertinent information | |
| Component/s | No standard use | |
| Fix Version/s | Version where this card will be deployed | |
| Sprint | Sprint wherein this card is being done | |
| Labels | No standard use | |
| Assignee | Main person this card is assigned to | |
| Attachment | Files needed | |
| Linked Issues | Related cards | |
| Due Date | Deadline for this issue | |

---

### Sprout Investigation Screen
**Issue Type:** Investigation

| Field | Description | Required |
|---|---|---|
| Summary | Title of the card | Required |
| Issue Type | Can be Story, Bug, Task, and other sub-tasks | Required |
| Reporter | Person who created the card | |
| Priority | Matrix to follow | |
| Zoho Desk Ticket | Zoho bugtracker link if available | Required |
| Client | Clients that are affected | Required |
| Problem | Discuss the problem raised by the reporter | Required |
| Solution / Expected Results | Expected result or what information the reporter needs to acquire | Required |
| Date for Investigation | Date when the investigator needs to check | Required |
| Database Name in Test Server | Database name in the test server for the investigator | Required |
| Description | Free-form field | |
| Component/s | No standard use | |
| Labels | No standard use | |
| Assignee | Main person this card is assigned to | |
| Attachment | Files needed | |
| Linked Issues | Related cards | |
| Due Date | Deadline for this issue | |

---

### Sprout Scrum Default Screen
**Type:** Scrum — Sub-Task

| Field | Description |
|---|---|
| Summary | Title of the card |
| Issue Type | Can be Story, Bug, Task, and other sub-tasks |
| Reporter | Person who created the card |
| Priority | Matrix to follow |
| Problem | Discuss the problem raised by the reporter |
| Client | Clients that are affected |
| Solution / Expected Results | Expected result or scenario |
| Description | Free-form field |
| Component/s | No standard use |
| Fix Version/s | Version where this card will be deployed |
| Sprint | Sprint wherein this card is being done |
| Labels | No standard use |
| Assignee | Main person this card is assigned to |
| Attachment | Files needed |
| Linked Issues | Related cards |
| Due Date | Deadline for this issue |

---

## 13. Jira x Azure DevOps Integration

### Screen Templates — Jira to Azure DevOps Field Mapping

**Sprout Bug Screen**

| Jira | Azure DevOps |
|---|---|
| Summary | Title |
| Description | Description |
| Reporter | Created By |
| Priority | Priority |
| Severity | Severity |
| Problem | Problem |
| Solution / Expected Results | Solution or Expected Result |
| Client | Client |
| Steps to Replicate | Repro Steps |
| Sample Computation | Sample Computation |
| Workaround | Workaround |
| Reason for Defect | Reason for Defect |
| Zoho Desk Ticket | Zoho Desk Ticket |
| Story Points | Story Points |
| Labels | Tags |
| Assignee | Assigned To |

**Sprout Task Screen**

| Jira | Azure DevOps |
|---|---|
| Summary | Title |
| Description | Description |
| Reporter | Created By |
| Priority | Priority |
| Problem | Problem |
| Solution / Expected Results | Solution or Expected Result |
| Client | Client |
| Zoho Desk Ticket | Zoho Desk Ticket |
| Fix Versions | Fix Versions |
| Sprint | Iteration Path |
| Story Points | Story Points |
| Labels | Tags |
| Assignee | Assigned To |

---

### State Templates — Jira to Azure DevOps Status Mapping

**Sprout Development (Story, Bug)**

| Jira | Azure DevOps |
|---|---|
| To Do | To Do |
| In Progress | In Progress |
| Development Done | Development Done |
| For Code Review | For Code Review |
| For Integration | For Integration |
| For Testing | For Testing |
| For Demo | For Demo |
| For Regression | For Regression |
| Done | Done |

**Sprout Development - Task**

| Jira | Azure DevOps |
|---|---|
| To Do | To Do |
| In Progress | In Progress |
| Done | Done |
| Archived | Archived |

---

## 14. E-mail Templates

Templates for commonly-sent e-mails by Iteration Managers.

---

### FYI: PRODUCT_NAME Major / Minor Release Summary (SPRINT_NAME - TEAM_NAME)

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

### REMINDER: Release Schedule for DATE_RANGE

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

### FYI: Incident Report on TITLE_OF_THE_ISSUE

```
Hi Team,

See the attached file for the incident report created by [TEAM NAME] for the [SHORT DESCRIPTION OF THE ISSUE] encountered on [DATE].

Rest assured that the team is committed in implementing the corrective actions identified in the report to prevent this from happening again.

For any questions or concerns, please feel free to contact us.
Thank you.

<attach the Incident Report document>
```

---

### FYI: PRODUCT_NAME Sprint Scope (SPRINT_NAME - TEAM_NAME)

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

### Scope Change (Same thread of Sprint Scope)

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

### NEEDS APPROVAL/FYI: PRODUCT_NAME Minor Release Request (PRODUCT_TEAM_NAME)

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

### FYI: EVENT_TITLE Minutes Of The Meeting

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

### FYI: PRODUCT_NAME Patch Release on DATE_OF_THE_HOTFIX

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

### FYI: PRODUCT_NAME Release Notes (DATE_OF_DEPLOYMENT)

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

---

## 15. Jira Workflow Naming Conventions

This page provides details and information about the naming convention of Workflows in Jira.

### Background

Previously, projects under Product Engineering Department used standard/generic workflows shared across all products (HR, Payroll, Mobile, etc.). Currently, since teams follow a product-centric approach, each product has its own workflow.

### Naming Conventions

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

### Import Rules to Follow

1. **Avoid versioning or adding version in workflow names.**
   - Wrong: `Sprout QA Automation - Tasks - V2`
   - Correct: `Sprout QA Automation - Tasks`

2. **Do not duplicate a workflow by adding "Updated" or "Revised" at the end of the name.**
   - Wrong: `Sprout Development - Updated`
   - Correct: `Sprout Development`
   - Note: You may create a back-up copy temporarily. After one week, delete inactive back-up copies.

### Department Names Reference

| Short Name | Full Name |
|---|---|
| Development | Product Engineering department - Development |
| Product | Product Engineering - Product |
| QA | Product Engineering department - QA |
| Agile | Product Engineering department - Agile |
| Support | Support Team / CSM department |

---

## 16. Accessing Microsoft Teams for the First Time

### Context
This document guides team members on how to access Microsoft Teams and log in to their account.

### Steps

**If Microsoft Teams is pre-installed on your company laptop:**

1. Press the **Windows key** on your keyboard and search for "Microsoft Teams."
2. After clicking it, a modal may prompt you to update — click it.
3. You will be redirected to the Microsoft Page — click **Update** to download.
4. Once the download completes, open the downloaded file to install the update.

**If Microsoft Teams is NOT pre-installed:**

1. Download it from: https://www.microsoft.com/en-us/microsoft-teams/download-app
2. After completing the download, double-click the downloaded app to install.
3. If a modal prompts for Admin Rights, file a ticket to the IT Team: https://sprout-itsw.on.spiceworks.com/portal
4. Wait for the IT Team to remotely install Microsoft Teams on your laptop.

### Logging In

> **Account:** Use your Sprout email address (e.g., xxxxx@sprout.ph)
> **Password:** Use the default password of your account. Coordinate with your Iteration Manager or the IT team for the default password.

If the default password doesn't work:
- Search your email for the Microsoft Teams Invitation to access your account and change its password; **or**
- Approach the IT team to reset your account password.

After logging in, you will be redirected to Sprout Philippines Teams.
- If your account is not invited to any Teams or Channels, approach your Iteration Manager.

---

## 17. Document Templates

| Status | Document | Purpose | Essential Details | Classification | Owner | Consumer |
|---|---|---|---|---|---|---|
| For Review | **Sprint Workplan** | Align Sprint Backlog items for completion | Sprint Timeline, Sprint Backlog Items, Estimates and Schedule runner | Internal | Iteration Manager | Product Team |
| For Review | **RCA Document** | Identify root cause and corrective action for an incident | Incident details, correction activity, corrective action to prevent recurrence | Restricted | Iteration Manager | Product Engineering Division |
| For Review | **Sprint Retro L10 Sheet** | Document items for improvement during a retrospective meeting | What went well, Masterlist of Todos, Issues list, Meeting rating | Internal | Iteration Manager | Product Team |
| For Review | **Release Checklist** | Align necessary steps for a successful deployment | Preparation Items, Deployment checklist, Screenshot of evidences, Timeline of events, Issues encountered | Internal | Iteration Manager | Product Team |

---

## 18. Processes and Workflows

---

### 18.1 Defect Management Workflow

| Status | Definition | Assignee |
|---|---|---|
| **NEW** | Newly added defect in the sprint; no development in progress | Developer |
| **IN PROGRESS** | Currently under development | Developer |
| **RE-TEST** | Development done (include Root Cause Analysis); currently on QA confirmation | QA |
| **CLOSED** | Done in re-testing; defect is closed | — |
| **RE-OPEN** | Issue is still happening; waiting for development | Developer |
| **REJECT** | Defect is not related to the ticket (include RCA); on QA confirmation | QA |
| **BACKLOG** | Pending issue in production; existing in live; replicated in Production; leave comment for Product | Iteration Manager |
| **DEFERRED** | Priority defect but not scoped in current sprint; not existing in live; leave comment for Product | Iteration Manager |
| **CANCEL** | Defect is invalid (wrong expectation, wrong data); leave comment for explanation | — |
| **CANCELLED** | Not included in testing (issue in Insight Tool, Azure server); out of scope; leave comment | — |

**Other Ticket Types:**

| Type | Definition |
|---|---|
| **Backlog (Jira Sprint)** | Known issue in Production; no related parent ticket in current sprint; assigned to IM; leave comment for Product |
| **Filler Tasks** | Jira tickets not included in Sprint (for Investigation or Dev Tasks with code change) |
| **Feature** | Enhancement reported by CS, Product, Fintech; Product-initiative Jira ticket |
| **Bugs** | Support tickets reported by clients; expected result approved/confirmed by Product Team |
| **Technical Debt** | Enhancement or bug ticket reported by Head of Architect (optimization, logging of errors, database schema) |
| **Engineering Request** | Database support |

---

### 18.2 Defect Workflow V2

*Effective: Starting Sprint 3 of Q3 2021*

| Status | Definition | Assignee |
|---|---|---|
| **NEW** | Newly added defect in the sprint; no development in progress | Developer |
| **IN PROGRESS** | Currently under development | Developer |
| **RE-TEST** | Development done (include Root Cause Analysis); QA confirming if issue is fixed | QA |
| **CLOSED** | Done in re-testing; defect is closed | — |
| **RE-OPEN** | Issue is still happening; defect open, waiting for development | Developer |
| **REJECTED** | Defect not related to ticket (include RCA); QA confirming if issue is not related | QA |
| **BACKLOG** | Existing issue in production; deferred or deprioritized; needs confirmation from PM | Iteration Manager |
| **BLOCKED** | Issue has another blocker or obstacle before it can be started or completed; blocker Jira ticket required | — |
| **DUPLICATED** | Issue already has a record in Jira; second record marked as Duplicate and linked to original | — |
| **CANNOT REPRODUCED** | Issue cannot be replicated | — |

---

### 18.3 Severity and Priority

#### What is Severity?

Bug Severity is the degree of impact a bug or defect has on the software application under test. A higher effect on system functionality leads to a higher severity level.

| Severity | Definition |
|---|---|
| **Critical** | Blocks testing of the product/feature; no workaround. System crashes, hangs, or causes loss of data. |
| **Major** | Any major feature not meeting its requirements/use cases and behaving differently than expected |
| **Minor** | Major feature not meeting requirements but without major impact on the application |
| **Low** | Cosmetic defects (spelling mistakes, alignment issues, font casing); almost no functional impact |

> QA Engineer determines the severity level. **Mandatory field.**

#### What is Priority?

Priority is the order in which a defect should be fixed. Higher priority = sooner resolution needed.

| Priority | Definition |
|---|---|
| **P1** | This problem will block progress |
| **P2** | Serious problem that could block progress |
| **P3** | Has the potential to affect progress |
| **P4** | Minor problem or easily worked around |

> Product Manager assesses and decides on priority. Currently **not a mandatory field.**

---

### 18.4 Sprout Development Workflow

#### States

| State | Definition | Assignee |
|---|---|---|
| **To Do** | Cards not yet being developed; if in sprint, should be done | None |
| **In Progress** | Cards currently being developed | Developer |
| **For Code Review** | Cards ready for peer/code review | Developer doing code review |
| **For Integration** | Cards that passed code review and ready to be integrated in test environment | Development Leads assigned to deployments |
| **For Testing** | Cards ready and currently in testing | QA |
| **For Demo** | Cards ready to be presented to Product Owner/Managers for approval | Product Owner / Manager |
| **For Regression** | Cards ready for regression phase | QA |
| **Done** | Code Reviewed, QA Passed, and Product Approved | — |

#### Transitions

| Transition | Path | Definition | Required |
|---|---|---|---|
| **Start Coding** | To Do → In Progress | Developer started coding | Assignee: Developer; Comment: note that development started |
| **Created Pull Request** | In Progress → For Code Review | Development done; pull request created | Assignee: Developer doing code review; Comment: PR link |
| **Stop Development** | In Progress → To Do | Development stopped for any reason | Comment: reason why development is stopped |
| **Merged Pull Request** | For Code Review → For Integration | Code review passed; ready for integration | Assignee: Dev Lead for deployments; Comment: what needs to be integrated |
| **Commented on Pull Request** | For Code Review → To Do | PR has comments; needs to return to developer | Assignee: original developer; Comment: reason PR is rejected |
| **Release to Test Environment** | For Integration → For Testing | Code deployed in test environment for QA | Assignee: QA; Comment: instructions for testing |
| **Defect Found** | For Testing → To Do | Defects found during QA testing | Assignee: Developer; Comment: defect link |
| **QA Passed** | For Testing → For Demo | Card passed QA testing; ready for demo | Assignee: Product Owner; Comment: notable things to check in demo |
| **Comment by Product** | For Demo → For Testing | Product Owner noticed something needing checking | Assignee: QA; Comment: what is not aligned with product vision |
| **Product Approved** | For Demo → For Regression | Product approved the Engineering output | Comment: notable things to record |
| **Regression Complete** | For Regression → Done | Item passed regression phase | Comment: notable things to record |
| **Reopen** | Done → To Do | Issues found; need to reopen the ticket | Comment: reason for reopening |

---

### 18.5 Support - Engineering Workflow

#### Objective
Using Jira, provide visibility on the progress of support tasks between Support and Engineering teams.

#### Support Types

| Type | Description |
|---|---|
| **Investigation** | Support escalations that need Engineering team for investigation |
| **Task** | Support tasks that need help from Engineering |
| **Incident Report** | Requests for Incident Report from Engineering |

#### Reporting Workflow

1. Support files the ticket in the respective Jira Project
2. Support assigns the ticket to the Iteration Manager
3. The ticket follows the Jira support workflow

#### Jira Workflow for Support Tickets

| State | Definition | Assignee |
|---|---|---|
| **To Do** | Tickets not yet assigned to an Engineering team member | Iteration Manager |
| **In Progress** | Tickets currently being done by Engineering team | Engineering Team |
| **For Checking** | Tickets passed to Support team for checking | Support Team |
| **Done** | Tickets already confirmed finished | — |

#### Transitions

| Transition | Path | Definition | Required |
|---|---|---|---|
| **Assign to Engineering** | To Do → In Progress | IM assigned task to Engineering team member | Assignee: Engineering member; Comment: notes or instructions |
| **Engineering Task Done** | In Progress → For Checking | Engineering done; assign to Support for checking | Assignee: Support member; Comment: notes or instructions |
| **Return to Engineering** | For Checking → To Do | Support has inquiries about the ticket | Assignee: Engineering member; Comment: notes or instructions |
| **Verified by Support** | For Checking → Done | Support verifies the ticket is complete | Comment: any notes |

> **Screen Templates:** Investigation → Sprout Investigation Screen | Task & Incident Report → Sprout Task Screen

> **Note:** Every month, all "Done" tickets will be released as a basis for monthly reports.

---

### 18.6 P1 Incident Management Process

#### Overview

| Step | Activity |
|---|---|
| **Step 1** | Incident Logging |
| **Step 2** | Incident Assignment of Roles |
| **Step 3** | Incident Response (Initial Diagnosis → Escalation → Investigation → Resolution) |
| **Step 4** | Incident Closure (including Post-Incident Review / RCA) |

#### Step 1: Incident Logging

A P1 incident can be notified via:
1. Client-reported
2. Email Alerts

An incident is P1 if **any** of the following apply:
- Products are inaccessible for all / large number of clients and no workarounds can be provided
- It is a post-release issue affecting payroll computation with no workarounds
- Email alert is still open after 15 minutes AND more than 5 clients have already reported

If no Jira ticket exists, either Support or Product Engineering creates one in the respective bug support project.

#### Step 2: Incident Assignment of Roles

| Role | Responsibilities |
|---|---|
| **Incident Manager** | Main Point of Contact for internal stakeholders; coordinates updates; records events; creates and updates incident documentation; oversees incident handling process. *Recommended: Iteration Manager, Product Manager, or Team Coach* |
| **Technical Manager** | Directs technical team on investigation and resolution; decides technical approach; coordinates with Incident Manager on client-impacting decisions; reaches out to third parties if needed. *Recommended: Architects or Technical Leads* |
| **Initial Technical Team** | Executes investigation and resolution as instructed by Technical Manager; additional members may be added. *Recommended: Dev Leads or assigned Post-Release team* |

#### Step 3: Incident Response

| Phase | Description |
|---|---|
| **Initial Diagnosis** | Meeting initiated by Incident Manager with Technical Manager and Initial Technical Team; Technical Manager leads investigation to diagnose root cause and possible fix |
| **Incident Escalation** | If Initial Diagnosis doesn't yield a solution, relevant persons are brought in |
| **Investigation** | Continue investigation; minimize people involved to maintain regular work support and ample backup for post-resolution issues |
| **Resolution and Recovery** | Action Items formulated by Technical Manager and team; Incident Manager cascades results and action items to necessary stakeholders |

#### Step 4: Incident Closure

An **RCA (Root Cause Analysis)** will be created to further understand the incident and the corrective actions to prevent recurrence.

---

### 18.7 Agile Metrics for Operational Teams

**Objective:** A new set of Agile Metrics designed for Operational Teams (e.g., Call of Duty, Analytics Team, Technical Writers).

| Old Agile Metrics | New Agile Metrics |
|---|---|
| % Planned Development Done (Weekly) | % Planned Development Done (Weekly) |
| Added Tickets (Weekly) | No. of Post-Operational Issues |
| Dropped Planned Tickets (Weekly) | Additional Operational Tickets (Weekly) |
| Hotfix (Weekly) | Dropped Planned Tickets (Weekly) |
| Velocity (End of Sprint) | Velocity (End of Sprint) |
| Planned Sprint Completion (End of Sprint) | Planned Sprint Completion (End of Sprint) |
| Planned vs Unplanned (End of Sprint) | Planned vs Operational (End of Sprint) |
| Change of Release Sched (End of Sprint) | Actual Downtime for Every Operations (PROD) |
| Actual Downtime for Every Release (Sprint/Hotfix) | — |

#### Metric Definitions

| Metric | Definition |
|---|---|
| **% Planned Development Done (Weekly)** | Accumulative completed Story Points (CSP) / Total Committed Story Points (TCSP) × 100 for the sprint. CSP calculated as of last Sunday. |
| **No. of Post-Operational Issues** | Number of issues caused by an operation activity made in Production Environment |
| **Additional Operational Tickets (Weekly)** | Number of additional Operational Tickets from last week (last Monday to last Sunday) |
| **Dropped Planned Tickets (Weekly)** | Number of Planned (Sprint) Tickets dropped from last week (last Monday to last Sunday) |
| **Velocity (End of Sprint)** | Total Story Points (Planned + Operational) completed at end of sprint. Formula: SP(Planned) + SP(Ops) |
| **Planned Sprint Completion (End of Sprint)** | Total number of Planned Story Points completed at end of sprint |
| **Planned vs Operational (End of Sprint)** | Percentage of Planned Tickets Completion (PTC) / Operational Tickets Completion (OTC) × 100% |
| **Actual Downtime for Every Operations (PROD)** | Total minutes of downtime during an Operation, including all projects affected |

---

## 19. Release Operations

---

### 19.1 Release Operations Checklist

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

### 19.2 HR ART Release Process

1. Set Calendar for Build Master Pre-deployment items Meeting
2. Meeting for Release Checklist and Items in Release (10:30 AM meeting)
3. Use Defect Triage Time
4. Staging release with Build Masters
5. Staging testing
6. Production API/Mobile
7. Production Web
8. Create Release Checklist (copy the previous sprint release checklist)

---

### 19.3 Google Chat: Team Space Creation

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

### 19.4 Deployment and Release Terminologies

#### Deployment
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

#### Release
Making products or features available to users. Release management is more of a business responsibility than a technical one — scheduling decisions are tied to business strategies (e.g., batch releases to selected clients).

**Categories:**

| Category | Description | Classification |
|---|---|---|
| **End of Sprint Release** | Feature releases, functionality changes, non-critical bugfixes released every end of Sprint. Includes App Store release. | Follows Major format |
| **Maintenance Release** | Mid-Sprint releases, critical bugfixes or patches | Follows Minor format |
| **Feature Activation** | Enabling a feature to clients or groups of clients via batch releases (thru feature flag/firebase with DB script execution) | Does not follow Major/Minor — no version change |

> **Note:** Operational tasks (PlatformOps) are **not** considered as deployment or release.
