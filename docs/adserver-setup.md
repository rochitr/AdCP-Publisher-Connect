# Cloudflare ad server — design specification (not implemented)

**Status:** Documentation only. No ad server has been built or deployed. Fictional reference publisher: **expertcareers.net**.

## Goal and boundaries

Build a lightweight, open-source, Cloudflare-based display ad server for a small website with no existing advertising infrastructure. Keep the existing GoDaddy-hosted website unchanged except for an optional advertising placement tag.

**Initial scope:** website property, one 300×250 display placement, static image creative, manually approved campaign, CPM-oriented reporting, demo impression/click tracking. **Out of scope:** AdCP seller endpoint (later phase), OpenRTB, SSP integration, job-feed delivery, CPC/CPA billing, payments, advanced targeting, production billing and fraud detection.

## Reference architecture (Option A)

| Layer | Proposed service | Purpose |
| --- | --- | --- |
| Existing website and domain | GoDaddy | Serve expertcareers.net and manage DNS |
| Ad tag and admin frontend | Cloudflare Workers static assets / optional Pages | Request and display approved ads |
| Ad decision and tracking API | Cloudflare Workers | Select creative, validate requests and record events |
| Relational data | Cloudflare D1 | Store publisher, placements, campaigns, creatives, decisions, events |
| Creative images | Static assets initially; R2 later | Host approved image creatives |
| Source control | GitHub | Review specifications and future code |

Cloudflare Workers and D1 free tiers have usage limits. Confirm quotas, SDK/runtime compatibility and production costs before deployment.

## Publisher onboarding workflow

1. Register publisher identity and website domain.
2. Verify ownership via DNS TXT record or site-hosted verification token.
3. Define a website property and one 300×250 placement (e.g. `expertcareers-sidebar-300x250`).
4. Set the proposed CPM rate, campaign approval policy and allowed creative type.
5. Generate a publisher-scoped JavaScript tag and install it on a test page.
6. Create a demo campaign and upload or link a reviewed static image.
7. Approve the campaign, simulate delivery and verify impression/click reporting.
8. After security validation, enable production serving and later connect an AdCP seller interface.

## Minimum data model (proposed)

| Table | Important columns |
| --- | --- |
| publishers | id, domain, verification_status, created_at |
| publisher_users | id, publisher_id, email, role |
| placements | id, publisher_id, code, width, height, status |
| products | id, placement_id, pricing_model, rate_minor_units, currency, status |
| buyers | id, external_identity, authorization_status |
| campaigns | id, publisher_id, buyer_id, start_at, end_at, budget_minor_units, status |
| creatives | id, campaign_id, placement_id, asset_url, destination_url, review_status |
| approvals | id, campaign_id, approver_id, decision, decided_at |
| ad_decisions | id, campaign_id, creative_id, placement_id, issued_at, expires_at |
| ad_events | id, decision_id, type, occurred_at, dedupe_key |
| audit_events | id, publisher_id, actor, action, occurred_at |

Use foreign keys, tenant-scoped queries, indexes, constrained campaign states and exact integer monetary amounts. Define retention policies before collecting live user data.

## Proposed API contracts (not implemented)

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | /v1/publishers | Create publisher |
| POST | /v1/publishers/{id}/verify | Verify domain |
| POST | /v1/placements | Configure ad placement |
| POST | /v1/campaigns | Create draft campaign |
| POST | /v1/campaigns/{id}/approval | Approve/reject campaign |
| POST | /v1/ads/decision | Return eligible creative for placement |
| POST | /v1/events/impression | Validate and record impression |
| GET | /v1/click/{token} | Validate token and redirect |
| GET | /v1/reports | Return delivery metrics |
| GET | /health | Service health |

Publisher management routes require authentication and tenant authorization. Ad requests and event reports need signed short-lived tokens, validation and rate limiting. A browser Origin header is **not** authentication.

## Ad decision lifecycle

1. Website tag requests an ad for a known placement.
2. Server validates publisher, placement and request constraints.
3. Selects a campaign that is approved, active, in date, under cap and compatible with the placement.
4. Returns a reviewed image creative and opaque signed click/impression references.
5. Browser safely renders the creative; a defined visibility rule triggers a measurement event.
6. Server deduplicates events and records delivery with concurrency-safe accounting.
7. Reporting aggregates impressions and clicks; billable events require separate audited definitions.

Avoid accepting arbitrary HTML/JavaScript creatives in the initial release. Validate destination URLs against open-redirect and malicious-URL risks.

## Minimum acceptance criteria

- Domain ownership must be verified before publishing inventory.
- A configured placement can request an approved test creative.
- Paused, expired, unapproved or capped campaigns are never selected.
- A test image displays on a publisher-controlled page.
- Duplicate impression requests cannot double count.
- Tracking endpoints reject invalid/expired tokens.
- A publisher cannot access another publisher's data.
- Reporting distinguishes simulated events from live/billable events.
- No campaign is activated without publisher approval.

## Security and launch blockers

Consent/privacy compliance, creative review, bot/fraud controls, rate limiting, concurrent budget enforcement, idempotency, tenant isolation, secure secrets, auditability, logging, observability and disaster recovery are required before real paid delivery.

## Implementation sequence (future)

1. Schema, migrations and local fixtures.
2. Ad decision API and signed event tokens.
3. JavaScript tag and test creative.
4. Approval and publisher administration.
5. Automated tests, security review and Cloudflare deployment.
6. Separate AdCP seller integration and conformance tests.

## References

- [Cloudflare Workers](https://developers.cloudflare.com/workers/)
- [Cloudflare D1](https://developers.cloudflare.com/d1/)
- [Wrangler](https://developers.cloudflare.com/workers/wrangler/)
- [Cloudflare Pages](https://developers.cloudflare.com/pages/)
- [AdCP documentation](https://docs.adcontextprotocol.org/)
