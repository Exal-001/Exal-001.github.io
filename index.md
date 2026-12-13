---
layout: home
title: Home
description: Shawn Zellner, Software Engineer with a background in media design and CS 499 capstone work.

hero:
  headline: Full-stack web applications, data dashboards, and reinforcement learning.
  summary: >
    Before finishing my computer science degree, I worked in media design on page layout and
    typography. That background shapes how I build software: clear boundaries between data,
    API, and interface layers, explicit authorization checks, and layouts a reader can scan
    quickly.

featured_projects:
  - index: "01"
    category: Software Design & Full-Stack
    title: Travlr Getaways
    subtitle: Full-Stack MEAN Application · CS 465 → CS 499
    url: /projects/travlr-getaways/
    summary: >
      A travel booking site built on MongoDB, Express, Angular, and Node.js. Public itinerary
      pages render through Handlebars while admin edits run through a JWT-protected Angular
      console, backed by custom Admin RBAC middleware and Docker Compose containerization.
    highlight: "Key change: requireAdmin JWT role middleware + 3-service Docker Compose stack (Exal-001/travlr-getaways)"
    stack:
      - MongoDB
      - Express.js
      - Angular
      - Node.js
      - Docker

  - index: "02"
    category: Algorithms & Reinforcement Learning
    title: Treasure Hunt Agent
    subtitle: Deep Q-Learning Maze Navigator · CS 370 → CS 499
    url: /projects/treasure-hunt-dqn/
    summary: >
      A Python reinforcement learning agent solving an 8×8 maze. Split from a single notebook
      into five modules using an array-backed SumTree for prioritized experience replay, finite
      input checks, and safe weight loading.
    highlight: "Key change: 2N - 1 array SumTree for O(log N) replay updates/sampling + allow_pickle=False (Exal-001/treasure-hunt-dqn)"
    stack:
      - Python
      - TensorFlow
      - NumPy

  - index: "03"
    category: Databases & Analytics
    title: Grazioso Salvare
    subtitle: Shelter Analytics Dashboard · CS 340 → CS 499
    url: /projects/grazioso-salvare/
    summary: >
      A standalone Plotly Dash application querying Austin Animal Center outcomes in MongoDB.
      Moves chart math into four server-side aggregation pipelines and secures PyMongo access
      with ESR compound indexes, operator blocking, and mongomock pytest coverage.
    highlight: "Key change: 4 ESR indexes via ensure_indexes(), $facet pipelines, and mongomock tests (Exal-001/grazioso-salvare)"
    stack:
      - Python
      - Plotly Dash
      - MongoDB

skills_matrix:
  - domain: Languages & Core
    focus: Back-end services, scripting, and web markup.
    items:
      - Python
      - TypeScript
      - JavaScript (ES2023+)
      - Java
      - SQL
      - HTML5 / CSS3

  - domain: Web & Databases
    focus: REST APIs, document schemas, and containerized stacks.
    items:
      - Node.js
      - Express.js
      - Angular
      - MongoDB / Mongoose
      - JWT / RBAC
      - Docker Compose

  - domain: ML & Data Tooling
    focus: Reinforcement learning, aggregations, and interactive dashboards.
    items:
      - TensorFlow / Keras
      - Deep Q-Learning
      - NumPy
      - Pandas
      - Plotly Dash
      - Dash Leaflet
---
