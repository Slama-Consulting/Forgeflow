/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

import { describe, it, expect } from 'vitest';
import { CursorAdapter } from '../../src/adapters/cursor-adapter.js';
import type { ContentBlock, ForgeflowConfig } from '../../src/types/index.js';

function makeConfig(): ForgeflowConfig {
  return {
    version: '1.0.0',
    projectType: 'react-nextjs',
    platforms: ['cursor'],
    mode: 'standard',
    modules: { localization: null, copyright: null },
    skills: { enabled: ['sherlock'], routing: true },
    buildCommands: { compile: 'npm run build', test: 'npm test' },
  };
}

function makeBlocks(): ContentBlock[] {
  return [
    { id: 'workflow-header', section: '## Workflow', content: 'Track rules...', mode: 'all', priority: 10 },
    { id: 'commits', section: '## Conventions', content: 'Commit rules...', mode: 'all', priority: 70 },
    { id: 'routing', section: '## Routing', content: 'Routing table...', mode: 'standard', priority: 90 },
    { id: 'skill-sherlock', section: '## Sherlock', content: 'Debug skill...', mode: 'standard', priority: 100 },
  ];
}

describe('CursorAdapter', () => {
  const adapter = new CursorAdapter();

  it('does not support skill files', () => {
    expect(adapter.supportsSkillFiles()).toBe(false);
  });

  it('generates separate .mdc files per concern', () => {
    const files = adapter.generateOutput(makeBlocks(), makeConfig());
    const paths = files.map(f => f.path);

    expect(paths).toContain('.cursor/rules/forgeflow-workflow.mdc');
    expect(paths).toContain('.cursor/rules/forgeflow-conventions.mdc');
    expect(paths).toContain('.cursor/rules/forgeflow-routing.mdc');
    expect(paths).toContain('.cursor/rules/forgeflow-sherlock.mdc');
  });

  it('.mdc files have Cursor frontmatter', () => {
    const files = adapter.generateOutput(makeBlocks(), makeConfig());
    for (const file of files) {
      expect(file.content).toContain('---');
      expect(file.content).toContain('description:');
      expect(file.content).toContain('applies_to:');
    }
  });
});
