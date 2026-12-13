---
layout: project
title: Travlr Getaways
summary: >
  Travlr Getaways pairs Handlebars server-rendered customer pages with a JWT-authenticated Angular admin console backed by an Express API and MongoDB. For CS 499 Milestone Two, I closed an authorization gap with custom Admin RBAC middleware and packaged the full MEAN stack into isolated Docker Compose containers.
permalink: /projects/travlr-getaways/

course_context: CS 465 → CS 499
enhancement_category: Software Design & Engineering
repo_url: https://github.com/Exal-001/travlr-getaways
repo_label: Exal-001/travlr-getaways

stack:
  - MongoDB / Mongoose
  - Express.js
  - Angular
  - Node.js
  - Handlebars
  - Passport / JWT
  - Docker Compose

next_project:
  title: Treasure Hunt Deep Q-Learning Agent
  url: /projects/treasure-hunt-dqn/
---

## Authorization Gap & RBAC Fix

In the CS 465 baseline inside `cs465-fullstack-ui-polish/`, JWT verification checked only whether a request carried a valid signature. Any authenticated user could send write requests through `trips.js`, and running the stack locally meant booting MongoDB, Express, and Angular in separate terminals.

Separating authentication from authorization closes that gap without breaking public reads. Public catalog pages in `app_server/` continue reading `/api/trips`, while `POST`, `PUT`, and `DELETE` endpoints pass through `authenticateJWT` first and then through `requireAdmin` in `app_api/routes/index.js`. On the client side, `jwt-interceptor.ts` attaches the bearer token on admin mutations.

| Route | Unauthenticated | Non-Admin JWT | `"Admin"` JWT |
| :--- | :--- | :--- | :--- |
| `GET /api/trips`, `GET /api/trips/:tripCode` | `200` (Public catalog) | `200` | `200` |
| `POST /api/trips` | `401 Unauthorized` | `403 Forbidden` | `201 Created` |
| `PUT /api/trips/:tripCode` | `401 Unauthorized` | `403 Forbidden` | `200 OK` |
| `DELETE /api/trips/:tripCode` | `401 Unauthorized` | `403 Forbidden` | `204 No Content` |

```javascript
// Check the decoded JWT payload to ensure the user has the Admin role
function requireAdmin(req, res, next) {
  if (!req.auth || req.auth.role !== 'Admin') {
    return res.status(403).json({ message: 'Forbidden: Admin role required.' });
  }
  next();
}

router
  .route('/trips/:tripCode')
  .get(tripsController.tripsFindByCode)
  .put(authenticateJWT, requireAdmin, tripsController.tripsUpdateTrip)
  .delete(authenticateJWT, requireAdmin, tripsController.tripsDeleteTrip);
```

## Containerization & Data Contracts

To make local startup reproducible, `docker-compose.yml` wires three isolated services (`mongodb`, `backend`, and `frontend`) across `travlr-network`. The backend runs via `cs465-fullstack-ui-polish/Dockerfile` on Node 22, while `app_admin/Dockerfile` runs a multi-stage Angular production build served by Nginx. `JWT_SECRET` is injected from `.env` (documented in `.env.example`) rather than baked into Compose defaults.

The core trip schema (`travlr.js`) and connection setup (`db.js`) stay aligned so Handlebars customer views and the Angular admin SPA share one database without schema drift, while `user.js` and `authentication.js` default new registrations to the standard `"User"` role.

### Verification

Postman and REST endpoint checks verify that unauthenticated mutations return `401`, authenticated non-admin tokens return `403`, and `"Admin"` tokens succeed across trip creation, updates, and deletions inside the running `docker compose` stack.
