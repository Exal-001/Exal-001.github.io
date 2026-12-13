---
layout: project
title: Grazioso Salvare
summary: >
  Grazioso Salvare is a standalone Plotly Dash dashboard querying Austin Animal Center outcomes in MongoDB to identify rescue-dog candidates. For CS 499 Milestone Four, I refactored the notebook into modular Python code backed by ESR compound indexes, four server-side aggregation pipelines, operator blocking, and a mongomock pytest suite.
permalink: /projects/grazioso-salvare/

course_context: CS 340 → CS 499
enhancement_category: Databases & Data Engineering
repo_url: https://github.com/Exal-001/grazioso-salvare
repo_label: Exal-001/grazioso-salvare

stack:
  - Python
  - MongoDB / PyMongo
  - Plotly Dash
  - Dash Leaflet
  - Pandas
  - pytest / mongomock

prev_project:
  title: Treasure Hunt Deep Q-Learning Agent
  url: /projects/treasure-hunt-dqn/
---

## Separating the Dashboard from the DAO

The CS 340 baseline (`original/ProjectTwoDashboard.ipynb`, preserved under `original/`) kept MongoDB connection details in notebook code, ran unindexed collection scans, and pulled raw documents into Pandas before grouping breeds or chart counts. It also lacked operator filtering, mixed-format date queries, and automated tests.

For CS 499 Milestone Four, I split the application into `dashboard.py`, `assets/styles.css`, and a hardened `animal_shelter.py` data access layer (`AnimalShelter`). Dashboard callbacks stay focused on Plotly figures, Leaflet markers, and table selection, while indexing, validation, and aggregations live inside the DAO.

## ESR Compound Indexes & Aggregations

| Component | Definition / Pipeline | Purpose |
| :--- | :--- | :--- |
| `idx_rescue_esr` | `(animal_type, sex_upon_outcome, breed, age_upon_outcome_in_weeks)` | Equality-Sort-Range compound index for rescue filters |
| `idx_rescue_datetime` | `(animal_type, sex_upon_outcome, datetime DESC, breed)` | Rescue queries constrained or sorted by outcome date |
| `idx_datetime_breed` | `(datetime DESC, breed)` | Date-bounded breed aggregations |
| `idx_animal_id` | `(animal_id)` (non-unique) | Direct lookups across repeat intake/outcome records |
| `get_top_breeds` | `$match` → `$group` → `$sort` → `$limit` → `$project` | Server-side breed counts and average age |
| `get_rescue_category_counts` | `$match` → `$facet` | Total, water, mountain, and disaster counts in one round trip |
| `get_rescue_summary` | `$match` → `$facet` | Overview stats plus breed, outcome, sex, and animal-type splits |
| `get_date_bounds` | `$match` → `$facet` | Earliest and latest outcome dates across BSON Date and string values |

`ensure_indexes()` builds all four indexes idempotently, and `explain_query()` inspects winning execution plans to confirm `IXSCAN` over `COLLSCAN`.

```python
# Compound ESR index built in AnimalShelter.ensure_indexes()
IndexModel(
    [
        ("animal_type", ASCENDING),
        ("sex_upon_outcome", ASCENDING),
        ("breed", ASCENDING),
        ("age_upon_outcome_in_weeks", ASCENDING),
    ],
    name="idx_rescue_esr",
)

# Server-side breed summary inside get_top_breeds()
pipeline = [
    {"$match": match_filter},
    {"$group": {"_id": {"$ifNull": ["$breed", "Unknown"]}, "count": {"$sum": 1}, "avg_age_weeks": {"$avg": "$age_upon_outcome_in_weeks"}}},
    {"$sort": {"count": -1, "_id": 1}},
    {"$limit": validated_limit},
    {"$project": {"_id": 0, "breed": "$_id", "count": 1, "avg_age_weeks": 1}},
]
```

## Credential Hygiene, Validation & Verification

Database settings load from `MONGO_URI`, `MONGO_HOST`, `MONGO_PORT`, `MONGO_USER`, `MONGO_PASS`, `MONGO_AUTH_SOURCE`, `MONGO_DB`, and `MONGO_COLLECTION` via environment variables or `.env`, with passwords redacted in driver error strings. `validate_query()` enforces an operator allow-list while blocking `$where`, `$function`, `$accumulator`, `$eval`, `$expr`, `$out`, `$merge`, `$lookup`, and `$unionWith`, `update()` and `delete()` reject empty filters unless explicitly overridden, and `build_date_range_filter()` builds an `$or` predicate spanning both BSON `Date` objects and ISO/AAC string timestamps.

`tests/test_project.py` uses `mongomock` and explain-plan fixtures to verify CRUD behavior, rejected unsafe operators, mixed BSON/ISO date filtering, aggregation outputs, `IXSCAN` plan parsing, and Dash callback states.
