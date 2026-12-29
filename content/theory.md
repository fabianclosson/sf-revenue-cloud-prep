# Salesforce Certified Revenue Management Consultant (Rev-Con-201) — Study Guide

**Credential:** Salesforce Certified Revenue Management Consultant (formerly Revenue Cloud Consultant, exam code Rev-Con-201). The exam guide body refers to it as the "Agentforce Revenue Management Consultant Exam". Aligned to **Summer '25**.

**Written for:** an experienced Salesforce admin / RevOps architect (Admin, Advanced Admin, App Builder, Sales Cloud Consultant) with legacy Salesforce CPQ (`SBQQ`) and lead-to-cash experience. Platform basics are assumed and skipped.

**Exam format:** 60 scored questions (+ up to 5 unscored) · 105 minutes · 63% to pass (38/60) · scenario-based, single answer plus "Choose 2" / "Choose 3".

---

## How to use this guide

1. Read the **coverage checklist** below to see where each official objective is covered.
2. In each domain, skim **You already know**, study **What's new for you**, then drill **Exam traps** and **Key decisions**.
3. Finish with the **comparison table** and **golden rules**, then take the mock exams in `exams.json`.
4. Naming used here: "Revenue Cloud" = Revenue Cloud / Revenue Lifecycle Management **on core** (the product the exam tests). "Legacy CPQ" = the `SBQQ` managed package; "legacy Billing" = the `blng` managed package.

---

## Community exam tips

Paraphrased from public community posts, practitioner blogs and one candidate video. No exam questions are reproduced. "Sources" counts are independent authors or posts that make the same point. Bracketed numbers refer to the source list at the end of this section.

### Topics heavily tested
- **CML and Revenue Cloud APIs showed up as specific questions.** One candidate who passed said the exam was harder than expected and called out CML and APIs [6]. An experienced Revenue Cloud trainer who failed the first attempt named API-level understanding as a weak spot [5]. A partner architect who sat the exam says API questions test the *role* of each API, not payloads or field names [1]. (APIs: 3 sources. CML: 2 sources.)
- **Contract management was a gray area** even for someone with about a year of hands-on Revenue Cloud work and a decade of CPQ and Billing consulting [5]. Study the contract lifecycle, not only clause libraries and document generation. See Domain 5.
- **Questions span the whole lifecycle:** quoting, ordering, asset management, contracts (CLM), DRO and invoicing [6]. Do not skip Invoice Management just because it is 7%; a short review can secure straightforward questions about when billing starts and how it connects to orders [1].
- **Default flows and settings locations.** Scenarios that ask what happens automatically often point to an out-of-the-box flow. Wrong answers are often a real feature placed in the wrong setup area, so know whether a control lives in Revenue Settings, Product Discovery settings or Pricing settings [1].

### Surprises
- **Harder than expected**, including for people who already work in the product [5][6][7]. One candidate failed on launch day despite deep hands-on experience [5].
- **The exam tests applied understanding ("muscle memory"), not short-term memorization** [5].
- **Answer-choice format is not confirmed by the community.** One candidate said questions have only three choices [5]. A Reddit thread asked whether every question has three choices or four with some "select all that apply", and no reply was retrieved [8]. The official guide says multiple-choice and does not state the number of options. The mock exams here use four options and include "Choose 2" / "Choose 3" items, which matches the multiple-correct format described by a practice-exam vendor [9].

### Time management
- Official timing is 105 minutes for 60 scored questions plus up to 5 unscored ones, about 1.5 minutes per question. No community source described running out of time.
- **Budget time before the exam starts.** One candidate waited about 45 minutes for the online proctor, and a popup offered to reschedule [5].
- **Prepare the machine.** Close background apps and notifications, and turn off OS features that can cover the proctor window (a Mac reactions feature interrupted that candidate near the end) [5].
- Retake waits get longer after more than one failure, so treat the first attempt as the one that counts [5].

### Resources, ranked by how often the community points to them
1. **Official exam guide and the "Prepare for Your Salesforce Revenue Management Consultant" trail**, plus the hands-on Trailhead modules (catalog, pricing, configurator, assets, orchestration, billing) [2][10][11][13].
2. **A hands-on Revenue Cloud org**, used alongside the modules rather than after them [2][3][4][5][14][16].
3. **Revenue Management Developer Guide**, especially business API roles and the deployment sequence for configuration data [2].
4. **Practitioner write-ups from people who sat the exam**, such as Lane Four's seven observations [1][2].
5. **Timed practice exams in the official format** (scenario-based, some multiple-correct), used to find weak domains [9][12].
- Avoid dumps. They test recall of leaked items, not the applied understanding the exam is built around [5].
- Search every product name: Revenue Lifecycle Management (RLM), Revenue Cloud Advanced (RCA), Agentforce Revenue Management (ARM) and Revenue Cloud [2].

### Hands-on practice
- **Get an org early.** Options: the free Revenue Cloud Developer Org from the Trailhead "Get Started with Revenue Cloud" page; a scratch org whose definition enables `CoreCpq`; a company sandbox; a partner demo org; the org linked from each Trailhead hands-on module [2][3][14].
- After signing up, confirm the org really has Revenue Cloud: look for the **Revenue Lifecycle Management** app and the **Revenue Cloud Operations Console**, or look for Revenue Cloud objects in Object Manager [14].
- **Developer Edition orgs unused for 45 days are deleted.** Log in at least monthly and keep notes or source of the practice build [3].
- Trailhead modules use special Developer Edition orgs. Use the org each module links to; an org set up for one badge may not work for another [2].
- **Practice in layers:** catalog, then pricing (context definitions, pricing procedures, decision tables), then the configurator and CML, then quotes, orders, assets and billing [2].
- **CML needs clicking, not only reading.** It is the steepest new skill for CPQ people, and functional consultants still need to know what it does and where it fits [4].
- **Context Service and Business Rules Engine have their own learning curve.** A walkthrough of the exam guide calls them out as important technologies to learn deliberately, not as ordinary admin setup [13].
- One trainer argues that Trailhead modules teach features in isolation, while the exam rewards seeing how catalog, pricing, quotes, orders, assets and billing connect in one implementation [16]. Treat this as a course seller's view, but it matches the "learn in layers, then run the lifecycle end to end" advice above.
- Also learn how configuration is deployed between orgs, because much of Revenue Cloud is configuration data that moves in a set order [2].

