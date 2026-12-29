import type { DomainName } from "./types";

export type DomainInfo = {
  name: DomainName;
  short: string;
  weight: number;
  questionsPerExam: number;
  slug: string;
};

export const DOMAINS: DomainInfo[] = [
  {
    name: "Platform Concepts",
    short: "Platform",
    weight: 18,
    questionsPerExam: 11,
    slug: "domain-1-agentforce-revenue-management-platform-concepts-18",
  },
  {
    name: "Implementation Readiness",
    short: "Readiness",
    weight: 14,
    questionsPerExam: 8,
    slug: "domain-2-implementation-readiness-14",
  },
  {
    name: "Catalog Management",
    short: "Catalog",
    weight: 16,
    questionsPerExam: 10,
    slug: "domain-3-catalog-management-16",
  },
  {
    name: "Configure, Price, Quote",
    short: "CPQ",
    weight: 18,
    questionsPerExam: 11,
    slug: "domain-4-configure-price-quote-18",
  },
  {
    name: "Contracts and Orders",
    short: "Contracts",
    weight: 11,
    questionsPerExam: 6,
    slug: "domain-5-contracts-and-orders-11",
  },
  {
    name: "Asset Management",
    short: "Assets",
    weight: 16,
    questionsPerExam: 10,
    slug: "domain-6-asset-management-16",
  },
  {
    name: "Invoice Management",
    short: "Invoices",
    weight: 7,
    questionsPerExam: 4,
    slug: "domain-7-invoice-management-7",
  },
];

export const DOMAIN_WEIGHTS = Object.fromEntries(
  DOMAINS.map((domain) => [domain.name, domain.weight]),
) as Record<DomainName, number>;
