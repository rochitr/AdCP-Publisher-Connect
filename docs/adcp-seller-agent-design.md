# AdCP seller-agent design — Publisher Connect

**Status:** Proposal for review; documentation only. No seller agent, endpoint, registry entry or live integration has been deployed.

**Reference publisher:** expertcareers.net (fictional job-board scenario)
**Property:** Website
**Initial advertising product:** 300×250 display banner (CPM)
**Future product:** Native sponsored job card (separate recruitment-specific adapter)

## 1. Objective

Expose approved publisher inventory to authorized AdCP-compatible buyer agents while keeping ad delivery, impression measurement and campaign activation in a replaceable ad-serving backend. The seller agent is the **control plane**, not the ad server.

## 2. Components and responsibilities

| Component | Responsibility |
| --- | --- |
| Publisher identity and property registry | Verify website ownership and seller authorization |
| Inventory/product catalog | Map a verified website placement to an AdCP-advertised product |
| AdCP protocol adapter | Handle versioned discovery, media-buy and reporting tasks |
| Buyer identity and access policy | Authenticate buyer and authorize per-publisher actions |
| Media-buy orchestration | Validate budget, dates, pricing, product eligibility, idempotency |
| Approval workflow | Require publisher approval before activation |
| Ad-server adapter | Convert approved media buys into deliverable campaigns |
| Reporting adapter | Map ad-server metrics to supported AdCP reporting fields |
| Audit log | Record actor, request, decision, state change and timestamp |

### Logical flow

Buyer agent -> AdCP seller endpoint -> authorization -> product catalog -> media-buy validation -> publisher approval -> ad-server adapter -> delivery reporting.

## 3. Proposed product catalog

The catalog below is **Publisher Connect's internal model**, not a normative AdCP schema. Map it to the exact official schema for the pinned protocol version.

| Internal field | Example | Notes |
| --- | --- | --- |
| publisher_id | expertcareers | Verified owner required |
| property_type | website | Confirm version-specific property representation |
| property_domain | expertcareers.net | Fictional reference |
| product_id | expertcareers-display-sidebar | Stable seller-side ID |
| placement_id | expertcareers-sidebar-300x250 | Ad-server mapping |
| format_family | display | Creative requirements validated separately |
| dimensions | 300x250 | Image creative |
| pricing_model | CPM | Seller capability, not universal protocol support |
| currency | USD | Example only |
| rate | TBD | Publisher must approve actual commercial terms |
| availability | TBD | No invented impression forecast |
| approval_required | true | Default for MVP |

Do not publish an unverified property, fabricate audience reach, or claim live availability without a source.

## 4. AdCP protocol scope

**Pin the actual SDK and schema version at implementation time.** AdCP task names and product schemas may change between versions. Do not assume a single task list is universally valid.

| Capability | MVP goal | Verification requirement |
| --- | --- | --- |
| Seller capability discovery | Declare only implemented operations | Versioned schema + conformance |
| Product discovery | Return authorized sellable products | Product schema + access checks |
| Media-buy creation | Validate and persist pending approval | Official task semantics |
| Media-buy retrieval/status | Return truthful lifecycle state | Official response schema |
| Delivery reporting | Return measured or explicitly simulated metrics | Official reporting schema |
| Creative workflow | Initially one reviewed image creative | Confirm applicable creative tasks |

For the 3.1 family, candidate task names include `get_adcp_capabilities`, `get_products`, `create_media_buy`, `get_media_buys`, and `get_media_buy_delivery`. **Treat these as design references until confirmed against a pinned official release.** A future 3.2 adapter may have different operations. Do not claim compliance based on this document.

## 5. Seller endpoint and hosting

- Proposed managed seller URL: `https://seller.publisherconnect.example/` (**illustrative; not registered or live**).
- AdCP transport and endpoint paths must match the pinned official protocol and supported SDK.
- Cloudflare Workers is the preferred infrastructure reference, but runtime compatibility must be verified before selecting it for the seller endpoint.
- If the SDK requires unsupported Node.js behavior or long-running transport semantics, host the seller endpoint on a compatible Node.js service while retaining Workers/D1 for the lightweight ad server.
- Self-hosted deployments use the same core protocol handlers with publisher-specific configuration.

