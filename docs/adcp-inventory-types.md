# AdCP inventory types and advertising products

Status: Publisher Connect research note (2026-11-16). This is **not** a normative enumeration from AdCP.

## Core distinction

AdCP seller agents expose **advertising products** to buyers. A product describes a purchasable opportunity, including placement, pricing, targeting, and supported creative requirements. A creative format describes the ad asset, while a property identifies the media destination. These are distinct concepts.

AdCP is extensible; **do not treat the categories below as a closed AdCP `inventory_type` enum**. Check the versioned official schemas and the capabilities of the specific seller agent before implementing a field.

## Common advertising inventory / creative families

| Family | Examples | Publisher Connect use |
| --- | --- | --- |
| Display | Web banners, rich media | Initial website integration |
| Native | Sponsored cards, in-feed units | Sponsored jobs, employer cards |
| Video | In-stream, out-stream, connected TV | Future adapter |
| Audio | Streaming and podcast ads | Future adapter |
| Digital out-of-home (DOOH) | Digital signage, billboards | Future adapter |
| Retail / commerce media | Sponsored products, commerce placements | Evaluate model fit; not necessarily a creative-format enum |
| AI / conversational advertising | Sponsored assistant experiences | Experimental; verify protocol support |

The first five describe common creative/delivery families. Retail media and AI-native advertising describe broader use cases; they are **not** guaranteed schema values or universally available seller capabilities.

## Recruitment advertising mapping (proposed, not standardized by AdCP)

| Job-board offering | Property | Candidate format | Additional system required |
| --- | --- | --- | --- |
| Banner on search results | Website | Display | Ad serving and impression tracking |
| Sponsored job card | Website | Native | Job metadata, sponsored ranking, click tracking |
| Featured employer card | Website | Native/display | Employer creative and placement rules |
| Sponsored job distribution | Website or mobile app | Product-specific extension | Job feed ingestion, updates, expiry, attribution |
| CPA/apply campaign | Website or mobile app | Product-specific extension | Application events, postbacks, billing and fraud controls |

**Important:** AdCP manages buying/discovery workflows; it does not by itself implement job feeds, ad serving, job ranking, conversion tracking, or settlement. CPC/CPA pricing and application metrics must be validated against each seller's actual supported capabilities.

## MVP decision

1. Start with display and native products on verified website properties.
2. Build a separate job-advertising adapter for job feed, CPC tracking and apply events.
3. Keep inventory product schema independent of SSP implementation.
4. Only advertise capabilities that the running AdCP seller actually supports.

## Sources / verification

- [AdCP documentation](https://docs.adcontextprotocol.org/)
- [AdCP project](https://github.com/adcontextprotocol)
- [Agentic Advertising registry](https://agenticadvertising.org/registry/)

Before production, validate enumerations, product schema, creative requirements and task names against the **pinned AdCP version**. This document is a design taxonomy, not a copied official schema.
