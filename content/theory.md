# Salesforce Certified Agentforce Revenue Management Consultant (Rev-Con-201) — Complete Study Guide

> **Target Audience:** Experienced Salesforce & RevOps architects transitioning from legacy Salesforce CPQ (`SBQQ`) / Salesforce Billing (`blng`) to **Agentforce Revenue Management on Core** (Revenue Lifecycle Management / Revenue Cloud on Core). Aligned to **Summer '25**.

---

## Exam Overview & Product-to-Cash Architecture

- **Format:** 60 scored multiple-choice/multi-select questions (+ up to 5 unscored)
- **Time:** 105 minutes
- **Passing Score:** 63% (38/60)
- **Scope:** End-to-end Product-to-Cash on the core Salesforce platform:
  `Product Catalog Management (PCM)` → `Product Configurator & Pricing` → `Quote & Order Management` → `Salesforce Contracts (CLM)` → `Dynamic Revenue Orchestrator (DRO)` → `Asset Lifecycle Management (ALM)` → `Revenue Cloud Billing (Invoicing)`

> **Core Mindset Shift for Legacy CPQ Architects:**
> Everything in Agentforce Revenue Management runs on **core standard objects** (`Product2`, `PricebookEntry`, `Quote`, `QuoteLineItem`, `Order`, `OrderItem`, `Asset`, `Invoice`), not managed-package `SBQQ__` or `blng__` objects. It is **API-first**, powered by **Context Service**, **Business Rules Engine (BRE)**, **Constraint Rules Engine (CML)**, **Omnistudio / Flows**, and **Dynamic Revenue Orchestrator (DRO)**. Whenever an exam option suggests a legacy CPQ pattern (Twin Fields, `SBQQ__Subscription__c`, Price Rules, Summary Variables, Advanced Approvals `sbaa`, `blng__BillingRule`), treat it as a distractor.

---

## Domain 1: Agentforce Revenue Management Platform Concepts (18%)

### Exam Objectives
- Explain how to configure foundational Salesforce features for Agentforce Revenue Management, including flows, Lightning page components, permission set licenses, and permission sets.
- Identify and describe Agentforce Revenue Management features, such as Context Service, Omnistudio, Business Rules Engine (BRE), and application programming interfaces (APIs).
- Design context-aware dashboards and key performance indicators (KPIs) using native Salesforce reporting tools.
- Describe core Agentforce Revenue Management fields, objects, and relationships between objects.

### Key Concepts & Architecture

#### 1. Context Service
Context Service provides an **in-memory data layer** that decouples Revenue Cloud engines (Product Discovery, Configurator, Pricing, Qualification, Order/Asset orchestration) from physical Salesforce sObjects.
- **Context Definition:** A hierarchical blueprint of **Nodes** (e.g., `SalesTransaction`, `SalesTransactionItem`), **Attributes**, and **Context Tags**. Engines reference **Context Tags**, never hardcoded field API names.
- **Predefined Context Definitions:**
  - `SalesTransactionContext` — Quote and Order pricing/transaction processing
  - `ProductDiscoveryContext` — Catalog browsing, search, and qualification
  - `ConfiguratorContext` — Product Configurator runtime
- **Extending Standard Definitions:** Never edit a predefined Context Definition directly. **Extend (clone)** the standard definition, add custom attributes and tags, configure **Context Mappings** (Input Mapping from sObjects, Persistence Mapping back to sObjects, or Quote-to-Order mapping), **Activate** it, and designate it as the active/default definition in Setup (e.g., Revenue Settings / Pricing Setup).
- **Context Mapping:** Maps Context Nodes/Attributes to Salesforce objects and fields (e.g., mapping a custom `Region__c` field on `QuoteLineItem` into `SalesTransactionItem` so a Pricing Procedure can evaluate it).

#### 2. Business Rules Engine (BRE) & Decision Tables
- **Expression Sets:** Declarative calculation and rule pipelines (Pricing Procedures and Qualification Procedures are specialized Expression Sets).
- **Decision Tables:** High-performance, cached lookup tables that index Salesforce records (such as `PricebookEntry`, `PriceAdjustmentTier`, or qualification records) so BRE can query thousands of rows rapidly without governor-limit SOQL overhead.
  - **Critical Operational Rule:** After inserting, updating, or loading records referenced by a Decision Table (or after deploying to a new org), you must **Refresh** the Decision Table (manually, via scheduled job, or via API/Flow) so the cached index reflects the new data.
