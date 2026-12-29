---
id: DOC-DOMAIN-STATES
status: PROPOSED. Stages and roles need Mukesh's confirmation
sources: [apps/api/src/constants/application.ts, apps/api/src/controllers/lead.controller.ts]
load_when: [lead or package status work]
verified: 2026-12-22
---

# State Machines

## Lead

| From | To |
|---|---|
| new | contacted, garbage, lost |
| contacted | qualified, lost, garbage |
| qualified | proposal_sent, lost |
| proposal_sent | negotiation, converted, lost |
| negotiation | proposal_sent, converted, lost |
| lost, garbage | contacted (reopen, manager or admin) |
| converted | none |

`lost` needs a reason. Assignment and follow-up are fields (`assigned`, `nextFollowUpAt`), not statuses.

Old values, if any are found in the data: open, pending, assigned → new. follow_up, on_hold → contacted. rejected, cancelled, missed → lost, with the old word as the reason. completed → converted. archived → lost, for review. The current API only ever saves `new`.

## Package, destination and post

| From | To |
|---|---|
| draft | published, archived |
| published | draft (unpublish), archived |
| archived | draft |

The first publish sets `publishedAt`; publishing again keeps it.

## How they are implemented

One transition table per entity in the API. The update filters on the current status and `version`, and adds the `logs` entry in the same write. A move that is not listed returns 409 `INVALID_TRANSITION`.

To change a table here, follow [`../../_sop/CRM/changing-a-state-machine.md`](../../_sop/CRM/changing-a-state-machine.md).

## Account

Read from the code today, not a proposal: registered → confirmed (`accountConfirmation.status`), and any account → blocked (`isBlocked`). No route blocks or unblocks.
