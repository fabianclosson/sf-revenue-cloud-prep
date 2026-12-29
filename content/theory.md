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

**APIs (API-first).** Place Sales Transaction API (create/update a quote or order with lines, attributes, groups in one call, with pricing), Product Discovery APIs, Pricing APIs, Asset lifecycle invocable actions (amend, renew, cancel). Prefer transaction-level calls over per-line loops so bundle, volume and derived pricing see the whole transaction.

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
