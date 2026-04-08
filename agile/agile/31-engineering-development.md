## 29. Engineering Development

### 29.1 For .Net Developers

---


### 29.2 Hosting Apps on Local IIS

---

INTRODUCTION:
Hosting your web app via local IIS gives you more options and freedom compared with IIS Express.
You can use any url you want. Thus allowing you to host different versions of the web app (from different git branches).
You don't have to run the app explicitly in Visual Studio.
You can access the website simultaneously over different browsers.
You can even let someone else (within the same LAN) access your site (just need to setup firewall and some permissions NOT included in this document).
Example: Dev A  is developing new WebAPI endpoints.
Dev B wants to test it in his UI. he can just point the WebAPI url to Dev A's PC.
This is closer to how the production environment works.
WARNING:
DO NOT USE PROD SERVER AS YOUR DB. I am using local database!
I. Prerequisites
1. Make sure you have Admin Role on your PC.

Note: Once you have successfully hosted the app in IIS, you will have run Visual Studio in Admin mode to load the project.
1. Make sure you have IIS 7 or up

1. Make sure you have the necessary windows features turned ON

1. Make sure your source code is inside a common or shared folder, ex.

II. Setup
1. App pools - create a new app pool.

2. Edit app pool (right click -> Advanced Settings).

1. Add new website

1. Enter site details.

1. Any name you want

2. Click select and choose the App pool you created

3. This should point to the folder of HR web Project (...\Sprout HR\src\HRIS Single App\HRIS), NOT the Solution.

4. Any Host name you want. Take note of this, we need it on the next step.

5. Update windows host file
Run notepad as Administrator

6. Open host file in "C:\Windows\System32\drivers\etc\hosts"

7. Enter Physical Path Credentials under advance settings of the website

1. Add the Host name you created for your website in the Add Website section and point it to 127.0.0.1 (localhost)
Example 127.0.0.1 http://justinlocal.hrtest.ph

1. HRIS app specific: Since HR will find the database to use based on the url, you need to modify the values in dbo.Client table to point to the correct database currently setup in your local.

Insert into client (ClientName,DatabaseName,DomainName,ConnectionTemplateId) values ('Justin HR Local', '<Database you want to use>', 'http://justinlocal.hrtest.ph ', 1)
1. Check app status: Usually the app pools will be started by default but there are weird scenarios where it stops so make sure it is started.

Applications column will show you how many apps are currently in the app pool.
III. Debugging
1. make sure you run your visual studio as administrator.

Note
For NON SSO development you should set the value of EnableSSO and httpCookies requireSSL to false in web.config file
That's it, now you can browse to your app as if it is a normal website...
For WebAPI, same concept, you can send requests to your API via Postman just take note of the URL.
ADDITIONAL: Enabling SSL on your app (https) (OPTIONAL)
1. Open IIS and click on the root (name of your PC, see screenshot encircled in red )

1. Double Click Server Certificates to open feature (see previous screenshot encircled in yellow).

2. Click Create Self Signed Certificate

1. Enter name and select Web Hosting for the store then click Ok.

1. On IIS, Right click on your website and click Edit bindings

1. Click Add, then input the details (see highlighted values).

Tips:
I am planning to run multiple copies of HR on my local.
I named this one master so I can easily identify that the site I am currently testing is the master branch.
If I will setup the development copy, I will then name the host as development.devsprout.ph

You will now have 2 bindings for the website, one each for http and https.

1. Add master.devsprout.ph to host file and point again to 127.0.0.1

127.0.0.1       master.devsprout.ph
1. HRIS app specific: Since HR will find the database to use based on the url, you need to modify the values in dbo.Client table to point to the correct database currently setup in your local.

Note: When you load the https url, you will get the certificate exception. Just click proceed.
Other References for IIS hosting and SSL:
https://weblogs.asp.net/scottgu/tip-trick-enabling-ssl-on-iis7-using-self-signed-certificates
https://blog.jayway.com/2014/10/27/configure-iis-to-use-your-self-signed-certificates-with-your-application/


### 29.3 C# coding standards

---

These are basic basic coding standards that are expected to be strictly followed by each developer.

#### Naming conventions
C#
- Capitalization
Class Names: ClassName

- Public Property/Methods: PublicProperty, PublicMethod

- Input Parameter: inputParameter

- Private variable: _privateVariable

- Local variables: localVariable (scope is within method, function only)

- Constants: CONSTANTNAME

Variable name should properly describe the data it is holding
- Bad
address

- tmpVar

- temp

Good
- userEmailAddress

- currentPaymentAmount

Readability over brevity
- Example:  activeEmployees instead of employees, approvedLeaves instead of leaves

- Interfaces should start with capital "I" ex. IEmployee

- Collections, name it as plural of the collection type.

Example:
var leaves = new List<Leave>();
var approvedLeaves = leaves.Where(l => l.Status == Status.Approved);

#### XML comments
- all public members in business, data access, controllers, helper classes should have XML comments

- at bare minimum it should have summary property for intellisense tooltip, REQUIRED

- use summary to give the brief description of the method

- use remarks to add further explanation and other helpful info.

- use param to explain what each parameter is for

- use returns to explain the result of the function or in the case of API, the response type

Sample:

#### Basic Comments
- Always remove unnecessary usings.

- For very complex codes, add basic comments to briefly explain the logic


#### Enums
- ALWAYS use enums to represent a set of numeric values that represent statuses, types, etc.

- This makes codes easier to read, more consistent and less prone to errors


#### Try catch block
- STOP WRITING EMPTY CATCH BLOCKS

- Unhandled exceptions are bad, but hiding/silencing/swallowing exceptions via empty catch blocks are unacceptable.

- Ideally you want to log it and throw the exception up the stack (send it back to the caller).


#### Avoid copy and paste
- It is a very bad practice to duplicate similar logic.

