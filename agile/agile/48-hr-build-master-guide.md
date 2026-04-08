# HR Build Master Guide

## Roles of a Build Master

The Build Master (BM) is the main point person for every environment.

**Responsibilities:**
- Update the build version of the HR Application (`HRIS Single App\HRIS\Properties\AssemblyInfo.cs`)
- Release the latest branch to test sites — default hours are 1:00 PM and 7:00 PM
- Main contact person for any support needed
- Update database for all test sites
- Consolidate all scripts for all teams and create a pull request to the DBA repository
- Merge develop branch to master after successful release
- When you are the next BM, you are also the current Post Release BM
- Tap DevOps team for pipeline version update after RC creation (as next BM)
- Give updates in morning meetings

---

## Prerequisites

- Included in all P1 channels
- Access to all production App Insights
- Access to TEST, SANDBOX, and PROD VMs
- Personal DB access in TEST environment (multi-DB included)
- BM DB Update access for test environment

---

## References
- BuildMaster Guide (internal Confluence document)
