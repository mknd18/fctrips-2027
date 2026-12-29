---
id: DOC-DOMAIN-ENTITIES
status: Confirmed from code, including trade fair details
sources: [apps/api/src/models, docs/database/schema-strategy.md]
load_when: [new to the domain; naming anything]
verified: 2026-12-22
---

# Core Entities

| Entity | Meaning |
|---|---|
| Destination | A place FCTRIPS sells trips to. A package has one |
| Package | A sellable trip at `/package/[slug]`: leisure, tradefair, corporate or educational |
| Trade fair details | Fair name, dates, city and venue attached to a tradefair package |
| Post | A blog article |
| Lead | One enquiry from one person, from the website or added by staff |
| Lead note / log | What staff wrote / what the system recorded. Both are stored inside the lead |
| User | A person who can log in. Staff are admin, manager, editor or worker |

Relations and how sure each entity is: [`domain-model.md`](domain-model.md). Fields: [`../architecture/data-model.md`](../architecture/data-model.md).

Use **lead** in the CRM and API. **Enquiry** is only the public form and its endpoint.
