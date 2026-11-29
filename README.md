# AdCP-Publisher-Connect

Publisher Connect is a proposed reusable, publisher-installed AdCP integration toolkit. The initial TypeScript foundation is not yet deployable; no live reference-site deployment is planned.

## Strategy-game Command Center

![Publisher Connect tactical map](assets/command-center.svg)

Static design preview: the eventual UI will use React, TypeScript, Vite and SVG. Readiness must be backed by verified evidence.

## Core skills and starter code

- [Publisher Connect skill](SKILL.md)
- [Publisher assessment](skills/publisher-assessment/SKILL.md)
- [Deployment planning](skills/deployment-planning/SKILL.md)
- [Operations diagnostics](skills/operations-diagnostics/SKILL.md)
- [Toolkit foundation and limitations](docs/toolkit-foundation.md)
- [Example configuration](config/publisher.example.json)

Local validation only (Node.js 22): `npm install`, `npm run check`, `npm test`. No cloud deployment commands are included.

## Earlier architecture and design references

Publisher Connect is a proposed hybrid, self-hosted or managed AdCP seller integration for small publishers.

## Reference publisher

- Fictional publisher: **expertcareers.net**
- Property category: **Website**
- Existing website hosting: **GoDaddy** (retain for the prototype; no migration required)
- Initial ad format proposal: **300×250 display banner (CPM)**; next, **native sponsored-job cards** (CPC, requiring job-specific delivery and tracking).

## Reference infrastructure — Option A (proposed, not deployed)

| Layer | Tool | Role |
| --- | --- | --- |
| Domain and existing website | GoDaddy | Keep current site and DNS |
| Dashboard/static assets | Cloudflare Pages | Optional separate publisher administration UI |
| API / ad decisions / tracking | Cloudflare Workers | Lightweight serverless backend |
| Database | Cloudflare D1 | Publishers, placements, products, media buys, approvals, delivery records |
| Source control and deployments | GitHub | Versioning, reviews, deployment integration |

**Status:** Architecture reference only. No Cloudflare infrastructure has been provisioned. Validate current free-tier limits and AdCP SDK compatibility with Workers before implementation.

### Open-source ad-serving options

1. **Lightweight Worker-based ad server (MVP preference):** Build and open-source minimal display-ad decisions, creative rendering, tracking and budget controls; not a production-grade ad server by default.
2. **Revive Adserver:** Existing open-source PHP/MySQL ad server for conventional display campaigns. Requires a separate compatible host and a custom AdCP integration adapter; not natively deployable on Workers.

AdCP provides media-buy/discovery workflows; it does not itself serve ads. Live ad delivery also requires creative review, event validation, abuse controls, privacy handling and budget enforcement.

## MVP boundaries

First prove website verification, one display placement, approved media buy, test creative delivery and basic reporting. No OpenRTB, payment settlement, live SSP integration or job-feed bidding in the initial release.

## Documentation

- [AdCP inventory types](docs/adcp-inventory-types.md) (pending review in separate PR)
- [AdCP property types](docs/adcp-property-types.md) (pending review in separate PR)

## Cloudflare ad server design (documentation only)

The proposed first publisher is **expertcareers.net**, a website property with a 300×250 display placement. The preferred reference infrastructure is Cloudflare Workers + D1 while retaining GoDaddy website hosting. No application has been built or deployed.

- [Cloudflare ad server design, onboarding, schema, APIs and security requirements](docs/adserver-setup.md)
- Future phase: native sponsored-job cards and AdCP seller-agent integration.

## Next design phase — AdCP seller agent

- [AdCP seller-agent architecture, inventory catalog, media-buy workflow and registration checklist](docs/adcp-seller-agent-design.md)

This is documentation only; no seller endpoint or registration has been deployed.

## Primary project guides

**Design references: initial starter implementation added; no deployment.**

- [01 — Design specification](docs/01-design-specification.md): decisions, scope, architecture, data model, acceptance criteria and open questions.
- [02 — Consolidated deployment guide](docs/02-deployment-guide.md): future onboarding, infrastructure, ad serving, AdCP integration, discovery and go-live gates in one document.

Existing detailed research and design documents remain as supporting references. No implementation is authorized by these guides.

## Local interactive Command Center

Run `npm install`, `npm run check`, `npm test`, then `npm run dev`. See [local sandbox guide](docs/local-command-center.md). Browser drafts and sample approvals are not live operations.
