import type { Lesson } from "@/lib/lessons";
import { callout, check, list, p, slide, table } from "./helpers";

export const platformLesson: Lesson = {
  slug: "platform",
  title: "Platform Concepts",
  short: "Platform",
  domain: "Platform Concepts",
  weight: 18,
  summary: "Licenses, permission sets, flows, Context Service, BRE, APIs, the data model, and reporting.",
  minutes: 20,
  slides: [
    slide("known", "You already know", "Flows, Lightning pages, permission sets, reports, and relationships still apply.", [
      callout("known", "You already know", "Flows, Lightning App Builder, permission sets and permission set licenses, reports, report types, dashboards, and object relationships."),
      p("This domain is 18% of the exam. The new work is how Revenue Cloud uses those platform tools: named licenses, button flows, context, rules, and business APIs."),
    ]),
    slide("three-layers", "Three layers must all be right", "A missing feature is usually license, then permission set license and permission set, then the org setting.", [
      p("When a Revenue Cloud feature does not show, check three layers in order: the org license exists, the user has the permission set license and permission set, and the org setting or toggle is on."),
      callout("trap", "Exam trap", "If other users can see the feature, start with this user's permission sets. A missing button with permissions fine is often the flow in Revenue Settings."),
    ]),
    slide("psls", "Permission set licenses", "Design-time licenses are for people who build. Run-time licenses are for people who use.", [
      list([
        "Revenue Cloud User: quotes, orders, assets.",
        "Product Catalog Management Administrator.",
        "Product Discovery User.",
        "Product Configuration User.",
        "Salesforce Pricing Design Time and Salesforce Pricing Run Time.",
        "Billing.",
      ]),
      p("Some permission sets appear only after the related setting is enabled."),
    ]),
    slide("permsets", "Permission sets by name", "Clone the standard permission sets. Do not start from a blank set unless you must.", [
      table(
        ["Area", "Permission sets"],
        [
          ["Catalog / discovery", "Product Catalog Management Designer, Product Discovery User"],
          ["Pricing / rules", "Salesforce Pricing Admin, Salesforce Pricing Design Time User, Rule Engine Designer"],
          ["Context", "Context Service Admin, Context Service Runtime"],
          ["Quoting / ordering", "Product Configurator, Price and Tax Calculation for Quoting, Create Orders from Quotes, Assetize Order"],
          ["Fulfillment", "DRO Admin User, Fulfillment Designer"],
          ["Billing", "Billing Admin, Billing Operations User, Tax Admin"],
          ["Documents", "Omnistudio Admin, Omnistudio User"],
        ],
      ),
    ]),
    slide("flows", "Flows behind buttons", "Revenue Cloud buttons launch flows stored in Revenue Settings.", [
      table(
        ["Button", "Flow"],
        [
          ["Creating Orders from Quotes", "revenue_adv_q2o__CreateOrdersFromQuote"],
          ["Managing Assets: Amend, Renew, Cancel", "runtime_revenue_arcflows__arcFlow"],
          ["Creating Contracts from Quotes", "rev_contracts__CreateCntrFromQuote"],
        ],
      ),
      p("If a button does nothing and permissions are fine, check that the flow in Revenue Settings is the one configured and that it is active. Product Discovery ships a Discover Products flow and a ProductGuidedSelectionIntegration OmniScript."),
    ]),
    slide("components", "Lightning components to recognize", "Know which component the user is looking at.", [
      list([
        "Browse Catalogs",
        "Transaction Line Editor, on quotes and orders",
        "Product Configurator",
        "Managed Asset Viewer",
        "DRO Fulfillment Workspace and plan view",
      ]),
    ]),
    slide("context", "Context Service", "Extend a predefined context definition. Do not edit the predefined one.", [
      p("Context Service is an in-memory hierarchical layer: nodes, attributes, and context tags, between engines and records."),
      list([
        "SalesTransactionContext covers quotes, orders, and pricing.",
        "ProductDiscoveryContext covers browse, search, and qualification.",
        "Treat predefined definitions as templates: extend them, add attributes and tags, map fields, activate, and select the extended definition.",
      ]),
    ]),
    slide("mappings", "Context mappings", "A custom field that never reaches pricing is usually a mapping or tag problem.", [
      p("Context mappings bind nodes and attributes to objects and fields. Standard names include QuoteEntitiesMapping and OrderEntitiesMapping. Mappings cover reading into context and saving back."),
      callout("decision", "If a custom field is blank after save", "Check that the extended definition is active and selected, the tag used by the procedure matches, and both read and save mappings exist."),
    ]),
    slide("bre", "Business Rules Engine", "Pricing and qualification procedures are BRE constructs. Refresh decision tables after data changes.", [
      p("BRE includes Expression Sets, Decision Tables, and Decision Matrices. A Decision Table is a cached lookup over records. A Decision Matrix is a small static grid."),
      callout("trap", "Exam trap", "A Decision Table that was not refreshed returns old or empty prices even though the records exist. Sync from Salesforce Pricing Setup, Sync Pricing Data."),
    ]),
    slide("omni-apis", "Omnistudio and API roles", "Document generation and guided selection use Omnistudio. Exam API questions ask which API does the job.", [
      p("Omnistudio includes OmniScripts, Data Mappers, and Integration Procedures. It is used by Document Generation and guided product selection."),
      table(
        ["API", "Role"],
        [
          ["Product Catalog Management", "Serve catalog definitions"],
          ["Product Discovery", "Search and discover catalogs, categories, and products, applying qualification"],
          ["Salesforce Pricing", "Unified pricing; invocable actions call the pricing Connect API"],
          ["Product Configurator", "Retrieve and update a configuration, run rules, return violations. Configurator APIs are stateless"],
          ["Transaction Management", "Place, clone, or supplement a sales transaction; start amend, renew, or cancel"],
          ["Usage / Rate Management", "Usage product details, rate plans, and the rating waterfall"],
          ["Billing", "Credits, billing schedules, and invoices"],
        ],
      ),
    ]),
    slide("place-api", "Place Sales Transaction", "Prefer one transaction-level call so bundle, volume, and derived pricing see the whole quote.", [
      p("Place Sales Transaction creates or updates a quote or order with lines, attributes, and groups in one call, with pricing."),
      callout("decision", "Key decision", "Use Place Sales Transaction for headless quote or order creation. Do not loop per line if pricing depends on the whole transaction."),
    ]),
    slide("model-catalog", "Data model: catalog and price", "A price book entry is product plus price book plus currency plus selling model.", [
      table(
        ["Stage", "Links"],
        [
          ["Catalog", "ProductCatalog to ProductCategory, ProductCategoryProduct to Product2. Product2 Based On points to ProductClassification."],
          ["Selling", "ProductSellingModel links to Product2 through ProductSellingModelOption."],
          ["Bundles", "Parent Product2, ProductComponentGroup, ProductRelatedComponent, child Product2."],
          ["Price", "PricebookEntry, PriceAdjustmentSchedule and tiers, ContractItemPrice on Contract."],
        ],
      ),
    ]),
    slide("model-life", "Data model: quote to invoice", "Follow the lifecycle objects instead of legacy subscription records.", [
      table(
        ["Stage", "Links"],
        [
          ["Transaction", "Quote to QuoteLineItem and QuoteLineGroup. Order to OrderItem. SalesTransactionType points to a pricing procedure."],
          ["Fulfillment", "OrderItem decomposes to fulfillment lines and FulfillmentStep records in a plan."],
          ["Assets", "Asset, AssetStatePeriod, AssetAction, AssetActionSource to OrderItem, AssetContractRelationship to Contract."],
          ["Billing", "OrderItem to BillingSchedule and BillingScheduleGroup. Policy, treatment, invoice, credit memo, payment."],
        ],
      ),
    ]),
    slide("reporting", "Reporting and KPIs", "Context-aware reporting uses native reports on lifecycle state, not only static records.", [
      list([
        "Recurring revenue and point-in-time quantity: AssetStatePeriod. Current values: Asset.CurrentQuantity and Asset.CurrentMrr.",
        "Expansion, contraction, and churn: AssetAction with MrrChange and QuantityChange.",
        "Quote cycle time and discounting: Quote and QuoteLineItem.",
        "Fulfillment performance and jeopardy: DRO plans and steps.",
        "Billing: BillingSchedule amounts, Invoice status and balances, credit memos and payments.",
      ]),
      p("Revenue Management Intelligence apps exist, but the objective names native reporting tools."),
    ]),
    slide("traps", "Exam traps", "Legacy object names in an answer are distractors.", [
      callout("trap", "Exam traps", [
        "Twin Fields do not exist on core. Custom fields move through extended context definitions and mappings.",
        "A predefined context definition is extended, not edited.",
        "A Decision Table that was not refreshed returns old or missing prices.",
        "Missing button: license, then permission set with its license, then setting.",
        "Legacy SBQQ or blng objects in an answer are distractors.",
      ]),
    ]),
    slide("decisions", "Key decisions", "Match the need to the core mechanism.", [
      table(
        ["Need", "Choose"],
        [
          ["Custom field used by pricing or qualification", "Extend the context definition, add mapping and tag"],
          ["Large lookup of Salesforce records", "Decision Table, refreshed after loads"],
          ["Small static lookup grid", "Decision Matrix"],
          ["Guided multi-step UI without code", "Screen Flow with invocable actions, or OmniScript"],
          ["Headless quote or order creation", "Place Sales Transaction API"],
          ["Carry a field from quote line to order product", "Context mapping between quote and order mappings"],
        ],
      ),
    ]),
  ],
  checks: [
    check(
      "platform-1",
      "A custom quote field does not reach pricing. What should you check first?",
      [
        "Whether a Twin Field is mapped on the quote line",
        "Whether the extended context definition is active, the tag matches, and read and save mappings exist",
        "Whether the SBQQ price rule is active",
        "Whether the invoice batch scheduler is active",
      ],
      [1],
      "On core, custom fields move through an extended context definition, tags, and mappings. Twin Fields are a legacy CPQ idea.",
    ),
    check(
      "platform-2",
      "Prices are wrong after a data load, but the price book entries exist. What is the likely cause?",
      [
        "The Decision Table was not refreshed or synced",
        "The product index must be deleted",
        "HasLifecycleManagement is unchecked",
        "The contract status was edited directly",
      ],
      [0],
      "Decision Tables are cached lookups. After data changes, sync pricing data or lookups return stale or empty results.",
    ),
  ],
};
