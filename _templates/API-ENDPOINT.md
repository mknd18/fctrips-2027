# <METHOD> /api/v1/<path>

- **Purpose:**
- **Called by:** website | CRM
- **Access:** public | permission `<name>`. Rows visible: <rule>

**Input**

| Field | Type | Required | Limit |
| --- | --- | --- | --- |

**Answers**

| Status | When | Body |
| --- | --- | --- |
| 200 or 201 | | <Fields, listed> |
| 400 | Bad input | |
| 401, 403 | | |
| 404 | Unknown, deleted or hidden | |
| 409 | Duplicate, stale version, move not allowed | |

- **Saves:** <Documents, in one update or more>
- **Sent twice:** <What happens>
- **Then:** <Job, log entry, event>
- **Personal data in the answer:** <None, or which and why>
