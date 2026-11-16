# AdCP property types and publisher identifiers

Status: Publisher Connect research note (2026-11-16). Verify against the selected AdCP registry/schema version before using as a strict validator.

## Property versus product

A **property** is a publisher-owned or publisher-authorized media destination where ads appear. An **advertising product** is the opportunity a seller makes available on that property. A **creative format** describes the ad material. These are separate dimensions.

## High-level property categories

| Property category | Illustrative identifier | Example |
| --- | --- | --- |
| Website | Domain / website URL | Job board, news website |
| Mobile application | iOS bundle / Android package / app-store identifier | Job-search mobile app |
| Connected TV (CTV) | Streaming-app or channel identifier | Streaming TV application |
| Digital out-of-home (DOOH) | Screen/network/location identifier | Retail screen network |

**Schema caution:** These are the commonly documented high-level categories, not a guarantee that the strings `website`, `mobile_app`, `ctv` and `dooh` are accepted in every AdCP endpoint or version. Use the official registry and versioned schema to determine exact field names and values.

Other property identifiers may include subdomains, podcast RSS feeds, and platform-specific channel IDs. **Identifiers are not additional high-level property types.**

## Job-board example

Fictional publisher: JobNest (`jobnest.example`).

- Property category: website
- Property identifier: verified domain `jobnest.example`
- Product A: sponsored job-search result (candidate native creative)
- Product B: 300x250 job-board banner (display creative)
- Pricing: seller-defined and subject to supported protocol fields
- Delivery: publisher's ad server / sponsored-results system, **not** the AdCP endpoint itself

A job board does **not** need a new property category called `job_board`. Recruitment specialization belongs in the advertising product, its targeting/creative requirements and any job-specific adapter.

## Publisher Connect implementation rules

1. Verify domain or app ownership before publishing inventory.
2. Record the property's stable ID, identifier, owner, and authorized seller agent.
3. Keep property metadata separate from products, creative formats, pricing, and media buys.
4. Support one publisher with multiple properties and multiple products per property.
5. Consult the property's authorized-agent discovery/registry records where available; do not assume a public listing proves authorization.
6. Do not hardcode speculative property-type enumerations into the AdCP wire schema.

## Sources / verification

- [AdCP documentation](https://docs.adcontextprotocol.org/)
- [Agentic Advertising registry](https://agenticadvertising.org/registry/)
- [AdCP project](https://github.com/adcontextprotocol)

Validate the exact property and identifier definitions against the **pinned AdCP version** before production use.
