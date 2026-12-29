import type { Lesson } from "@/lib/lessons";
import { callout, check, list, p, slide, steps, table } from "./helpers";

export const readinessLesson: Lesson = {
  slug: "readiness",
  title: "Implementation Readiness",
  short: "Readiness",
  domain: "Implementation Readiness",
  weight: 14,
  summary: "Setup order, discovery settings, stakeholders, scope, and how metadata and data move between orgs.",
  minutes: 14,
  slides: [
    slide("known", "You already know", "Project phases still apply. This lesson keeps only the Revenue Cloud specifics.", [
      callout("known", "You already know", "Project phases, RACI, scope of work, sandbox strategy, UAT, change control, and adoption basics."),
      p("This domain is 14%. Exam scenarios often ask what to enable, who owns a decision, or why a deployed org still shows old prices."),
    ]),
    slide("setup-order", "Setup order", "Enable Revenue Cloud Features is the main switch, and setup guides say it cannot be turned off again.", [
      steps([
        "Check licenses in Company Information.",
        "Assign yourself the admin permission sets.",
        "Revenue Settings: Enable Revenue Cloud Features.",
        "Set the flows for orders, assets, and contracts.",
        "Order Settings: negative quantity, zero quantity, and Enhanced Commerce Orders.",
        "Revenue Settings: Instant Pricing and Configure Products at Runtime.",
        "Salesforce Pricing Setup: default procedure, recipes, and Sync Pricing Data.",
        "Billing Settings: enable Billing and billing-schedule creation on order activation.",
      ]),
    ]),
    slide("order-settings", "Order Settings prerequisites", "Amendments and cancellations need negative and zero quantities.", [
      p("Order Settings must enable Negative Quantity, Zero Quantity, and Enhanced Commerce Orders. Enhanced Commerce Orders is marked required for Revenue Cloud."),
      callout("decision", "Key decision", "If amendment or cancellation lines cannot be represented, check Order Settings before changing the asset flow."),
    ]),
    slide("discovery-settings", "Where discovery settings live", "Browse Catalog prices and hidden products are often Product Discovery settings, not the pricing procedure.", [
      p("Product Discovery has its own settings, separate from Revenue Settings and Salesforce Pricing Setup. They control guided selection, the browse flow, the default catalog, the browse context definition, and whether pricing and qualification run during discovery."),
      callout("trap", "Exam trap", "If Browse Catalog shows no prices, or shows products that qualification should hide, check Product Discovery settings before changing the pricing procedure."),
    ]),
    slide("billing-builtin", "Billing is built in", "Do not install the legacy Billing package.", [
      p("Billing in Revenue Cloud is license, permission sets, and a setting. There is no package to install."),
      callout("trap", "Exam trap", "Legacy Salesforce Billing is a managed package. Installing it is the wrong answer for Revenue Cloud on core."),
    ]),
    slide("stakeholders", "Stakeholders", "Product-to-cash work crosses product, pricing, sales, legal, fulfillment, and finance.", [
      table(
        ["Team", "Owns"],
        [
          ["Product Management", "Catalog, classifications, selling models"],
          ["Pricing / Deal Desk", "Procedures, discounts, approvals"],
          ["Sales Ops", "Quote experience"],
          ["Legal", "Contract types, clauses, templates"],
          ["Fulfillment / IT", "DRO decomposition and integrations"],
          ["Finance", "Legal entities, billing policies, tax, ERP"],
        ],
      ),
    ]),
    slide("scope", "Scope and plan", "Phase by lifecycle stage. Call out migration and integrations separately.", [
      list([
        "Scope SKU rationalization on its own.",
        "Scope legacy asset migration: state periods, action sources, and contract relationships.",
        "Scope ERP and tax integrations separately from catalog build.",
        "Phase by lifecycle stage rather than a big bang.",
      ]),
    ]),
    slide("deploy", "Two deployment pipelines", "Change sets do not carry catalog and pricing data.", [
      table(
        ["Pipeline", "Examples"],
        [
          ["Metadata", "Context definitions, pricing procedures, flows, permission sets, page layouts"],
          ["Configuration data", "Products, classifications, selling models, price book entries, tiers, decomposition rules, billing policies"],
        ],
      ),
      p("Configuration data needs a data tool and external IDs. The developer guide publishes a deployment sequence per module."),
    ]),
    slide("runbook", "After deploy or refresh", "A refreshed org can look empty until the runbook is done.", [
      list([
        "Turn toggles on.",
        "Activate extended context definitions and procedures.",
        "Refresh or sync Decision Tables.",
        "Rebuild the product index.",
        "Assign permission set licenses and permission sets.",
      ]),
      p("Test end to end per persona: new sale, order, asset, amend, renew, cancel, billing schedule, invoice, and credit memo, plus migrated assets."),
    ]),
    slide("traps", "Exam traps", "Deployed pricing data stays invisible until Decision Tables are synced.", [
      callout("trap", "Exam traps", [
        "Assigning a permission set without its permission set license fails.",
        "Deployed pricing data is invisible until Decision Tables are synced.",
        "New products missing from search, when the index is used, means rebuild the index.",
        "Create Order does nothing: check the flow mapping in Revenue Settings.",
      ]),
    ]),
    slide("decisions", "Key decisions", "One user versus everyone tells you where to look.", [
      table(
        ["Situation", "Action"],
        [
          ["Feature missing for one user only", "Permission set or permission set license"],
          ["Feature missing for everyone", "License or org setting"],
          ["Need amendment or cancellation lines", "Enable negative and zero quantity in Order Settings"],
          ["Moving catalog and pricing between orgs", "Metadata deployment plus data migration with external IDs"],
        ],
      ),
    ]),
  ],
  checks: [
    check(
      "readiness-1",
      "Browse Catalog shows products that a qualification rule should hide. Where do you look first?",
      [
        "Product Discovery settings, including whether qualification is enabled",
        "The invoice batch scheduler",
        "Legacy blng billing rules",
        "The contract status dropdown",
      ],
      [0],
      "Product Discovery settings control whether qualification and pricing run during browse, and which procedures they use.",
    ),
    check(
      "readiness-2",
      "Catalog products were deployed to a new org, but search still misses them. What else is required?",
      [
        "Install the legacy Billing package",
        "Rebuild the product index if discovery uses the index, and sync Decision Tables if prices are involved",
        "Edit HasLifecycleManagement on each asset",
        "Turn off Enhanced Commerce Orders",
      ],
      [1],
      "After deployment, rebuild the product index when it is used, and sync Decision Tables so pricing lookups see the new data.",
    ),
  ],
};
