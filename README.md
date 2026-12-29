# Rev-Con-201 Prep

Unofficial study site for the **Salesforce Certified Revenue Management Consultant** exam (formerly Revenue Cloud Consultant, **Rev-Con-201**, Summer '25).

The site includes:

- A landing page with exam facts and domain weights
- The full English study guide for all seven domains
- Four original 60-question mock exams with timed exam mode, practice mode, scoring, and review

All questions are original study items. They are not taken from the real exam.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000/guides/revenue-cloud-certification](http://localhost:3000/guides/revenue-cloud-certification). The production guide is served at [https://www.transforma.ca/guides/revenue-cloud-certification](https://www.transforma.ca/guides/revenue-cloud-certification).

```bash
npm test
npm run build
```

The production build is a static Next.js App Router app and deploys on Vercel with zero extra configuration.

## Source content

Study material lives in `content/`:

- `content/README.md` — exam facts, domain weights, and sources
- `content/theory.md` — complete study guide
- `content/exams.json` — 240 original questions across 4 mock exams

## Disclaimer

This is an unofficial study resource. It is not affiliated with, endorsed by, or sponsored by Salesforce. All practice questions are original and are not taken from the real exam. The certification badge is a Salesforce trademark. Salesforce, Revenue Cloud, Trailhead, and related marks are trademarks of Salesforce, Inc.
