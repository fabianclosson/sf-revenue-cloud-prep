import type { Lesson } from "@/lib/lessons";
import { callout, check, list, p, slide, table } from "./helpers";

export const invoicesLesson: Lesson = {
  slug: "invoices",
  title: "Invoice Management",
  short: "Invoices",
  domain: "Invoice Management",
  weight: 7,
  summary: "Billing policies, schedules, invoice runs, credits, payments, and legal entities.",
  minutes: 12,
  slides: [
    slide("known", "You already know", "Invoices and credits still exist. The core names replace the legacy billing package.", [
      callout("known", "You already know", "Billing schedules conceptually, invoices, credit notes, payments, and taxes."),
      p("This domain is 7%. Do not skip it. Questions about when billing starts are often straightforward if you know the core terms."),
    ]),
    slide("policy", "Billing policy chain", "A product that should never be billed uses a treatment marked Exclude from Billing.", [
      p("BillingPolicy points to BillingTreatment. One treatment is the default. BillingTreatmentItem says how much and when to bill. Products reference a billing policy."),
      callout("decision", "Key decision", "Milestone or percentage billing uses billing treatment items and a milestone plan."),
    ]),
    slide("trigger", "When schedules are created", "Draft orders are never billed.", [
      p("On order activation, the Order to Billing Schedule API creates BillingSchedule and BillingScheduleGroup records for eligible order products."),
      callout("trap", "Exam trap", "One product not billed on an activated order: Exclude from Billing, or a missing policy or treatment."),
    ]),
    slide("schedule", "Billing schedule", "The schedule start comes from the order item service date.", [
      list([
        "Billing account, start date from OrderItem ServiceDate, end date from EndDate.",
        "Billing period amount, BilledAmount, and billing method.",
        "Cancellation date: schedules past it are not invoiced.",
        "Billing milestone plan and treatment references.",
      ]),
    ]),
    slide("group", "Billing schedule group", "A group is all schedules for order items generated from one asset.", [
      p("BillingScheduleGroup is the consolidated view of billing schedules for one asset, including amendments. It stores BillDayOfMonth and the anchor group link for usage."),
    ]),
    slide("runs", "Invoice generation", "Only active billing batch schedulers run.", [
      list([
        "BillingBatchScheduler triggers InvoiceBatchRun. Cadence is Daily, Weekly, Monthly, or Once.",
        "Runs use Invoice Batch Run Criteria.",
        "Invoices can also be generated on demand for accounts or orders, or through the API.",
        "Default grouping: same Account, Currency, and Payment Term become one invoice. Grouping can also be defined on the billing schedule.",
        "Invoices go from Draft to Posted.",
      ]),
    ]),
    slide("after", "After invoicing", "A posted invoice is corrected with a credit memo, not edited.", [
      list([
        "Credit memos can be standalone or created from invoices.",
        "Debit memos, payments, refunds, and payment schedules are supported.",
        "Rules can apply credit memos and payments automatically.",
        "Tax uses a tax policy, tax treatment, and tax engine.",
        "LegalEntity separates legal and accounting books.",
      ]),
    ]),
    slide("traps", "Exam traps", "Legacy billing rule and invoice scheduler names are distractors.", [
      callout("trap", "Exam traps", [
        "Legacy terms such as blng billing rule and Invoice Scheduler map to Billing Policy, Billing Treatment, Billing Batch Scheduler, and Invoice Batch Run.",
        "Posted invoices are corrected with credit memos, not edited.",
      ]),
    ]),
    slide("decisions", "Key decisions", "Match the billing request to the core record.", [
      table(
        ["Requirement", "Choose"],
        [
          ["Product never billed", "Billing Treatment with Exclude from Billing"],
          ["Milestone or percentage billing", "Billing Treatment Items"],
          ["Recurring bulk invoicing", "Billing Batch Scheduler"],
          ["One-off invoice", "Generate invoice for the account or order"],
          ["Adjust a posted invoice", "Credit memo"],
          ["Separate billing by subsidiary", "Legal Entity"],
        ],
      ),
    ]),
  ],
  checks: [
    check(
      "invoices-1",
      "An order is activated, but one product has no billing schedule. What is a likely cause?",
      [
        "The product's billing treatment excludes it from billing",
        "The contract is still in Draft",
        "HasLifecycleManagement is unchecked",
        "The product index was rebuilt",
      ],
      [0],
      "Eligible order products get schedules on activation. Exclude from Billing, or a missing policy or treatment, leaves a product unbilled.",
    ),
    check(
      "invoices-2",
      "Finance needs to correct a posted invoice. What should they use?",
      [
        "Edit the posted invoice lines",
        "A credit memo",
        "A legacy invoice scheduler",
        "A qualification rule",
      ],
      [1],
      "Posted invoices are corrected with credit memos, not edited.",
    ),
  ],
};
