/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

import type { ContentBlock, ForgeflowConfig, Generator } from '../types/index.js';

/**
 * Base class for content generators.
 * Each generator produces ContentBlocks from a ForgeflowConfig.
 */
export abstract class BaseGenerator implements Generator {
  abstract generate(config: ForgeflowConfig): ContentBlock[];

  /**
   * Create a content block with common defaults.
   */
  protected block(
    id: string,
    section: string,
    content: string,
    mode: ContentBlock['mode'] = 'all',
    priority: number = 50,
  ): ContentBlock {
    return { id, section, content, mode, priority };
  }

  /**
   * Replace {{placeholders}} in a template string with values from a map.
   */
  protected fillTemplate(template: string, values: Record<string, string>): string {
    let result = template;
    for (const [key, value] of Object.entries(values)) {
      result = result.replaceAll(`{{${key}}}`, value);
    }
    return result;
  }
}
