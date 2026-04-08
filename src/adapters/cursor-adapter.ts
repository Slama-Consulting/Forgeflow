/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

import type { ContentBlock, ForgeflowConfig, OutputFile, PlatformType } from '../types/index.js';
import { BaseAdapter } from './adapter.js';

/**
 * Cursor adapter.
 * Generates .cursor/rules/forgeflow-*.mdc files (one per concern + one per skill).
 */
export class CursorAdapter extends BaseAdapter {
  platform: PlatformType = 'cursor';

  supportsSkillFiles(): boolean {
    return false; // Uses .mdc rule files instead
  }

  generateOutput(blocks: ContentBlock[], config: ForgeflowConfig): OutputFile[] {
    const files: OutputFile[] = [];

    // Group blocks by category
    const workflowBlocks = blocks.filter(b =>
      b.id.startsWith('workflow') || b.id.startsWith('track-') ||
      b.id === 'retrospective' || b.id === 'absolute-rules'
    );
    const conventionBlocks = blocks.filter(b =>
      b.id === 'commits' || b.id === 'copyright' || b.id === 'code-language'
    );
    const routingBlocks = blocks.filter(b => b.id === 'routing');
    const memoryBlocks = blocks.filter(b => b.id === 'memory');
    const locBlocks = blocks.filter(b => b.id === 'localization');
    const skillBlocks = blocks.filter(b => b.id.startsWith('skill-'));

    // Workflow rules
    if (workflowBlocks.length > 0) {
      files.push({
        path: '.cursor/rules/forgeflow-workflow.mdc',
        content: this.wrapMdc(
          'Forgeflow workflow: tri-track system with quality gates',
          this.assembleBlocks(workflowBlocks, config),
        ),
      });
    }

    // Convention rules
    if (conventionBlocks.length > 0) {
      files.push({
        path: '.cursor/rules/forgeflow-conventions.mdc',
        content: this.wrapMdc(
          'Forgeflow commit conventions and code standards',
          this.assembleBlocks(conventionBlocks, config),
        ),
      });
    }

    // Routing rules
    if (routingBlocks.length > 0) {
      files.push({
        path: '.cursor/rules/forgeflow-routing.mdc',
        content: this.wrapMdc(
          'Forgeflow skill routing table',
          this.assembleBlocks(routingBlocks, config),
        ),
      });
    }

    // Memory rules
    if (memoryBlocks.length > 0) {
      files.push({
        path: '.cursor/rules/forgeflow-memory.mdc',
        content: this.wrapMdc(
          'Forgeflow cross-session memory protocol',
          this.assembleBlocks(memoryBlocks, config),
        ),
      });
    }

    // Localization rules
    if (locBlocks.length > 0) {
      files.push({
        path: '.cursor/rules/forgeflow-localization.mdc',
        content: this.wrapMdc(
          'Forgeflow localization rules',
          this.assembleBlocks(locBlocks, config),
        ),
      });
    }

    // Each skill as a separate .mdc file
    for (const block of skillBlocks) {
      const skillName = block.id.replace('skill-', '');
      files.push({
        path: `.cursor/rules/forgeflow-${skillName}.mdc`,
        content: this.wrapMdc(
          `Forgeflow skill: ${skillName}`,
          block.content,
        ),
      });
    }

    return files;
  }

  /**
   * Wrap content in Cursor's .mdc format with frontmatter.
   */
  private wrapMdc(description: string, content: string): string {
    return `---
description: ${description}
applies_to: "**/*"
---

${content}`;
  }
}