### Traps
- **Treating Revenue Cloud as CPQ with a new name.** Commercial ideas (bundles, discounts, approvals, quote-to-cash) transfer; architecture, defaults and rule engines do not. Ask whether a behavior comes from a legacy CPQ pattern or from the core design [1][2][4].
- **Porting CPQ rules as-is.** CPQ patterns copied directly tend to produce weak designs, and enabling the Constraint Rules Engine changes which configuration rules run [4]. See Domain 4.
- **Choosing a plausible feature in the wrong setup page** [1].
- **Ignoring who the user is.** The same solution can fit a sales rep and not an operations, finance or admin user [1].
- **Answering as a configurator instead of a consultant.** Scenarios also test discovery, phased rollout, risk and designing for scale [1].
- **Older articles quote a 62% pass mark.** The current official guide says 63%. A February 2026 video walkthrough of the exam guide still says 62% [13].
- **Do not study the old Accredited Professional exam.** The earlier partner credential named Revenue Cloud Consultant Accredited Professional covered legacy CPQ and Billing, not Revenue Cloud on core. It was later renamed CPQ and Billing Consultant Accredited Professional, and the new consultant certification is not an upgrade of it [15][17]. Practice material sold under the Accredited Professional name is the wrong exam.
- **The exam is offered in English only**, at least as announced at launch [17].

