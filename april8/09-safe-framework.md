# SAFe Framework

## What is SAFe?

**SAFe (Scaled Agile Framework)** is a knowledge base of integrated, proven patterns for enterprise Lean-Agile development. It synchronizes alignment, collaboration, and delivery across a large number of teams.

---

## Scrum vs. SAFe Activities

| Scrum | SAFe Equivalent |
|-------|-----------------|
| Sprint (~2–3 weeks) | **Iteration** — same duration, different term |
| Sprint Planning (4 hrs / 2-week sprint) | **Iteration Planning** — team breaks stories into tasks |
| Daily Scrum (15 min) | **Daily Stand-Up** — same structure |
| Refinement (1–2 hrs) | **Backlog Refinement** — same structure |
| Sprint Review (1.5 hrs / 2-week sprint) | **Iteration Review** — shows working stories to PO and stakeholders |
| Sprint Retrospective (2 hrs / 2-week sprint) | **Iteration Retrospective** (1 hr or less) |
| — | **Program Increment (PI)** — 6–8 iterations / 3–4 months |
| — | **PI Planning** — 2-day event; everyone attends |
| — | **PO Sync** — 30–60 min |
| — | **Scrum of Scrums** — 30–60 min |

---

## SAFe Configurations

| Configuration | Description |
|---------------|-------------|
| **Essential** | Core SAFe for a single ART |
| **Large Solution** | Complex solutions requiring multiple ARTs |
| **Portfolio** | Managing a portfolio of ARTs |
| **Full** | Combines all levels |

---

## SAFe Core Values

- Built-In Quality
- Program Execution
- Alignment
- Transparency

---

## SAFe House of Lean

| Pillar | Description |
|--------|-------------|
| **Purpose** | Achieve shortest lead time with best quality and value; high morale, safety, and customer delight |
| **Respect for People and Culture** | People do all the work — don't overload them, don't make them wait, don't force wasteful work. Cultural change comes last. |
| **Flow** | Optimize continuous and sustainable throughput of value; avoid start-stop-start delays; build quality in |
| **Innovation** | Producers innovate; customers validate; provide time and space for creativity |

---

## SAFe Lean-Agile Principles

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

## The Agile Release Train (ART)

- A virtual organization of **5–12 teams (50–125+ individuals)** that plans, commits, and executes together
- **Program Increment (PI):** Fixed time-box, default 10 weeks
  - *At Sprout Solutions: 6 weeks — 4 sprints + 1 innovation sprint*
- Synchronized Iterations and PIs
- Aligned to a common mission via a single Program Backlog
- Operates under architectural and UX guidance

### ART Roles

**Primary:**

| Role | Responsibility |
|------|---------------|
| **Release Train Engineer (RTE)** | Servant leader who facilitates and guides the ART; acts like a Chief Scrum Master |
| **Product Management** | Main content authority; owns and prioritizes the Program Backlog |
| **System Architect/Engineer** | Technical responsibility for overall architectural and engineering design |

**Team-level:**

| Role | Responsibilities |
|------|-----------------|
| **Development Team** | Creates and refines user stories; defines/builds/tests/delivers stories; commits to Team PI Objectives and Iteration plans |
| **Product Owner** | Defines and accepts stories; works with Product Management; owns and manages Team Backlog |
| **Scrum Master** | Runs team meetings; coaches Agile mindset; removes impediments; attends Scrum of Scrums |
| **System Team** | Provides processes and tools to integrate and evaluate assets early and often |

---

## PI Planning

**Goal:** Gain alignment and commitment around a clear set of prioritized objectives.

### Day 1 Agenda

| Time | Activity |
|------|----------|
| 8:00–9:00 | Business Context |
| 9:00–10:30 | Product/Solution Vision |
| 10:30–11:30 | Architecture Vision & Development Practices |
| 11:30–1:00 | Planning context and lunch |
| 1:00–4:00 | Team Breakout (draft plans, identify risks) |
| 4:00–5:00 | Draft plan review |
| 5:00–6:00 | Management review & problem solving |

### Day 2 Agenda

| Time | Activity |
|------|----------|
| 8:00–9:00 | Planning adjustments |
| 9:00–11:00 | Team Breakout (final plans) |
| 11:00–1:00 | Final plan review & lunch |
| 1:00–2:00 | Program risks |
| 2:00–2:15 | PI confidence vote |
| 2:15+ | Plan rework if necessary |
| After commitment | Planning retrospective & moving forward |

### SMART Team PI Objectives
**S**pecific · **M**easurable · **A**chievable · **R**ealistic · **T**ime-bound

### ROAMing Risks

| Letter | Meaning |
|--------|---------|
| **R** | Resolved — no longer a concern |
| **O** | Owned — someone has taken responsibility |
| **A** | Accepted — nothing more can be done |
| **M** | Mitigated — team has a plan to adjust |

---

## Inspect & Adapt (End of PI)

Held at the end of each PI to evaluate the current state of the solution. Teams reflect and identify improvement backlog items.

**Participants:** Agile teams, RTE, System/Solution Architects, Product Management, Business Owners, stakeholders

| Event | Description |
|-------|-------------|
| **PI System Demo** | Presents all Features the ART developed during the PI |
| **Quantitative & Qualitative Measurement** | Teams review metrics, discuss data and trends |
| **Retrospective & Problem-Solving Workshop** | 30-minute retrospective + structured problem-solving |

### Problem-Solving Workshop Steps

1. **Agree on the Problem** — State What, Where, When, and Impact
2. **Root Cause Analysis** — Use Fishbone (Ishikawa) Diagram and "5 Whys"
3. **Identify Biggest Root Cause** — Team votes (dot voting)
4. **Restate the New Problem** — Clearly restate the selected root cause
5. **Brainstorm Solutions** — 15–30 min timebox; no criticism, no debate
6. **Create Improvement Backlog Items** — Vote on up to 3 solutions; write as improvement stories for the next PI Planning

---

## Iteration Execution

### Preparing the Backlog

- **Program Backlog** — Features with benefits and acceptance criteria
- **Team Backlog** — User Stories and Enabler Stories
  - Use **INVEST** for good user stories: **I**ndependent, **N**egotiable, **V**aluable, **E**stimable, **S**mall, **T**estable
  - 4 types of Enabler Stories: Infrastructure, Architecture, Exploration, Compliance

### Iteration Planning

| Element | Detail |
|---------|--------|
| **Purpose** | Define and commit to what will be built in the Iteration |
| **Process** | PO defines What; Team defines How Much (4 hrs max) |
| **Result** | Iteration Goals and team's committed backlog |
| **Reciprocal Commitment** | Team commits to value; Business commits to stable priorities |

### Built-In Quality Practices

- Continuous Integration (CI)
- Test-First / Test-Driven Development
- Refactoring
- Pair work
- Collective ownership

### DevOps — CALMR Approach

| Letter | Meaning |
|--------|---------|
| **C** | Culture — Shared responsibility for development, deployment, and operations |
| **A** | Automation — Automate the continuous delivery pipeline |
| **L** | Lean flow — Keep batch sizes small, limit WIP, provide extreme visibility |
| **M** | Measurement — Measure the flow through the pipeline |
| **R** | Recovery — Enable low-risk releases, fast recovery, fast reversion, fast fix-forward |

---

*Reference: https://scaledagileframework.com/inspect-and-adapt/*
