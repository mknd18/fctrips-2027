---
id: DOC-DOMAIN-MODEL
status: Entities marked Confirmed are in the code. The rest is as marked
sources: [docs/database/schema-strategy.md]
load_when: [changing how entities relate]
verified: 2026-12-23
---

# Domain Model

## 1. The spine

Destination → Package → Lead → won or lost. Bookings, quotes and payments are not modelled yet.

## 2. Aggregates (saved as one unit)

- **Package:** its itinerary, stays, flights, prices, tags and trade fair details.
- **Lead:** its notes and logs are only added to, never rewritten.
- **Destination** and **Post:** each with its tags.

## 3. Relationships requiring confirmation

- A trade fair package has one fair. A trip covering two fairs would need a change.
- One person who enquires twice is two leads. The CRM shows them together by phone or email.

## 4. How sure each entity is

| Entity | State | Evidence |
| --- | --- | --- |
| User, Destination, Package, Post, Category, Tag, Lead, Newsletter subscriber | Confirmed | Models in `apps/api/src/models/` |
| Lead note, lead log | Confirmed as fields, never written | `lead.model.ts` |
| Role | Confirmed as five names. What each may do is UNKNOWN | `constants/application.ts` |
| Trade fair details on a package | In the code, not live | [`../pending-changes.md`](../pending-changes.md) |
| Permission, workflow transition, audit event | PROPOSED. The brief asks for them, the code has none | ADR-0006, ADR-0007, [`state-machines.md`](state-machines.md) |
| Media (uploaded image) | PROPOSED | [`../database/schema-strategy.md`](../database/schema-strategy.md) |
| Contact and company (a repeat customer, or the business behind a trade fair group) | UNKNOWN. Today a customer is only text on a lead | Needs Mukesh |
| Quotation, booking, traveller, payment, invoice, refund | UNKNOWN. Policy pages mention booking amounts and refunds; nothing models them | Needs Mukesh |
| Supplier, hotel, flight allotment, visa case, fair pass | UNKNOWN. They appear only as text inside packages | Needs Mukesh |
| Job code, production, material, manufacturing rule | **Not FCTRIPS concepts, as far as any source shows.** Do not create them | [`../requirements/source-review.md`](../requirements/source-review.md), C-03 |
