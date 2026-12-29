import type { Lesson } from "@/lib/lessons";
import { callout, check, list, p, slide, table } from "./helpers";

export const catalogLesson: Lesson = {
  slug: "catalog",
  title: "Catalog Management",
  short: "Catalog",
  domain: "Catalog Management",
  weight: 16,
  summary: "Catalogs, selling models, attributes, bundles, qualification, and the product index.",
  minutes: 16,
  slides: [
    slide("known", "You already know", "Products and price books still exist. Selling models and classifications are the new structure.", [
      callout("known", "You already know", "Product2, price books, price book entries, product families, and the idea of a bundle."),
      p("This domain is 16%. Many traps are legacy habits: a separate SKU per term, or recreating attributes on every product."),
    ]),
    slide("structure", "Catalog structure", "A product in no category is not on a shelf in Browse Catalogs.", [
      p("ProductCatalog contains ProductCategory records, which can nest. ProductCategoryProduct links a category to Product2. A product can sit in several categories."),
      callout("trap", "Exam trap", "A product missing for everyone may simply have no category, no price book entry, no selling model option, or a stale index."),
    ]),
    slide("product-type", "Product type and configure during sale", "Component-only products cannot be placed in a category.", [
      list([
        "Product Type None means a simple product. Bundle means a package.",
        "Configure During Sale set to Allowed lets the rep open the configurator.",
        "Sell only with other products makes a product component-only. That product cannot be placed in a category.",
      ]),
    ]),
    slide("selling-models", "Selling models", "One SKU can be sold one-time, term-defined, or evergreen.", [
      p("ProductSellingModel types are One-Time, Term-Defined, and Evergreen, with a pricing term and term unit. ProductSellingModelOption links models to one Product2."),
      callout("decision", "Key decision", "Same product, several terms or frequencies: one Product2, several selling model options, and a price book entry for each."),
    ]),
    slide("pbe", "Price book entries", "A price book entry is also keyed by selling model.", [
      p("Each product, selling model, currency, and price book needs its own PricebookEntry."),
      callout("trap", "Exam trap", "Separate SKUs per term is the legacy habit. On core, use selling models."),
    ]),
    slide("attributes", "Attributes and classifications", "Attributes are inherited from the classification. Do not recreate them per product.", [
      list([
        "AttributeDefinition types: Text, Number, Picklist, Checkbox, Date. AttributeCategory groups them.",
        "ProductClassification is the template. Product2 Based On points to it.",
        "ProductAttributeDefinition holds product-level overrides: default, read-only, hidden, price-impacting.",
        "OverrideContextId scopes an override to a bundle root.",
      ]),
    ]),
    slide("bundles", "Bundles", "Group cardinality and component quantity rules live on different records.", [
      p("ProductComponentGroup sets group minimum and maximum. ProductRelatedComponent sets default, min, and max quantity, required, default component, whether the bundle price includes the child, and QuantityScaleMethod."),
      table(
        ["QuantityScaleMethod", "Meaning"],
        [
          ["Proportional", "Child quantity grows with parent quantity"],
          ["Constant", "Child is sold once regardless of parent quantity"],
        ],
      ),
      p("Nested bundles are supported. A static bundle has a fixed structure. A configurable bundle opens in the configurator."),
    ]),
    slide("qualification", "Qualification", "A product missing for one customer is often a qualification rule.", [
      p("Qualification procedures run on BRE with Decision Tables. Product Catalog Management ships product and category qualification and disqualification tables."),
      list([
        "A rule can hide a product or category.",
        "A rule can show it disqualified with a reason.",
        "Custom account fields need ProductDiscoveryContext extended.",
      ]),
    ]),
    slide("index", "Product index", "If the index is used and not rebuilt, search shows old names and misses new products.", [
      p("Product Discovery can use a product index. Rebuild it from Index and Search Configuration."),
      list([
        "Full rebuild after big changes or after search and filter field changes.",
        "Partial rebuild for small changes.",
      ]),
    ]),
    slide("traps", "Exam traps", "Missing for one customer and missing for everyone are different problems.", [
      callout("trap", "Exam traps", [
        "Separate SKUs per term is the legacy habit. Use selling models.",
        "PricebookEntry is also keyed by selling model.",
        "Attributes are inherited from classifications.",
        "Product missing for one customer: qualification rule. Missing for everyone: category, price book entry, selling model option, or index.",
      ]),
    ]),
    slide("decisions", "Key decisions", "Match the catalog requirement to the record that controls it.", [
      table(
        ["Requirement", "Choose"],
        [
          ["Shared attributes across many products", "ProductClassification"],
          ["Different default or read-only on one product", "ProductAttributeDefinition override"],
          ["Fixed package, no changes", "Static bundle"],
          ["Child quantity grows with parent", "QuantityScaleMethod Proportional"],
          ["Child sold once regardless of parent quantity", "QuantityScaleMethod Constant"],
          ["Restrict who can buy", "Qualification or disqualification rules"],
          ["Add-on never sold alone", "Sell only with other products"],
        ],
      ),
    ]),
  ],
  checks: [
    check(
      "catalog-1",
      "The same laptop should be sold monthly and annually. What is the core design?",
      [
        "Two Product2 records, one per term",
        "One Product2 with two selling model options and a price book entry for each",
        "One Product2 and a legacy subscription SKU",
        "A contract type for each term",
      ],
      [1],
      "Selling models let one product be sold on several terms. Each product and selling model still needs its own price book entry.",
    ),
    check(
      "catalog-2",
      "A child product quantity should stay 1 when the parent quantity increases. Which setting is that?",
      [
        "QuantityScaleMethod Constant",
        "QuantityScaleMethod Proportional",
        "Configure During Sale disallowed",
        "Exclude from Billing",
      ],
      [0],
      "Constant keeps the child quantity independent of the parent. Proportional scales the child with the parent.",
    ),
  ],
};
