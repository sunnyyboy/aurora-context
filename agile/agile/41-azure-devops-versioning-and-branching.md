# Azure DevOps Versioning and Branching

## Sprint Patch Versioning for Azure DevOps Releases

**Goal:** Automate tagging of Azure DevOps Builds and enforce version naming control based on semantic versioning.

### Version Format

`ver.A[Major].B[Minor].C[Patch]`

- **A and B** — static variables renamed manually for every Major and Minor fix
- **C** — auto-incremental; resets when Major or Minor value changes

**Naming Conventions:**
- Build Name: `ver.{Major}.{Minor}.{Patch}`
- Automated Tag: `BuildName_BuildID_DateCreation`
- Automated Release: `release-$(rev:r)-$(Build.BuildNumber)`

### Implementation Steps

**1. Auto-Tag Build Artifact Versions**
- Enable auto tag source in Task Tab → Get Sources
- Tag format: `$(Build.BuildNumber)_$(Build.Buildid)_$(date:yyyyMMdd)`

**2. Naming Artifacts**
Add the following pipeline variables:

| Variable | Value |
| --- | --- |
| Major | x (assigned manually) |
| Minor | x (assigned manually) |
| Patch | `$[counter(format('{0}{1}', variables['Major'], variables['Minor']), 0)]` |

In the Options Tab, set build format: `-ver.$(Major).$(Minor).$(Patch)`

**3. Naming Releases**
In release Options Tab, add name format: `release-$(rev:r)-$(Build.BuildNumber)`

### References
- https://piotr.gg/dev-ops/add-tag-to-you-build-in-azure-devops.html
- https://learn.microsoft.com/en-us/azure/devops/repos/git/git-tags
- https://semver.org

---

## Developers Branching Process

### Branching Strategy (Git Flow)

1. Always ensure the **develop** branch is updated before creating a feature branch.
2. Feature branch naming convention: `<year>_<sprint#>/<team>/<name>/<ticket_and_short_description>`
   - Example: `2024_1/THETHING/JUSTIN/HR-9609_SearchWithEmpViewing`
3. Include ticket number and short description in every commit message.

### Reference
- https://docs.google.com/document/d/1wXa2pJEPuMFIYCLAnVFGVbMiVGUNjmFtMfCiqZqZB9k/edit?usp=sharing
