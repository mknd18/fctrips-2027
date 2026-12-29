---
id: DOC-REQ-QUESTIONS
status: Living. Delete a row when it is answered and record the answer where it belongs
load_when: [about to assume something; planning the CRM]
verified: 2026-12-23
---

# Open Questions for Mukesh

"Until then" is what an agent does in the meantime.

## Needed before the CRM starts

| No. | Question | Until then |
| --- | --- | --- |
| Q-01 | May the CRM build start? | No CRM code |
| Q-02 | Which roles will staff have, and what may each do? Fill the table in [`../security/security-model.md`](../security/security-model.md) | `admin` only |
| Q-03 | Do staff see all leads, or only their own? | Not built |
| Q-04 | Do these lead stages fit: new, contacted, qualified, proposal sent, negotiation, then converted, lost or garbage? | Proposed list in [`../domain/state-machines.md`](../domain/state-machines.md) |
| Q-05 | What will the CRM's address be? Login cookies depend on it | Undecided |
| Q-06 | What does "converted" mean, and does the CRM need quotations, bookings or payments? | None modelled |
| Q-07 | Should customers have accounts? Registration is open today, and nothing uses it | Leave as is |

## Business facts

| No. | Question | Until then |
| --- | --- | --- |
| Q-08 | What is the exact registered company name? (C-06) | No legal text changes |
| Q-09 | Which cancellation band do day 30 and day 15 fall in? (C-09) | No code calculates charges |
| Q-10 | Are MICE packages the `corporate` category? (C-11) | Assumed yes, marked GUESS |
| Q-11 | For CAC China, Chinaplas, China Glass and Rubber Tech China: nights, departure city, plan, hotel and exclusions | No page is published |
| Q-12 | What is the third new fair in task WEB-07? | Waiting |
| Q-13 | Do job codes or booking numbers exist at FCTRIPS? (C-03) | No such field |
| Q-14 | Are there SRS documents or questionnaires to add? | This pack is based on the code, the brief and the policy pages |

## Technical

| No. | Question | Until then |
| --- | --- | --- |
| Q-15 | Agree with ADR-0003 (worker stays in the API)? | Stays in the API |
| Q-16 | Agree with the methods in ADR-0005, 0006 and 0007? | Not built |
| Q-17 | On the server: which PM2 file is used, is MongoDB a replica set, which Node, Redis and MongoDB versions, is there a backup? | Marked UNKNOWN |
| Q-18 | How long are leads kept? | Kept forever |
| Q-19 | May the API docs page be opened on the live server? (ADR-0009) | Off there |
