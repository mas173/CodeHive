# Backend Feature Modules

Each directory under `server/src/modules/` implements one domain slice of the `/api/v1/` modular monolith defined in [SRS.md](../../../SRS.md) Sections 5.2 and 7.2.

## Standard Module Layout

```text
<module>/
  <singular>.model.js       # Mongoose schema & indexes
  <singular>.controller.js  # HTTP request/response handling
  <singular>.service.js     # Business logic & DB orchestration
  <singular>.routes.js      # Express router definitions
  <singular>.validation.js  # Request payload validation
  <singular>.test.js        # Automated module unit/integration tests
```

## Guidelines for Contributors

- Keep controllers thin; isolate business rules in `*.service.js` so services can be unit tested independently.
- Validate all inputs with `*.validation.js` and enforce auth/RBAC checks using middlewares in `server/src/middlewares/`.
- Never store plaintext secrets or large binary uploads directly in MongoDB (use Cloudinary for file uploads).
