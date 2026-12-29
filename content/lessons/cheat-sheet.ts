import type { Lesson } from "@/lib/lessons";
import { callout, check, p, slide, table } from "./helpers";

export const cheatSheetLesson: Lesson = {
  slug: "cheat-sheet",
  title: "Cheat sheet",
  short: "Cheat sheet",
  summary: "Legacy CPQ and Billing compared with Revenue Cloud on core, plus the golden rules.",
  minutes: 10,
  slides: [
    slide("compare-catalog", "Legacy versus core: catalog", "Selling models replace extra SKUs. Classifications replace per-product attributes.", [
      table(
        ["Need", "Legacy", "Revenue Cloud on core"],
        [
          ["Terms", "Subscription fields or multiple SKUs", "ProductSellingModel, option, and selling model on the price book entry"],
          ["Attributes", "Configuration attributes", "AttributeDefinition, ProductClassification, ProductAttributeDefinition"],
          ["Bundles", "Features and options", "ProductComponentGroup, ProductRelatedComponent, ProductRelationshipType"],
        ],
      ),
    ]),
    slide("compare-price", "Legacy versus core: price and rules", "CML and BRE configuration rules do not both run.", [
      table(
        ["Need", "Legacy", "Revenue Cloud on core"],
        [
          ["Config rules", "Product rules", "BRE configuration rules or CML, not both at runtime"],
          ["Pricing", "Fixed waterfall, price rules, QCP", "Pricing procedure elements, decision tables, recipes, plans"],
          ["Custom fields", "Twin Fields", "Extended context definition and mappings"],
          ["Approvals", "Advanced Approvals, sbaa", "Flow approval processes"],
          ["Contracted prices", "Contracted prices", "ContractItemPrice"],
        ],
      ),
    ]),
    slide("compare-life", "Legacy versus core: assets and billing", "Subscriptions become assets. Invoice Scheduler becomes Billing Batch Scheduler.", [
      table(
        ["Need", "Legacy", "Revenue Cloud on core"],
        [
          ["Subscriptions", "SBQQ subscription and asset", "Asset, state period, action, action source"],
          ["Fulfillment", "Custom", "DRO decomposition and fulfillment plans"],
          ["Billing", "blng rules and Invoice Scheduler", "Billing policy and treatment, schedules, Billing Batch Scheduler"],
        ],
      ),
    ]),
    slide("golden-1", "Golden rules 1 to 5", "Extend and activate context. Refresh tables. Order activation starts the rest of the lifecycle.", [
      callout("decision", "Golden rules", [
        "Extend, map, activate, and select the context definition.",
        "Refresh or sync Decision Tables after data changes or deployment.",
        "CML enabled means BRE configuration rules stop running.",
        "One product, many selling models. Price book entry per selling model.",
        "Order activation starts DRO, assetization, and billing schedules.",
      ]),
    ]),
    slide("golden-2", "Golden rules 6 to 10", "Migrated assets, billing groups, buttons, and deployment each have a fixed rule.", [
      callout("decision", "Golden rules", [
        "Migrated assets need state periods, action sources with totals, and contract relationships. Null end date for one-time and evergreen.",
        "Billing Schedule Group means all schedules for one asset.",
        "Default invoice grouping is Account, Currency, and Payment Term.",
        "Buttons run flows configured in Revenue Settings.",
        "Prefer out-of-the-box configuration. Separate metadata deployment from data deployment.",
      ]),
      p("Use the full reference page when you want the coverage checklist and the community source list on one page."),
    ]),
  ],
  checks: [
    check(
      "cheat-1",
      "Which pair is the core replacement for Twin Fields?",
      [
        "Extended context definition and mappings",
        "A legacy price rule and a summary variable",
        "Invoice Scheduler and a billing rule",
        "A product feature and an option",
      ],
      [0],
      "Custom fields move through an extended context definition and mappings. Twin Fields are legacy.",
    ),
    check(
      "cheat-2",
      "What does order activation start?",
      [
        "Only invoice posting",
        "DRO fulfillment, assetization, and billing schedule creation",
        "Contract status editing from Draft to Activated",
        "Deletion of the product index",
      ],
      [1],
      "Activating an order drives DRO, assetization, and billing schedules. Draft orders do none of those.",
    ),
  ],
};
