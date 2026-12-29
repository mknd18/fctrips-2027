# Security check

Use it for any change to a route, login, roles, customer data, uploads, logs or server config. Known weak points: [`../../docs/architecture/security-architecture.md`](../../docs/architecture/security-architecture.md).

- [ ] The route is on the right side of the auth line. If it is public, it is meant to be, and it is listed in [`../../docs/api/endpoints.md`](../../docs/api/endpoints.md).
- [ ] The API checks the role itself. Called without a token it answers 401, and with the wrong role 403.
- [ ] Hidden records stay hidden: another person's id gives 404.
- [ ] Every body field passes Joi. Query values are turned into numbers, ids or listed values before they reach a filter.
- [ ] A public form cannot set staff fields such as `status`, `role` or `assigned`.
- [ ] The response is built field by field. No password hash, code, token, or staff email.
- [ ] Logs and jobs hold no token, reset link, password or contact details.
- [ ] Errors do not reveal whether an account exists.
- [ ] An upload is checked for type and size, gets a new name, and cannot be run.
- [ ] No secret is in code, a document or a test. New ones go in `.env`, and only the name is written down.

**If you find a secret in a file:** do not copy or print it. Tell Mukesh which file and which kind. Removing it is not enough: it must be changed where it is used.