- If you see a piece of similar code appearing multiple times, that's a hint for you to refactor and move to a separate reusable class.

- If it's a piece of code that's shared between similar types classes or classes within the same name space, move it to a BaseClass.

- If it's a piece of code that can be used across different parts of the application move it to a helper class.

- If it's a helper method specific to a built in data type, move it to an extension class.


#### Basic 3-tier architecture

##### Presentation Layer (PL)
- This is where your aspx.cs, ascx.cs, html, cshtml, MVC controllers reside

- Their main purpose is to prepare the UI that will be rendered to the user and handle requests coming from client

- Their only source of data is the BL

- This layer should should NEVER
Create and manage SQL connections

- Create SQL queries

- Call DAL directly

Make this as thin as possible, ie should have least amount of code

##### Business Layer (BL)
- This is where most of the core logic should reside

- All the other miscellaneous operations should be done here ie.

- This layer should should NEVER
Create and manage SQL connections

- Create SQL queries

- Care about the PL


##### Data Access Layer (DAL)
- This is where you manage SQL connections and make database operations, that should be it.

- Please stop writing SQL queries in your aspx.cs and manager classes

- Stop using or writing new codes using Entity Framework and plain ADO .Net, we need to get rid of this asap.


#### Functions/Methods
- Please avoid writing very long functions/methods.

- The longer the code, the harder it is to maintain and test, thus increasing the chances of introducing new bugs.


#### SQL
- ALL table constraints should be properly named including default, foreign key, unique, etc...see sample
PK for primary key

- FK for foreign key

- DF for default

- UK for unique

- IX for indexes

ALTER TABLE [TimesheetRoster].[Roster] CHECK CONSTRAINT [FK_Roster_TimesheetObjectGroup]
GO
ALTER TABLE [TimesheetRoster].[Roster] ADD  CONSTRAINT [DF_Roster_IsCustom]  DEFAULT ((0)) FOR [IsCustom]
GO
CREATE NONCLUSTERED INDEX [IX_Authority] ON [dbo].[Authority]
- Tables should be singular and start with uppercase
Example: Employee, Login, Leave, Company

- If table is a combination of two entities, separate by underscore
Example: Employee_Login, Employee_Leave

Views - same as table naming convention
Triggers -  trgName
Index - IX_Name
User defined functions - udfName
Stored Procedure - object_verb_parameters
- sp to insert into Employee table - Employee_Insert

- sp to search Leave table by EmployeeId - Leave_Search_ByEmployeeId

Scripts should be re-runnable.


### 29.4 API coding standards

---

1. Use Nouns NOT Verbs

Example for endpoints that lists Employee records
GET single record
http://swa.hrhub.ph/employees/123
*where 123 is the employee's id
GET all records
http://swa.hrhub.ph/employees
DO NOT USE
http://swa.hrhub.ph/getEmployeeById/123
http://swa.hrhub.ph/createNewEmployee
1. Use plural nouns NOT singular for controller names for consistency.

Looking back at our example on item 1.
GET single record
http://swa.hrhub.ph/employees/123
So your controller's name should then be EmployeesController and NOT EmployeeController, LeavesController instead of LeaveController, etc...
1. Use Route and RoutePrefix attribute to control the Url for consistency.

Example:
These two GET actions will result in the same url    http://swa.hrhub.ph/employees
but we still need to use the one with the Route attribute
1. Use HTTP verbs properly

- GET should be used only to retrieve data

- POST to insert, create or add new data most of the time

- PUT to update existing data
For single update, since we are dealing with existing data, the id should be part of the url.

- For bulk, no need to add the id in url, add the array of objects in the request body

DELETE to delete existing data
- For single delete, since we are dealing with existing data, the id should be part of the url.

- For bulk, no need to add the id in url, add the array of ids in the request body.

Examples:
My requests will be:
GET all records
http://swa.hrhub.ph/employees/
GET single record
http://swa.hrhub.ph/employees/123
POST (with json data in body)
http://swa.hrhub.ph/employees/
PUT (with json data in body)
http://swa.hrhub.ph/employees/123
PUT - bulk (with json array data in body)
http://swa.hrhub.ph/employees
DELETE
http://swa.hrhub.ph/employees/123
DELETE-bulk (with array of integers in body)
http://swa.hrhub.ph/employees
1. Document, document, document, document.

This is a must. Usually when an api's documentation is generated automatically by any of the various tools available and it will get it from XML comments.
Example: Updated employees controller
1. Search endpoints

Aside from get single and get all, you will most likely need an endpoint to search by specific fields.
Steps:
- Create a SearchRequest class. This class will contain the fields you will use to filter the search results.

- Create a search endpoint, with search parameters coming from query string via FromQuery annotation.

So to search by different values
Search by dateHired
GET   http://swa.hrhub.ph/employees/search?dateHired=2017-11-01
Search by FamilyName and Status
GET   http://swa.hrhub.ph/employees/search?familyName=Zyrus&status=1
1. Validate every request.

Do not assume the inputs are valid even if it's coming from our UI.
- For put, check first if the id exists. Return HttpStatusCode.NotFound if not.

- For post, if create parameters are invalid return HttpStatusCode.BadRequest.

1. Parent and child resources.

This is for instances where a resource is directly bound to a parent resource.
Example:
Leave documents/attachment
So you will normally create a LeavesController and add the usual endpoints for get, post, put and delete.
GET all records
http://swa.hrhub.ph/leaves/
GET single record
http://swa.hrhub.ph/leaves/123
Now I want an endpoint that will handle documents related to the leave.
Since the leave document will always be bound to the leave record, a better approach is to use the parent/id/resource approach.
Where parent = leaves, id = leave id, resource = documents.
Steps
- Convert the LeavesController to a partial class.

