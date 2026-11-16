# 02 — Publisher Connect consolidated deployment guide

**Status: future deployment plan only. Do not execute until the design is approved.**
This single document consolidates all post-design work. It is not evidence that any account, database, ad server, AdCP endpoint or registration exists.

Reference publisher: **expertcareers.net**. Website stays on GoDaddy initially. Option A uses Cloudflare Workers, D1 and optionally Pages/R2. Alternate seller-agent hosting may be needed if the official SDK is incompatible with Workers.

## How to use this guide

Complete steps in order. For each stage record: **owner, prerequisites, actions, artifacts, validation, rollback, approval**. Do not enable live paid advertising until production gates are passed.

## Step 1 — Publisher onboarding and verification

**Prerequisites:** Website owner authorization, DNS or site-file access, agreed privacy policy.
**Actions:** Create publisher identity; confirm ownership by DNS TXT/site token; register website property; define 300×250 placement and commercial/approval rules.
**Artifacts:** Verified property record, inventory description, authorization record.
**Validation:** Ownership challenge succeeds; unverified domains cannot publish inventory.
**Rollback:** Revoke verification/authorization and disable products.
**Approval:** Publisher owner.

## Step 2 — Cloudflare environment

**Prerequisites:** Approved architecture, Cloudflare account, access controls, quotas reviewed.
**Actions:** Create Worker project and D1 database; configure environments, secrets, DNS and TLS; optionally Pages for admin UI and R2 for images; configure GitHub deployment workflow with manual production approval.
**Artifacts:** Infrastructure configuration and environment inventory.
**Validation:** Secure health check, least-privilege access, secret isolation and rollback tested.
**Rollback:** Disable Worker routes and restore previous deployment.
**Approval:** Technical owner.

## Step 3 — Database and backend APIs

**Prerequisites:** Approved logical schema and security model.
**Actions:** Define migrations for publisher, property, placement, product, buyer, campaign/media buy, creative, approval, decisions, events and audit. Implement authenticated publisher-management APIs and tenant isolation.
**Artifacts:** Migrations, API contract, test fixtures, access policy.
**Validation:** CRUD, authorization, cross-tenant denial, migration rollback and audit tests.
**Rollback:** Restore backup and revert compatible migrations.
**Approval:** Technical owner.

## Step 4 — Lightweight ad server

**Prerequisites:** One verified placement and approved test creative.
**Actions:** Implement ad decision eligibility, campaign caps, reviewed image creative response, click redirects, signed event tokens, impression deduplication, reporting and safe browser tag. Use one 300×250 banner on a controlled page.
**Artifacts:** Ad-server service, tag, demo campaign, monitoring and test reports.
**Validation:** Active/paused/expired campaigns, caps, duplicate events, redirect safety and simulated reporting.
**Rollback:** Remove/disable tag and pause campaigns.
**Approval:** Publisher and technical owner.

## Step 5 — AdCP seller-agent integration

**Prerequisites:** Working test ad server, approved seller-agent design, pinned official AdCP version and supported transport.
**Actions:** Implement capabilities, product discovery, authenticated media-buy creation/retrieval, publisher approval, activation adapter and delivery reporting using versioned official schemas.
**Artifacts:** Seller endpoint, schema mappings, auth policies, conformance test results.
**Validation:** Authorized test buyer discovers product; rejected orders never activate; idempotency and status reporting pass.
**Rollback:** Disable seller endpoint and pause pending activations.
**Approval:** Technical and publisher owners.

## Step 6 — Authorized discovery and optional registration

**Prerequisites:** Verified domain and seller authorization, conformance tests passed, public endpoint security review.
**Actions:** Create and validate `adagents.json` per current official spec, publish on the verified property, optionally register agent/property where supported, and test discovery independently.
**Artifacts:** Discovery document, registry references (if applicable), authorization evidence.
**Validation:** External test buyer resolves authorized seller endpoint; no unverified property appears.
**Rollback:** Remove discovery publication and revoke authorization.
**Approval:** Domain/publisher owner.

## Step 7 — Production readiness and launch

**Prerequisites:** Legal/commercial review, billing and measurement policy, privacy consent plan, monitoring, backups, abuse response and financial controls.
**Actions:** Threat model, penetration/security tests, load testing, fraud controls, concurrency-safe caps, observability, incident/rollback runbook and controlled traffic ramp.
**Artifacts:** Go/no-go checklist, operational runbook, audit evidence.
**Validation:** Security, reliability, financial reconciliation and publisher acceptance tests pass.
**Rollback:** Disable paid campaigns, revert deployment, preserve audit logs.
**Approval:** Explicit business and technical go-live authorization.

## Step 8 — Future recruitment advertising extension (not MVP)

**Prerequisites:** Stable display workflow and commercial demand.
**Actions:** Define native sponsored-job product, feed ingestion and expiry, job metadata, sponsored ranking, CPC tracking, apply attribution and DSP-specific adapters.
**Artifacts:** Separate approved extension specification.
**Validation:** No expired jobs served; job click/apply events attributed correctly; billing reconciles.
**Rollback:** Disable native product and restore organic results.
**Approval:** Separate scope approval.

## Final operational checklist

- [ ] Phase 1 design approved
- [ ] Publisher website ownership verified
- [ ] Cloudflare or alternate infrastructure provisioned
- [ ] Database/API security validated
- [ ] Display ad server and tag tested
- [ ] AdCP version and seller endpoint conformance validated
- [ ] Discovery/registration authorized
- [ ] Privacy, security, monitoring and billing controls signed off
- [ ] Production go-live explicitly approved

## Sources and supporting references

- [Primary design specification](01-design-specification.md)
- [Detailed ad-server design](adserver-setup.md)
- [AdCP docs](https://docs.adcontextprotocol.org/)
- [Cloudflare Workers](https://developers.cloudflare.com/workers/)
- [Cloudflare D1](https://developers.cloudflare.com/d1/)
