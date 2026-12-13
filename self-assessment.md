---
layout: page
title: Professional Self-Assessment
lead: Reflections on my growth through the SNHU Computer Science program, core engineering competencies, and how the three enhanced capstone artifacts fit together.
permalink: /self-assessment/
---

## Growth Through the Computer Science Program

I started my Bachelor of Science in Computer Science with a concentration in Software Engineering at SNHU in July 2024, with graduation on track for early 2027. Before moving into software development, I worked in media design focusing on page layout and typography, and that background shaped how I approach code: visual hierarchy in a layout isn't all that different from keeping clean boundaries between data, API, and interface layers. Looking back at my earliest assignments compared to the work in this portfolio, the biggest shift hasn't been learning a single language or framework—it's been how I think about software before I write the first line of code. Early on, success meant getting a script or class assignment to produce the expected output on my own machine. Over time, that shifted toward designing modular systems that other developers can read, test, deploy, and trust under real-world conditions.

My strongest areas are backend architecture, full-stack integration, and diagnosing why a system behaves the way it does under load or failure. Rather than treating infrastructure, algorithms, and security as separate checklists, I like tracing how a change in one layer—such as a database index order, a middleware check, or a replay data structure—affects reliability and performance everywhere else. My career goal is to work as a remote software engineer focused on backend, full-stack, and systems development, including teams that pair APIs and data pipelines with containerized deployment or applied machine learning workflows. Every piece of this capstone portfolio was chosen and reworked with that kind of production engineering in mind.

---

## Core Competencies Across Coursework

### Team Collaboration and Stakeholder Communication

Software rarely succeeds in isolation, even when the code works. In **CS 250 (Software Development Lifecycle)**, working through Agile sprint cycles, backlog grooming, and sprint reviews showed me how technical decisions connect directly to changing client priorities. Translating vague feature requests into concrete user stories and acceptance criteria taught me to ask clarifying questions early instead of assuming what a stakeholder wants. That habit carried directly into how I write documentation, architecture notes, and code reviews: non-technical stakeholders care about what problem is solved, what risks remain, and how an interface supports their decisions, while fellow engineers need clear module boundaries, reproducible setup instructions, and honest explanations of trade-offs. Recording the [CS 499 code review]({{ '/code-review/' | relative_url }}) and writing the milestone narratives reinforced that same discipline—walking through existing flaws out loud forces you to justify every change clearly and without hand-waving.

### Data Structures and Algorithms

Beyond the capstone reinforcement learning enhancement, my coursework in **CS 260 (Data Structures and Algorithms)** and **CS 330 (Computational Graphics and Visualization)** built the foundation for analyzing time and space complexity before committing to an implementation. In CS 260, implementing linked lists, hash tables, binary search trees, and sorting routines from scratch made Big-O notation concrete: choosing the wrong structure doesn't just look messy in code, it creates bottlenecks that show up as soon as input sizes grow. In systems and graphics projects, managing state vectors, transformation matrices, and lookup tables reinforced that predictable memory layout and clear invariants matter just as much as asymptotic runtime.

### Software Engineering, Testing, and Databases

Courses like **CS 320 (Software Testing, Automation, and Quality Assurance)**, **IT 315 (Object-Oriented Analysis and Design)**, and **CS 350 (Emerging Systems Architectures and Technologies)** shaped how I structure and verify software across the full lifecycle. In CS 320, building automated unit test suites with JUnit and applying boundary-value and equivalence-partitioning techniques taught me that "happy-path" testing hides the bugs that actually break production systems. Pairing tests with clean object-oriented boundaries—separating data access, business rules, and presentation—makes refactoring safe rather than risky. Meanwhile, full-stack and systems coursework taught me to think about how data moves across network, container, and persistence boundaries, pushing heavy filtering and aggregation work down to the database engine rather than pulling entire datasets into application memory.

### Security Mindset

