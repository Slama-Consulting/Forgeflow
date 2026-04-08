/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

import type { ContentBlock, ForgeflowConfig, OutputFile, PlatformType } from '../types/index.js';
import { BaseAdapter } from './adapter.js';

/**
 * Gemini CLI adapter.
 * Generates a single GEMINI.md with everything inlined.
 */
export class GeminiAdapter extends BaseAdapter {
  platform: PlatformType = 'gemini';

  supportsSkillFiles(): boolean {
    return false;
  }

  generateOutput(blocks: ContentBlock[], config: ForgeflowConfig): OutputFile[] {
    const content = this.modePreamble(config) + this.assembleBlocks(blocks, config);

    return [{
      path: 'GEMINI.md',
      content,
    }];
  }
}
