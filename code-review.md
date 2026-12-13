---
layout: page
title: Code Review
lead: Line-by-line review of baseline behavior, structural gaps, security issues, and planned enhancements across the three capstone repositories.
permalink: /code-review/
---

Before implementing the CS 499 milestones, I audited each baseline repository from earlier coursework to identify authorization gaps, algorithmic bottlenecks, and database coupling. Each audit below maps directly to the completed implementations documented in [Projects]({{ '/projects/' | relative_url }}).

## Code Review Walkthrough

<figure class="media-frame">
  <video controls preload="metadata">
    <source src="{{ '/assets/video/Zellner_codeReview.mp4' | relative_url }}" type="video/mp4">
    Your browser does not support embedded MP4 playback. Use the download link below to view the recording.
  </video>
  <figcaption>
    CS 499 Module Two code review walkthrough covering baseline defects, security gaps, and planned enhancements.
    <a href="{{ '/assets/video/Zellner_codeReview.mp4' | relative_url }}" download>Download MP4 recording (19 MB)</a>
  </figcaption>
</figure>

## Audit Snapshot

| Artifact | CS 499 Focus | Baseline Gap Found | Milestone Implementation | Verification |
| :--- | :--- | :--- | :--- | :--- |
| **[Travlr Getaways]({{ '/projects/travlr-getaways/' | relative_url }})** | Software Design & Engineering | JWT checked auth only; no role check or containers | Custom `"Admin"` RBAC middleware & Docker Compose stack | Postman/API `401`/`403` role checks & multi-container run |
| **[Treasure Hunt Agent]({{ '/projects/treasure-hunt-dqn/' | relative_url }})** | Algorithms & Data Structures | Coupled notebook (`ProjectTwo.html`) & uniform sampling | Five Python modules, `SumTree` PER (`O(log N)`), `allow_pickle=False` | Uniform vs. prioritized training comparison & full-grid eval |
| **[Grazioso Salvare]({{ '/projects/grazioso-salvare/' | relative_url }})** | Databases & Data Analytics | Notebook coupling, unindexed scans, client grouping | `ensure_indexes()`, 4 aggregations, operator block | `tests/test_project.py` (`mongomock` & explain-plan fixtures) |

## Review Criteria

Every baseline was checked for four practical failure modes:

- Missing role enforcement on privileged endpoints and hardcoded local setup assumptions.
- Linear scans or uniform sampling strategies where structured trees or indexes scale cleanly.
- Client-side data aggregation and unguarded query operators reaching the database layer.
- Coupled notebook code with no module boundaries or automated checks.

---

## 01 · Travlr Getaways

CS 499 Focus: Software Design & Engineering · [Case Study]({{ '/projects/travlr-getaways/' | relative_url }}) · [Exal-001/travlr-getaways](https://github.com/Exal-001/travlr-getaways)

The CS 465 baseline (`cs465-fullstack-ui-polish/`) renders public customer itineraries via Handlebars (`app_server/`) and serves `/api` REST routes (`app_api/`) to an Angular admin console (`app_admin/`) backed by MongoDB and Mongoose (`travlr.js`, `user.js`, `db.js`).

### Findings & Enhancement Plan

JWT verification checked only whether a caller held a valid token. Any authenticated account could send write requests through `trips.js`, because nothing inspected the user's role claim before running Mongoose mutations. Running the app locally also required starting MongoDB, Express, and Angular independently with manual configuration.

1. Add custom Role-Based Access Control (RBAC) middleware in the Express API to decode the JWT and verify the `"Admin"` role before allowing trip mutations (`403 Forbidden` for non-admins, `401` when unauthenticated).
2. Keep `jwt-interceptor.ts` and Passport JWT handling aligned with the new RBAC guard while leaving public `GET` routes accessible for customer itinerary pages.
3. Package the Express backend, Angular admin frontend, and MongoDB database in a multi-service `Dockerfile` and `docker-compose.yml` over internal container networking.

---

## 02 · Treasure Hunt Agent

CS 499 Focus: Algorithms & Data Structures · [Case Study]({{ '/projects/treasure-hunt-dqn/' | relative_url }}) · [Exal-001/treasure-hunt-dqn](https://github.com/Exal-001/treasure-hunt-dqn)

The CS 370 baseline (`ProjectTwo.html`) defines an 8×8 grid maze and trains a Keras Deep Q-Network to estimate `Q(s, a)` across four movement actions using experience replay.

### Findings & Enhancement Plan

All environment rules, replay memory, network architecture, and training loops lived together inside notebook cells. Replay sampling chose transitions uniformly at random, giving low-information steps the same weight as high-TD-error transitions, while naive linear priority scans scale at `O(B · N)` per batch.

Input bounds and weight deserialization also lacked defensive checks for invalid maze layouts, non-finite numbers, unsafe paths, or pickled weights.

1. Refactor the notebook into five Python modules: `environment.py`, `memory.py`, `model.py`, `train.py`, and `main.py` while keeping `ProjectTwo.html` as the baseline record.
2. Implement an array-backed binary `SumTree` (`2N - 1` nodes) inside `PrioritizedGameExperience` for `O(1)` total priority access and `O(log N)` priority updates and stratified sampling, paired with annealed importance-sampling weights (`beta → 1.0`).
3. Keep `UniformGameExperience` available for direct side-by-side training comparisons and enforce maze/action validation, finite numeric checks, sanitized paths, and `allow_pickle=False` weight loading.

---

## 03 · Grazioso Salvare

CS 499 Focus: Databases & Data Analytics · [Case Study]({{ '/projects/grazioso-salvare/' | relative_url }}) · [Exal-001/grazioso-salvare](https://github.com/Exal-001/grazioso-salvare)

The CS 340 baseline (`original/ProjectTwoDashboard.ipynb`) pairs a PyMongo CRUD helper with a JupyterDash interface over the Austin Animal Center outcomes dataset.

### Findings & Enhancement Plan

Database settings lived inside notebook code, queries executed without indexes, and breed charts grouped raw collections client-side in Pandas. The DAO also lacked operator blocking against unsafe MongoDB stages (`$where`, `$function`, `$out`, `$merge`, `$expr`), failed to match mixed BSON Date and ISO string timestamps consistently, and had no automated test suite.

1. Extract the app into `dashboard.py`, `assets/styles.css`, and `animal_shelter.py`, preserving `original/ProjectTwoDashboard.ipynb` for reference.
2. Add `ensure_indexes()` to build `idx_rescue_esr`, `idx_rescue_datetime`, `idx_datetime_breed`, and `idx_animal_id`, plus `explain_query()` to confirm `IXSCAN` plans.
3. Move summary work into four MongoDB aggregation pipelines (`get_top_breeds`, `get_rescue_category_counts`, `get_rescue_summary`, `get_date_bounds`).
4. Load connection settings via environment variables (`MONGO_URI`, `MONGO_HOST`, `MONGO_PORT`, `MONGO_USER`, `MONGO_PASS`, `MONGO_AUTH_SOURCE`, `MONGO_DB`, `MONGO_COLLECTION`) with secret-redacted errors, `$or` mixed-date predicates, bulk write guards, operator blocking, and `tests/test_project.py` (`pytest` with `mongomock`).