- **Decision Matrices:** Static/versioned tabular lookup matrices inside BRE for small/medium lookup grids.

#### 3. Omnistudio, Flows & Lightning Page Components
- **Omnistudio:** Provides OmniScripts (guided flows), Data Mappers (formerly DataRaptors, used heavily in Document Generation and data transforms), and Integration Procedures (server-side orchestration).
- **Salesforce Flows:** Screen Flows, Record-Triggered Flows, and **Flow Orchestration / Flow Approvals** handle guided selling, Asset lifecycle actions (Amend/Renew/Cancel), approval routing, and event-driven automation.
- **Lightning Page Components:** Out-of-the-box components placed on Lightning Record Pages—such as **Browse Catalog**, **Transaction Line Editor (TLE)**, **Asset Lifecycle Viewer**, and **Fulfillment Plan / Workspace** components.

#### 4. API-First Architecture
Every UI action in Revenue Cloud is backed by **Connect REST APIs** and **Invocable Actions**, enabling headless commerce, ERP integration, and Agentforce actions:
- **Place Sales Transaction API:** Unified composite API to create or update Quotes or Orders along with line items, attributes, and line groups in a single transaction, triggering pricing and validation.
- **Product Discovery API:** Searches and qualifies catalog products and categories.
- **Pricing API:** Executes Pricing Procedures on-demand for quotes, orders, or external carts.
- **Asset Lifecycle APIs:** Initiate Assetization, Amend, Renew, and Cancel operations programmatically.

#### 5. Security & Native Reporting
- **Permission Set Licenses (PSL) + Permission Sets:** Users must first be assigned the relevant **PSL** before they can be assigned Revenue Cloud **Permission Sets** (e.g., Product Catalog Management Designer, Pricing Admin/User, Context Service Admin, DRO Admin, Billing Admin). Clone standard permission sets to customize; group them into **Permission Set Groups** by persona.
- **Context-Aware Dashboards & KPIs:** Built with native Salesforce Reports, Custom Report Types, and Dashboards across core objects (`Quote`, `Order`, `Asset`, `AssetStatePeriod`, `AssetAction`, `BillingScheduleGroup`, `Invoice`). Example KPIs: Active MRR/ARR (from `AssetStatePeriod`), Churn/Expansion (from `AssetAction` categories), Quote-to-Order conversion cycle time, Fulfillment SLA/Jeopardy rate (DRO), and Days Sales Outstanding / Invoice aging.

> **Legacy CPQ (SBQQ) Trap — Domain 1:**
> Legacy CPQ relied on automatic **Twin Fields** (matching API names across Quote Line, Order Product, and Subscription). Revenue Cloud has **no automatic Twin Fields**—you must extend the Context Definition, add attributes/tags, and configure **Context Mappings** to carry custom fields across engines and transactions.

---

## Domain 2: Implementation Readiness (14%)

### Exam Objectives
- Plan implementation readiness, including required licenses, permission sets, and prerequisite feature toggles.
- Assign roles and responsibilities to stakeholders for cross-product project execution.
- Develop an Agentforce Revenue Management scope of work and project plan.
- Drive implementation through build, test, deployment, and adoption.

### Key Concepts & Consultant Best Practices

#### 1. Prerequisite Feature Toggles & Activation Sequence
Revenue Cloud on Core is modular; features must be enabled in Setup in dependency order:
1. Assign core **Permission Set Licenses (PSLs)** and **Permission Sets** to the implementation admin.
2. Enable **Context Service** and verify predefined Context Definitions.
3. Enable **Product Catalog Management (PCM)** and **Product Discovery** (including catalog indexing).
4. Enable **Pricing** (configure Default Pricing Procedure and Pricing Recipes; refresh Decision Tables).
5. Enable **Product Configurator** (choose BRE Configuration Rules or Constraint Rules Engine / CML).
6. Enable **Transaction Management** (Quote & Order settings, Transaction Line Editor).
7. Enable **Salesforce Contracts / Document Generation**, **Dynamic Revenue Orchestrator (DRO)**, **Asset Lifecycle Management (ALM)**, and **Revenue Cloud Billing** as required by scope.

