/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

import type { ContentBlock, ForgeflowConfig } from '../types/index.js';
import { BaseGenerator } from './base-generator.js';

/**
 * Generates cross-session memory protocol rules.
 * Only active in Standard and Full modes.
 */
export class MemoryGenerator extends BaseGenerator {
  generate(config: ForgeflowConfig): ContentBlock[] {
    const content = `## Cross-Session Memory [Standard+Full]

- **Session start**: Search for context from previous sessions. Look for: ongoing plans, open bugs, recent retrospectives.
- **During work** — save only:
  - Non-obvious architecture decisions (why X instead of Y)
  - Discovered but unfixed bugs (with file + line + symptom)
  - Track reclassifications and their reason
  - Retrospective results (metrics + answers) [Full only]
- **Session end**: Save a structured summary:
  - **Done**: list of completed tasks with track used
  - **Remaining**: list of incomplete tasks with context
  - **Blockers**: if applicable, what prevents continuation
- **Plans**: Create plans for Standard and Major tracks. No plan on Quick.
- **Do NOT save**: code state (readable via git), architecture patterns (readable in code), info already in instruction files.`;

    return [this.block('memory', '', content, 'standard', 80)];
  }
}