## 6. Authentication and authorization

1. Authenticate buyer agents using a supported, documented mechanism for the chosen transport.
2. Resolve buyer identity to explicit publisher/product permissions.
3. Keep publisher administration authentication separate from buyer authentication.
4. Require human publisher approval for the initial MVP.
5. Use tenant-scoped queries, least-privilege credentials, request limits and immutable audit events.
6. Enforce idempotency for media-buy creation and campaign activation.
7. Never expose database credentials or ad-server secrets to buyers.

## 7. Media-buy lifecycle

1. Buyer discovers approved product.
2. Buyer requests media buy with budget, dates and creative requirements.
3. Seller validates request, permissions, availability and terms.
4. Request is persisted as **pending approval**.
5. Publisher approves or rejects; no activation before approval.
6. Approved order is translated to the ad-server adapter with an idempotency key.
7. Activation result and external IDs are persisted.
8. Buyer queries status and delivery reporting.
9. Pauses, cancellations, failures and expirations are explicit state transitions.

Internal states must be mapped to the protocol version's allowed status model; they are not themselves AdCP enumerations.

## 8. Discovery, domain verification and registration

- Verify control of expertcareers.net before associating it with an agent.
- Confirm the seller has documented authorization to represent the property.
- Prepare an `adagents.json` discovery document **according to the official current specification**; do not invent its structure.
- Publish discovery metadata only after the endpoint exists, passes tests and publisher approval is recorded.
- Evaluate optional property/agent registry listing; registration is not a prerequisite for implementing the open protocol and does not guarantee advertiser demand.
- Treat a fictional domain as an example only; do not claim ownership or register it without authorization.

## 9. Minimum logical data additions

| Table | Essential fields |
| --- | --- |
| seller_agents | id, tenant_id, endpoint, protocol_version, status |
| agent_properties | agent_id, property_id, authorization_status, verified_at |
| buyer_credentials | id, buyer_id, credential_reference, scope, status |
| adcp_products | id, tenant_id, placement_id, public_product_id, state |
| media_buys | id, buyer_id, tenant_id, product_id, budget_minor_units, currency, state, idempotency_key |
| media_buy_approvals | media_buy_id, approver_id, decision, decided_at |
| external_activations | media_buy_id, adapter_id, external_campaign_id, state |
| delivery_snapshots | media_buy_id, period_start, period_end, impressions, clicks, source, simulated |
| audit_events | tenant_id, actor, action, resource_id, occurred_at |

Align with the existing ad-server design to avoid duplicate campaign or approval records.

## 10. Acceptance criteria before any public registration

- Publisher domain ownership and seller authorization verified.
- Official SDK version and transport documented.
- Buyer authentication and product access restrictions tested.
- Product discovery returns only approved products.
- Duplicate media-buy requests do not create duplicate campaigns.
- Publisher approval gates activation.
- Ad-server adapter reports real status; simulated data clearly labeled.
- Cross-tenant access tests pass.
- Applicable official AdCP conformance tests pass.
- Discovery document validated against current specification.
- Publisher explicitly approves publication of endpoint and property metadata.

## 11. MVP exclusions

No live advertiser demand guarantees, OpenRTB bidder, SSP connections, automatic settlements, CPC/CPA billing, sponsored-job ranking, job feeds, apply attribution, or autonomous activation of paid campaigns.

## 12. Implementation plan (later, not part of this PR)

1. Verify official protocol release, SDK compatibility and transport.
2. Define schema mappings and test fixtures.
3. Implement discovery and read-only catalog.
4. Add authenticated media-buy workflow and publisher approval.
5. Integrate ad-server adapter and delivery reporting.
6. Run conformance and security tests.
7. Publish authorized discovery metadata and optionally register the property/agent.

## References

- [AdCP documentation](https://docs.adcontextprotocol.org/)
- [AdCP project repositories](https://github.com/adcontextprotocol)
- [Agentic Advertising registry](https://agenticadvertising.org/registry/)
- [Cloudflare Workers](https://developers.cloudflare.com/workers/)
