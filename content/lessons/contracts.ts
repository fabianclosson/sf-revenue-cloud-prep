import type { Lesson } from "@/lib/lessons";
import { callout, check, list, p, slide, steps, table } from "./helpers";

export const contractsLesson: Lesson = {
  slug: "contracts",
  title: "Contracts and Orders",
  short: "Contracts",
  domain: "Contracts and Orders",
  weight: 11,
  summary: "Contract types, lifecycle actions, document generation, orders, and DRO fulfillment.",
  minutes: 16,
  slides: [
    slide("known", "You already know", "Standard contracts and orders still exist. The lifecycle and DRO are the new parts.", [
      callout("known", "You already know", "Standard Contract, Order, and OrderItem, activation, and contract statuses."),
      p("This domain is 11%. Community candidates called contract management a gray area. Study the lifecycle, not only clauses."),
    ]),
    slide("create-contract", "Creating a contract", "Contracts from quotes use the flow configured in Revenue Settings.", [
      p("The Creating Contracts from Quotes flow is rev_contracts__CreateCntrFromQuote unless you replace it. Clause library, document templates, versioning, redlining, and e-signature are part of Salesforce Contracts."),
      p("Document Generation uses Omnistudio. Client-side and server-side generation both exist. Obligation management tracks contractual obligations."),
    ]),
    slide("types", "Contract types", "A contract type can have its own lifecycle and its own behavior.", [
      p("Contract Types, Contract Record Types, and Contract Type Configs control behavior per type. Lifecycle states map to record types through object state definitions."),
      list([
        "Contract Type Config can require internal or external review.",
        "It can set the status that activates obligations.",
        "It can control document file naming, DocuSign expiry, and reminders.",
      ]),
    ]),
    slide("lifecycle", "Contract lifecycle", "Users do not pick a status from a dropdown. They click an action that the current state allows.", [
      steps([
        "Draft",
        "In Approval Process",
        "Negotiating",
        "Awaiting Signature",
        "Signed",
        "Activated",
      ]),
      p("Side states include Rejected, Signature Declined, Canceled, Contract Expired, and Contract Terminated. Standard statuses without the Contract Management license are Draft, In Approval Process, and Activated."),
    ]),
    slide("actions", "Contract actions", "Activate Contract is an action after signature, not a status edit from Draft.", [
      list([
        "Submit for Approval, Cancel Contract, Re-draft Contract.",
        "Send for Signature sends the latest document to DocuSign.",
        "Revoke Signature returns the contract to Negotiating.",
        "Update Envelope Status, Activate Contract, and Terminate Contract, for the whole contract or selected lines.",
      ]),
      callout("trap", "Exam trap", "A contract does not jump from Draft to Activated by editing Status."),
    ]),
    slide("contracts-ai", "Contracts AI", "Extraction needs a template and an active context definition.", [
      p("Contracts AI extracts details and clauses from a PDF. Prerequisites include a contract extraction template and an active context definition."),
      p("Extracted values follow the attributes in that context definition and appear only if the fields are on the contract layout. ContractItemPrice holds contract pricing. AssetContractRelationship links assets to contracts."),
    ]),
    slide("orders", "Orders", "A draft order is not fulfilled, assetized, or billed.", [
      p("Orders come from quotes through the Create Orders from Quotes flow, or through Place Sales Transaction. Order Settings must allow negative quantity, zero quantity, and enhanced commerce orders."),
      callout("new", "Activation", "Activating an order drives DRO fulfillment, assetization, and billing schedule creation through the Order to Billing Schedule API."),
    ]),
    slide("decomposition", "Decomposition", "Decomposition answers what work. Orchestration answers who and when.", [
      p("Dynamic Revenue Orchestrator decomposes a commercial product into technical products through Product Fulfillment Decomposition Rules: source product or classification, destination product, and priority."),
      p("Technical products use the Technical record type and a decomposition scope, such as Order Line Item. A technical product is optional for simple products."),
    ]),
    slide("steps", "Fulfillment steps", "Step type tells you whether the work is automatic, a callout, a person, or a wait.", [
      table(
        ["Step type", "Use"],
        [
          ["AutoTask", "Automated work"],
          ["Callout", "Call an external system"],
          ["ManualTask", "Human task. Allocation can be ContextBased, LeastLoaded, or RoundRobin"],
          ["Milestone", "Wait for a milestone"],
          ["Pause", "Wait for an external event or date"],
          ["StagedAssetize", "Assetize at a stage in the plan"],
        ],
      ),
      p("Design happens in Fulfillment Workspace: step definition groups, steps, and dependencies. Scenarios decide which steps apply. Runtime creates a fulfillment plan per order."),
    ]),
    slide("jeopardy", "Jeopardy and in-flight changes", "Time-aware fulfillment uses asset state to decide add, modify, or disconnect.", [
      list([
        "Jeopardy rules flag steps at risk against SLAs.",
        "Fallout management handles failures.",
        "Changes to an order already in fulfillment are decomposed and applied to the plan.",
      ]),
    ]),
    slide("traps", "Exam traps", "Legacy CPQ had no native decomposition or orchestration.", [
      callout("trap", "Exam traps", [
        "DRO vocabulary is new. Legacy CPQ had no native decomposition or orchestration.",
        "Draft orders are not fulfilled, assetized, or billed.",
        "Contracts AI fails its prerequisites if no extraction template exists or the context definition is not active.",
      ]),
    ]),
    slide("decisions", "Key decisions", "Pick the DRO step or contract control that matches the requirement.", [
      table(
        ["Requirement", "Choose"],
        [
          ["Different fulfillment work than the sold product", "Decomposition rule to technical products"],
          ["Call an external system", "Callout step"],
          ["Human task", "Manual Task step"],
          ["Wait for an external event or date", "Pause or Milestone step"],
          ["SLA risk visibility", "Jeopardy rules"],
          ["Contract behavior by type", "Contract Type and Contract Type Config"],
        ],
      ),
    ]),
  ],
  checks: [
    check(
      "contracts-1",
      "A signed contract must become active. What does the user do?",
      [
        "Edit Contract Status from Draft to Activated",
        "Use the Activate Contract action after the lifecycle reaches the allowed state",
        "Create a legacy subscription",
        "Post the invoice",
      ],
      [1],
      "The contract lifecycle moves through actions. Users do not jump from Draft to Activated by editing Status.",
    ),
    check(
      "contracts-2",
      "Fulfillment must call an external provisioning system. Which DRO step type fits?",
      [
        "ManualTask",
        "Callout",
        "Pause",
        "A billing treatment item",
      ],
      [1],
      "A Callout step calls an external system. ManualTask is a human task. Pause waits for an event or date.",
    ),
  ],
};
