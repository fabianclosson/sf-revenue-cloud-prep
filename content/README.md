# Salesforce Certified Revenue Management Consultant (Rev-Con-201) — Study Content

Structured English study material and practice exams for the **Salesforce Certified Revenue Management Consultant** certification (formerly Revenue Cloud Consultant, exam code **Rev-Con-201**). The exam guide body refers to it as the "Agentforce Revenue Management Consultant Exam".

## Exam Facts (Official Summer '25 Exam Guide)

- **Official Title:** Salesforce Certified Revenue Management Consultant (formerly Revenue Cloud Consultant)
- **Exam Code:** Rev-Con-201
- **Release Alignment:** Summer '25
- **Questions:** 60 scored multiple-choice / multiple-select questions (+ up to 5 unscored)
- **Time Allotted:** 105 minutes
- **Passing Score:** 63% (38 / 60)
- **Registration Fee:** US$200 (retake US$100)
- **Prerequisites:** None (recommended: Platform Administrator, Agentforce Sales Consultant, Platform App Builder)

## Domain Weighting & Practice Exam Distribution

| Domain | Official Weight | Questions / Mock Exam | Total Across 4 Exams |
|---|---:|---:|---:|
| Platform Concepts | 18% | 11 | 44 |
| Implementation Readiness | 14% | 8 | 32 |
| Catalog Management | 16% | 10 | 40 |
| Configure, Price, Quote | 18% | 11 | 44 |
| Contracts and Orders | 11% | 6 | 24 |
| Asset Management | 16% | 10 | 40 |
| Invoice Management | 7% | 4 | 16 |
| **Total** | **100%** | **60** | **240** |

## Files

- `theory.md` — Complete English study guide covering all 7 exam domains, core data model objects and relationships, legacy Salesforce CPQ (SBQQ / blng) traps and differences, and a quick-reference cheat sheet.
- `exams.json` — 4 full-length original mock exams (240 questions total) formatted for interactive web apps. Each entry has:
  - `id` (string, e.g. `E1-Q01`)
  - `exam` (number, `1`–`4`)
  - `domain` (string, canonical domain name)
  - `stem` (string, scenario-based consultant question)
  - `options` (string[], 4–5 choices)
  - `correct` (number[], 0-based indices of correct option(s))
  - `multi` (number, count of answers to select: `1`, `2`, or `3`)
  - `explanation` (string, rationale for correct answers and why distractors are wrong)

## Sources

- [Salesforce Certified Revenue Management Consultant Exam Guide (Summer '25)](https://help.salesforce.com/s/articleView?id=005298978&language=en_US&type=1)
- [Trailhead: Prepare for Your Salesforce Revenue Management Consultant Exam](https://trailhead.salesforce.com/content/learn/trails/prepare-for-your-salesforce-revenue-cloud-consultant-exam)
- [Salesforce Revenue Management Developer Guide — Constraint Modeling Language (CML)](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/cml_what_is_constraint_modeling_language.htm)
- [Salesforce Revenue Management Developer Guide — BillingScheduleGroup](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-billingschedulegroup.html)
- [Salesforce Help — Revenue Cloud Billing: Understanding Billing Schedule Creation and Invoice Generation](https://help.salesforce.com/s/articleView?id=005239227&type=1)
- [Salesforce Help — Amend, Renew & Cancel Assets in Revenue Cloud for Migrated and Manually Created Assets](https://help.salesforce.com/s/articleView?id=004576665&language=en_US&type=1)
