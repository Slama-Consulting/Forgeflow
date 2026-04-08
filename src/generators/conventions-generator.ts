/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

import type { ContentBlock, ForgeflowConfig } from '../types/index.js';
import { BaseGenerator } from './base-generator.js';
import { COMMIT_PREFIXES } from '../core/constants.js';

/**
 * Generates commit conventions and copyright rules.
 */
export class ConventionsGenerator extends BaseGenerator {
  generate(config: ForgeflowConfig): ContentBlock[] {
    const blocks: ContentBlock[] = [];

    // Commit conventions
    const prefixList = COMMIT_PREFIXES.map(p => `\`${p.prefix}: <desc>\` (${p.description})`).join(', ');
    let commitContent = `- **Commits**: ${prefixList}. No co-author lines.
  - **Ticket**: On Standard and Major tracks, ask the user if there is a ticket number to reference. On Quick, only ask if the user mentions a ticket. If provided, add to commit body: \`\\n\\nrefs: <ticket number>\`.`;

    blocks.push(this.block('commits', '## Conventions', commitContent, 'all', 70));

    // Copyright
    if (config.modules.copyright) {
      const { companyName, year } = config.modules.copyright;
      blocks.push(this.block(
        'copyright',
        '',
        `- **Copyright** header mandatory on all source files (${companyName}, ${year}).`,
        'all',
        71,
      ));
    }

    // Code language
    blocks.push(this.block(
      'code-language',
      '',
      `- **Code**: All comments, documentation comments, and documentation in code MUST be in English.
- **Conversation**: Respond in the same language as the user. Always adapt.`,
      'all',
      72,
    ));

    return blocks;
  }
}