Security became a consistent design constraint for me through **CS 405 (Secure Coding)**, **CS 410 (Reverse Software Engineering)**, and **IT 380 (Cybersecurity and Information Assurance)**. In CS 410, disassembling compiled binaries and tracing control flow back into legacy C++ source code gave me a clear look at how small oversights turn into exploitable bugs—unchecked buffer writes, integer overflows, unvalidated user input, and fragile pointer logic. Remediating those C++ vulnerabilities meant replacing unsafe patterns with bounds-checked containers, explicit input validation, and clean error handling so bad input fails safely instead of corrupting memory. That experience permanently changed how I write higher-level Python and JavaScript code: I assume inputs can be malformed, secrets belong in environment configuration rather than source files, and frontend checks are only convenience until the backend enforces authorization itself.

---

## How the Capstone Artifacts Fit Together

Together, the three enhanced artifacts in this ePortfolio demonstrate how I approach the full engineering lifecycle—from application security and deployment to algorithmic efficiency and data architecture:

1. **Software Design and Engineering — [Travlr Getaways]({{ '/projects/travlr-getaways/' | relative_url }}) (upgraded from CS 465):**  
   A full MEAN-stack travel booking application (MongoDB, Express.js, Angular, Node.js) featuring both a server-rendered customer site and an Angular admin console. To close an authorization gap where any valid JWT could mutate trip data, I implemented custom Role-Based Access Control (`requireAdmin`) on protected API endpoints alongside `authenticateJWT`, defaulted new registrations to the standard `User` role, and containerized the MongoDB, Express, and Angular/Nginx services with Docker Compose for reproducible local deployment.

2. **Algorithms and Data Structures — [Treasure Hunt Deep Q-Learning Agent]({{ '/projects/treasure-hunt-dqn/' | relative_url }}) (upgraded from CS 370):**  
   A reinforcement learning agent that navigates an 8x8 maze to reach a goal while avoiding walls and penalties. I refactored the original monolithic notebook export into modular Python components (`environment.py`, `memory.py`, `model.py`, `train.py`, `main.py`) and replaced uniform random replay with a fixed-capacity binary `SumTree` Prioritized Experience Replay buffer (`PrioritizedGameExperience`). The `SumTree` reduces proportional sampling and priority updates from `O(N)` linear scans (`O(B · N)` per batch) to `O(log N)` (`O(B log N)` per batch), paired with Temporal Difference error prioritization, annealed importance-sampling weights, maze/action validation, and path sanitization with safe weight loading.

3. **Databases — [Grazioso Salvare Rescue Dog Dashboard]({{ '/projects/grazioso-salvare/' | relative_url }}) (upgraded from CS 340):**  
   A MongoDB and Plotly Dash analytics tool built to help a search-and-rescue organization identify qualified dogs from the Austin Animal Center dataset. I replaced hardcoded credentials and notebook-bound Pandas processing with environment-driven configuration, secret redaction in error messages, an operator allow-list against NoSQL injection, four compound indexes ordered by the Equality-Sort-Range (ESR) rule (`ensure_indexes()` and `explain_query()`), four server-side aggregation pipelines (`get_top_breeds`, `get_rescue_category_counts`, `get_rescue_summary`, and `get_date_bounds`), dual-type BSON Date/string date filtering, and a standalone Dash app backed by a `pytest` and `mongomock` verification suite.

Across these three projects, the common thread is taking working baseline prototypes and hardening them into clean, well-documented, verifiable systems ready for real users and engineering teams.

---

## Portfolio Links

- **GitHub Profile:** [`github.com/Exal-001`](https://github.com/Exal-001)
- **Travlr Getaways:** [`github.com/Exal-001/travlr-getaways`](https://github.com/Exal-001/travlr-getaways)
- **Treasure Hunt Agent:** [`github.com/Exal-001/treasure-hunt-dqn`](https://github.com/Exal-001/treasure-hunt-dqn)
- **Grazioso Salvare:** [`github.com/Exal-001/grazioso-salvare`](https://github.com/Exal-001/grazioso-salvare)
- **Code Review:** [Code Review]({{ '/code-review/' | relative_url }})
- **Projects Directory:** [Projects]({{ '/projects/' | relative_url }})
