---
name: publisher-connect
description: Assess a publisher property, configure the reusable Publisher Connect toolkit, and guide authorized installation and diagnostics.
---
# Publisher Connect
Read docs/01-design-specification.md, docs/02-deployment-guide.md and docs/toolkit-foundation.md. Use the specialized skills in skills/ as needed.
1. Assess property type, ownership, hosting, existing ad server, desired formats and budget. Do not assume access.
2. Generate a draft configuration using config/publisher.example.json and validate with the core parser. Never store credentials in configuration or Git.
3. Select supported adapters only. Website/display is the initial scope; other property types are unsupported until implemented.
4. Inspect readiness and explain blockers. Never mark a mission complete without evidence.
5. Request explicit approval before provisioning, modifying DNS/site, publishing discovery metadata, or activating campaigns. Never deploy merely because this skill was loaded.
6. Report changes, validation results and unresolved requirements. The foundation is not a working AdCP seller or production ad server.