### Sources
1. Lane Four, "7 Things to Know If You're Preparing for the Salesforce Revenue Management Consultant Certification" (28 Jan 2026): https://lanefour.com/revenue-ops/7-things-to-know-if-youre-preparing-for-the-salesforce-revenue-cloud-consultant-certification/
2. Prodly, "How to Learn Revenue Cloud: A Resource List (2026)": https://www.prodly.co/blog/how-to-learn-revenue-cloud-a-resource-list-2026/
3. The Cloud Update (Jean-Michel Tremblay), "How to Get a Revenue Cloud Org to Practice In": https://thecloudupdate.co/revenue-cloud-practice-org/
4. Veloce, "CPQ to Revenue Cloud career transition": https://www.veloceapps.com/insights/cpq-to-revenue-cloud-career-transition
5. Anand Ramakrishna / Go2Mentor, "Key Lessons from My RCA Certification Experience" (YouTube transcript): https://www.youtube.com/watch?v=FCUfkBpa2fg
6. Jean-Michel Tremblay, LinkedIn post on completing the Revenue Cloud Consultant certification (snippet): https://www.linkedin.com/posts/jmmtremblay_just-completed-the-new-revenue-cloud-consultant-activity-7378956428914606081-MjSW
7. Felipe Echanique Torres, LinkedIn post on earning the certification (snippet): https://www.linkedin.com/posts/fechanique_salesforce-revenuecloud-certified-activity-7379137304227028992-lZ3O
8. Reddit r/salesforce, "Revenue Cloud Certification Exam Format?": https://www.reddit.com/r/salesforce/comments/1r79av1/revenue_cloud_certification_exam_format
9. K2 University, Revenue Management Consultant practice exams: https://k2university.com/salesforce/training/revenue-cloud-consultant-certification-practice-exams/
10. Trailblazer Community, "Revenue Cloud Training": https://trailhead.salesforce.com/trailblazer-community/feed/0D5KX00000mlibJ0AQ
11. Irfan Pathan, "Get Ready for the Salesforce Certified Revenue Cloud Consultant Exam!" (LinkedIn article): https://www.linkedin.com/pulse/get-ready-salesforce-certified-revenue-cloud-exam-irfan-pathan-8hcmf
12. Network Bulls, "How to Prepare for Salesforce Revenue Cloud Consultant Exam?": https://www.networkbulls.com/ask/how-to-prepare-for-salesforce-revenue-cloud-consultant-exam
13. Inspirate Solution, "Salesforce Revenue cloud consultant certification - Exam guide" (YouTube transcript, 21 Feb 2026): https://www.youtube.com/watch?v=W94lEYp4T70
14. Inspirate Solution, "Register an org - Salesforce revenue cloud certification" (YouTube transcript, 1 Mar 2026): https://www.youtube.com/watch?v=_3zRDJfcez8
15. Reddit r/salesforce, "Revenue Cloud Accredited Profesional Certification" (comment that the AP exam covers legacy CPQ and Billing, not RCA): https://www.reddit.com/r/salesforce/comments/1mdnhdw/revenue_cloud_accredited_profesional_certification
16. The Cloud Update, Revenue Cloud training course page: https://thecloudupdate.co/revenue-cloud-training/
17. Nobuyuki Watanabe, note.com, "Revenue Cloud Consultant certification launched - English only" (23 Sep 2025): https://note.com/nobuyukiwatanabe/n/n856cb40c7f73
18. Salesforce Help, current exam guide (Summer '25 alignment, 63%): https://help.salesforce.com/s/articleView?id=005298978&language=en_US&type=1
19. Stratus Carta, "Revenue Cloud - Winter '26 (258) Release Notes Highlights": https://www.stratuscarta.com/post/revenue-cloud-winter-26-release-notes-highlights
20. Veloce, "Salesforce Spring '26 Release: What Revenue Cloud Teams Should Know": https://www.veloceapps.com/insights/spring-26-revenue-cloud-features-overview
21. Trailhead, "Maintain Your Revenue Management Consultant Certification" (Summer '26): https://trailhead.salesforce.com/content/learn/modules/revenue-management-consultant-certification-maintenance-summer-26/maintain-your-revenue-management-consultant-certification

### Exam guide: what changed since launch
Compared with the launch-era outline reproduced in September 2025 [11], the current guide [18] keeps the same seven domains, the same weights (18 / 14 / 16 / 18 / 11 / 16 / 7), 60 scored questions, 105 minutes and Summer '25 alignment. The changes are naming: the credential is now Revenue Management Consultant, the guide body says "Agentforce Revenue Management", "cross-cloud project execution" became "cross-product project execution", and the recommended Sales Cloud Consultant certification is now listed as Agentforce Sales Consultant. The passing score in launch articles was 62%; the current guide says 63%. No objective was added or removed.

### Newer than Summer '25
The exam questions align to **Summer '25**. Features released later **may not be on the exam**. Learn them for projects, but do not prefer a newer feature over the Summer '25 behavior when a question describes the earlier design.

- **Winter '26:** guided setup with Salesforce Go; a Product Catalog Management cache; constraint models reachable from product records and conversion of BRE rules to CML; splitting one quote into multiple orders; importing quote lines from CSV; CPI-based price adjustments and renewal uplifts; Delta Pricing, which reprices only changed lines; ramp deals for groups; asset transfer between accounts, orchestrated by DRO [19].
- **Spring '26:** Promotions became generally available (separate add-on licensing); an admin setting can make Instant Pricing active by default for new quoting sessions; Advanced Approvals allows more conditions per step; billing frequency can differ from pricing frequency [20].
- **Summer '26 maintenance badge:** constraints for quote groups and ramp segments; loading product defaults into constraints; cloning quotes and orders with related records; product variations; a guided flow for multi-year ramp schedules; early renewal of ramped assets; elevated data access for pricing so users without field-level security cannot see fields the pricing engine uses [21].

---

## Coverage checklist (official exam guide → section)

| # | Domain (weight) | Official objective | Where covered | Depth after this revision |
|---|---|---|---|---|
| 1.1 | Platform Concepts (18%) | Configure foundational Salesforce features: flows, Lightning page components, permission set licenses, permission sets | D1 · Flows behind buttons, Lightning components, PSLs and permission sets by name | Was thin (no names) → filled |
| 1.2 | Platform Concepts | Identify and describe Context Service, Omnistudio, BRE, APIs | D1 · Context Service, BRE, Omnistudio, APIs | Covered → extended (mappings, Procedure Plans) |
| 1.3 | Platform Concepts | Design context-aware dashboards and KPIs with native reporting | D1 · Reporting and KPIs | Was thin → filled |
| 1.4 | Platform Concepts | Describe core fields, objects, and relationships | D1 · Core data model map (+ object tables in D3, D6, D7) | Scattered → consolidated map added |
| 2.1 | Implementation Readiness (14%) | Plan readiness: licenses, permission sets, prerequisite feature toggles | D2 · Licenses, permission sets, toggles and setup order | Was thin → filled with named settings |
| 2.2 | Implementation Readiness | Assign roles and responsibilities for cross-product execution | D2 · Stakeholders | Covered (kept short) |
| 2.3 | Implementation Readiness | Develop scope of work and project plan | D2 · SOW and plan | Covered (generic PM trimmed) |
| 2.4 | Implementation Readiness | Drive build, test, deployment, and adoption | D2 · Build, deploy, test, adopt | Covered → deployment specifics added |
| 3.1 | Catalog Management (16%) | Explain Catalog Management core concepts and capabilities | D3 · Data model, selling models, attributes, bundles | Covered |
| 3.2 | Catalog Management | Implement with out-of-the-box Catalog Management | D3 · Qualification, index, bundle decisions | Covered → index and component-only products added |
| 4.1 | Configure, Price, Quote (18%) | Use Product Configurator to customize components/attributes and validate | D4 · Configurator and rules engines | Covered |
| 4.2 | Configure, Price, Quote | Configure and apply pricing procedures to business cases | D4 · Pricing procedures, elements, recipes, procedure plans | Covered → element list, contract pricing, procedure selection added |
| 4.3 | Configure, Price, Quote | Configure and generate an accurate pricing quote, including Agentforce | D4 · Transaction Line Editor, groups, ramps, approvals, Agentforce, usage | Covered → approvals naming corrected, usage added |
| 5.1 | Contracts and Orders (11%) | Configure Salesforce Contracts | D5 · Salesforce Contracts | Covered → contract types/configs added |
| 5.2 | Contracts and Orders | Configure Order Management | D5 · Orders and DRO | Covered → exact step types, decomposition scope added |
| 6.1 | Asset Management (16%) | Explain Asset Management core concepts and capabilities | D6 · ALM data model | Covered |
| 6.2 | Asset Management | Implement with out-of-the-box Asset Management | D6 · ARC, migration, renewal uplift | Covered → renewal uplift added |
| 7.1 | Invoice Management (7%) | Explain Invoice Management core concepts and capabilities | D7 · Billing objects and flow | Covered |
| 7.2 | Invoice Management | Implement with out-of-the-box Invoice Management | D7 · Invoice runs, credits, payments | Covered → scheduler and payment details added |

**Audit result:** every objective had at least a mention, but these were missing or thin and are now filled: named PSLs/permission sets; named setup toggles and the flows behind buttons; Order Settings prerequisites; a consolidated object map; reporting/KPI guidance; product index rebuilds; component-only products and quantity scaling; the full pricing element list (including Volume vs Tier discount); how a pricing procedure is selected (default, Sales Transaction Type, Procedure Plan); contract pricing; Revenue Cloud approvals; usage-based selling; contract types; DRO step types; renewal price uplift; Billing Batch Scheduler details.

---

## Domain 1: Platform Concepts (18%)

### You already know
Flows, Lightning App Builder, permission sets / permission set licenses, reports, report types, dashboards, object relationships.

### What's new for you

**Three layers must all be right** when a Revenue Cloud feature "doesn't show": the org **license** exists, the user has the **permission set license + permission set**, and the org **setting/toggle** is on.

**Permission set licenses (PSLs) seen in setup guides:** Revenue Cloud User (quotes, orders, assets) · Product Catalog Management Administrator · Product Discovery User · Product Configuration User · Salesforce Pricing Design Time · Salesforce Pricing Run Time · Billing.

**Permission sets by name (standard, clone to customize):**

| Area | Permission sets |
|---|---|
| Catalog / discovery | Product Catalog Management Designer, Product Discovery User |
| Pricing / rules | Salesforce Pricing Admin, Salesforce Pricing Design Time User, Rule Engine Designer |
| Context | Context Service Admin, Context Service Runtime |
| Quoting / ordering | Product Configurator, Price and Tax Calculation for Quoting, Create Orders from Quotes, Assetize Order |
| Fulfillment | DRO Admin User, Fulfillment Designer |
| Billing | Billing Admin, Billing Operations User, Tax Admin |
| Documents | Omnistudio Admin, Omnistudio User |

Design-time = people who build; run-time = people who use. Some permission sets only appear after the related setting is enabled.

**Flows behind buttons.** Revenue Cloud buttons launch flows, and Revenue Settings stores which flow each button runs:
- Creating Orders from Quotes → `revenue_adv_q2o__CreateOrdersFromQuote`
- Managing Assets (Amend, Renew, Cancel) → `runtime_revenue_arcflows__arcFlow`
- Creating Contracts from Quotes → `rev_contracts__CreateCntrFromQuote`

A button that "does nothing" while permissions are fine → check the flow configured in Revenue Settings and that it is active. Product Discovery ships a **Discover Products** flow and a **ProductGuidedSelectionIntegration** OmniScript.

**Lightning components to recognize:** Browse Catalogs, Transaction Line Editor (quotes and orders), Product Configurator, Managed Asset Viewer, DRO Fulfillment Workspace / plan view.

**Context Service.** An in-memory, hierarchical data layer (nodes → attributes → **context tags**) between engines and sObjects.
- Predefined definitions include **SalesTransactionContext** (quotes/orders, pricing) and **ProductDiscoveryContext** (browse, search, qualification). Treat predefined definitions as templates: **extend** them, add attributes/tags, map fields, then **activate** and select the extended definition.
- **Context mappings** bind nodes/attributes to objects and fields. Standard mapping names you will see: `QuoteEntitiesMapping`, `OrderEntitiesMapping`. Mappings cover reading into context and saving back (persistence).
- Custom field not reaching pricing, or blank after save → check the extended definition is active and selected, the tag used by the procedure matches, and both read and save mappings exist.

**Business Rules Engine (BRE).** Expression Sets, **Decision Tables** (cached lookups over sObject records) and Decision Matrices. Pricing Procedures and Qualification Procedures are BRE constructs. **Refresh / sync** Decision Tables after data changes (Salesforce Pricing Setup → Sync Pricing Data) or lookups return stale or empty results.

**Omnistudio.** OmniScripts, Data Mappers, Integration Procedures; used by Document Generation and guided product selection.

**APIs (API-first).** Community reports say exam questions ask which API does the job, not request payloads. Know the role of each business API:

| Component | Business API role (Revenue Management Developer Guide) |
|---|---|
| Product Catalog Management | Serve catalog definitions to users or applications |
| Product Discovery | Composite APIs that search products and discover catalogs, categories and products, applying qualification |
| Salesforce Pricing | Unified pricing across product lines; invocable actions call the pricing Connect API with pricing, context and price-waterfall details |
| Product Configurator | Retrieve and update a product configuration, run configuration rules, return violations and bundle pricing; usable from any front end. Configurator APIs are **stateless**: they do not recall earlier user actions unless state is saved and reloaded |
| Transaction Management | **Place, clone, or supplement** a sales transaction; initiate amendment, renewal or cancellation of assets. Invocable actions create and activate an order from a quote, and start amend / renew / cancel |
| Usage Management | Details of a usage-based product on an asset, order product or quote line |
| Rate Management | Rate plan details and the persisted rating waterfall |
| Billing | Credit application, billing schedules and invoices; invocable actions and built-in Apex classes expose the same capabilities |

Place Sales Transaction API creates or updates a quote or order with lines, attributes and groups in one call, with pricing. Prefer transaction-level calls over per-line loops so bundle, volume and derived pricing see the whole transaction.

**Core data model map**

| Stage | Objects and links |
|---|---|
| Catalog | `ProductCatalog` → `ProductCategory` ← `ProductCategoryProduct` → `Product2`; `Product2.Based On` → `ProductClassification` → attributes; `ProductSellingModel` ↔ `ProductSellingModelOption` ↔ `Product2` |
| Bundles | Parent `Product2` → `ProductComponentGroup` → `ProductRelatedComponent` → child `Product2`; `ProductRelationshipType` |
| Price | `PricebookEntry` = `Product2` + `Pricebook2` + currency + `ProductSellingModel`; `PriceAdjustmentSchedule` → `PriceAdjustmentTier`; `ContractItemPrice` (master-detail to `Contract`) |
| Transaction | `Quote` → `QuoteLineItem`, `QuoteLineGroup`; `Order` → `OrderItem`; `SalesTransactionType` → pricing procedure |
| Fulfillment | `OrderItem` → decomposition → fulfillment order lines → `FulfillmentStep` in a Fulfillment Plan |
| Assets | `Asset` → `AssetStatePeriod`, `AssetAction` → `AssetActionSource` → `OrderItem`; `AssetContractRelationship` → `Contract` |
| Billing | `OrderItem` → `BillingSchedule` → `BillingScheduleGroup`; `BillingPolicy` → `BillingTreatment` → `BillingTreatmentItem`; `Invoice` → `InvoiceLine`; `CreditMemo`, `Payment`; `BillingBatchScheduler` → `InvoiceBatchRun` |

**Reporting and KPIs.** Use native reports, custom report types and dashboards on core objects:
- Recurring revenue and point-in-time quantity: `AssetStatePeriod`; current values: `Asset.CurrentQuantity`, `Asset.CurrentMrr`.
- Expansion / contraction / churn: `AssetAction` by category with `MrrChange`, `QuantityChange`.
- Quote cycle time and discounting: `Quote`, `QuoteLineItem`.
- Fulfillment performance and jeopardy: DRO fulfillment plans and steps.
- Billing: `BillingSchedule` (`BilledAmount`, period amounts), `Invoice` status and balances, credit memos and payments.
- "Context-aware" = report on the lifecycle state and transaction context (asset state at a date, amendment vs renewal), not on static records only. Revenue Management Intelligence apps exist but the objective names **native** reporting tools.

### Exam traps
- Twin Fields do not exist on core. Custom fields move through extended context definitions and mappings.
- A predefined context definition is extended, not edited.
- Decision Table not refreshed = old or missing prices, even though the records exist.
- Missing button: license → permission set (with its PSL) → setting, in that order. If others can see it, start with the user's permission sets.
- Legacy `SBQQ__` / `blng__` objects in an answer are distractors.

### Key decisions
| Need | Choose |
|---|---|
| Custom field used by pricing or qualification | Extend context definition + mapping + tag |
| Large lookup of Salesforce records in rules | Decision Table (refresh after loads) |
| Small static lookup grid | Decision Matrix |
| Guided multi-step UI without code | Screen Flow with invocable actions, or OmniScript |
| Headless quote/order creation | Place Sales Transaction API |
| Carry a field from quote line to order product | Context mapping between Quote and Order mappings |

---

## Domain 2: Implementation Readiness (14%)

### You already know
Project phases, RACI, SOW, sandbox strategy, UAT, change control, adoption basics. Only Revenue Cloud specifics are below.

### What's new for you

**Setup order and toggles (from setup guides):**
1. Check licenses in Company Information (Permission Set Licenses list).
2. Assign yourself the admin permission sets.
3. **Revenue Settings → Enable Revenue Cloud Features** (main switch; setup guides state it cannot be turned off again, so confirm before enabling in a real org).
4. Revenue Settings: set the flows for Creating Orders from Quotes, Managing Assets, Creating Contracts from Quotes.
5. **Order Settings:** Enable Negative Quantity, Enable Zero Quantity, Enable Enhanced Commerce Orders (marked required for Revenue Cloud; negative/zero quantities are how amendments and cancellations are represented).
6. Revenue Settings: **Instant Pricing**, **Configure Products at Runtime**.
7. Salesforce Pricing Setup: default pricing procedure, pricing recipes, **Sync Pricing Data**.
8. **Billing Settings:** enable Billing (no package to install) and the setting that creates billing schedules from a flow when an order is activated; set default billing rules.
9. Procedure Plan Definitions only if needed (Revenue Settings → Procedure Plan Orchestration for Pricing).

**Where discovery settings live.** Product Discovery has its own settings (`ProductDiscoverySettings`), separate from Revenue Settings and Salesforce Pricing Setup. They control guided product selection, the flow used to browse and add products (the standard **Discover Products** flow unless a custom flow is named), the default catalog, the browse context definition, and whether **pricing** and **qualification** are enabled for discovery, including which pricing procedure and qualification procedure discovery uses. If Browse Catalog shows no prices, or shows products that qualification should hide, check Product Discovery settings before changing the pricing procedure itself.

Billing in Revenue Cloud is built in (license + permission sets + setting). Legacy Salesforce Billing is a managed package; do not install it.

**Stakeholders specific to Product-to-Cash:** Product Management (catalog, classifications, selling models), Pricing / Deal Desk (procedures, discounts, approvals), Sales Ops (quote experience), Legal (contract types, clauses, templates), Fulfillment / IT (DRO decomposition, integrations), Finance (legal entities, billing policies, tax, ERP).

**SOW / plan specifics:** scope SKU rationalization, legacy asset migration (state periods, action sources, contract relationships), ERP/tax integrations, and data migration separately. Phase by lifecycle stage rather than big bang.

**Build and deployment specifics:**
- Two pipelines: **metadata** (context definitions, expression sets / pricing procedures, flows, permission sets, page layouts) and **configuration data** (products, classifications, selling models, price book entries, adjustment tiers, decomposition rules, billing policies). Configuration data needs a data tool and external IDs; change sets do not carry it.
- The Revenue Management developer guide publishes a **metadata deployment reference** with a deployment sequence per module (PCM, Pricing, Configurator, Transaction Management, DRO, Usage Management, Billing, Contracts).
- **Post-deployment / post-refresh runbook:** toggles on, extended context definitions and procedures active, Decision Tables refreshed/synced, product index rebuilt, PSLs and permission sets assigned.
- Test end-to-end per persona: new sale → order → asset → amend / renew / cancel → billing schedule → invoice → credit memo, plus migrated assets.

### Exam traps
- Assigning a permission set without its PSL fails.
- Deployed pricing data is invisible until Decision Tables are synced.
- New products missing from search when the index is used → rebuild the index.
- Create Order does nothing → flow mapping in Revenue Settings.

### Key decisions
| Situation | Action |
|---|---|
| Feature missing for one user only | Permission set / PSL |
| Feature missing for everyone | License or org setting |
| Need amendment/cancellation lines | Negative and zero quantity enabled in Order Settings |
| Moving catalog and pricing between orgs | Metadata deployment + data migration with external IDs |

---

## Domain 3: Catalog Management (16%)

### You already know
`Product2`, price books, price book entries, product families, bundles conceptually.

### What's new for you

**Catalog structure:** `ProductCatalog` → `ProductCategory` (nested) ← `ProductCategoryProduct` → `Product2`. A product can sit in several categories. A product in no category is not on a "shelf" in Browse Catalogs.

**Products:** `Product2` has **Product Type** (None = simple, Bundle = package) and **Configure During Sale** (Allowed lets the rep open the configurator). **Sell only with other products** (`IsSoldOnlyWithOtherProds`) makes a product component-only; such a product cannot be placed in a category.

**Selling models:** `ProductSellingModel` types **One-Time**, **Term-Defined**, **Evergreen**, with pricing term and term unit. `ProductSellingModelOption` links models to one `Product2`, so one SKU can be sold monthly, annually, evergreen or one-time. Each product + selling model (+ currency, price book) needs its own `PricebookEntry`.

**Attributes:** `AttributeDefinition` (Text, Number, Picklist via `AttributePicklist` / values, Checkbox, Date), grouped by `AttributeCategory`. `ProductClassification` is the template (`Product2` "Based On"). `ProductAttributeDefinition` holds product-level overrides: default value, read-only, hidden, price-impacting; `OverrideContextId` scopes an override to a bundle root.

**Bundles:** `ProductComponentGroup` (group cardinality min/max) and `ProductRelatedComponent` (default quantity, `MinQuantity`, `MaxQuantity`, `IsComponentRequired`, `IsDefaultComponent`, `DoesBundlePriceIncludeChild`, `QuantityScaleMethod` = **Proportional** or **Constant**). Nested bundles are supported. Static bundle = fixed structure; configurable bundle = opened in the configurator.

**Qualification / disqualification:** qualification procedures on BRE with Decision Tables (PCM ships `ProductQualificationDT`, `ProductDisqualificationQualificationDT`, `ProductCategoryQualificationDT` and the category disqualification table). Rules can hide a product/category or show it disqualified with a reason. Custom account fields need `ProductDiscoveryContext` extended.

**Index:** Product Discovery can use a product index (Index and Search Configuration → Rebuild Index). Full rebuild after big changes or search/filter field changes; partial rebuild for small changes. If the index is used and not rebuilt, search shows old names and misses new products.

### Exam traps
- Separate SKUs per term is the legacy habit; use selling models.
- `PricebookEntry` is also keyed by selling model.
- Attributes are inherited from classifications; don't recreate per product.
- Product missing for one customer → qualification rule; missing for everyone → category, price book entry, selling model option, or index.

### Key decisions
| Requirement | Choose |
|---|---|
| Same product, several terms/frequencies | One `Product2` + several `ProductSellingModelOption` + price book entries |
| Shared attributes across many products | `ProductClassification` |
| Different default/read-only on one product | `ProductAttributeDefinition` override |
| Fixed package, no changes | Static bundle |
| Child quantity grows with parent quantity | `QuantityScaleMethod` = Proportional |
| Child sold once regardless of parent quantity | `QuantityScaleMethod` = Constant |
| Restrict who can buy | Qualification / disqualification rules |
| Add-on never sold alone | Sell only with other products |

---

## Domain 4: Configure, Price, Quote (18%)

### You already know
Price books, discounts, quote approvals conceptually, subscriptions, proration, amendments.

### What's new for you

**Product Configurator**
- Two rules engines: **BRE configuration rules** and **Constraint Rules Engine (CML)**. The engine is chosen through **Transaction Processing Types**.
- Verified: when Constraint Rules Engine is enabled, BRE configuration rules **no longer execute**; BRE rules can be exported and converted to CML.
- CML: declarative types, variables, require/exclude/cardinality constraints compiled by the Constraint Rules Engine. Use it for complex, multi-level, quantitative constraints.
- Configurator UI toggles: Product Validation, Instant Pricing. Rule **scope** is one product or the whole transaction.

**Pricing Procedures** (BRE expression sets). Elements in the standard procedure and their sources:

| Element | What it does / reads |
|---|---|
| List Price | Price Book Entries decision table; inputs product, price book, product selling model |
| Volume Discount | Quantity bands from `PriceAdjustmentTier`; **Range** method: reached tier applies to all units |
| Tier Discount | Same tier records; **Slab** method: each band priced at its own discount |
| Attribute-Based Price | `AttributeBasedAdjustment` |
| Bundle-Based Price | `BundleBasedAdjustment` |
| Formula Based Pricing | Calculations inside the element |
| Manual Discount | Rep-entered amount or percentage |
| Subscription Pricing | Price × pricing term count |
| Proration | Multiplier for partial periods (used with Subscription Pricing) |
| Price Adjustment Matrix | Custom decision tables / custom objects |
| Derived Price | Price from another line or a header total |
| Price Tracking | Min/max price range |
| Price Revision | Renewal uplift (see D6) |
| Rounding Values, Aggregate Price (SUM/AVG/MAX/MIN), Discount Distribution Service | Rounding, aggregation, spreading discounts with floor limits |
| Control elements | List Operation, List Group, Map Line Item, Assignment, Price Setting |

Contract-based pricing is supported through these elements with a contract-pricing check and List Operation filtering.

**Pricing Recipes** list the decision tables that belong to pricing so they can be refreshed together.

**Which procedure runs?**
- **Default pricing procedure** unless overridden.
- **Sales Transaction Type:** a standard object linking a named scenario to a pricing procedure; when its lookup is set on the quote, that procedure runs. Good for alternative paths without chaining.
- **Procedure Plan Definition:** primary object Quote or Order, context definition, read/save mappings, sections (e.g., Pricing Procedure) with resolution by default, rule criteria or lookup table. Used to sequence/branch procedures, e.g., different logic for quotes vs orders. Enable **Procedure Plan Orchestration for Pricing** in Revenue Settings (with the option to exclude default and Sales Transaction Type procedures).
- Procedure versions use effective dates; rank resolves overlaps.

**Contract pricing:** `ContractItemPrice` (master-detail to `Contract`; item = `Product2` or `ProductCategory`; price or discount amount/percentage; selling model; start/end). Negotiated prices for a contract's account.

**Transaction Line Editor:** Instant Pricing, Manage Header Adjustment, Add Assets, Add Group, Reprice All, Add Product. **QuoteLineGroup** stores group info and aggregated subtotals, optional group discount, and ramp segment dates (`IsRamped`). Groups also support ramp deals for groups.

**Ramp deals:** one quote split into time segments, each with its own quantity/price/discount. Needs a term (start and end), and the product must be allowed to ramp. Segments flow to order, asset state periods and billing. Ramps differ from groups (organizational) and from later amendments (not agreed up front).

**Approvals:** Revenue Cloud quote approvals are **flow approval processes** (Salesforce documents them as Advanced Approvals in Revenue Cloud). Objects: Approval Submission, Approval Work Item, Flow Orchestration Instance. Statuses include Needs Review, In Review, Approved, Rejected. Not the legacy CPQ Advanced Approvals managed package (`sbaa`).

**Agentforce quoting:** the objective explicitly includes Agentforce. Agents act through standard Revenue Cloud actions/APIs, so catalog qualification, pricing procedures, permissions and approvals still apply.

**Usage-based selling (prep trail includes Usage Management):** `UsageResource`, `ProductUsageResource`, `ProductUsageGrant` (included allowance, overage chargeable), `RateCard` / `RateCardEntry`. `Product2.UsageModelType` (Anchor, Pack, Commit…). Usage → Transaction Journals → Usage Summaries → rating. Rate-card decision tables must be refreshed. On `BillingScheduleGroup`, `AnchorProdtBillingSchdGrpId` links a usage product to its anchor product's group.

### Exam traps
- Enabling CML stops BRE configuration rules.
- Volume Discount (Range) vs Tier Discount (Slab) — read which behavior the scenario wants.
- Price Rules, Summary Variables, QCP, `sbaa` = legacy distractors.
- Changed tiers not applied → refresh the decision tables.
- "No list price" → no active price book entry for product + price book + currency + selling model, or stale decision table.

### Key decisions
| Requirement | Choose |
|---|---|
| Simple require/exclude/validate | BRE configuration rules |
| Complex interdependent constraints | Constraint Rules Engine (CML), converting BRE rules |
| Discount on all units once a band is reached | Volume Discount (Range) |
| Different discount per quantity band | Tier Discount (Slab) |
| Price as % of other lines | Derived Price |
| Negotiated account/contract price | Contract pricing (`ContractItemPrice`) |
| Alternate procedure for a subset of quotes, no chaining | Sales Transaction Type |
| Different logic for quotes vs orders, or sequenced procedures | Procedure Plan |
| Multi-year committed growth | Ramp deal |
| Large quotes slow to reprice | Turn off Instant Pricing and reprice on demand (Reprice All) |

---

## Domain 5: Contracts and Orders (11%)

### You already know
Standard `Contract`, `Order`, `OrderItem`, activation, contract statuses.

### What's new for you

**Salesforce Contracts**
- Contracts can be created from quotes through the flow configured in Revenue Settings (Creating Contracts from Quotes).
- **Contract Types, Contract Record Types, and Contract Type Configs** control behavior per contract type; lifecycle states are mapped to record types through object state definitions.
- Clause library, document templates, versioning, redlining, e-signature.
- **Document Generation** uses Omnistudio; client-side and server-side generation exist.
- Obligation management tracks contractual obligations.
- `ContractItemPrice` holds contract pricing; `AssetContractRelationship` links assets to contracts.
- **Contract lifecycle is a state model on Contract Status.** Users do not pick a status from a dropdown; they click an action, and an action appears only when that move is allowed from the current state.
- Standard Contract Status values are Draft, In Approval Process and Activated. With the Contract Management license, Salesforce adds Rejected, Negotiating, Awaiting Signature, Signature Declined, Signed, Canceled, and the expired and terminated statuses.
- Default lifecycle, main path: **Draft → In Approval Process → Negotiating → Awaiting Signature → Signed → Activated**. Side states: Rejected, Signature Declined, Canceled, Contract Expired, Contract Terminated.
- Predefined actions include Submit for Approval, Cancel Contract, Re-draft Contract, Send for Signature (latest document to DocuSign), Revoke Signature (back to Negotiating), Update Envelope Status, Activate Contract, and Terminate Contract (whole contract or selected lines).
- A **contract type** can have its own object state definition, mapped through the contract record type. **Contract Type Config** holds per-type behavior such as whether internal or external review is required, the status that activates obligations, document file naming, and DocuSign expiry and reminders.
- **Contracts AI** extracts contract details and clauses from a PDF. Prerequisites include a contract extraction template and an **active context definition**; extracted values follow the attributes in that context definition and appear only if the fields are on the contract layout.

**Orders**
- Orders come from quotes via the Create Orders from Quotes flow, or via Place Sales Transaction API.
- Order Settings prerequisites: negative quantity, zero quantity, enhanced commerce orders.
- **Activating an order** drives DRO fulfillment, assetization, and billing schedule creation (Order to Billing Schedule API).

**Dynamic Revenue Orchestrator (DRO)**
- **Decomposition:** commercial product → technical product(s) via Product Fulfillment Decomposition Rules (source product or source classification, destination product, priority). Technical products use the Technical record type and a **Decomposition Scope** (e.g., Order Line Item). A technical product is optional for simple products.
- **Design:** Fulfillment Workspace → Fulfillment Step Definition Groups → steps → dependencies. Scenarios decide which steps apply.
- **FulfillmentStep.StepType** values: `AutoTask`, `Callout`, `ManualTask`, `Milestone`, `Pause`, `StagedAssetize`. Manual task allocation: ContextBased, LeastLoaded, RoundRobin.
- Runtime: a Fulfillment Plan per order.
- **Jeopardy rules** flag steps at risk against SLAs; fallout management handles failures.
- **In-flight order changes:** changes to an order already in fulfillment are decomposed and applied to the plan.
- Time-aware fulfillment uses asset state to decide add / modify / disconnect.

### Exam traps
- Legacy CPQ had no native decomposition/orchestration; DRO vocabulary is new.
- Decomposition answers "what work"; orchestration answers "who and when".
- Draft orders are not fulfilled, assetized or billed.
- A contract does not jump from Draft to Activated by editing Status. The lifecycle moves through actions (approval, negotiation, signature, then Activate Contract).
- Contracts AI extraction fails its prerequisites if no extraction template exists or the context definition is not active.

### Key decisions
| Requirement | Choose |
|---|---|
| Different fulfillment work than the sold product | Decomposition rule to technical products |
| Call an external system | Callout step |
| Human task | Manual Task step |
| Wait for an external event or date | Pause or Milestone step |
| SLA risk visibility | Jeopardy rules |
| Contract behavior by type | Contract Type + Contract Type Config |

---

## Domain 6: Asset Management (16%)

### You already know
Assets, subscriptions, amendments, renewals, cancellations, co-termination, proration.

### What's new for you

| Object | Role | Key facts |
|---|---|---|
| `Asset` | Unified record for one-time, term-defined, evergreen | `HasLifecycleManagement` is **system populated** and cannot be switched; `LifecycleStartDate` / `LifecycleEndDate` are system populated from state periods; `CurrentQuantity`, `CurrentMrr` come from the current state period; `CurrentAmount` is reserved for future use |
| `AssetStatePeriod` | State over a date range | Quantity, MRR, amount per period |
| `AssetAction` | Lifecycle event log | Category, quantity/MRR change |
| `AssetActionSource` | Link to source | `OrderItem`; `TotalInitialSaleAmount`, `TotalQuantity` |
| `AssetContractRelationship` | Asset ↔ contract | Needed for contract-based ARC |

- **Assetization** happens from activated orders (Assetize Order permission set; ARC actions run through the flow set in Revenue Settings).
- **ARC** (amend, renew, cancel) creates amendment/renewal/cancellation quotes or orders; negative and zero quantities represent reductions.
- **Migrated / manual assets** (Salesforce Help): create `AssetStatePeriod`, `AssetActionSource`, and `AssetContractRelationship` if contracted; `LifecycleEndDate` null for one-time and evergreen; populate `TotalInitialSaleAmount` and `TotalQuantity` on `AssetActionSource`; `LifecycleStartDate` in 24-hour increments.
- **Future-dated changes** and **early renewal** (including ramped assets) are documented lifecycle scenarios.
- **Renewal price uplift:** fixed **Unit Price Uplift %** on quote line / order product / asset, or CPI-based uplift via **Price Revision Policy** and the Price Revision element. Uplift applies when the asset's pricing source is Last Transaction, and for term subscriptions.
- Time-aware DRO compares order changes to asset state.

### Exam traps
- No `SBQQ__Subscription__c`: everything is `Asset` + state periods + actions.
- `HasLifecycleManagement` is not an admin checkbox.
- Evergreen/one-time with an end date breaks ARC on migrated assets.
- Point-in-time MRR → `AssetStatePeriod`; event deltas → `AssetAction`.

### Key decisions
| Requirement | Choose / check |
|---|---|
| ARC fails on migrated assets | State periods, action sources, contract relationships, end date rules |
| Renewal at same asset lineage | Renewal action (extends lifecycle, adds state period and Renewal action) |
| Automatic renewal increase | Unit Price Uplift or Price Revision Policy |
| Add-on ends with existing asset | Co-termination on amendment |

---

## Domain 7: Invoice Management (7%)

### You already know
Billing schedules conceptually, invoices, credit notes, payments, taxes.

### What's new for you

**Setup chain:** `BillingPolicy` → `BillingTreatment` (one default; **Exclude from Billing**) → `BillingTreatmentItem` (how much and when to bill). Products reference a billing policy.

**Creation trigger:** on **order activation**, the Order to Billing Schedule API creates `BillingSchedule` and `BillingScheduleGroup` records for eligible order products. Draft orders are never billed.

**`BillingSchedule`:** billing account, start date (from order item `ServiceDate`), end date (from order item `EndDate`), billing period amount, `BilledAmount`, billing method, cancellation date (schedules past it aren't invoiced), billing milestone plan, treatment references.

**`BillingScheduleGroup`:** consolidated view of all billing schedules for order items generated from **one asset**, including amendments; `BillDayOfMonth`; anchor group link for usage.

**Invoice generation:**
- **Billing Batch Scheduler** (`BillingBatchScheduler`) triggers **Invoice Batch Runs** (`InvoiceBatchRun`); cadence Daily, Weekly, Monthly or Once; uses Invoice Batch Run Criteria; only Active schedulers run.
- On demand for accounts or orders, or via API.
- Default grouping: same **Account, Currency, Payment Term** → one invoice; invoice grouping can be defined on the billing schedule.
- Invoices go Draft → Posted.

**After invoicing:** credit memos (standalone or from invoices), debit memos, payments and refunds, payment schedules; rules can apply credit memos and payments automatically. Tax via tax policy / tax treatment and tax engine; `LegalEntity` for legal/accounting separation.

### Exam traps
- Legacy terms (`blng__BillingRule`, Invoice Scheduler) → core terms: Billing Policy/Treatment, Billing Batch Scheduler, Invoice Batch Run.
- Posted invoices are corrected with credit memos, not edited.
- One product not billed on an activated order → Exclude from Billing or missing policy/treatment.

### Key decisions
| Requirement | Choose |
|---|---|
| Product never billed | Billing Treatment with Exclude from Billing |
| Milestone / percentage billing | Billing Treatment Items (milestone plan) |
| Recurring bulk invoicing | Billing Batch Scheduler |
| One-off invoice | Generate invoice for account/order |
| Adjust a posted invoice | Credit memo |
| Separate billing by subsidiary | Legal Entity |

---

## Cheat sheet

### Legacy CPQ / Billing vs Revenue Cloud on core

| Need | Legacy (`SBQQ` / `blng`) | Revenue Cloud on core |
|---|---|---|
| Subscriptions | `SBQQ__Subscription__c` + Asset | `Asset` + `AssetStatePeriod` + `AssetAction` + `AssetActionSource` |
| Terms | Subscription fields / multiple SKUs | `ProductSellingModel` + `ProductSellingModelOption` + PSM on `PricebookEntry` |
| Attributes | Configuration Attributes | `AttributeDefinition`, `ProductClassification`, `ProductAttributeDefinition` |
| Bundles | Features + Options | `ProductComponentGroup` + `ProductRelatedComponent` + `ProductRelationshipType` |
| Config rules | Product Rules | BRE configuration rules **or** CML (not both at runtime) |
| Pricing | Fixed waterfall, Price Rules, QCP | Pricing Procedure elements + Decision Tables + Pricing Recipe; Procedure Plans / Sales Transaction Types |
| Custom field propagation | Twin Fields | Extended context definition + mappings |
| Approvals | Advanced Approvals (`sbaa`) | Flow approval processes (Advanced Approvals in Revenue Cloud) |
| Contracted prices | Contracted Prices | `ContractItemPrice` |
| Fulfillment | Custom | DRO: decomposition + fulfillment plans/steps |
| Billing | `blng` rules, Invoice Scheduler | Billing Policy/Treatment, Billing Schedule/Group, Billing Batch Scheduler |

### Golden rules
1. Extend, map, activate, select the context definition.
2. Refresh/sync Decision Tables after data changes or deployment.
3. CML enabled ⇒ BRE configuration rules stop running.
4. One product, many selling models; price book entry per selling model.
5. Order activation ⇒ DRO, assetization, billing schedules.
6. Migrated assets need state periods, action sources (totals), contract relationships; null end date for one-time/evergreen.
7. Billing Schedule Group = all schedules for one asset.
8. Default invoice grouping = Account + Currency + Payment Term.
9. Buttons run flows configured in Revenue Settings.
10. Prefer out-of-the-box configuration; separate metadata and data deployment.