- Create another file called Leaves.Documents.Controller and use it as a partial class of LeavesController class.

- Add your nested endpoint in the  Leaves.Documents.Controller


### 29.5 Sprout Solutions Database Standards

---

Why implement a coding standard?
- Consistency
Data formatting will be uniform across all database objects

Maintainability
- Database will be easier to maintain given that there is a standardized rules

Readability
- Data will be easy to read even to non-IT people

Efficiency
- Saves time in development

Naming Convention
- Use Pascal Case Convention

- Maintain all objects in Singular Form

- No spaces

- No use of underscore or other characters for field names

- Avoid usage of SQL Reserved Words

Table Structure
- Each table must have an Identifier named 'Id' (PK, Unsigned Big Integer Auto Increment) and should always be placed on the first column

- Foreign keys to be placed right after Id with format '<FullReferenceTableName>Id' (E.g.

- Then General Data which includes string variables, currencies, credits, hours, and so forth

- For string variables, data types NVARCHAR and NCHAR should be used across the database with limits in octal value (e.g.

- For decimal type, agreed precision is (19,6)

- Next are Boolean Data Types (Bit) after General Data followed by Dates and then the timestamps (Datetime)

- For Boolean fields, use prefixes such as 'is', 'for', or 'can'

- Default Timestamps for each table:
UpdatedAt â€“ with default GETDATE()

- CreatedAt â€“ with default GETDATE()

- DeletedAt

For look up tables, use a maximum of 3 columns â€“ one for the Id and 1-2 for descriptive columns and/or identifier
All required data on the system should not be nullable, and nullable if otherwise
Sample Employee Table
| COLUMN NAME | DATATYPE | 
| Id (PK) | BIGINT (Identity 1,1) | 
| CompanyID | BIGINT | 
| ReligionId (FK) | BIGINT | 
| MaritalStatusId (FK) | BIGINT | 
| FirstName | NVARCHAR(64) | 
| LastName | NVARCHAR(64) | 
| Allowance | DECIMAL(19,6) | 
| COLUMN NAME | DATATYPE | 
| IsAdmin | BIT | 
| CanLogin | BIT | 
| BirthDate | DATE | 
| VerifiedAt | DATETIME | 
| UpdatedAt | DATETIME | 
| CreatedAt | DATETIME | 
| DeletedAt | DATETIME | 
Indexes
- Naming Convention should start with the ff:
Normal Non-Clustered Indexes: IDX_<TableName>_<ColumnName>

- Unique Indexes: IDX_UNQ_<TableName>_<ColumnName>

- Composite Indexes: IDX_<TableName>_<Usage or Function>

- Note: It is not necessary to include an index when creating a new table.

Constraints
- Always use foreign key constraints for relational tables with check enforce policy, delete cascade may vary on the logic/purpose of the tables

- Naming Convention
Primary Key - PK_<TableName>_<ColumnName>

- Foreign Key - FK_<TableName>_<ColumnName>

- Check - CK_<TableName>_<ColumnName>

- Default - DF_<TableName>_<ColumnName>

Stored Procedure
- Naming Convention
USP_<Action><Module>

- Action verb describes the purpose of the stored procedure: could be GET, INSERT, UPDATE, DELETE, SEND, etc.

- E.g. SP_GetApprovalDetails

- When to use SP?
Reusability - when it can be shared to different modules in the codebase

- Efficient data retrieval

- With paginations

- Using more than 3 parameters and/or tables

- With temporary tables/CTE/Pivot

- Involves select and update statements

- Base on the level of complexity of the process/logics being required

- Levels of Complexity (1 being the Mean and 4 as the Max):
Level 1 - Logic (Involves 1 statement)

- Level 2 - Involved Reports (using 3 or more tables)

- Level 3 - Looping/Also involving update or delete statements

- Level 4 - Batch jobs with complex data retrieval

- For the formatting, always include details on top of every stored procedure.

/**
------------------------------------------------------------------------------------------------
Name: SP_SendEmailMonitoring
Developer: Jayster Guce
Purpose: Get status of jobs and send to mail for DBA daily monitoring
Date: 04/11/20
------------------------------------------------------------------------------------------------
Ticket Ref. Date Dev Revision
DE-987 04/14/20 Reyam Added Disk Space Monitoring
**/
- On the body of SPs, include test data parameters as this would make debugging in SSMS easier but make sure to put in comments

- Ensure to include side comments in the body (logic part) for quick identification

/** TEST DATA **/
--DECLARE
-- @EmployeeId INT = 245
-- ,@ManagerId INT = 44
/** TEST DATA **/
Function, View, and Trigger
- Use the same version comment stated in Stored Procedure

- Only use views when necessary or when the logic needs to

- Only use triggers as a last resort if there's no other way to fulfill the required business requirement

- Naming Convention
Function (Table Value) â€“ FN_TV_<UsageName>

- Function (Scalar Value) â€“ FN_SV_<UsageName>

- View â€“ VW_Get<Details>

- Trigger â€“ TRG_<Method>_<UsageName>

- Trigger Methods: After Insert, Update, Delete

SQL Best Practices
- Avoid excessive nesting of subqueries which creates a complex execution plan as this can be simplified using joins

- Opt to use TVP, Pivot, or CTEs instead of temporary tables

- Avoid the use of OR, IN, NOT IN clause - use EXISTS or NOT EXISTS instead

- Opt out calling FUNCTIONS on Indexed Column in WHERE clause

- Interchanging usage of UNION vs UNION ALL

- Do not overuse DISTINCT clause

- Avoid calling another SP inside an SP (only use when logic requires)

- Always use table aliases when your SQL statement involves more than one source

- Do not use column numbers in the ORDER BY clause and specify if ASC or DESC

- SELECT fields instead of using SELECT *


### 31.3 Branching

---


#### For HR Legacy
We are following git flow (refer to the picture below for general understanding)
1. Always make sure that the develop branch is updated before creating a feature branch

2. Feature branch should follow the naming convention <year>_<sprint #>/<team>/<name>/<ticken and short description>

Example : 2024_1/THETHING/JUSTIN/HR-9609_SearchWithEmpViewing.
1. Include in your commit message the ticket number and short description of what are your changes.


### 29.7 Roles

---

Build Master (BM) - Main point person to facilitate the qa, staging and production release
Some of their roles
- Release the latest branch to test sites. Default hours are 1:00 PM and 7 00 PM

- Main contact person if needed support for anything related to creation of a new site.

- Consolidated all scripts for all teams and create a pull request to the DBA repository.

- Merges develop branch to master after the successful release.

- Update HR to new version(HRIS Single App\HRIS\Properties\AssemblyInfo.cs)

- When you are the next BM you are also the current Post Release BM


### 29.8 Sprint Ceremonies

---

The QA's will send a test environment checklist which will be used by the developers as a guide for the incoming sprint test site setup.
As a dev you are expected to join specific meetings
1. Dev Daily Morning Briefing - Everyday 9:00 AM where the team will discuss the attendance, issues and announcements

2. Team Daily Standup Meeting - Time depends on the team setup but it is a 15 min call where you update on what you did yesterday, what you will do today and if you have any impediments.

3. Team Sprint Planning -   An event in scrum that starts the sprint.

4. Team Sprint Refinement - An event where in the team, discusses the requirements, complexity and estimation needed from the product backlog in preparation of the coming sprints.

5. Team Retrospective - The Sprint Retrospective is an opportunity for the team to inspect itself and create a plan for improvements to be enacted during the next sprint.


### 29.9 Sprint process

---

1. Development End to End

- MAKE SURE YOU ONLY MERGE TICKETS THAT ARE FOR RELEASE

- YOU CAN CREATE FOR REVIEW TICKET BY ADDING [FOR REVIEW]

1. Create a branch using the branching strategy discussed above

2. Create a pull request to merge your branch in develop branch

3. Fix all comments if any

4. Once Approved, Use squash merge when merging your branch  and press complete

5. Once Completed, you can tap the BM to deploy your code in the QA environment or wait for the designated time for it to be deployed

- If you have a sql script included in your code change that will be used across all sites, we have a dedicated google space where you can put your sql queries so other leads from other teams can run them.

For new script (Database script Repo)
1. Make sure that all scripts are re-runnable

Example
IF NOT EXISTS (SELECT 1 FROM featureflagkey WHERE FeatureFlagKeyId = 45 AND KeyName = 'BreakMonitoring')
BEGIN
INSERT INTO featureflagkey (FeatureFlagKeyId, KeyName)
VALUES (45, 'BreakMonitoring')
END
1. Create a ticket for script review

2. If approved.

2. Release Meeting for Staging and Production
*Sample of release checklist
*Ticket for sql script review should be created and done
Before the staging release there will be a Release Meeting led by the Iteration Managers to confirm and clarify all tickets that will be released and if the tickets have dependency and new web.config items for updating the secure files..
3. Staging Release to Production (HR Pipelines)
Staging release will be done using azure release pipelines and mostly done by IM and DevOps.
4. Post Release
Using the Staging to Release Pipeline you need to approve the SPR_UAT_WEB Stage.
A post release checklist will also be provided for you to follow.
Incase of CICD Failure please follow the Manual release production Documentation.


### 29.10 HR Vue Spa Debugging

---


#### Pre-req
1. Make sure you have installed the .Net Core runtime and hosting bundle. If not, get from here

2. HR legacy should be running properly already (domain is registered in DB, running in IIS in debug)

3. If you are using a custom domain, host files entries are present.

http://justinlocal.hrtest.ph  for Legacy
http://justinlocal-v2.hrtest.ph  for HR SPA
Host File
1. Domains and subdomains should match what's in your configuration file, both legacy and HR SPA app.

For my sample, these are my settings
Legacy
SPA

#### Setup HR SPA in IIS and Debug in Visual Studio
1. Publish HR SPA app in Debug mode

1. Set up in IIS

Create new Site by using the physical path as the path from step 1
For App Pool use No managed code for .NET CLR Version, all others default1.
In IIS to to site

2. Open Configuration Editor

c. Find aspNetCore section here
NOTE INCASE ERROR OCCURS INSTALL ASP.NET Core 5.0 Runtime (v5.0.17) - Windows Hosting Bundle Installer
d. Select environment variables and click on the three dots on the right
e. Click Add and enter the ff
Name: ASPNETCORE_ENVIRONMENT
Value: QualityAssurance ( or any environment you prefer)
f. After adding you can close the Collection Editor and Press apply to save changes
g. You can also add this codeblock in your web.config file in SPA to avoid adding environment variables everytime you publish a new build
h. Another option to persist environment variables.
1. Attach to process, make sure you run your visual studio as administrator.


#### Other References
See configurations section in HR Vue App presentation.
Powershell script for environmentVariable change <iis-site> with your iis site
Add-WebConfigurationProperty -pspath 'MACHINE/WEBROOT/APPHOST/<iis-site>' -filter "system.webServer/aspNetCore/environmentVariables" -name "." -value @{name='ASPNETCORE_ENVIRONMENT';value='QualityAssurance'}

### 29.11 PROD ISSUES

#### 09/21/2023 Custom Shared Cookie was not being generated
Issue: Custom Shared Cookie was not being generated. SPA pages were inaccessible for Sprout only
Cause: The following feature flag combinations were set
57 SSO = 1
15 Authentication Module = 1 (this is for OTP)
Earlier during the day, OTP was disabled but not through the feature flag, instead it was disabled through access level and left feature flag 15 to ON.
When SSO is on, the page that handles the authentication will not generate the Custom Shared Cookie if the feature flag 15 is true as it is expecting the user to be redirected to OneTimePassword page where after the user enters the OTP, it will then generate the cookie.
Fix: IF SSO flag is ON and we want to disable OTP for the client, we need to set Feature Flag 15 to 0
IF 57 EnableSSO TRUE
SET15Authentication Module FALSE


### 29.12 HR Application Dev Guide

---

HR Database

##### HRIS Master
Common database for all Client.
FeatureFlag table contains all client specific flags for HR.
- Contains ClientID, KeyId (references FeatureFlagKey table), KeyValue (1 for ON)

Each client has their own url, example Sprout will be sprout.hrhub.ph.
The legacy DB follows a database per tenant architecture.
Client Table from HRISMaster database
Sample from test database


#### HR Application (repo)
- .Net Framework 4.8

- ASP .Net web forms (with mvc/api controllers)

- Libraries : EF, Dapper, ADO .NET, AutoMapper, StructureMap, EPPlus

- Frontend Jquery, knockoutjs, bootstrap (v?)


##### HR Application Code Structure
- HRIS
Main web application project

- Main presentation layer of HR app

- Manager classes are the old business logic. Do not add new methods or classes here, all New business logic should be written in Sprout.Business.HR

- Classes in these projects are mostly static and does not implement dependency injection.

- This also contains all of the aspx.cs and asmx.cs.
Do not write any new web methods in asmx.cs (we're starting to get rid of this)

- Do not use any of the asmx.cs codes in your views or ajax requests (write a controller action instead)

- Do not write any new classes

- HRIS.Model
old dto's based from EF

- Do not write any new classes methods here

HRIS.Repository
- old repositories based on EF

- Do not write any new classes methods here

Sprout.Business.HR
- Business classes

- Should only utilize repositories from Sprout.DataAccess.HR

- Contains the Mapping Profile between Sprout.DataAccess.HR.Entities and Sprout.Core.HR.Entities.DataTransferObjects

- IDbContext is a facade that contains all the repositories available from Sprout.DataAccess.HR

Sprout.Core - Dto's, Enums, Helpers, custom Attributes, Annotations that can be shared among other projects.
Sprout.Core.HR - HR specific Dto's, Enums, Helpers, custom Attributes, Annotations
Sprout.DataAccess.HR
- Dapper Based repositories

- Projections are direct representations of HR database tables

- Entities are cleaned up models based from Projections

Sprout.Web.HR - MVC controllers for API endpoints and partial views
- Make sure all new controllers are annotated with SproutAuthorizeAttribute


##### 29.17 Dependency Injection
- Main dependency injection library being used is StructureMap.

- All new classes created in Sprout.Business.HR and Sprout.DataAccess.HR will be automatically registered as long as the naming convention is followed (case sensitive).

- Example: NewFeatureBusiness.cs will be automatically INewFeatureBusiness.cs

- NewFeatureBusiness.cs will NOT be mapped to InewFeatureBusiness.cs or INewFeaturebusiness.cs

- You can inject classes from Sprout.Business.HR into the old HRIS classes such as Manager or aspx.cs
For aspx.cs pages, make sure you inherit from SproutBasePage.cs

- For manager classes, make sure you inherit from LegacyManagerBase


##### Automapper
- We use Automapper to automatically map objects from Sprout.Business.HR and Sprout.DataAccess.HR and vice versa.

- For every new dto or entity classes you created, create a new entry in BusinessMappingProfile.cs

- Fields with same name (case insensitive) will be automatically mapped.


##### Session and Storage
- User and login data are stored in Sessions

- In Production, the session storage is implemented in a separate server using Redis Cache.

- Please take note of the following
Avoid storing new data in Session, if possible.

- If you are storing non-primitive data types (ie objects like Dto's , entities) in Session, make sure to mark it with Serializable data annotation.

- Since we are reading Session data from a different server in PROD, minimize the number of calls to Session.

- Do this

- Instead of this


##### Additional Notes
1. Do not create new stored procedures unless you absolutely need to.

2. Do not create complex queries in your sql statements (ie multiple joins, use of table variables or any database heavy logic).

3. Make sure all Nuget packages that you are using have the same version across all projects within HR

4. Do NOT add a reference to Sprout.DataAccess.HR to any other projects.

5. Never create an empty catch block, at least log the error.


##### Attendance Report

###### DTS Stored Procedure
AttendanceManager.ScheduleRelated.GetSchedulesWithNewHolidaysWithDateTagging
Replace EmployeeSchedule.GetEmployeeSchedule with
EmployeeScheduleMain.GetEmployeeScheduleMain

##### Multi DB Setup
Note: the screenshots below are from TEST environment

###### Architecture and Flow Diagram

###### 31.11 References
HRISMaster database
1. New feature flag for MultiDB in FeatureFlagKey table

1. New column ConnectionTemplateID in Client table

2. New table named ConnectionTemplate.

Other Changes
1. Azure KeyVault kv-connectionstring-test

Below is the mapping of ConnectionTemplate to KeyVault secret values
| ConnectionTemplateId | TemplateName | KeyVault Secret Value | 
| 1 | LegacyClientDbConnectionTemplate1 | Server=10.2.0.8,7777; | 
| 2 | PublicLegacyClientDbConnectionTemplate1 | Server=13.67.66.201,7777 | 
| 3 | PublicConnectionTemplate7780 | Server=13.67.66.201,7780 | 
| 4 | PrivateConnectionTemplate7780 | Server=10.2.0.8,7780; | 

###### Setup Guide
1. TURN ON  Multi DB feature flag

Turn on feature flag 51 for the said client

1. Connect HR Client to same database instance.

Set ConnectionTemplateId of client to 1
1. Connect HR client to a separate database instance.

Update ConnectionTemplateId of client to 4
*Make sure a copy of the database with same databasename in client table exist in the other database instance

###### HR Config File
Make sure the ff entries are present in the web.config file
<add key="baseAddress" value="http://func-services-connectionstring-test.azurewebsites.net " />
<add key="AzureFunctionAuthorizationCode" value="dd" />
<add key="AppKey" value="HRAppkey" />
<add key="UseMultiDbService" value="true" />

##### HR and Payroll
Dependencies between HR and Payroll
1. HR and Payroll currently both maintain Employee records.

2. Payroll retrieves attendance report from HR via SOAP request.

3. An Employee's payslip can be viewed from HR application.


##### Azure HR

#### HR in Local Dev Machine

###### Debug vs Release
Running in Debug mode will skip Azure Keyvault, instead all settings will be retrieved from Web.Config file in HRIS Proj.
Debug mode should only be used in your local Dev machine, in any other environment such as TEST, STAGING, UAT, PROD should be built in Release mode.
Debugging
- For NON SSO development you should set the value of EnableSSO and httpCookies requireSSL to false in web.config file

- If you are trying to execute a save that uses transaction scope example ( Add/Update Employee) you need to remove the transaction scope code for it to work in debugging mode


### 29.13 Java Onboarding

---

Apps and Tools
Accounts
Google Workspace
Setup 2 step verification.
https://support.google.com/accounts/answer/185839?hl=en&co=GENIE.Platform%253DAndroidInstallation (Windows):
- Browser (Chrome or Firefox)

1. Go to the Google Chrome website: https://www.google.com/chrome/

2. Click on the "Download Chrome" button.

3. The website will automatically detect your operating system and suggest the appropriate version of Chrome to download.

4. Read and accept the terms of service and click on the "Accept and Install" button.

5. The installer will download automatically.

6. Follow the prompts to complete the installation process.

7. Once the installation is complete, Chrome will automatically launch and you can start using it.

- Open JDK v11 and above

1. Go to the Oracle Java SE Downloads page: https://www.oracle.com/java/technologies/downloads/

2. Under "Java SE," click on "JDK Download."

3. On the next page, select the latest version of JDK and click on the "Download" button next to it.

4. Read and accept the license agreement.

5. Select the appropriate version of JDK for your operating system (e.g., Windows x64 for 64-bit Windows) and click on the download link.

6. Once the download is complete, run the installer.

7. Follow the prompts to complete the installation process.

8. Once the installation is complete, you may need to set the JAVA_HOME environment variable to point to the directory where Java is installed.

Note: Make sure to download the version of Java JDK that is appropriate for your system.
- PG Admin (GUI based) or PSQL CLI (terminal based)
PG Admin

1. Go to the PostgreSQL download page: https://www.postgresql.org/download/

2. Scroll down to the "Windows" section and click on the "Download the installer" button.

3. On the next page, select the appropriate version of PostgreSQL for your operating system (e.g., Windows x86-64 for 64-bit Windows) and click on the download link.

4. Once the download is complete, run the installer file.

5. Follow the prompts to complete the installation process.

6. During the installation, you will be prompted to select the components you want to install.

7. When prompted, enter a password for the PostgreSQL superuser (postgres).

8. Once the installation is complete, open the pgAdmin application.

9. In the pgAdmin login screen, enter the login credentials for the PostgreSQL server (the default username is "postgres" and the password is the one you entered during installation).

10. Once you have successfully logged in, you can start using PostgreSQL through the pgAdmin interface.

- PSQL

1. Go to the PostgreSQL download page: https://www.postgresql.org/download/

2. Scroll down to the "Windows" section and click on the "Download the installer" button.

3. On the next page, select the appropriate version of PostgreSQL for your operating system (e.g., Windows x86-64 for 64-bit Windows) and click on the download link.

4. Once the download is complete, run the installer file.

5. Follow the prompts to complete the installation process.

6. During the installation, you will be prompted to select the components you want to install.

7. When prompted, enter a password for the PostgreSQL superuser (postgres).

8. Once the installation is complete, open a Command Prompt or PowerShell window.

9. Add the PostgreSQL bin directory to your PATH environment variable by running the following command:

set PATH=%PATH%;C:\Program Files\PostgreSQL\<version>\bin
Replace <version> with the version number of PostgreSQL you installed (e.g., "14").
1. Close and reopen the Command Prompt or PowerShell window to ensure that the changes take effect.

2. To verify that psql is installed correctly, run the following command:

psql --version
This should display the version of psql that you just installed.
- Kubectl (Install and Set Up kubectl on Windows | Kubernetes)

- Azure Devops CLI

1. Install Python: The Azure DevOps CLI requires Python 2.7 or 3.6 or later to be installed on your system.

Make sure you select the appropriate version for your operating system.
1. Install the Azure CLI: The Azure DevOps CLI is a part of the Azure CLI tool.

2. Install the Azure DevOps CLI extension: Once you have the Azure CLI installed, you can install the Azure DevOps CLI extension by running the following command in the command-line interface:

az extension add --name azure-devops
This command will download and install the Azure DevOps CLI extension from the Azure CLI extension repository.
1. Verify the installation: To verify that the Azure DevOps CLI was installed correctly, you can run the following command in the command-line interface:

az devops --version
This command should output the version number of the Azure DevOps CLI that you just installed.
- SemVersioner

SemVersioner is a .NET tool that can be installed using the .NET command-line interface (CLI) dotnet.
1. Install the .NET Core SDK: If you don't already have .NET Core SDK installed, you can download and install it from the official Microsoft website: https://dotnet.microsoft.com/download .

2. Open a command-line interface: Open the Command Prompt or PowerShell on Windows, or the Terminal on macOS or Linux.

3. Install SemVersioner: Run the following command in the command-line interface:

dotnet tool install -g dotnet-semversioner
This command will download and install the latest version of SemVersioner from the NuGet package repository and make it available globally on your system.
1. Verify the installation: To verify that SemVersioner was installed correctly, you can run the following command in the command-line interface:

dotnet semversioner --version
This command should output the version number of SemVersioner that you just installed.
- IDE (intelliJ)

1. Go to the IntelliJ IDEA download page: https://www.jetbrains.com/idea/download/

2. Click on the "Download" button next to the edition of IntelliJ IDEA that you want to install (e.g., "Community" or "Ultimate").

3. Once the download is complete, run the installer file.

4. Follow the prompts to complete the installation process.

5. During the installation, you will be prompted to select the components you want to install.

6. When prompted, select the installation location for IntelliJ IDEA or accept the default location.

7. Once the installation is complete, launch IntelliJ IDEA.

8. If you are a new user, you will be prompted to customize your settings.

9. On the next screen, you will be prompted to select the color scheme for the IDE.

10. Finally, you will be prompted to select the keymap that you want to use.

- Docker

Walkthrough
- Product / Application

https://drive.google.com/drive/folders/19KSysHYAkYgcfnOwqXgNDwO5Z-BTGR26
- Technical Architecture

- Microservices

- Branching Strategy

Dev branch -> for Dev Environment
QA branch -> for QA Environment
Master branch -> for Prod Environment
Feature branch -> developers will create this branch when developer starts working on a feature, bug, or hotfix.
When the feature is ready to be deployed to the Dev environment, the developer will create a PR to the dev branch for code review.
When the feature is ready to be deployed to the QA environment, the developer will create a PR to the qa branch and complete/merge this after, code review is no longer needed.
- Pipelines

Accounts
- Add to Group Chats

- Azure DevOps - Request access with DevOps

Kubernetes
- Login

az login
- Go to a specific kubernetes cluster in the resource group

az aks get-credentials -g rg-spr-linnia-dev -n linnia-backend-cluster-dev
- List all pods

kubectl get po
- List all services

kubectl get svc
- List all deployment

kubectl get deploy
- Display Logs

kubectl logs -f <pod-name>
- Restart a microservice

kubectl rollout restart deploy <deployment-name>
GIT
- To clone a repo directly from the "dev" branch to your local "dev" branch

Ex. git clone -b dev https://dev.azure.com/sproutphil/Sprout%20-%20Linnia/_git/linnia-workflow-service
- To create a local branch

Ex. git checkout -b feature/my-branch
This will create a branch in your local machine, but will not reflect in the repo server until you push

- Our convention for branch names

For features  →  feature/{descriptive-name-of-the-feature-you-are-working-on}
For bugfixes → bugfix/{descriptive-name-of-the-bug-or-fix}
For hotfix → hotfix/{descriptive-name-of-hotfix}
Hotfix are fixes that needs to be deployed to production ASAP due to urgency of the bug fix, usually bugs that are breaking and/or bugs that concerns security
- To pull the latest updates from the "dev" branch to your current branch

Ex.  git pull origin dev
Ideally, we do this frequently, so that if someone pushed their changes to "dev", you would be able to get them before pushing your changes to dev
Also, please do this before pushing your change to "dev"
- To check your branches, and your current branch

Ex. git branch
The one with * is your current branch
- If you are ready to commit your changes, first add your files to "staging".

Ex.  git add <path/filename>    example, git add src/main/resources/application.properties
- To check if you have files that were already in the staging area

Ex. git status
- To commit your changes

Ex. git commit -m "descriptive comment of what you did"
- To push your branch to the server

Ex. git push origin  feature/{descriptive-name-of-the-feature-you-are-working-on}
Accounts
- Jira / Confluence - c/o Edwin

- SonarQube

Url: https://linnia-sonarqube.sprout.ph
- Azure Portal & Azure DevOps -> request Jira ticket at DevOps team

- Add User to Azure DevOps - c/o Tiff


### 29.14 Payroll Branching Strategy

---


### 29.15 Software Development Best Practices

---


#### Standards of API Definitions
- all paths must be:
kebab-case ("as-in-kebab-case")

- identifiers

versioning
- a clear version strategy must be in place
<major-version>/<subsystem>/<resource>

- inventory/v1/

- v1/automotive/tickets?q=blaise

URLs must be centered around resources - "products", "collections", "tickets"
- they must be plural

API Vocabulary must be maintained so that we have consistent words throughout the API

#### Use of HTTP Status Codes
The expressive usage of HTTP Status Codes is highly advised.
- 100 - operation in progress

- 200 - success
201 - Created

- 200 - OK

- 204 - No Content (for DELETE methods)

400 - error on the request
- 400 - generic error on the request

- 401 - Unauthenticated (user does not have authentication credentials)

- 403 - Unauthorized/Forbidden (user doesnt have permissions)

- 404 - Not Found

- 405 - Method not allowed (method is not available and we have no plan to implement it)

- 409 - Object cant be created because it conflicts with an already created object

- 422 - Params Error

500 - server error
- 500 - generic server error

- 501 - Not implemented (method not available but will be soon)


### 29.16 Dependency Inversion and Dependency Injection

---


#### What is dependency?
Object that a class has direct relationship with.

### 29.17 Dependency Injection
Dependency injection is a design pattern that states if a class uses an instance or object of another class, we are not responsible for creating that instance/object.

### 29.18 Dependency Inversion
Dependency inversion principle is one of the five SOLID principles in OOP.
- High-level modules should not depend on low-level modules. Both should depend on abstractions

- Abstractions should not depend on details. Details should depend on abstractions.

It is important to note that they work hand in hand as the goal is to separate creation from use, without dependency injection there is no dependency inversion.

##### Let's take a look at our TicketManager Class
If we break it down, we can improve three things using dependency injection
1. ticketdb = BaseAsyncMongoDatabase(self.client, 'tickets') is being instantiated in every function

Since we're using BaseAsyncMongoDatabase(self.client, 'tickets') many times, it's best to just accept this as an argument of the class
We should now also remove inheritance from BaseAsyncMongoDatabase
1. The get_ticket function is dependent on ChatHistoryController

Again, instead of creating the instance of ChatHistoryController inside the function, we should just pass it as an argument, and we should now use self.ticketdb.
Note: We could even further improve this function by applying the concept of single responsibility and take out the decryption of chat_history and move it to a different function.
1. The update_ticket depends on PlatformManager

Let's apply the same dependency injection pattern as well as using self.ticketdb intead
Lastly for delete_ticket we don't have to initialize BaseAsyncMongoDatabase.


### 29.19 Mongodb Database Practice

---


##### Data Modelling
- MongoDB's collections, by default, dont require their documents to have the same schema
docs in single collections dont have to have same fields or data type

- to change structure of doc, just update!

in practice, docs in a collection share a similar structure and can enforce document validation riles during collection and insertion

### 29.20 Document Structure

#### Embedded Data
- capture relationships

- denormalized data models - allow applications to retrieve and manipulate related data in single DB

- WHEN TO USE
"contains" relationship between entities

- "one-to-many" relationship between entities, the child docs always appear with in the context of the parent document

SPECS
- max size of 16MB (bson document)

- up to 100 levels of nesting

PROS
- fewer data queries and updates to complete common operations

- better performance for read ops

- ability to request and retrieve data in single operation

- update data in single atomic write operation


#### 31.11 References
- includes references from one document to another

- WHEN TO USE
represent many-to-many relationships

- model large hierarchial data sets

- embedding would result in duplication of data but won't provide sufficient read performance to outweigh implications of duplication


### 29.21 Factors

#### Atomicity
- write operation is atomic on the level of single document (even if multiple embedded documents are modified)

- write operation to many docs is atomic per doc, not for all docs in the operation

- EMBEDDED DATA MODEL - facilitates atomic operation

- MULTI DOCUMENT TRANSACTION - for situations that require atomicity of reads and writes to multiple documents
greater performance cost over single document writes


#### Sharding
- uses sharding to provide horizontal scaling

- allows users to partition a collection within a database to distribute the collection's document across number of mongodb instances ('shards')

- shard key - used to distribute


### 31.11 References
https://www.mongodb.com/docs/manual/core/data-model-design/


### 29.23 Branching Strategies

---


#### 1. Master Branch
- NO BRANCHING OUT FROM MASTER
only branch out when other branches our compromised

master branch is sacred
stable version of the code
production ready code

#### 2. Dev Branch
- qa ready code

- all feature branches and hotfix branches should branch out from dev branch

- at least one PR approver for PRs to Dev branch


#### 3. Feature Branch
- branches for developing new features

- branch name: feature-<feature-ticket>/sub-<subtask-ticket>
ex: feature-620 → feature-620/sub-625;

sub task branch must ALWAYS branch out from mother task branch
branch should be linked to notion ticket
before PR to dev, all sub branches should be merged to mother branch

#### 4. Hotfix Branch
- fix/<ticket-number> OR fix/<name-of-issue> - KISS (keep it short and simple) it

- feature branch rules are also applied to hotfix branch


#### 5. Release Branch
- name of branch release-<version-number> ex. release-1.0.0

- always branch out from dev

- process of creating release branches:
checkout from dev, follow naming convention

- git cherry-pick <hash of commit that should be merged to said release branch>
what does git-cherry-pick do?
it lets you merge a chosen commit and merge it into said branch

why is this useful?
- it lets us control the features and fixes that would be deployed to production and avoids instances where features that are untested would be deployed.

PR to Master
- if possible, all devs that are related to the features to be deployed should be the approvers of PRs to Master branch

should be done a day before production deployment
If merge conflicts arise, collaborate with person that branch conflicted with


### 29.24 Pull Requests Standards

---

- Always PR to Dev Branch

- All features and hotfix branch must be PRed before merging

- At least one approver


### 29.25 How to Setup and Deploy

---


### 29.26 Setting Up Services

### 29.27 1. Pre Reqs
Before you can start make sure you have the following set-up locally:
1. Docker

2. MongoDB

3. MongoDB Compass

4. Redis

5. Python

6. npm

7. node.js (for vue)


### 29.28 2. Clone Repository
Aiah-Ai
Backend Repositories are usually suffixed with fast-api
Frontend Repositories usually have web in their names

### 29.29 3. Get respective .env files
You can ask it from Epe or Blaise

### 29.30 4. Run the following commands
Initialize submodules (must be in root folder)
Docker
Contributing (push to github, run this first)

#### For FE repos

### 29.31 Deploying

### 29.32 1. Make a PR to Dev with proper reviewer

### 29.33 2. One PR is approved, merge it with dev

#### Common issues
Expired yung token, kulitin lang si Epe

### 29.34 Database
We usually use Postgresql for our Database
Installation Setup
1. Install postgresql using homebrew


### 29.35 Code Reviews

---

💡 This template documents how to review code. Helpful for new and remote employees to get and stay aligned.

### 29.36 Philosophy
Why do you perform code reviews? What are your guiding principles for these reviews?
You may want to mention other pages here. Like Engineering Guidelines.

### 29.37 Preparing Code for Review
Preparation sets your reviewers up for success.

##### Commit Messages
Make sure your commit messages are descriptive.

##### Github PR Descriptions
Your PR descriptions should be an extension of your commit messages.

### 29.38 Performing Code Reviews

##### How to Review
- Make two passes over the PR if it's substantial.
On the first pass, come to an understanding of the code change at a high level.

- On the second pass, pay more attention to semantic details.


### 29.39 Examples
You might suggest that this be a let instead of var.