#### 2. Cross-Product Stakeholder Roles & RACI
Product-to-Cash touches every revenue team. Consultants must establish clear ownership early:
- **Executive Sponsor:** Resolves cross-functional trade-offs, approves scope/budget, champions adoption.
- **Product Management / Catalog Owner:** Owns SKU rationalization, `ProductClassification` taxonomy, attributes, bundles, and `ProductSellingModel` strategy.
- **Pricing / Deal Desk Lead:** Owns Pricing Procedures, discount tiers, approval thresholds, and margin governance.
- **Sales Ops:** Owns Quote/Opportunity workflow, Lightning pages, Agentforce quoting guardrails, and sales rep enablement.
- **Legal:** Owns Contract types, Clause Library, Document Generation templates, redlining, and e-signature workflow.
- **Fulfillment / IT Operations:** Owns DRO Decomposition Rules, technical product catalog, external provisioning callouts, and Jeopardy SLAs.
- **Finance / Billing Ops:** Owns Legal Entities, Billing Policies/Treatments, Tax Engine integration, Credit Memos, and ERP/GL reconciliation.

#### 3. Scoping, SOW & Phased Project Plan
- Conduct **Discovery workshops** mapped end-to-end (Catalog → Quote → Contract → Order → Fulfillment → Asset → Invoice) before writing the SOW.
- Identify **high-risk workstreams** early: SKU rationalization (reducing legacy SKU sprawl via Attributes and Selling Models), ERP/Tax/Payment gateway integrations, and legacy Asset/Subscription migration (which requires historical `AssetStatePeriod` and `AssetActionSource` records).
- Favor a **phased / MVP rollout** (e.g., Phase 1: Core Catalog, CPQ & Orders for primary product line; Phase 2: DRO, ALM Amendments/Renewals & Billing) over a high-risk big bang.
- Document explicit **assumptions, exclusions, entry/exit criteria**, and change-control governance in the SOW.

#### 4. Build, Test, Deployment & Adoption
- **Metadata vs. Reference Data:** Revenue Cloud deployments require TWO pipelines:
  - **Metadata** (SFDX / DevOps Center / CI/CD): Extended Context Definitions, Expression Sets / Pricing Procedures, Flows, Lightning Pages, Permission Sets, Custom Fields.
  - **Configuration / Reference Data** (SFDMU, Data Loader, IDX Workbench, Plan/Dataset tools): `ProductCatalog`, `ProductCategory`, `ProductClassification`, `AttributeDefinition`, `Product2`, `ProductSellingModel`, `PricebookEntry`, `PriceAdjustmentSchedule`, DRO Decomposition Rules, Billing Policies/Treatments.
- **Post-Deployment Checklist (High-Frequency Exam Topic):** In each target sandbox/production org: (1) verify feature toggles are ON, (2) activate extended Context Definitions and Pricing Procedures, (3) **refresh Decision Tables**, (4) re-index Product Catalog / Product Discovery, (5) assign PSLs and Permission Sets.
- **Testing & Adoption:** Execute end-to-end **SIT** (System Integration Testing with ERP/Tax/Fulfillment) and persona-based **UAT** covering full lifecycle paths (New Sale → Amend → Renew → Cancel → Credit Memo). Drive adoption via role-based training, super-user networks, and hypercare KPIs.

> **Legacy CPQ (SBQQ) Trap — Domain 2:**
> In legacy CPQ, installing the managed package turned on most capabilities automatically. In Revenue Cloud core, forgetting to assign a **Permission Set License (PSL)** before a Permission Set, failing to **activate** a cloned Context Definition/Pricing Procedure, or failing to **refresh Decision Tables** after data migration breaks runtime execution in UAT/Prod.

---

## Domain 3: Catalog Management (16%)

### Exam Objectives
- Explain Catalog Management core concepts and capabilities.
- Given a scenario, implement a solution using the appropriate out-of-the-box Catalog Management functionality.

