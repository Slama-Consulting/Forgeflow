/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { readFile } from '../utils/fs.js';
import type { ContentBlock, ForgeflowConfig, SkillName } from '../types/index.js';
import { BaseGenerator } from './base-generator.js';
import { SKILLS } from '../core/constants.js';

/**
 * Generates skill content blocks.
 * For Claude: returns skill content to be written as separate SKILL.md files.
 * For other platforms: returns skill content as inline blocks in the instruction file.
 */
export class SkillsGenerator extends BaseGenerator {
  private templatesDir: string;

  constructor() {
    super();
    const currentDir = dirname(fileURLToPath(import.meta.url));
    this.templatesDir = join(currentDir, '..', 'templates', 'skills');
  }

  generate(config: ForgeflowConfig): ContentBlock[] {
    const blocks: ContentBlock[] = [];

    for (const skillName of config.skills.enabled) {
      const skill = SKILLS.find(s => s.name === skillName);
      if (!skill) continue;

      // Skill content will be loaded from templates at generation time
      // For now, generate a placeholder that will be filled by the adapter
      blocks.push(this.block(
        `skill-${skillName}`,
        `## Skill: ${skill.displayName}`,
        `<!-- SKILL_TEMPLATE: ${skillName} -->`,
        'standard', // Skills only active in Standard+Full modes
        100 + SKILLS.indexOf(skill),
      ));
    }

    return blocks;
  }

  /**
   * Load a skill template from the templates directory.
   * Returns the raw markdown content.
   */
  async loadSkillTemplate(skillName: SkillName): Promise<string | null> {
    const templatePath = join(this.templatesDir, `${skillName}.md`);
    return readFile(templatePath);
  }

  /**
   * Load all enabled skill templates.
   * Returns a map of skill name → template content.
   */
  async loadAllSkillTemplates(enabledSkills: SkillName[]): Promise<Map<string, string>> {
    const templates = new Map<string, string>();

    for (const skillName of enabledSkills) {
      const content = await this.loadSkillTemplate(skillName);
      if (content) {
        templates.set(skillName, content);
      }
    }

    return templates;
  }
}
