# AdCP-Publisher-Connect

Open-source prototype for small publishers. Reference publisher: **expertcareers.net** (website property).

## Current milestone: Cloudflare display ad server scaffold

The `feat/cloudflare-adserver-mvp` branch contains a minimal **demo-only** ad server, *not* a production deployment.

- Cloudflare Worker: `src/worker.js` (ad decisions, impressions, click redirects, hosted JavaScript tag)
- D1 schema: `migrations/0001_init.sql`
- Demo campaign: `demo/seed.sql`
- Website snippet and deployment guide: `docs/adserver-setup.md`
- Eligibility tests: `tests/eligibility.test.mjs`

### Quick start

```sh
npm install
npx wrangler login
npx wrangler d1 create publisher-connect-db
# Copy database_id into wrangler.toml
npm run db:local
npx wrangler d1 execute publisher-connect-db --local --file=./demo/seed.sql
npm run dev
npm test
```

### Reference architecture — Option A

| Layer | Service |
| --- | --- |
| Existing website and domain | GoDaddy (retain) |
| API and ad serving | Cloudflare Workers |
| Campaign/creative/placement database | Cloudflare D1 |
| Dashboard, if needed | Cloudflare Pages |
| Source control | GitHub |

### Initial product decisions

- Property: website
- First format: display banner, 300×250
- Next format: native sponsored job card
- AdCP integration: **not implemented yet**
- SSP/OpenRTB integration: **not implemented**
- Admin dashboard: **not implemented**
- Live financial billing: **not supported**

**Security note:** This is an educational demo. Browser Origin checks are not authorization; impression accounting is not concurrency-safe, and fraud, consent, campaign management and tenant isolation remain unimplemented. Do not serve paid campaigns until hardened. See [setup and blockers](docs/adserver-setup.md).
