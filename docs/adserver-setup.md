# Cloudflare ad server — demo setup

**Status:** Code scaffold only. Not deployed, production-hardened or connected to AdCP.

## Requirements

Node.js, npm, Cloudflare account, Wrangler login and a GoDaddy-hosted site where a script can be added.

## Steps

1. Run `npm install` and `npx wrangler login`.
2. Run `npx wrangler d1 create publisher-connect-db` and copy the returned database ID into `wrangler.toml`.
3. Run `npm run db:local` and `npm run dev`.
4. Add sample rows with `npx wrangler d1 execute publisher-connect-db --local --file=./demo/seed.sql`.
5. Verify `/health`, and test the decision endpoint from a page served at the configured `PUBLISHER_ORIGIN`.
6. For a remote demo, run `npm run db:remote`, seed remote D1 deliberately, then `npm run deploy`.
7. Install the tag only on a publisher-owned page. The script origin must be the deployed Worker URL.

```html
<div data-pc-placement="expertcareers-sidebar-300x250"></div>
<script async src="https://YOUR-WORKER.workers.dev/sdk.js"></script>
```

The SDK renders an image and counts a demo impression when at least 50% of the image is visible. It is not certified viewability measurement.

## Security and production blockers

- The Worker currently has **no admin UI or authenticated campaign creation**. Seed data is only for the demo.
- Browser Origin checks are not authentication; requests can be spoofed. Add signed short-lived decision/impression tokens and request validation.
- D1 updates across separate statements are not transactional. A concurrent duplicate-impression race can inflate counts. Use atomic transactions/serialization before billing.
- No click fraud protection, privacy/consent system, event retention policy, rate limiting, or audited financial reconciliation.
- No guaranteed pacing, production-quality frequency caps, inventory forecasting, creative moderation, or multi-tenant isolation.
- Do not use this scaffold for paid advertising until the above controls are implemented and tested.
- AdCP seller interface is a **separate future milestone**; no AdCP compliance is claimed.
