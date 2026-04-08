## 31. Release and Deployment

### 31.1 Sprint Patch Versioning for Azure DevOps Releases

---

Goal: Automating tagging of Azure DevOps Builds and have a version naming control of Pipeline builds and releases base on semantic versioning rule.

New Version Name:  ver.1.0.0 == ver.A{Major].B[Minor].C[Patch]

Given a version number MAJOR.MINOR.PATCH, increment the:1.

2. MINOR version when you add functionality in a backward-compatible manner

PATCH version when you make backward-compatible bug fixes Additional labels for pre-release and build metadata are available as extensions to the MAJOR.MINOR.PATCH format.

A and B  = static variables that will be renamed manually for every Major and Minor fixes.
C = auto incremental digits for every revision made, value will reset once major and minor value changes.

SAMPLE OUTPUT:Build Name
ver. Major No. Minor No. Patch No.Automated Tagging Naming Convention
BuildName_BuildID_DateCreation
Automated Release naming Convention
release-$(rev:r)-$(Build.BuildNumber)# IMPLEMENTATION STEPS:
Auto-Tag Build Artifact Versions.
Steps
- Enable auto tag source in Task Tab-> Get Sources.

Include the following tag format:
$(Build.BuildNumber)_$(Build.Buildid)_$(date:yyyyMMdd)Naming Artifacts.
Steps
Add the following variables and their corresponding values:

Variables                Values
Major                   x - (will be assigned value manually)
Minor                   x - (will be assigned value manually)
Patch                   $[counter(format('{0}{1}', variables['Major'], variables['Minor']), 0)]
In the Options Tab include the following build format.
-ver.$(Major).$(Minor).$(Patch)
Naming of Releases
Steps
In release, go to the Options Tab and add the following name format
release-$(rev:r)-$(Build.BuildNumber)
Renaming Flowchart in HR
HR Branching
references: https://piotr.gg/dev-ops/add-tag-to-you-build-in-azure-devops.html
https://learn.microsoft.com/en-us/azure/devops/repos/git/git-tags?view=azure-devops&tabs=browser
Semantic Versioning 2.0.0 | Semantic Versioning (semver.org)https://softwareengineering.stackexchange.com/questions/3199/what-version-naming-convention-do-you-use


### 31.2 Developers Branching Process

---


### 31.3 Branching
We are following git flow (refer to the picture below for general understanding)
1. Always make sure that the develop branch is updated before creating a feature branch

2. Feature branch should follow the naming convention <year>_<sprint #>/<team>/<name>/<ticken and short description>

- Example : 2024_1/THETHING/JUSTIN/HR-9609_SearchWithEmpViewing.

1. Include in your commit message the ticket number and short description of what are your changes.

reference:
https://docs.google.com/document/d/1wXa2pJEPuMFIYCLAnVFGVbMiVGUNjmFtMfCiqZqZB9k/edit?usp=sharing


### 31.4 Release Management

---


### 31.5 Deployment vs Release

#### Deployment
Moving software from one controlled environment to another.
Deployment from Development to QA happens during Cycle 1 testing, QA to Staging deployment occurs during clean pass, and Staging to Production deployment occurs at the end of the Sprint.

##### Deployment Categories
- Major: Big updates that introduce substantial new features or functionality.

- Minor: Smaller updates focused on small enhancements, fixing bugs, errors, or other issues reported by users.

- Patch: The process of distributing and installing small updates (patches) to fix specific issues or vulnerabilities in software systems.

Each deployment will follow the version format as stated here.

#### Release
A collection of one or more changed services or service components deployed in the live environment as a result of one or more changes as defined in the ISO/IEC 20000.
Release management is more of a business responsibility than a technical responsibility due to the decisions on scheduling releases can be tied to business strategies.

##### Release Categories
- End of Sprint Release: feature releases, changes in functionality, non-critical bugfixes released every end of the Sprint.
Will follow the format for Major classification

Maintenance Release: classification for Mid-Sprint releases, critical bugfixes or patches.
- Will follow the format for Minor classification