### Core Data Model & Capabilities

| Object | Role | Exam Key Points |
|---|---|---|
| `ProductCatalog` & `ProductCategory` | Commercial browsing hierarchy | Supports multi-level categories; a single `Product2` can belong to multiple categories. Powers **Browse Catalog**. |
| `ProductClassification` | Reusable attribute template | Defines a shared set of attributes inherited by multiple `Product2` records (e.g., *SaaS Subscription* classification → *Region*, *Support Tier*, *Storage*). |
| `AttributeDefinition` & `AttributeCategory` | Configurable product characteristics | Supports Text, Number, Checkbox, Date, and Picklist (`AttributePicklist` / `AttributePicklistValue`). Eliminates SKU explosion. |
| `ProductSellingModel` (PSM) | Commercial selling structure | Types: **One-Time**, **Term-Defined** (fixed term with renewal/end date), **Evergreen** (auto-continuing until cancelled). Defines `PricingTerm` and `PricingTermUnit`. |
| `ProductSellingModelOption` | Junction between `Product2` and `ProductSellingModel` | Allows ONE `Product2` to be sold as Monthly Term-Defined, Annual Term-Defined, Evergreen, and/or One-Time. |
| `PricebookEntry` | Links `Product2`, `Pricebook2`, Currency, AND `ProductSellingModel` | Each Product + Selling Model combination needs its own `PricebookEntry` in a Price Book. |
| `ProductComponentGroup` | Logical grouping of child components inside a bundle | Controls visual grouping and Min/Max selection constraints (analogous to SBQQ Product Features). |
| `ProductRelatedComponent` | Parent-to-child bundle relationship | Controls default/min/max quantity, Required vs Optional, `DoesBundlePriceIncludeChild`, and configurability. |
| `ProductRelationshipType` | Classifies component relationships | Defines bundle/set/accessory semantics between parent and child products. |

#### Qualification & Disqualification Rules
- **Product Qualification Procedures** (powered by BRE & Decision Tables) dynamically evaluate whether a user/account is eligible to see or buy specific products or categories based on attributes like Account Country, Segment, Industry, or existing Entitlements.
- **Disqualification:** Products can either be hidden completely or displayed as disqualified with a reason message explaining why they are unavailable.

#### Static vs. Configurable Bundles
- **Static Bundle:** Fixed child components and quantities; cannot be altered during quoting (fast add-to-quote).
- **Configurable Bundle:** Opens in Product Configurator so reps can select optional components, adjust quantities within Min/Max, and set product attributes.

> **Legacy CPQ (SBQQ) Trap — Domain 3:**
> Legacy CPQ often required separate SKUs for Monthly vs. Annual vs. Perpetual, and used per-product Configuration Attributes, Product Features, and Product Options. In PCM, consolidate into **one `Product2`** with multiple `ProductSellingModelOption` records, inherit attributes via `ProductClassification`, and structure bundles with `ProductComponentGroup` + `ProductRelatedComponent`. Remember: `PricebookEntry` now includes `ProductSellingModelId`.

---

## Domain 4: Configure, Price, Quote (18%)

### Exam Objectives
- Use the Product Configurator tool to customize the components and attributes of a product and validate the configuration.
- Configure and apply pricing procedures to customer-specific business cases.
- Given a set of customer requirements, including using Agentforce, configure and generate an accurate pricing quote.

### 1. Product Configurator & Rules Engines
Revenue Cloud supports two declarative configuration rule engines:
1. **Business Rules Engine (BRE) Configuration Rules:** Suitable for straightforward inclusion, exclusion, validation, and attribute-defaulting rules.
2. **Constraint Rules Engine using Constraint Modeling Language (CML):** A declarative domain-specific language (compiled by the Constraint Rules Engine) built for complex, multi-level, interdependent product configurations, mathematical cardinality constraints, and high-scale bundles.
   - **Critical Verified Rule:** When you enable **Constraint Rules Engine** in Product Configurator, **any rules created using Business Rules Engine no longer execute**. However, you can export existing BRE rules and convert them into CML code.
