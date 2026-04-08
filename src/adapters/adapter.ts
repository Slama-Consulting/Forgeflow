/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

import type { ContentBlock, ForgeflowConfig, OutputFile, PlatformAdapter, PlatformType } from '../types/index.js';

/**
 * Base class for platform adapters.
 * Converts ContentBlocks into platform-specific output files.
 */
export abstract class BaseAdapter implements PlatformAdapter {
  abstract platform: PlatformType;
  abstract supportsSkillFiles(): boolean;
  abstract generateOutput(blocks: ContentBlock[], config: ForgeflowConfig): OutputFile[];

  /**
   * Assemble content blocks into a single markdown string,
   * sorted by priority and filtered by mode relevance.
   */
  protected assembleBlocks(blocks: ContentBlock[], config: ForgeflowConfig): string {
    const sorted = [...blocks].sort((a, b) => a.priority - b.priority);

    const sections: string[] = [];
    for (const block of sorted) {
      let content = '';
      if (block.section) {
        content += block.section + '\n\n';
      }
      content += block.content;
      sections.push(content);
    }

    return sections.join('\n\n');
  }

  /**
   * Generate a mode preamble that tells the AI to read .forgeflow.json.
   */
  protected modePreamble(config: ForgeflowConfig): string {
    return `<!-- Forgeflow v${config.version} | Mode: ${config.mode} | Project: ${config.projectType} -->
<!-- Read .forgeflow.json at session start to determine current mode and active rules. -->
<!-- Rules annotated with [Full only], [Standard+Full], etc. apply only in those modes. -->

`;
  }
}