Feature Activation: classification for enabling a certain feature to clients or group of clients thru batch releases.
- Will not follow Major or Minor since feature activation are done thru a feature flag/firebase with DB script execution.


### 31.6 Artifacts
- Release Checklist: Comprises all the tasks necessary before, during, and after production deployment.

- Release Notes: Documentation regarding the enhancements or bug fixes implemented in the latest deployment, outlining how these changes affect the client experience.

Following deployment, the mentioned artifacts are forwarded to their designated recipients via email by the Iteration Manager.

### 31.7 Development to Production
1. Once development is finished, modifications are deployed to the test environment for the initial rounds of testing (C1, C2).

2. After the initial rounds of testing in the test environment and resolution of all reported defects, the changes are deployed to the staging environment for clean pass testing (C3).

3. Upon completion of staging testing, the changes are prepared for promotion to the production environment, in accordance with the team's Definition of Done (DOD).

4. Release Notes and Release Checklist are prepared.
Release Checklist Meeting: An event where all team members, along with support from other teams, gather for a brief walkthrough of the deployment checklist to assess the team's readiness for the upcoming deployment.

5. Sprint Review: A meeting held at the end of an Agile sprint where the team showcases their completed work to stakeholders and gathers feedback.

6. Actual Production Deployment: The specific date and time scheduled for the planned production deployment.

The Iteration Manager will oversee and support the execution of deployment activities, ensuring they run smoothly.

### 31.8 Patch Deployment
1. When a critical P1 issue arises requiring a production change for resolution, the Iteration Manager takes responsibility for coordinating and informing all relevant individuals and teams about the necessary modifications.

2. The Iteration Manager is required to send an FYI email, notifying recipients of the upcoming production change, detailing the specific issue it resolves, and providing essential information such as the scheduled time for patch deployment and the expected duration of downtime.

3. For patch fixes involving code changes, aside from sending calendar invite of target deployment date and time, it is necessary to prepare release notes and a release checklist as well, which should be sent out via email after the deployment process.

4. Same with planned deployment, during patch, the Iteration Manager will supervise the execution of deployment tasks, ensuring thorough documentation of any encountered issues.


### 31.9 Deployment Considerations
When scheduling production deployments, it is essential to consider below items to prevent disruption to the client's payroll process, prevent conflicts between products, streamline issue isolation, and reduce the need for repeated client notifications.

#### Points To Consider (From CSM)

##### 1. Cannot Deploy in Production
- Important Payout dates of 10th, 15th, 25th, 30th

- As much as possible 3 days leading up to payout days

- On Fridays

- When too many consecutive unexpected downtimes

- 2 products in 1 day


##### 2. Deployment Exceptions
- Deployment on security vulnerabilities

- When a release affects/impacts the deployment of an important release (feature / bug fix)

- For client comms: if can be less than 90 mins

- Payroll can be down on 10 minutes, 15 minutes, 25 minutes and 30 minutes, but not HR (for payslip viewing).

- Other scenarios, discuss with the team if there are urgent releases.


##### 3. For Mid-day Deployments
- Can deploy as long as system is inaccessible (no need for client comms)

- If not urgent, can wait until night starting 9pm (client comms needed if not within maintenance window)


##### 4. When Client Comms Are Needed
- Downtime does not fall on maintenance window

- Mid-day urgent deployments

- Downtime is more than 5 mins (comms will be through Pendo)

- Release downtimes nearing payroll processing days for 5th and 20th, since this payout cadence is not covered with the priority payout days.


##### 5. No Need For Client Comms When
- Downtime falls under maintenance window

