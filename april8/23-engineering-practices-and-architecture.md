# Engineering Practices and Architecture

## Introduction to Software Practices

---

### Introduction to Sprout Engineering
Welcome to the Sprout Engineering guidebook. This document aims to provide a comprehensive overview of our engineering practices and methodologies, which include SAFe, Scrum, Kanban, and DevOps.

#### Overview
At Sprout Engineering, we strive for excellence in software development through the integration of various industry-leading frameworks:
1. SAFe (Scaled Agile Framework)
2. Scrum
3. Kanban
4. DevOps

### SAFe (Scaled Agile Framework)
**Definition:** SAFe is a knowledge base of proven, integrated principles and practices for Lean, Agile, and DevOps.

**Key Components:**
- Lean-Agile Principles: Fundamental principles that guide Lean and Agile transformations.
- Agile Release Trains (ARTs): Teams of teams that deliver value in increments.
- Program Increment (PI) Planning: Regular planning events that align teams and stakeholders.

**Benefits:**
- Aligns complex organizations towards common goals.
- Enhances collaboration and reduces silos.
- Facilitates continuous delivery and improvement.

### Scrum
**Definition:** Scrum is an Agile framework for developing, delivering, and sustaining complex products through iterative and incremental practices.

**Key Components:**
- Roles: Product Owner, Scrum Master, Development Team.
- Artifacts: Product Backlog, Sprint Backlog, Increment.
- Events: Sprint Planning, Daily Scrum, Sprint Review, Sprint Retrospective.

**Benefits:**
- Provides clear structure and roles.
- Encourages regular inspection and adaptation.
- Promotes a focus on delivering value incrementally.

### Kanban
**Definition:** Kanban is a visual workflow management method for defining, managing, and improving services that deliver knowledge work.

**Key Components:**
- Visual Workflow: Using boards and cards to represent tasks and their status.
- Work In Progress (WIP) Limits: Restricting the number of tasks in progress to prevent overload.
- Continuous Delivery: Releasing small, incremental changes regularly.

**Benefits:**
- Improves process visibility.
- Reduces bottlenecks and increases flow efficiency.
- Adapts easily to changing priorities.

### DevOps
**Definition:** DevOps is a set of practices that combines software development (Dev) and IT operations (Ops) aimed at shortening the development life cycle and providing continuous delivery with high software quality.

**Key Components:**
- Continuous Integration (CI): Regularly merging code changes into a central repository.
- Continuous Deployment (CD): Automating the release of code to production.
- Monitoring and Logging: Continuously tracking system performance and behavior.

**Benefits:**
- Enhances collaboration between development and operations.
- Increases deployment frequency and reliability.
- Improves recovery times and reduces failure rates.

### Integrated Approach
By integrating SAFe, Scrum, Kanban, and DevOps, we create a cohesive system that maximizes the strengths of each framework:
1. SAFe provides the overarching structure for scaling Agile practices across the organization.
2. Scrum teams operate within the SAFe framework to manage work in iterative sprints.
3. Kanban boards are used to visualize workflows and manage tasks, especially in operations and support teams.
4. DevOps practices ensure continuous integration, deployment, and monitoring, bridging the gap between development and operations.

**Conclusion:** Adopting and integrating SAFe, Scrum, Kanban, and DevOps frameworks enables Sprout Engineering to deliver high-quality software efficiently and effectively.

---

## The Sprout Ecosystem of Products Architecture

---

### Introduction to Sprout Engineering: Current System Architecture
This section provides an in-depth overview of our current system architecture, illustrating how various components and services interact within our ecosystem.

The diagram provides a comprehensive view of Sprout's system architecture as of 02/28/2020.

### Key Components and Their Interactions

#### 1. Payroll App
- Technology: ASP .Net Web Forms (Net Framework 4.5)
- Function: Processes payroll data, adjusts loan-related data, and communicates with the Payroll Service Bus.
- Database Interaction: Reads from and writes to the Payroll SQL database; pushes adjustments related to loans to the Payroll Service Bus.

#### 2. Payroll Service Bus
- Function: Handles messages related to payroll adjustments, facilitating communication between the Payroll App and other services.

#### 3. Payroll Web API
- Technology: .Net Core 2.0
- Function: Provides endpoints for accessing pay slips, bank details, and other payroll-related data.

#### 4. HR App
- Technology: ASP .Net Web Forms (Net Framework 4.5)
- Function: Manages HR-related functionalities, integrates with the Insight system, and handles employee sync operations.
- Database Interaction: Reads from and writes to the HR SQL database; communicates with the HR Replica for read-only operations needed by Insight.

#### 5. HR/Mobile Web API
- Technology: .Net Core 2.0
- Function: Provides endpoints for employee login/logout and retrieving employee data.
- Interaction: Used by the HR Mobile App for clock in/out functionalities.

#### 6. HR Mobile App
- Technology: Xamarin Forms
- Function: Mobile interface for HR functionalities like clocking in and out.

