# Security Policy

## Supported Versions

CodeHive is currently in active early development following [SRS.md](./SRS.md). Security fixes apply to the latest `main` branch.

## Reporting a Vulnerability

Please **do not** disclose security vulnerabilities publicly in GitHub Issues or Pull Requests.

Instead, report potential vulnerabilities privately to the repository maintainers (for example, via GitHub Security Advisories on the repository's **Security** tab once enabled). Please include:

- A clear description of the vulnerability and affected files/endpoints
- Steps to reproduce or proof-of-concept details
- Potential impact (e.g., auth bypass, RBAC escalation, injection, data exposure)

## Security Baseline for Contributors

All contributions must comply with `SRS.md` Section 4 (`NFR-02: Security`):

- Hash passwords with `bcrypt` (never store plaintext credentials).
- Validate all request inputs at the route/validation boundary.
- Enforce authentication and role-based access control (`Guest`, `Registered Student`, `Group Moderator`, `Administrator`) on protected routes and Socket.IO events.
- Use `HttpOnly`, `Secure`, and appropriate `SameSite` cookie flags for production auth cookies.
- Apply rate limiting to authentication and sensitive endpoints.
- Validate uploaded file types and sizes before storing via external object storage (Cloudinary).
- Never commit secrets, keys, tokens, or `.env` files to version control.
