export const BASE_PATH = "/guides/revenue-cloud-certification";
export const PUBLIC_ORIGIN = "https://www.transforma.ca";
export const PUBLIC_SITE_URL = `${PUBLIC_ORIGIN}${BASE_PATH}`;
export const PUBLIC_SITE_URL_SLASH = `${PUBLIC_SITE_URL}/`;

export const SITE_NAME = "Rev-Con-201 Prep";
export const SITE_TITLE =
  "Salesforce Certified Revenue Management Consultant Exam Prep (Rev-Con-201)";
export const SITE_DESCRIPTION =
  "Unofficial study guide and four original 60-question mock exams for the Salesforce Certified Revenue Management Consultant exam (formerly Revenue Cloud Consultant, Rev-Con-201, Summer '25).";

export const DISCLAIMER =
  "This is an unofficial study resource. It is not affiliated with, endorsed by, or sponsored by Salesforce. All practice questions are original and are not taken from the real exam. The certification badge is a Salesforce trademark. Salesforce, Revenue Cloud, Trailhead, and related marks are trademarks of Salesforce, Inc.";

export const EXAM_FACTS = {
  title: "Salesforce Certified Revenue Management Consultant",
  formerTitle: "Revenue Cloud Consultant",
  code: "Rev-Con-201",
  release: "Summer '25",
  scoredQuestions: 60,
  unscoredQuestions: 5,
  minutes: 105,
  passingPercent: 63,
  passingCount: 38,
  feeUsd: 200,
  retakeUsd: 100,
} as const;

export function getSiteUrl(): string {
  return PUBLIC_SITE_URL;
}

export function publicUrl(path = ""): string {
  if (!path || path === "/") return PUBLIC_SITE_URL;
  return `${PUBLIC_SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function withBasePath(path: string): string {
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}
