import type { Lesson } from "@/lib/lessons";
import { callout, check, list, p, slide, table } from "./helpers";

export const cpqLesson: Lesson = {
  slug: "cpq",
  title: "Configure, Price, Quote",
  short: "CPQ",
  domain: "Configure, Price, Quote",
  weight: 18,
  summary: "Configurator rules, pricing procedures, procedure selection, quotes, ramps, approvals, and usage.",
  minutes: 22,
  slides: [
    slide("known", "You already know", "Discounts and approvals still exist. The engines and procedure selection are new.", [
      callout("known", "You already know", "Price books, discounts, quote approvals conceptually, subscriptions, proration, and amendments."),
      p("This domain is 18%. Read the scenario closely: Volume versus Tier, BRE versus CML, and which procedure should run."),
    ]),
    slide("engines", "Two configuration engines", "When the Constraint Rules Engine is enabled, BRE configuration rules no longer execute.", [
      p("Product Configurator can use BRE configuration rules or the Constraint Rules Engine, which runs CML. The engine is chosen through Transaction Processing Types."),
      list([
        "BRE rules can be exported and converted to CML.",
        "CML uses types, variables, and require, exclude, and cardinality constraints.",
        "Use CML for complex, multi-level, quantitative constraints.",
        "Configurator toggles include Product Validation and Instant Pricing. Rule scope is one product or the whole transaction.",
      ]),
    ]),
    slide("elements-price", "Pricing elements: list and discounts", "Volume Discount and Tier Discount read the same tiers and apply them differently.", [
      table(
        ["Element", "Behavior"],
        [
          ["List Price", "Price book entry decision table: product, price book, selling model"],
          ["Volume Discount", "Range method: the reached tier applies to all units"],
          ["Tier Discount", "Slab method: each band is priced at its own discount"],
          ["Attribute-Based Price", "AttributeBasedAdjustment"],
          ["Bundle-Based Price", "BundleBasedAdjustment"],
          ["Manual Discount", "Rep-entered amount or percentage"],
        ],
      ),
    ]),
    slide("elements-more", "Pricing elements: term, derived, control", "Subscription pricing and proration work together for partial periods.", [
      table(
        ["Element", "Behavior"],
        [
          ["Formula Based Pricing", "Calculations inside the element"],
          ["Subscription Pricing", "Price times pricing term count"],
          ["Proration", "Multiplier for partial periods"],
          ["Price Adjustment Matrix", "Custom decision tables or custom objects"],
          ["Derived Price", "Price from another line or a header total"],
          ["Price Tracking", "Minimum and maximum price range"],
          ["Price Revision", "Renewal uplift"],
          ["Rounding, Aggregate, Discount Distribution", "Round, aggregate, and spread discounts with floor limits"],
        ],
      ),
      p("Control elements include List Operation, List Group, Map Line Item, Assignment, and Price Setting. Contract pricing uses these elements with a contract-pricing check and List Operation filtering."),
    ]),
    slide("recipes", "Pricing recipes", "A recipe lists the decision tables that should be refreshed together.", [
      p("Pricing Procedures are BRE expression sets. Pricing Recipes list the decision tables that belong to pricing so they can be refreshed as a set."),
      callout("trap", "Exam trap", "Changed tiers that do not apply usually mean the decision tables were not refreshed."),
    ]),
    slide("which-procedure", "Which procedure runs", "Default procedure, Sales Transaction Type, or Procedure Plan.", [
      list([
        "The default pricing procedure runs unless overridden.",
        "Sales Transaction Type links a named scenario to a procedure. When the quote lookup is set, that procedure runs. Use it for an alternate path without chaining.",
        "Procedure Plan Definition can sequence or branch procedures, for example different logic for quotes versus orders.",
      ]),
      p("Enable Procedure Plan Orchestration for Pricing in Revenue Settings when you need plans. Procedure versions use effective dates, and rank resolves overlaps."),
    ]),
    slide("contract-price", "Contract pricing", "Negotiated prices for a contract account live on ContractItemPrice.", [
      p("ContractItemPrice is master-detail to Contract. The item is a product or a category. It can store a price or a discount amount or percentage, a selling model, and start and end dates."),
    ]),
    slide("tle", "Transaction Line Editor", "Large quotes can turn Instant Pricing off and reprice on demand.", [
      p("Transaction Line Editor actions include Instant Pricing, Manage Header Adjustment, Add Assets, Add Group, Reprice All, and Add Product."),
      p("QuoteLineGroup stores group information, aggregated subtotals, an optional group discount, and ramp segment dates. Groups also support ramp deals."),
    ]),
    slide("ramps", "Ramp deals", "A ramp is agreed up front. An amendment is a later change.", [
      p("A ramp deal splits one quote into time segments, each with its own quantity, price, or discount. It needs a start and end, and the product must be allowed to ramp."),
      p("Segments flow to the order, asset state periods, and billing. Ramps differ from organizational groups and from later amendments."),
    ]),
    slide("approvals", "Quote approvals", "Revenue Cloud approvals are flow approval processes, not the legacy sbaa package.", [
      p("Salesforce documents these as Advanced Approvals in Revenue Cloud. Objects include Approval Submission, Approval Work Item, and Flow Orchestration Instance. Statuses include Needs Review, In Review, Approved, and Rejected."),
      callout("trap", "Exam trap", "Price Rules, Summary Variables, QCP, and sbaa are legacy distractors."),
    ]),
    slide("agentforce", "Agentforce quoting", "An agent still has to pass qualification, pricing, permissions, and approvals.", [
      p("The objective explicitly includes Agentforce. Agents act through standard Revenue Cloud actions and APIs, so catalog qualification, pricing procedures, permissions, and approvals still apply."),
    ]),
    slide("usage", "Usage-based selling", "Rate-card decision tables must be refreshed, same as pricing tables.", [
      list([
        "UsageResource, ProductUsageResource, and ProductUsageGrant hold the resource, the product link, and the included allowance.",
        "RateCard and RateCardEntry hold rates. Product2.UsageModelType can be Anchor, Pack, or Commit.",
        "Usage moves through Transaction Journals and Usage Summaries to rating.",
        "On BillingScheduleGroup, AnchorProdtBillingSchdGrpId links a usage product to its anchor product group.",
      ]),
    ]),
    slide("traps", "Exam traps", "No list price usually means no matching price book entry or a stale decision table.", [
      callout("trap", "Exam traps", [
        "Enabling CML stops BRE configuration rules.",
        "Volume Discount is Range. Tier Discount is Slab. Read which behavior the scenario wants.",
        "Changed tiers not applied: refresh the decision tables.",
        "No list price: no active price book entry for product, price book, currency, and selling model, or a stale decision table.",
      ]),
    ]),
    slide("decisions", "Key decisions", "Choose the procedure mechanism from the scenario, not from habit.", [
      table(
        ["Requirement", "Choose"],
        [
          ["Simple require, exclude, or validate", "BRE configuration rules"],
          ["Complex interdependent constraints", "Constraint Rules Engine and CML"],
          ["Discount on all units once a band is reached", "Volume Discount"],
          ["Different discount per quantity band", "Tier Discount"],
          ["Price as a percent of other lines", "Derived Price"],
          ["Negotiated contract price", "ContractItemPrice"],
          ["Alternate procedure, no chaining", "Sales Transaction Type"],
          ["Different logic for quotes versus orders", "Procedure Plan"],
          ["Multi-year committed growth", "Ramp deal"],
        ],
      ),
    ]),
  ],
  checks: [
    check(
      "cpq-1",
      "Once quantity reaches 100, every unit should get the same discount. Which element matches?",
      [
        "Tier Discount, slab method",
        "Volume Discount, range method",
        "A legacy price rule",
        "Exclude from Billing",
      ],
      [1],
      "Volume Discount uses the range method: the reached tier applies to all units. Tier Discount prices each band separately.",
    ),
    check(
      "cpq-2",
      "Constraint Rules Engine is enabled, and old BRE configuration rules no longer fire. What is true?",
      [
        "Both engines always run together",
        "BRE configuration rules no longer execute; convert them to CML if those constraints are still required",
        "The product index must be deleted",
        "Instant Pricing must be turned off",
      ],
      [1],
      "When the Constraint Rules Engine is enabled, BRE configuration rules no longer execute. BRE rules can be exported and converted to CML.",
    ),
  ],
};
