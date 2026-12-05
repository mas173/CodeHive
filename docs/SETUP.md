# Local Development Setup

> **Note:** CodeHive is currently in **Phase 1 — Foundation**. The repository folder structure and open-source templates are ready; application `package.json` manifests and runtime code will be initialized as Phase 1 issues are completed.

---

## Prerequisites

- **Node.js** LTS (`>= 20.x` recommended)
- **npm** (comes with Node.js)
- **MongoDB** (local MongoDB instance or MongoDB Atlas URI)
- **Git**

---

## Environment Configuration

1. Copy the example environment files (never commit your actual `.env` files):
   - Backend: copy `server/.env.example` to `server/.env`
   - Frontend: copy `client/.env.example` to `client/.env`
2. Fill in your local MongoDB connection string, JWT secrets, and optional Google OAuth / Cloudinary credentials.

---

## Planned Workspace Commands

Once `server/package.json` and `client/package.json` are initialized in Phase 1:

- **Backend (`server/`):** `npm install`, `npm run dev`, `npm run lint`, `npm test`
- **Frontend (`client/`):** `npm install`, `npm run dev`, `npm run lint`, `npm test`, `npm run build`
