/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

import type { ContentBlock, ForgeflowConfig } from '../types/index.js';
import { BaseGenerator } from './base-generator.js';
import { SKILL_ROUTING } from '../core/constants.js';

/**
 * Generates the skill routing table.
 * Standard mode: primary skills only.
 * Full mode: primary + secondary skill combinations.
 */
export class RoutingGenerator extends BaseGenerator {
  generate(config: ForgeflowConfig): ContentBlock[] {
    if (!config.skills.routing || config.skills.enabled.length === 0) {
      return [];
    }

    const showSecondary = config.mode === 'full';

    let table: string;
    if (showSecondary) {
      table = `## Skill Routing [Standard+Full]

Use the appropriate skill automatically. **Skills combine** — use primary + secondary when context justifies it.

| Context | Primary Skill | Secondary Skills (if applicable) |
|---|---|---|
`;
      for (const entry of SKILL_ROUTING) {
        table += `| ${entry.context} | ${entry.primary} | ${entry.secondary} |\n`;
      }
    } else {
      table = `## Skill Routing [Standard+Full]

Use the appropriate skill automatically based on context.

| Context | Skill |
|---|---|
`;
      for (const entry of SKILL_ROUTING) {
        table += `| ${entry.context} | ${entry.primary} |\n`;
      }
    }

    return [this.block('routing', '', table, 'standard', 90)];
  }
}
