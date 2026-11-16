# AdCP-Publisher-Connect

**Status: planning and documentation only. No application has been built or deployed.**

Publisher Connect is a proposed hybrid, self-hosted or managed AdCP seller integration for small publishers.

## Fictional reference publisher

- Domain: **expertcareers.net**
- Property: **website**
- Current hosting assumption: GoDaddy (retain; do not migrate for the prototype)
- First proposed ad type: **300×250 display banner**
- Next proposed ad type: native sponsored-job card

## Reference architecture — Option A (not provisioned)

| Layer | Proposed technology |
| --- | --- |
| Existing publisher website and DNS | GoDaddy |
| Optional admin frontend | Cloudflare Pages |
| Ad-serving API, tracking, future AdCP interface | Cloudflare Workers (compatibility to verify) |
| Database | Cloudflare D1 |
| Creative assets | Workers static assets; optional R2 |
| Source control and reviews | GitHub |

This is an architecture option, not a deployment decision. Confirm current quotas and production suitability before implementation.

## Documentation

- [Cloudflare ad server design specification](docs/adserver-setup.md)
- [AdCP inventory types](docs/adcp-inventory-types.md) — proposed in separate PR
- [AdCP property types](docs/adcp-property-types.md) — proposed in separate PR

## Proposed milestones

1. Publisher onboarding, website verification and display placement
2. Lightweight ad-serving decisions, creative delivery and reporting
3. AdCP seller interface and buyer integration
4. Native sponsored-job and recruitment-specific adapters

No source code, migrations, test suite or deployed service is included at this stage.