- No downtime (however, be weary about this since this has the risk of post deployment issues.


##### 6. Other Notes
- If clock in page is affected, 2-1.5 weeks for client comms

- Although there are not many client that have 5th & 20th payout dates, that something to watch for


#### Product Maintenance Dates
| Product | Maintenance Day | 
| --- | --- | 
| HR | Tuesday (API)Wednesday (Web) | 
| Payroll | Tuesday 11:00 PM | 
| Instacash | Tuesday 11:00 AM | 
| Instawage | Daily (Release on demand)
Depends upon coordinating with HR (Mobile) |
| Benchmark | No fixed maintenance day. As per Sprint end. | 
| Insight | No fixed maintenance day. As per Sprint end. | 
| Ecosystem | No fixed maintenance day. As per Sprint end. | 
| SAIL | Tuesday | 
| Platform Ops | Thursday 10:00 PM | 

### 31.10 Deployment Communication
1. All production deployments / activities must be reflected in the ENG-L5-SPRINT-<year>-SprintSchedule document and Production Activity Google Calendar.
1. All end of sprint or end of kanban cycle deployments must be planned ahead (ideally during PI Planning).

2. Patch deployments that requires approval MUST be coordinated initially within the Agile team especially between RTEs.

3. All patch deployment approval request to CSM will be coordinated by the RTEs  thru the Maintenance Blast google space to lessen the number of members coordinating and avoid confusion.


### 31.11 References
- Deployment and Release Terminologies

- Sprint Patch Versioning for Azure DevOps Releases


### 31.12 Release Checklist

---

Comprises all the tasks necessary before, during, and after production deployment.

#### Parts of a Release Checklist
- Deployment Details: This section of the checklist includes essential deployment details such as the deployment date, version number, developer and QA support, DevOps and DBA support, and post-deployment support information.

- Before Deployment Activities: This section of the checklist outlines the tasks that must be prepared for or completed prior to the actual deployment.

- During Deployment Activities: This section of the checklist enumerates all the essential activities to be carried out during the actual deployment.

- After Deployment Activities: This section of the checklist itemizes all essential post-deployment activities, including conducting necessary smoke testing scenarios to ensure that changes in the production environment do not encounter any issues.

- Timeline: To accurately track and document the duration of each deployment, it is important to record the timing of key activities, including the start and end of the deployment process.

- Issues List: Throughout deployment, it's crucial to document any encountered issues for easy review and retrospective analysis by the team.


#### Sample Template
Intended Recipients: Engineering Leads (Primary), Platform Ops and ART Distro (Secondary)
https://docs.google.com/spreadsheets/d/1rD_rgoK9wBfvVNfTDpWLuzwyFqD3LuM38_58wxNQZSw/edit#gid=1421474594


### 31.13 Release Notes

---

Documentation regarding the enhancements or bug fixes implemented in the latest deployment, outlining how these changes affect the client experience.

#### Parts of a Release Notes
- Version: Version number of deployed changes.

- Features/Enhancements: A list detailing the features or enhancements deployed, presenting both the before and after details of the enhancements.

- Bug Fixes: A list of deployed bug fixes that displays both the before and after details of the fixes.


#### Sample Template
Intended Recipients: Rockstars Distro
Subject Format: FYI: PRODUCT_NAME Release Notes (DATE_OF_DEPLOYMENT)
Hi Rockstars!
Please be informed that the Engineering Team has deployed in Sprout Payroll. See the list below:

#### Sprout Payroll:
Version: 1.57.1
Features / Enhancements:
| Name | Before Enhancement | After Enhancement | Other Information | 
| --- | --- | --- | --- | 
| Schedule 1 & Schedule 2 Alphalist TIN of Employees | Tax Identification Number (Item No. 8) in Alphalist 7.0 Schedules 1 and 2 displays "N/A" | The field now displays the TIN of the employees as cleared in BIR Alphalist 7.0 specifications. | SP-4388 | 
Bug fixes:
| Name | Issue | Fix | Other Information | 
| --- | --- | --- | --- | 
| Report figures discrepancies in Alphalist 7.0 Schedule 2 | Column 7F yields zero value, causing discrepancies in report figures. | Updated the mapping for column 7F to correct the issue | SPSB-803 | 

PREVIOUS RELEASE :
Please be advised that we're providing a previous version of Payroll prior to our release tonight.
| URL | payrolltest4.sprout.ph | 
| Version | 1.57.0 | 
| Hostfile | 23.97.52.207 | 
In order to access the site, please approach the IT team to set up the IP address in your local host file.
Thank you.
