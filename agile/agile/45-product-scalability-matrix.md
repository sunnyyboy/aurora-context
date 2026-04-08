# Product Scalability Matrix

Scalability specifications for each Sprout product/service.

## Sprout Payroll

| Name | Scalable | Vertical | Horizontal | Auto Scale |
| --- | --- | --- | --- | --- |
| Payroll Legacy Application | Yes | Yes | No | No |
| Public API | Yes | Yes | Yes | Yes |
| Internal API v1 | Yes | Yes | Yes | Yes |
| Internal API v2 | Yes | Yes | Yes | Yes |
| Internal API v2 - Palawan | Yes | Yes | Yes | Yes |
| PR .Net Core Functions | Yes | Yes | Yes | Yes |
| PR .Net Framework Functions | Yes | Yes | Yes | Yes |
| SMS Function | Yes | Yes | Yes | Yes |

---

## Sprout InstaWage

| Name | Scalable | Vertical | Horizontal | Auto Scale |
| --- | --- | --- | --- | --- |
| Advances API | Yes | Yes | Yes | Yes |
| Advance Creation Consumer | Yes | Yes | Yes | Yes |
| Advance Computation Consumer | Yes | Yes | Yes | Yes |

---

## Sprout InstaCash

| Name | Scalable | Vertical | Horizontal | Auto Scale |
| --- | --- | --- | --- | --- |
| InstaCash Clients | Yes | Yes | Yes | Yes |
| InstaCash API Gateway | Yes | Yes | Yes | Yes |
| Loan Request Processor | Yes | Yes | Yes | Yes |
| Loan Update Processor | Yes | Yes | Yes | Yes |
| Advance API | Yes | Yes | Yes | Yes |
| Netbank API | Yes | Yes | Yes | Yes |
| Qlo API | Yes | Yes | Yes | Yes |
| Payment Processor | Yes | Yes | Yes | Yes |

---

## Single Sign On (SSO)

| Name | Scalable | Vertical | Horizontal | Auto Scale |
| --- | --- | --- | --- | --- |
| app-sso-reverseproxy-production | Yes | Yes | Yes | Yes |
| app-sprout-idp-prd-instance1-10 | Yes | Yes | Yes | Yes |

---

## Ecosystem Dashboard

| Resource | Horizontal Scale | Vertical Scale |
| --- | --- | --- |
| eco-main-webapp-prod (frontend) | Yes | Yes (manual) |
| eco-payroll-report-prod (frontend) | Yes | Yes (manual) |
| AKS ecosystem-backend | Yes | Yes (manual) |
| linnia-sonarqube-cluster | Yes | Yes (manual) |
