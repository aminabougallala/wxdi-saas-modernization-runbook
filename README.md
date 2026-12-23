# watsonx.data integration SaaS Modernization Runbook

A step-by-step runbook from cloud account to production, built with Docusaurus.

## Run it locally

```bash
npm install
npm start
```

## Add or change content

- Pages live in `docs/`. Each folder is a stage; each Markdown file is a page.
- Stage cards on the home page are in `src/pages/index.js`.
- To embed a Navattic demo in a page, import `InteractiveDemo` and pass the demo's live link. Readers click Expand to enlarge it in place.
- Unanswered content questions are tracked in `OPEN_QUESTIONS.md`.

## Publishing

Every push to `main` builds the site and publishes it to GitHub Pages. Pull requests are build-checked first, so a broken link fails the check instead of reaching the live site.
