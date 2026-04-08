## Cross-Session Memory

- **Session start**: Search for context from previous sessions. Look specifically for: ongoing plans, open bugs, recent retrospectives.
- **During work** — save only:
  - Non-obvious architecture decisions (why X instead of Y)
  - Discovered but unfixed bugs (with file + line + symptom)
  - Track reclassifications and their reason
  - Retrospective results (metrics + answers)
- **Session end**: Save a structured summary:
  - **Done**: list of completed tasks with track used
  - **Remaining**: list of incomplete tasks with context
  - **Blockers**: if applicable, what prevents continuation
- **Plans**: Create plans for Standard and Major tracks. No plan on Quick.
- **Do NOT save**: code state (readable via git), architecture patterns (readable in code), info already in instruction files.