#### 7. Auth Web API
- Technology: .Net Core 2.2
- Function: Generates JWT tokens for accessing various APIs (HR, Loans, Payroll).

#### 8. Recruit App and API
- UI Technology: ReactJS SPA running on ASP .Net MVC (Net Framework 4.6)
- API Technology: .Net Core 1.0
- Function: Manages recruitment functionalities; provides endpoints for recruitment-related data.

#### 9. Loans UI and API
- UI Technology: ReactJS SPA
- API Technology: .Net Core 2.2
- Function: Manages loan eligibility, existing loans, and loan applications. Integrated within the HR dashboard.

#### 10. Insight
- Function: Generates attendance reports and other insights by integrating data from various sources.

#### 11. Admin Tool
- Technology: React SPA front end running on .Net Core 3.0 MVC
- Function: Administrative interface for managing various backend operations.

### Detailed Interactions and Data Flow

**Data Flow Directions:**
- HTTP (Solid Lines): Standard HTTP communication between services.
- Database Read/Write (Dashed Lines): Interactions where services read from or write to databases.
- Service Bus Push (Dotted Lines): Messages pushed to the service bus.
- Service Bus Subscribe (Dotted and Dashed Lines): Services subscribing to the service bus for specific messages.

**Conclusion:** This architecture overview illustrates how Sprout Engineering's various components work together to provide a robust and scalable system.

---

## Agile Workflow in Sprout Engineering

---

*(Refer to sprint and ceremony documentation for detailed workflow steps.)*

---

## Agile Manifesto

---

The Agile Manifesto is a foundational document for the Agile software development movement.

### Values
The Agile Manifesto emphasizes four core values:

1. **Individuals and Interactions** over Processes and Tools — Focus on the importance of people and their interactions, rather than relying too heavily on processes and tools.
2. **Working Software** over Comprehensive Documentation — Prioritize delivering functional software that provides value to the customer.
3. **Customer Collaboration** over Contract Negotiation — Foster a cooperative relationship with customers, engaging them throughout the development process to ensure the product meets their needs.
4. **Responding to Change** over Following a Plan — Embrace change and adapt to new information or shifting requirements, rather than rigidly adhering to a predefined plan.

### Principles
The Agile Manifesto is supported by twelve principles:

1. Customer Satisfaction through Early and Continuous Delivery of Valuable Software
2. Welcome Changing Requirements, Even Late in Development — Agile processes harness change for the customer's competitive advantage.
3. Deliver Working Software Frequently — preference for shorter timescales (weeks to months).
4. Business People and Developers Must Work Together Daily throughout the Project.
5. Build Projects around Motivated Individuals — Give them the environment and support they need, and trust them to get the job done.
6. Face-to-Face Conversation Is the Most Efficient and Effective Method of Conveying Information.
7. Working Software Is the Primary Measure of Progress.
8. Agile Processes Promote Sustainable Development — Teams should be able to maintain a constant pace indefinitely.
9. Continuous Attention to Technical Excellence and Good Design Enhances Agility.
10. Simplicity — the Art of Maximizing the Amount of Work Not Done — is Essential.
11. The Best Architectures, Requirements, and Designs Emerge from Self-Organizing Teams.
12. At Regular Intervals, the Team Reflects on How to Become More Effective, Then Tunes and Adjusts Its Behavior Accordingly.

**Conclusion:** The Agile Manifesto provides a philosophical foundation for agile methodologies, promoting values and principles that prioritize customer satisfaction, collaboration, flexibility, and continuous improvement.

---

## Scrum Team

---

In Scaled Agile, a Scrum Team operates within the broader context of an Agile Release Train (ART).

### Team Structure
A typical Scrum Team in Scaled Agile is composed of:
- **Product Owner (PO):** Responsible for defining stories and prioritizing the team backlog to streamline the execution of program priorities while maintaining the conceptual and technical integrity of the features or components.
- **Scrum Master:** Facilitates the Scrum process, helps the team remove impediments, ensures that Agile practices are followed, and supports continuous improvement.
- **Development Team Members:** A cross-functional group of professionals who work together to deliver increments of value.

### Key Roles and Responsibilities

**Product Owner (PO):**
- Prioritizes the team backlog.
- Defines user stories and acceptance criteria.
- Collaborates with other POs to manage dependencies.
- Represents the customer's interests.

**Scrum Master:**
- Facilitates Scrum ceremonies (Sprint Planning, Daily Stand-up, Sprint Review, and Sprint Retrospective).
- Coaches the team on Agile principles and practices.
- Helps remove impediments to the team's progress.
- Ensures team adherence to Agile processes and principles.

**Development Team:**
- Collaborates to deliver potentially shippable increments of product at the end of each Sprint.
- Participates in planning, estimation, and execution of work.
- Maintains high standards of technical excellence.

Scrum Teams in Scaled Agile operate similarly to traditional Scrum teams but are integrated into a larger structure to manage and deliver complex, large-scale projects.
