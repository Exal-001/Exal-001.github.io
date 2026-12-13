---
layout: page
title: Projects
lead: Three coursework baselines refactored for authorization enforcement, algorithmic efficiency, and database safety.
permalink: /projects/
---

Each project began as a single-term assignment earlier in the computer science program. For CS 499, I revisited each repository to tighten module boundaries, enforce security controls, and add reproducible verification.

<div class="project-directory">
<article id="travlr-getaways" class="directory-entry">
<div class="directory-meta">
  <span class="directory-course">CS 465 → CS 499</span>
  <span class="directory-focus">Software Design &amp; Engineering</span>
</div>
<div class="directory-body">
  <h2><a href="{{ '/projects/travlr-getaways/' | relative_url }}">Travlr Getaways</a></h2>
  <p>Added custom Role-Based Access Control middleware on protected API mutations so only tokens carrying the Admin role can write trip data, and containerized the Express backend, Angular admin frontend, and MongoDB database with Docker Compose.</p>
  <ul class="tag-list tag-list--subtle" aria-label="Travlr Getaways stack">
   <li class="tag">MongoDB</li>
   <li class="tag">Express.js</li>
   <li class="tag">Angular</li>
   <li class="tag">Docker</li>
  </ul>
  <div class="directory-links">
   <a href="{{ '/projects/travlr-getaways/' | relative_url }}">Read case study →</a>
   <a class="repo-slug" href="https://github.com/Exal-001/travlr-getaways" target="_blank" rel="noopener noreferrer">Exal-001/travlr-getaways</a>
  </div>
</div>
</article>
<article id="treasure-hunt-dqn" class="directory-entry">
<div class="directory-meta">
  <span class="directory-course">CS 370 → CS 499</span>
  <span class="directory-focus">Algorithms &amp; Data Structures</span>
</div>
<div class="directory-body">
  <h2><a href="{{ '/projects/treasure-hunt-dqn/' | relative_url }}">Treasure Hunt Agent</a></h2>
  <p>Split a monolithic Jupyter notebook into five Python modules (environment, memory, model, train, main) and replaced uniform random sampling with an array-backed binary SumTree for O(log N) prioritized replay, alongside finite input checks and allow_pickle=False weight loading.</p>
  <ul class="tag-list tag-list--subtle" aria-label="Treasure Hunt Agent stack">
   <li class="tag">Python</li>
   <li class="tag">TensorFlow / Keras</li>
   <li class="tag">NumPy</li>
  </ul>
  <div class="directory-links">
   <a href="{{ '/projects/treasure-hunt-dqn/' | relative_url }}">Read case study →</a>
   <a class="repo-slug" href="https://github.com/Exal-001/treasure-hunt-dqn" target="_blank" rel="noopener noreferrer">Exal-001/treasure-hunt-dqn</a>
  </div>
</div>
</article>
<article id="grazioso-salvare" class="directory-entry">
<div class="directory-meta">
  <span class="directory-course">CS 340 → CS 499</span>
  <span class="directory-focus">Databases &amp; Data Analytics</span>
</div>
<div class="directory-body">
  <h2><a href="{{ '/projects/grazioso-salvare/' | relative_url }}">Grazioso Salvare</a></h2>
  <p>Extracted the notebook dashboard into standalone Python modules backed by ESR compound indexes, four server-side MongoDB aggregation pipelines, blocked unsafe query operators ($where, $expr), and a mongomock pytest suite.</p>
  <ul class="tag-list tag-list--subtle" aria-label="Grazioso Salvare stack">
   <li class="tag">Python</li>
   <li class="tag">MongoDB / PyMongo</li>
   <li class="tag">Plotly Dash</li>
  </ul>
  <div class="directory-links">
   <a href="{{ '/projects/grazioso-salvare/' | relative_url }}">Read case study →</a>
   <a class="repo-slug" href="https://github.com/Exal-001/grazioso-salvare" target="_blank" rel="noopener noreferrer">Exal-001/grazioso-salvare</a>
  </div>
</div>
</article>
</div>
