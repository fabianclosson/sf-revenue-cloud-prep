import type { Lesson } from "@/lib/lessons";
import { callout, check, list, p, slide, table } from "./helpers";

export const assetsLesson: Lesson = {
  slug: "assets",
  title: "Asset Management",
  short: "Assets",
  domain: "Asset Management",
  weight: 16,
  summary: "Asset state periods, lifecycle actions, amend renew cancel, migration, and renewal uplift.",
  minutes: 14,
  slides: [
    slide("known", "You already know", "Amendments and renewals still happen. The records are Asset, state periods, and actions.", [
      callout("known", "You already know", "Assets, subscriptions, amendments, renewals, cancellations, co-termination, and proration."),
      p("This domain is 16%. There is no SBQQ subscription object on core."),
    ]),
    slide("objects", "Asset lifecycle objects", "Point-in-time values live on the state period. Event deltas live on the action.", [
      table(
        ["Object", "Role"],
        [
          ["Asset", "One record for one-time, term-defined, and evergreen"],
          ["AssetStatePeriod", "Quantity, MRR, and amount over a date range"],
          ["AssetAction", "Lifecycle event log: category, quantity change, MRR change"],
          ["AssetActionSource", "Link to the order product, with initial sale amount and quantity"],
          ["AssetContractRelationship", "Links an asset to a contract, needed for contract-based ARC"],
        ],
      ),
    ]),
    slide("system-fields", "System-populated fields", "HasLifecycleManagement is not an admin checkbox.", [
      list([
        "HasLifecycleManagement is system populated and cannot be switched.",
        "LifecycleStartDate and LifecycleEndDate come from state periods.",
        "CurrentQuantity and CurrentMrr come from the current state period.",
        "CurrentAmount is reserved for future use.",
      ]),
    ]),
    slide("assetize", "Assetization and ARC", "Amend, renew, and cancel run through the flow set in Revenue Settings.", [
      p("Assetization happens from activated orders. The Assetize Order permission set is required. ARC actions run through runtime_revenue_arcflows__arcFlow unless you configure another flow."),
      p("Amend, renew, and cancel create amendment, renewal, or cancellation quotes or orders. Negative and zero quantities represent reductions."),
    ]),
    slide("migration", "Migrated assets", "Evergreen or one-time assets with an end date break ARC.", [
      list([
        "Create AssetStatePeriod and AssetActionSource.",
        "Create AssetContractRelationship if the asset is contracted.",
        "Leave LifecycleEndDate null for one-time and evergreen.",
        "Populate TotalInitialSaleAmount and TotalQuantity on AssetActionSource.",
        "LifecycleStartDate uses 24-hour increments.",
      ]),
    ]),
    slide("future", "Future changes and renewal", "A renewal extends the same asset lineage.", [
      p("Future-dated changes and early renewal, including ramped assets, are documented lifecycle scenarios. A renewal extends the lifecycle and adds a state period and a Renewal action."),
      callout("decision", "Co-termination", "If an add-on should end with the existing asset, use co-termination on the amendment."),
    ]),
    slide("uplift", "Renewal price uplift", "Uplift applies for term subscriptions when the pricing source is Last Transaction.", [
      list([
        "Fixed Unit Price Uplift percent on the quote line, order product, or asset.",
        "CPI-based uplift through Price Revision Policy and the Price Revision element.",
      ]),
      p("Time-aware DRO compares order changes to asset state."),
    ]),
    slide("traps", "Exam traps", "Current MRR is not the same question as an MRR change.", [
      callout("trap", "Exam traps", [
        "There is no SBQQ subscription. Everything is Asset plus state periods plus actions.",
        "HasLifecycleManagement is not an admin checkbox.",
        "Evergreen or one-time with an end date breaks ARC on migrated assets.",
        "Point-in-time MRR: AssetStatePeriod. Event deltas: AssetAction.",
      ]),
    ]),
    slide("decisions", "Key decisions", "Failed ARC on a migrated asset is usually missing lifecycle records.", [
      table(
        ["Requirement", "Choose or check"],
        [
          ["ARC fails on migrated assets", "State periods, action sources, contract relationships, end-date rules"],
          ["Renewal at the same asset lineage", "Renewal action"],
          ["Automatic renewal increase", "Unit Price Uplift or Price Revision Policy"],
          ["Add-on ends with the existing asset", "Co-termination on amendment"],
        ],
      ),
    ]),
  ],
  checks: [
    check(
      "assets-1",
      "A report needs MRR on a specific past date. Which record holds that state?",
      [
        "AssetAction",
        "AssetStatePeriod",
        "SBQQ subscription",
        "Invoice batch run",
      ],
      [1],
      "AssetStatePeriod stores quantity, MRR, and amount over a date range. AssetAction stores the event delta.",
    ),
    check(
      "assets-2",
      "ARC fails on a migrated evergreen asset. Which migration mistake is a known cause?",
      [
        "LifecycleEndDate was populated",
        "The product has a selling model",
        "The quote used a group",
        "Billing is enabled",
      ],
      [0],
      "For migrated one-time and evergreen assets, LifecycleEndDate should be null. An end date breaks ARC.",
    ),
  ],
};
