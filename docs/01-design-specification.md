# 01 — Publisher Connect design specification

**Status:** Phase 1 design draft for approval. **No code, infrastructure, registration, or deployment is authorized by this document.**
**Reference scenario:** expertcareers.net, a fictional small job-board publisher without existing ad-serving infrastructure.
**Last reviewed:** 2026-11-16.

## 1. Problem and objective

Small publishers cannot easily expose inventory to AdCP-compatible buyer agents without technical resources. Publisher Connect aims to provide a reusable seller-agent control plane, publisher onboarding and a replaceable ad-delivery adapter. For publishers without an ad server, an optional minimal display-ad server will be designed.

**Success scenario:** An authorized test buyer discovers one verified website advertising product, submits a test media buy, publisher approves it, a reviewed banner is delivered, and simulated delivery results are available. This is not a promise of real advertiser demand.

## 2. Decisions register

Status vocabulary: **Approved** = user-selected design direction; **Proposed** = not yet finalized; **Open** = requires validation.

| Decision | Status | Rationale / next action |
| --- | --- | --- |
| Fictional reference publisher: expertcareers.net | Approved | Scenario identity only; domain ownership unverified |
| Property category: website | Approved | Suitable for a job board |
| First ad format: 300×250 display banner | Proposed | Simplest end-to-end delivery test |
| Native sponsored job cards | Proposed (later) | Requires ranking, feeds and CPC attribution |
| Keep existing GoDaddy hosting | Approved as baseline | No site migration needed for the prototype |
| Cloudflare Workers + D1 (Option A) | Reference option | Check free-tier quotas, D1 limits, and AdCP SDK runtime compatibility |
| Managed-first with self-hosted capability | Proposed | Shared core with deployment-specific adapters |
| Open-source lightweight ad server | Proposed | Build only minimum delivery functionality; compare Revive if needs grow |
| Manual campaign approval | Proposed | Default before paid activation |
| AdCP version and transport | Open | Pin official SDK/spec version and conformance requirements at implementation |
| Public registration / adagents.json | Open | Only after ownership, authorization and endpoint validation |
| Commercial terms, currency, rate | Open | Never invent prices or availability |

## 3. Product boundaries

### MVP includes
- Publisher identity, website ownership verification and property record.
- One 300×250 display placement and internal advertising product catalog.
- One reviewed static image creative, manual approval and basic campaign eligibility.
- Lightweight ad decision, safe rendering, deduplicated impression/click events, and clearly labeled test reporting.
- AdCP seller-agent product discovery, authenticated media-buy request, status and delivery reporting **after the ad server is validated**.
- Audit trail and buyer/publisher access controls.

### Excluded from MVP
OpenRTB real-time bidding; SSP partnerships; payments and settlements; guaranteed fill; job feeds; sponsored-job ranking; CPC/CPA billing; apply attribution; automated yield optimization; unrestricted third-party scripts.

## 4. Architecture

**Publisher site (GoDaddy)** -> **JavaScript placement tag** -> **ad-serving API (proposed Cloudflare Worker)** -> **D1 data store**.

**AdCP buyer agent** -> **seller-agent endpoint** -> **authorization + product catalog + media-buy approval** -> **ad-server adapter** -> **delivery and reporting**.

AdCP is the buying/control plane. The ad server is the delivery plane. The website itself is neither the seller agent nor the database.

Cloudflare Workers may not support all selected AdCP SDK/transport requirements; if not, use a compatible Node.js runtime for the seller endpoint while retaining Workers/D1 for ad delivery.

## 5. Data model (logical, not migrations)

| Entity | Minimum attributes |
| --- | --- |
| Publisher | id, domain, verification_status |
| PublisherUser | id, publisher_id, role, identity |
| Property | id, publisher_id, type, identifier, verified_at |
| Placement | id, property_id, dimensions, status |
| Product | id, placement_id, pricing_model, rate, currency, availability_status |
| Buyer | id, authenticated_identity, scopes |
| MediaBuy/Campaign | id, product_id, buyer_id, budget, dates, lifecycle_status, idempotency_key |
| Creative | id, campaign_id, format, asset_url, destination_url, review_status |
| Approval | media_buy_id, publisher_user_id, decision, timestamp |
| AdDecision | id, campaign_id, placement_id, creative_id, issued_at |
| DeliveryEvent | id, decision_id, type, occurred_at, dedupe_key |
| AuditEvent | actor, tenant_id, resource, action, timestamp |

All tenant-owned entities must be tenant-scoped. Financial amounts use integer minor units or exact decimals. Real event storage needs retention and privacy controls.

## 6. API boundaries (proposed, not implemented)

**Publisher management:** registration, domain verification, placement/product setup, campaign approvals, reports.

**Ad serving:** `POST /v1/ads/decision`, validated impression event, tokenized click redirect, health check. Exact routes are internal design choices, not AdCP tasks.

**AdCP seller:** official version-specific capability discovery, product discovery, media-buy creation/retrieval and delivery reporting. Use the official SDK/schema and test conformance before claiming support.

## 7. Security, governance and compliance

- Domain ownership and seller authorization required before public discovery.
- Authenticate buyers and admins separately; authorize every tenant and product access.
- Human approval before activation; idempotency prevents duplicate campaigns.
- Validate creative content and destination URLs; do not execute arbitrary advertiser JavaScript.
- Signed event references, deduplication, concurrency-safe budgets, bot protection and rate limits.
- Consent, privacy, logging, retention, monitoring and incident response before live traffic.
- Simulated data must never be presented as actual delivery or billable results.

## 8. Acceptance criteria

1. A verified website property has one approved product and placement.
2. An authorized test buyer can discover the product using the selected AdCP version.
3. A test media buy is persisted once and cannot activate without publisher approval.
4. An approved creative can be delivered to a controlled test page.
5. Impression/click tracking rejects duplicates and invalid tokens.
6. Reporting truthfully distinguishes simulated from live events.
7. Cross-tenant access is blocked; protocol conformance and security tests pass.
8. No production activation or public registration without explicit owner approval.

## 9. Open decisions to confirm before implementation

1. Does expertcareers.net actually allow adding a custom JavaScript tag, and who controls DNS?
2. Is the first ad format 300×250 display and is CPM acceptable for the demonstration?
3. Is the first deployment managed-only, with self-hosting documented for later?
4. What AdCP protocol version, seller-agent SDK and transport are compatible with the selected host?
5. Who approves buyer accounts, creatives and campaigns?
6. What privacy jurisdiction and data-retention rules apply to a future live site?

## References

- [Existing ad-server detailed design](adserver-setup.md)
- [AdCP documentation](https://docs.adcontextprotocol.org/)
- [AdCP project](https://github.com/adcontextprotocol)
- [Cloudflare Workers](https://developers.cloudflare.com/workers/)
- [Cloudflare D1](https://developers.cloudflare.com/d1/)
