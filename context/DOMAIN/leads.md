# Enquiries and leads

One record, model `Lead` (`apps/api/src/models/lead.model.ts`), created by the public `POST /api/v1/enquiry`.

## Facts

- Required: `fullname`, `email`, `phone`. Optional: `message`, `travelDate` (not in the past), `travellerCount`, `package`, `packageQuery`, `geoLocation`, `meta`.
- Staff fields already in the model: `status`, `assigned`, `priority`, `notes`, `logs`. **Use them. Do not add parallel ones.**
- The API always saves `status: new` and `source: website_contact_form`, whatever was sent.
- No route reads, assigns or updates a lead. No code moves a status. Staff see leads only as email.
- Two enquiries from one person are two leads. Nothing merges them.
- `ELeadStatus` has 18 values. A shorter list and its moves are **PROPOSED** in [`../../docs/domain/state-machines.md`](../../docs/domain/state-machines.md).

## Traps

- A note may be 500 characters in `dto/lead.dto.ts` and 1,000 in the model. The smaller limit applies.
- `priority` is a number in the model. The `ELeadPriority` enum (low to critical) is not used. Decide which before building a priority control.
- `controllers/enquiry.controller.ts`, `models/enquiry.model.ts` and `constants/lead.constants.ts` are dead code with different fields and statuses.

## Personal data

Leads hold name, phone, email, location and sometimes IP address. Only signed-in staff may see them. Never put them in logs, test files or a public response.

## UNKNOWN

Who sees which leads, how fast a lead must be answered, what "converted" means without a booking record, and how long leads are kept. See [`../../docs/requirements/open-questions.md`](../../docs/requirements/open-questions.md).
