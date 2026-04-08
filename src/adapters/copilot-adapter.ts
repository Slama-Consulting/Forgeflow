/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

import type { ContentBlock, ForgeflowConfig, OutputFile, PlatformType } from '../types/index.js';
import { BaseAdapter } from './adapter.js';

/**
 * GitHub Copilot adapter.
 * Generates a single .github/copilot-instructions.md with everything inlined.
 */
export class CopilotAdapter extends BaseAdapter {
  platform: PlatformType = 'copilot';

  supportsSkillFiles(): boolean {
    return false;
  }

  generateOutput(blocks: ContentBlock[], config: ForgeflowConfig): OutputFile[] {
    const content = this.modePreamble(config) + this.assembleBlocks(blocks, config);

    return [{
      path: '.github/copilot-instructions.md',
      content,
    }];
  }
}