- **Configurator Flow / UI:** Renders component groups, attributes, instant validation messages, and real-time pricing feedback inside the Quote/Order flow.

### 2. Pricing Procedures, Recipes & Elements
- **Pricing Procedure:** A specialized BRE **Expression Set** that defines the exact, customizable sequence of pricing steps (replacing legacy CPQ's fixed waterfall).
- **Pricing Recipe:** Maps Salesforce pricing objects to the **Decision Tables** consumed by Pricing Procedure elements.
- **Core Pricing Elements:**
  - **List Price:** Fetches base unit price from `PricebookEntry` (matched by Product, Price Book, Currency, and `ProductSellingModel`).
  - **Attribute-Based Adjustment:** Modifies price based on selected product attributes (e.g., *Region = EU* adds +10%).
  - **Bundle-Based Adjustment:** Applies discounts or price overrides when a product is purchased inside a specific parent bundle.
  - **Volume Discount (Tiered / Slab / Block):** Applies quantity-based discounts via `PriceAdjustmentSchedule` and `PriceAdjustmentTier`.
  - **Price Adjustment Matrix / Formula-Based Pricing / Derived Pricing:** Supports custom multi-criteria adjustments, mathematical formulas, or deriving price as a percentage of another product (e.g., *Premium Support = 20% of Software Net Price*).
  - **Manual Discount & Net Total / Subtotal:** Incorporates rep-entered discounts, proration, and aggregates line/quote totals.
- **Versioning & Effective Dates:** Pricing Procedures support versioning with Effective Start/End Dates and Rank, allowing safe cutover of seasonal or new-year pricing without disrupting active quotes.

### 3. Quote Management, Ramp Deals, Approvals & Agentforce
- **Transaction Line Editor (TLE):** Lightning component for editing Quote/Order lines, applying discounts, managing **Quote Line Groups**, setting start/end dates, and toggling **Instant Pricing** vs. **Async Pricing** (for large quotes with hundreds of lines).
- **Ramp Deals:** Splits a multi-year subscription into time-phased segments (e.g., Year 1: 100 seats @ $10, Year 2: 150 seats @ $9, Year 3: 200 seats @ $8) on a single quote, propagating segments accurately to Order, `AssetStatePeriod`, and Billing Schedules.
- **Approvals:** Uses native **Salesforce Flow Approvals (Flow Orchestration)** for multi-step, parallel, or conditional discount/deal-desk approvals—no managed package required.
- **Agentforce for Quoting:** Sales reps can use Agentforce natural-language prompts to search the catalog, configure products, generate or update quotes, apply policy-compliant discounts, and summarize quote changes—grounded in Revenue Cloud's standard Connect APIs and Invocable Actions while respecting user permissions, qualification rules, and pricing procedures.

> **Legacy CPQ (SBQQ) Trap — Domain 4:**
> Do NOT pick Price Rules, Summary Variables, QCP (Quote Calculator Plugin JS), or Advanced Approvals (`sbaa`). Use **Pricing Procedures + Decision Tables + Pricing Recipes** for pricing logic, **Constraint Rules Engine (CML)** for complex configuration constraints (remembering it disables BRE config rules), and **Flow Approvals** for deal approvals.

---

## Domain 5: Contracts and Orders (11%)

### Exam Objectives
- Given a scenario, configure Salesforce Contracts to meet business requirements.
- Given a scenario, configure Order Management to meet business requirements.

### 1. Salesforce Contracts (CLM) & Document Generation
- **Contract Creation:** Generate Contracts directly from an Opportunity, Quote, or Order using standard Flows/actions.
- **Contract Lifecycle:** Configurable Contract Types, statuses (Draft → In Review → Negotiating → Pending Signature → Activated), and version tracking.
- **Clause Library & Templates:** Legal manages reusable clauses and alternate clause language; **Document Generation** merges Salesforce data (via OmniStudio Data Mappers and Microsoft Word/PowerPoint templates) into DOCX/PDF quotes and contracts.
- **Redlining & E-Signature:** Supports external redlining via Microsoft 365 / Word add-in (tracking clause changes back into Salesforce) and native e-signature integrations (e.g., DocuSign).

### 2. Order Management & Dynamic Revenue Orchestrator (DRO)
- **Order Creation & Activation:** Orders are created from accepted Quotes (or via Place Sales Transaction API). **Activating an Order** is the pivotal trigger that can initiate:
  1. **Dynamic Revenue Orchestrator (DRO)** fulfillment,
  2. **Assetization** (creating/updating `Asset`, `AssetStatePeriod`, `AssetAction`),
  3. **Billing Schedule Creation** (via Order to Billing Schedule API).
- **Commercial vs. Technical Products & Decomposition:**
  - **Commercial Products** are what sales reps quote and sell (e.g., *Enterprise Cloud Suite*).
  - **Decomposition Rules** & **Mapping Rules** translate commercial `OrderItem` records into one or more **Technical Products / Fulfillment Order Line Items** (e.g., *Provision Cloud Tenant*, *Ship Hardware Appliance*, *Activate Support Portal*) with mapped attribute values.
- **Fulfillment Plans & Fulfillment Steps:**
  - DRO dynamically builds a **Fulfillment Plan** (directed acyclic graph of tasks) using **Fulfillment Step Definition Groups** and **Step Dependencies**.
  - **Step Types:** **Callout** (invoke external provisioning/ERP APIs), **Auto-Task / Flow** (internal Salesforce automation), **Manual Task** (assigned to fulfillment queues), and **Pause / Wait** (wait for external milestone or date).
  - **Jeopardy & SLA Management:** Monitors step durations and flags at-risk orders before SLA breach.
  - **In-Flight Order Changes (Supplemental Orders):** Handles customer modifications or cancellations *while an order is already being fulfilled*, recalculating impacted fulfillment steps (cancelling/re-running/rolling back only what changed) without restarting unaffected steps.

> **Legacy CPQ (SBQQ) Trap — Domain 5:**
> Legacy CPQ had no built-in order decomposition or fulfillment orchestration. Know DRO's vocabulary cold: **Decomposition Rules** (Commercial → Technical), **Fulfillment Plan**, **Fulfillment Step Definition Group**, **Callout / Flow / Manual Task**, **Jeopardy**, and **In-Flight Order Changes**.

---

## Domain 6: Asset Management (16%)

### Exam Objectives
- Explain Asset Management core concepts and capabilities.
- Given a scenario, implement a solution using the appropriate out-of-the-box Asset Management functionality.

### Core Data Model — Asset Lifecycle Management (ALM)

| Object | Purpose | Key Fields & Exam Rules |
|---|---|---|
| `Asset` | Single source of truth for ALL customer-owned products (One-Time, Term-Defined, Evergreen) | `HasLifecycleManagement = true`, `LifecycleStartDate`, `LifecycleEndDate` (**null** for One-Time and Evergreen), `CurrentQuantity`, `CurrentMrr`, `CurrentAmount`. |
| `AssetStatePeriod` | Time-sliced snapshot of an Asset's state over a date range | `StartDate`, `EndDate`, `Quantity`, `Mrr`, `Amount`. Amendments, ramps, and renewals add/split periods while preserving full historical MRR/ARR accuracy. |
| `AssetAction` | Audit log of every lifecycle event | `Category` (Initial Sale, Upsell, Downsell, Renewal, Cancellation, Crossgrade, etc.), `ActionDate`, `QuantityChange`, `MrrChange`, `Amount`. |
| `AssetActionSource` | Traceability link from `AssetAction` to the originating transaction | References `OrderItem` (or external/migrated reference); stores `TotalInitialSaleAmount`, `TotalQuantity`, `StartDate`, `EndDate`. |
| `AssetContractRelationship` | Links an `Asset` to its governing `Contract` | Required when contracts are associated with orders so contract-based Amendments and Renewals locate the right Assets. |

### Key ALM Capabilities
- **Assetization:** Automatically creates or updates `Asset`, `AssetStatePeriod`, `AssetAction`, and `AssetActionSource` upon Order activation (or via Flow/API) for Lifecycle-Managed products.
- **Amend, Renew, Cancel (ARC):**
  - Executed via standard Revenue Cloud Flows/APIs from the Account, Contract, or Asset.
  - Generates an Amendment, Renewal, or Cancellation **Quote** or **Order** with automatic proration and negative/positive delta quantities.
  - Supports **Co-termination** (aligning add-on end dates to existing asset/contract end dates) and **Early Renewal**.
- **Migrated & Manually Created Assets (Verified Salesforce Help Requirements):**
  To ensure Amend, Renew, and Cancel (ARC) work properly on migrated/manual Assets:
  1. Create corresponding `AssetStatePeriod`, `AssetActionSource`, and (if contracted) `AssetContractRelationship` records.
  2. Set `LifecycleEndDate` to **null** for **One-Time** and **Evergreen** products.
  3. Populate `TotalInitialSaleAmount` and `TotalQuantity` on `AssetActionSource`.
  4. Format `LifecycleStartDate` in **24-hour increments**.
- **Time-Aware Fulfillment (ALM + DRO):** DRO evaluates the Asset's state changes across dates to automatically determine fulfillment actions (**Add**, **Modify**, **Disconnect**).

> **Legacy CPQ (SBQQ) Trap — Domain 6:**
> Legacy CPQ split recurring items into `SBQQ__Subscription__c` and one-time items into `Asset`. Revenue Cloud unifies **everything** into standard `Asset` + `AssetStatePeriod` + `AssetAction` + `AssetActionSource`. For reporting historical MRR/ARR over time, always query `AssetStatePeriod` (and `AssetAction` for expansion/churn deltas), never a Subscription object.

---

## Domain 7: Invoice Management (7%)

### Exam Objectives
- Explain Invoice Management core concepts and capabilities.
- Given a scenario, implement a solution using the appropriate out-of-the-box Invoice Management functionality.

### Core Billing & Invoicing Mechanics (Verified)
- **Billing Policy, Billing Treatment & Billing Treatment Items:**
  - A **Billing Policy** is assigned to a product and contains one or more **Billing Treatments** (one marked default), which in turn contain **Billing Treatment Items** defining billing type (Full, Percentage, Flat Amount, Milestone) and timing (In Advance vs. In Arrears, billing period alignment).
  - **Exclude from Billing:** If a Billing Treatment has `Exclude from Billing = Yes`, the Order Product **does not** generate a Billing Schedule and is not invoiced.
- **Triggering Point — Order Activation:**
  - When an **Order is activated**, the **Order to Billing Schedule API** is invoked automatically to create **Billing Schedules** and **Billing Schedule Groups** for eligible Order Products.
  - Non-activated Orders **never** generate Billing Schedules and cannot be invoiced.
- **BillingScheduleGroup:**
  - Represents a **consolidated view of all Billing Schedules** related to the Order Items generated from **one Asset**—spanning the initial order AND subsequent amendment/renewal orders.
  - Holds fields like `BillDayOfMonth`, `BillToContactId`, and `AnchorProdtBillingSchdGrpId` (for usage-based anchor product grants). Requires the **Billing Admin** permission set for full access.
- **Invoice Grouping Logic:**
  - By default, Order Products sharing the same **Account**, **Currency**, and **Payment Term** are grouped onto a **single Invoice** (further configurable via Invoice Grouping settings on Billing Schedules).
- **Invoice Generation Methods:**
  1. **Billing Batch Scheduler:** Automates bulk invoice generation on a recurring schedule (daily/monthly) based on target billing date.
  2. **Manual / On-Demand Generation:** Generate an invoice directly for a specific Account or Order (or via Billing APIs).
  - **Invoice Lifecycle:** Invoices start in **Draft** (editable/reviewable) and move to **Posted** (finalized/locked for accounting).
- **Taxes, Legal Entities, Credit Memos & Payments:**
  - **LegalEntity:** Segments invoicing, tax calculation, and accounting by corporate entity/subsidiary.
  - **Tax Policy & Tax Treatment:** Connects to an internal or external **Tax Engine** (e.g., Avalara, Vertex) to calculate tax lines on quotes/invoices.
  - **Credit Memos & Debit Memos:** Posted invoices cannot be edited or deleted; adjustments, refunds, or cancellation credits are issued as **Credit Memos** (and applied to open invoices or refunded).
  - **Payments & Payment Gateways:** Record customer payments and apply them to Posted Invoices to reduce invoice balance.

> **Legacy CPQ (SBQQ / blng) Trap — Domain 7:**
> Replace legacy Salesforce Billing terms (`blng__BillingRule__c`, `blng__TaxRule__c`, Invoice Scheduler) with Revenue Cloud Billing core terms: **Billing Policy → Billing Treatment → Billing Treatment Item**, **BillingScheduleGroup** (consolidated per Asset), **BillingSchedule**, **Order to Billing Schedule API** (on Order activation), **Billing Batch Scheduler**, and **Tax Policy / Tax Treatment**.

---

## Quick-Reference Cheat Sheet

### Legacy Salesforce CPQ (SBQQ / blng) vs. Agentforce Revenue Management (Core)

| Capability | Legacy CPQ / Billing (`SBQQ` / `blng`) | Agentforce Revenue Management (Core) |
|---|---|---|
| Subscriptions & Assets | `SBQQ__Subscription__c` + `Asset` | Unified `Asset` + `AssetStatePeriod` + `AssetAction` + `AssetActionSource` |
| Selling Terms (Monthly/Annual/One-Time) | Fields on `Product2` / multiple SKUs | `ProductSellingModel` + `ProductSellingModelOption` + PSM-linked `PricebookEntry` |
| Reusable Product Attributes | Per-product Configuration Attributes | `AttributeDefinition` inherited via `ProductClassification` |
| Bundles & Options | Product Feature + Product Option | `ProductComponentGroup` + `ProductRelatedComponent` + `ProductRelationshipType` |
| Configurator Rules | Product Rules (Validation/Selection/Alert) | BRE Configuration Rules **OR** Constraint Rules Engine (CML) — mutually exclusive |
| Pricing Engine | Fixed Price Waterfall + Price Rules + QCP | Customizable **Pricing Procedure** (BRE) + **Pricing Recipe** + **Decision Tables** |
| Custom Field Propagation | Automatic Twin Fields | Extended **Context Definition** + **Context Mappings** |
| Deal Approvals | Advanced Approvals (`sbaa`) | Native **Salesforce Flow Approvals** (Flow Orchestration) |
| Order Fulfillment | External / Custom Apex | **Dynamic Revenue Orchestrator (DRO)** (Decomposition + Fulfillment Plans/Steps) |
| Billing & Invoicing | `blng__BillingRule` + Invoice Scheduler | **Billing Policy/Treatment** + **BillingScheduleGroup** + **Billing Batch Scheduler** |

### 10 Golden Exam Rules (Summer '25)
1. **Never edit predefined Context Definitions directly** — always Extend (clone), map custom fields, Activate, and set as default.
2. **Always Refresh Decision Tables** after loading or modifying pricing/qualification data or deploying to a new org.
3. **Enabling Constraint Rules Engine (CML) disables BRE Configuration Rules** — export/convert BRE rules to CML if switching.
4. **One `Product2` can have multiple `ProductSellingModelOption` records** (One-Time, Term-Defined, Evergreen), each needing its own `PricebookEntry`.
5. **Use `ProductClassification` + `AttributeDefinition`** to prevent SKU explosion across product variants.
6. **Order Activation is the key trigger** for DRO Fulfillment, Assetization, and the Order to Billing Schedule API.
7. **Migrated Assets need `AssetStatePeriod`, `AssetActionSource` (`TotalInitialSaleAmount`, `TotalQuantity`), and `AssetContractRelationship`** for ARC to work; `LifecycleEndDate` must be `null` for One-Time and Evergreen products.
8. **`BillingScheduleGroup` consolidates all Billing Schedules for one Asset** across initial and amendment orders.
9. **Default Invoice Grouping** combines eligible Order Products with the same **Account, Currency, and Payment Term**; `Exclude from Billing = Yes` skips Billing Schedule creation entirely.
10. **Consultant Best Practice:** Always prefer out-of-the-box declarative capabilities (PCM, BRE, Context Service, Flows, standard Connect APIs) over custom Apex, and always plan phased rollouts with separate metadata + reference-data deployment pipelines.
