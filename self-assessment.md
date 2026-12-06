---
layout: page
title: Self-Assessment
lead: Connecting my background in media design with the computer science program outcomes across three refactored capstone projects.
permalink: /self-assessment/
---

## Background

Before finishing my computer science degree, I worked in media design on page layout, typography, and visual hierarchy. Moving into software engineering felt natural because dependable software relies on the same habits: clear separation between layers, readable interfaces, and explicit boundaries that fail cleanly rather than silently.

---

## Program Outcomes

### 1. Collaboration & Communication

*Collaborating effectively in team environments and communicating technical information clearly to technical and non-technical audiences.*

Splitting single-file prototypes into clear modules made the biggest practical difference across all three capstone projects. In [Treasure Hunt Agent]({{ '/projects/treasure-hunt-dqn/' | relative_url }}), breaking the baseline notebook into `environment.py`, `memory.py`, `model.py`, `train.py`, and `main.py` allows simulation rules, replay structures, and network training to evolve independently. In [Grazioso Salvare]({{ '/projects/grazioso-salvare/' | relative_url }}), moving the dashboard out of `original/ProjectTwoDashboard.ipynb` into `dashboard.py`, `assets/styles.css`, and `animal_shelter.py` separates visual styling from query logic.

My media design background also shaped how I wrote the [Code Review]({{ '/code-review/' | relative_url }}) audit and formatted the shelter dashboard. Putting assumptions, concrete defects, and test criteria at the top lets reviewers follow architectural decisions quickly without digging through code comments.

### 2. Algorithms & Data Structures

*Designing, evaluating, and applying computing solutions using appropriate data structures, complexity analysis, and algorithmic tradeoffs.*

In the [Treasure Hunt Agent]({{ '/projects/treasure-hunt-dqn/' | relative_url }}), replacing uniform random sampling with Prioritized Experience Replay required choosing a data structure that would not degrade as the replay buffer grew. Scanning priorities linearly costs `O(B · N)` per training batch. Implementing a fixed-capacity binary `SumTree` over a `2N - 1` array in `memory.py` keeps the root priority sum at `O(1)` while supporting `O(log N)` priority updates and stratified proportional sampling (`O(B log N)` per batch), paired with TD-error prioritization and annealed importance-sampling weights (`beta → 1.0`).

Keeping `UniformGameExperience` beside `PrioritizedGameExperience` made it straightforward to compare both replay strategies directly under identical training parameters and full-grid win evaluations. I applied the same efficiency mindset to [Grazioso Salvare]({{ '/projects/grazioso-salvare/' | relative_url }}), building ESR-ordered compound indexes with `ensure_indexes()` and verifying `IXSCAN` plans via `explain_query()`.

> Benchmarking note: comparing uniform and prioritized replay side by side, and checking `explain_query()` plans in MongoDB, caught bottlenecks that looked fine in small manual runs.

### 3. Software Engineering & Database Design

*Applying software design principles, modular architecture, and database techniques to build maintainable, testable applications.*

Working across [Travlr Getaways]({{ '/projects/travlr-getaways/' | relative_url }}) and [Grazioso Salvare]({{ '/projects/grazioso-salvare/' | relative_url }}) reinforced how much cleaner applications become when runtime setup and data access are decoupled. Containerizing Travlr's Express backend, Angular admin frontend, and MongoDB service through `Dockerfile` and `docker-compose.yml` made local startup repeatable across machines without changing the Mongoose models (`travlr.js`, `user.js`, `db.js`).

In Grazioso Salvare, moving chart calculations out of Pandas into four server-side MongoDB aggregation pipelines (`get_top_breeds`, `get_rescue_category_counts`, `get_rescue_summary`, and `get_date_bounds`) reduced client memory overhead and kept query logic inside `AnimalShelter`. Supporting both BSON Date and ISO string timestamps with `$or` date filtering and backing the DAO with `tests/test_project.py` (`mongomock` and explain-plan fixtures) made database refactors safe to verify automatically.

### 4. Security Mindset

*Anticipating vulnerabilities, validating boundaries, and protecting software systems, credentials, and user data.*

Auditing the baseline coursework uncovered trust assumptions at almost every entry point. In [Travlr Getaways]({{ '/projects/travlr-getaways/' | relative_url }}), Passport JWT verification confirmed identity but not authorization, allowing any authenticated account to modify trips. Adding custom RBAC middleware on protected `/api` mutations enforces the `"Admin"` role (`403 Forbidden` for non-admin tokens, `401` for unauthenticated requests).

In [Grazioso Salvare]({{ '/projects/grazioso-salvare/' | relative_url }}), I moved MongoDB settings into environment variables (`MONGO_URI`, `MONGO_HOST`, `MONGO_PORT`, `MONGO_USER`, `MONGO_PASS`, `MONGO_AUTH_SOURCE`, `MONGO_DB`, `MONGO_COLLECTION`) with secret-redacted error reporting, blocked dangerous query operators (`$where`, `$function`, `$out`, `$merge`, `$expr`), and guarded bulk writes. In [Treasure Hunt Agent]({{ '/projects/treasure-hunt-dqn/' | relative_url }}), input validation checks maze layouts, actions, finite numeric values, capacity bounds, and file paths while loading weights with `allow_pickle=False`.

---

## Portfolio Links

I am looking for full-stack and back-end software engineering roles where clean architecture and clear user interfaces carry equal weight.

- **GitHub Profile:** [`github.com/Exal-001`](https://github.com/Exal-001)
- **Travlr Getaways:** [`github.com/Exal-001/travlr-getaways`](https://github.com/Exal-001/travlr-getaways)
- **Treasure Hunt Agent:** [`github.com/Exal-001/treasure-hunt-dqn`](https://github.com/Exal-001/treasure-hunt-dqn)
- **Grazioso Salvare:** [`github.com/Exal-001/grazioso-salvare`](https://github.com/Exal-001/grazioso-salvare)
- **Code Review Audit:** [Code Review]({{ '/code-review/' | relative_url }})
- **Projects Directory:** [Projects]({{ '/projects/' | relative_url }})
