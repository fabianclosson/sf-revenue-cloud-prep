import type { Lesson } from "@/lib/lessons";
import { callout, check, list, p, slide, steps, table } from "./helpers";

export const startLesson: Lesson = {
  slug: "start",
  title: "How to study this exam",
  short: "Start",
  summary:
    "Credential facts, how the lessons work, community tips, and what is newer than Summer '25.",
  minutes: 12,
  slides: [
    slide("credential", "The credential", "Study Revenue Cloud on core, aligned to Summer '25, not legacy CPQ.", [
      p("The exam is Salesforce Certified Revenue Management Consultant, formerly Revenue Cloud Consultant, code Rev-Con-201. The exam guide body calls it the Agentforce Revenue Management Consultant exam. Alignment is Summer '25."),
      p("Format: 60 scored questions, up to 5 unscored, 105 minutes, 63% to pass (38 of 60). Questions are scenarios, with single answers and Choose 2 or Choose 3."),
      callout("known", "Written for", "An experienced admin or RevOps architect with Sales Cloud and legacy Salesforce CPQ experience. Platform basics are assumed."),
    ]),
    slide("names", "Names used in these lessons", "Revenue Cloud means the core product. Legacy CPQ and legacy Billing are the old packages.", [
      table(
        ["Name", "Meaning"],
        [
          ["Revenue Cloud", "Revenue Cloud / Revenue Lifecycle Management on core. This is what the exam tests."],
          ["Legacy CPQ", "The SBQQ managed package."],
          ["Legacy Billing", "The blng managed package."],
        ],
      ),
      p("Search every product name when you study: Revenue Lifecycle Management, Revenue Cloud Advanced, Agentforce Revenue Management, and Revenue Cloud."),
    ]),
    slide("path", "How to use the lessons", "One domain at a time: what you know, what is new, traps, then decisions.", [
      steps([
        "Open a domain lesson and move one slide at a time.",
        "Skim You already know, then study What's new.",
        "Drill Exam traps and Key decisions before the short check.",
        "Mark the lesson complete, then take a mock exam.",
      ]),
      p("The full reference page keeps every table, source, and checklist on one printable page if you want the long form."),
    ]),
    slide("weights", "Seven domains", "CPQ and Platform Concepts are the largest domains. Invoice Management is small and still tested.", [
      table(
        ["Domain", "Weight"],
        [
          ["Platform Concepts", "18%"],
          ["Implementation Readiness", "14%"],
          ["Catalog Management", "16%"],
          ["Configure, Price, Quote", "18%"],
          ["Contracts and Orders", "11%"],
          ["Asset Management", "16%"],
          ["Invoice Management", "7%"],
        ],
      ),
    ]),
    slide("apis-cml", "Community tip: APIs and CML", "Exam questions ask what each API does, and CML needs hands-on practice.", [
      callout("tip", "Heavily tested", [
        "CML and Revenue Cloud APIs showed up as specific questions.",
        "API questions test the role of each API, not payloads or field names.",
        "CML is the steepest new skill for people coming from CPQ. Click through it.",
      ]),
      p("A candidate who passed called the exam harder than expected. A trainer who failed the first attempt named API-level understanding as a weak spot."),
    ]),
    slide("lifecycle-tips", "Community tip: the whole lifecycle", "Do not skip contracts or invoicing because those domains look smaller.", [
      list([
        "Contract management was a gray area even for people with Revenue Cloud, CPQ, and Billing experience. Study the contract lifecycle, not only clause libraries.",
        "Questions span quoting, ordering, assets, contracts, DRO, and invoicing.",
        "Invoice Management is 7%. A short review can secure questions about when billing starts and how it connects to orders.",
      ]),
    ]),
    slide("settings-tips", "Community tip: settings and defaults", "A wrong answer is often a real feature in the wrong setup area.", [
      p("Scenarios about what happens automatically often point to an out-of-the-box flow. Know whether a control lives in Revenue Settings, Product Discovery settings, or Pricing settings."),
      callout("trap", "Watch for", [
        "Treating Revenue Cloud as CPQ with a new name. Commercial ideas transfer. Architecture, defaults, and rule engines do not.",
        "Choosing a plausible feature on the wrong setup page.",
        "Ignoring who the user is: sales rep, operations, finance, or admin.",
        "Answering only as a configurator. Scenarios also test discovery, phased rollout, risk, and scale.",
      ]),
    ]),
    slide("exam-day", "Community tip: exam day", "The official pass mark is 63%. Prepare the machine and the wait for the proctor.", [
      list([
        "Official timing is about 1.5 minutes per scored question. No community source described running out of time.",
        "One candidate waited about 45 minutes for the online proctor.",
        "Close background apps and notifications. A Mac reactions feature interrupted one candidate near the end.",
        "Retake waits get longer after more than one failure.",
        "Older articles and a February 2026 video still say 62%. The current guide says 63%.",
        "The exam is offered in English only, at least as announced at launch.",
      ]),
    ]),
    slide("resources", "What to study besides this guide", "Use the official guide, Trailhead, and a hands-on org together.", [
      steps([
        "Official exam guide and the Prepare for Your Salesforce Revenue Management Consultant trail.",
        "A hands-on Revenue Cloud org, used alongside the modules.",
        "Revenue Management Developer Guide, especially business API roles and the configuration-data deployment sequence.",
        "Practitioner write-ups from people who sat the exam.",
        "Timed practice in the official scenario format.",
      ]),
      callout("trap", "Wrong exam", "Do not study the old Accredited Professional exam. That partner credential covered legacy CPQ and Billing, not Revenue Cloud on core. Avoid dumps."),
    ]),
    slide("practice-org", "Hands-on practice", "Confirm the org really has Revenue Cloud, then practice the lifecycle in layers.", [
      list([
        "Org options: the free Revenue Cloud Developer Org, a scratch org with CoreCpq, a company sandbox, a partner demo org, or the org linked from a Trailhead module.",
        "Look for the Revenue Lifecycle Management app, the Revenue Cloud Operations Console, or Revenue Cloud objects in Object Manager.",
        "Developer Edition orgs unused for 45 days are deleted. Log in at least monthly.",
        "Use the org each Trailhead module links to. An org set up for one badge may not work for another.",
      ]),
      steps([
        "Catalog.",
        "Pricing: context definitions, pricing procedures, decision tables.",
        "Configurator and CML.",
        "Quotes, orders, assets, and billing, then run the lifecycle end to end.",
      ]),
    ]),
    slide("guide-changes", "What changed in the exam guide", "Domains, weights, length, and Summer '25 alignment stayed the same. Names and the pass mark changed.", [
      p("Compared with the September 2025 launch outline, the current guide keeps seven domains, weights 18 / 14 / 16 / 18 / 11 / 16 / 7, 60 scored questions, and 105 minutes."),
      list([
        "The credential is now Revenue Management Consultant.",
        "The guide body says Agentforce Revenue Management.",
        "Cross-cloud project execution became cross-product project execution.",
        "Sales Cloud Consultant is now listed as Agentforce Sales Consultant.",
        "No objective was added or removed.",
      ]),
    ]),
    slide("newer", "Newer than Summer '25", "Learn later releases for projects. On the exam, prefer the Summer '25 behavior.", [
      callout("new", "Later releases", [
        "Winter '26: Salesforce Go setup, catalog cache, BRE rules convertible to CML, split quotes into orders, CSV quote lines, CPI adjustments, Delta Pricing, group ramps, asset transfer.",
        "Spring '26: Promotions generally available, Instant Pricing default setting, more Advanced Approvals conditions, billing frequency can differ from pricing frequency.",
        "Summer '26 maintenance: quote-group constraints, product variations, ramp schedule flow, early renewal of ramped assets, elevated pricing data access.",
      ]),
      p("Features released after Summer '25 may not be on the exam."),
    ]),
  ],
  checks: [
    check(
      "start-1",
      "A scenario asks which API creates a quote with lines and pricing in one call. What should you study?",
      [
        "The request payload field names",
        "The role of the Place Sales Transaction API",
        "Legacy SBQQ quote calculator plugin settings",
        "The blng invoice scheduler",
      ],
      [1],
      "Community reports say API questions test the role of each business API, not payloads. Place Sales Transaction creates or updates a quote or order with lines in one call.",
    ),
    check(
      "start-2",
      "Which statement matches the current official exam guide?",
      [
        "The pass mark is 62% and the exam covers Winter '26 features",
        "The pass mark is 63% and questions align to Summer '25",
        "Invoice Management can be skipped because it is 7%",
        "The old Accredited Professional exam is the same credential",
      ],
      [1],
      "The current guide says 63% and Summer '25. Later features may not be on the exam, and the Accredited Professional exam covered legacy CPQ and Billing.",
    ),
  ],
};
