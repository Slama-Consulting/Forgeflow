/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

import type { ContentBlock, ForgeflowConfig, OutputFile, PlatformType } from '../types/index.js';
import { BaseAdapter } from './adapter.js';
import { SKILLS } from '../core/constants.js';

/**
 * Claude Code adapter.
 * Generates CLAUDE.md + separate SKILL.md files in .claude/skills/{name}/.
 */
export class ClaudeAdapter extends BaseAdapter {
  platform: PlatformType = 'claude';

  supportsSkillFiles(): boolean {
    return true;
  }

  generateOutput(blocks: ContentBlock[], config: ForgeflowConfig): OutputFile[] {
    const files: OutputFile[] = [];

    // Filter out skill blocks — they go to separate files
    const nonSkillBlocks = blocks.filter(b => !b.id.startsWith('skill-'));
    const skillBlocks = blocks.filter(b => b.id.startsWith('skill-'));

    // Generate CLAUDE.md with all non-skill content
    const claudeMd = this.modePreamble(config) + this.assembleBlocks(nonSkillBlocks, config);
    files.push({ path: 'CLAUDE.md', content: claudeMd });

    // Generate SKILL.md for each skill (content will be populated by the orchestrator)
    for (const block of skillBlocks) {
      const skillName = block.id.replace('skill-', '');
      const skill = SKILLS.find(s => s.name === skillName);
      if (!skill) continue;

      files.push({
        path: `.claude/skills/${skillName}/SKILL.md`,
        content: block.content,
      });
    }

    // Generate the forgeflow mode switcher skill
    files.push({
      path: '.claude/skills/forgeflow/SKILL.md',
      content: this.buildModeSwitcherSkill(),
    });

    return files;
  }

  private buildModeSwitcherSkill(): string {
    return `---
name: forgeflow
description: Switch Forgeflow operating mode. Use when user says "forgeflow light", "forgeflow standard", or "forgeflow full". Reads and updates .forgeflow.json.
---

# Forgeflow Mode Switcher

When the user invokes this skill with a mode argument (light, standard, full):

1. Read \`.forgeflow.json\` from the project root
2. Update the \`mode\` field to the requested mode
3. Announce the mode change and list what is enabled/disabled

## Mode Reference

| Feature | Light | Standard | Full |
|---|---|---|---|
| Plans | No | Major only | Standard+Major |
| Skill routing | No | Primary only | Primary+Secondary |
| Quality gates mid-phase | No | compile+test | compile+test+review |
| Localization scan | No | No | Yes |
| Memory system | No | Yes | Full |
| Retrospective | No | No | Yes |
| Double verification | 1 pass | 2 passes | 2 passes |
| Ticket in commit | No | Standard+Major | Standard+Major |
`;
  }
}
