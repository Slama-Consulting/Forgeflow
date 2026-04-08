/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

import { describe, it, expect } from 'vitest';
import { WorkflowGenerator } from '../../src/generators/workflow-generator.js';
import type { ForgeflowConfig } from '../../src/types/index.js';

function makeConfig(overrides?: Partial<ForgeflowConfig>): ForgeflowConfig {
  return {
    version: '1.0.0',
    projectType: 'android-kotlin',
    platforms: ['claude'],
    mode: 'full',
    modules: { localization: null, copyright: null },
    skills: { enabled: ['sherlock', 'atlas'], routing: true },
    buildCommands: {
      compile: './gradlew compileDebugKotlin',
      test: './gradlew testDebugUnitTest',
      install: './gradlew installDebug',
    },
    ...overrides,
  };
}

describe('WorkflowGenerator', () => {
  const gen = new WorkflowGenerator();

  it('generates content blocks for all tracks', () => {
    const blocks = gen.generate(makeConfig());
    expect(blocks.length).toBeGreaterThanOrEqual(5);

    const ids = blocks.map(b => b.id);
    expect(ids).toContain('workflow-header');
    expect(ids).toContain('track-quick');
    expect(ids).toContain('track-standard');
    expect(ids).toContain('track-major');
    expect(ids).toContain('absolute-rules');
  });

  it('includes retrospective block in full mode', () => {
    const blocks = gen.generate(makeConfig({ mode: 'full' }));
    const ids = blocks.map(b => b.id);
    expect(ids).toContain('retrospective');
  });

  it('includes build commands in output', () => {
    const blocks = gen.generate(makeConfig());
    const quickBlock = blocks.find(b => b.id === 'track-quick');
    expect(quickBlock?.content).toContain('./gradlew compileDebugKotlin');
    expect(quickBlock?.content).toContain('./gradlew testDebugUnitTest');
  });

  it('includes install command when provided', () => {
    const blocks = gen.generate(makeConfig());
    const standardBlock = blocks.find(b => b.id === 'track-standard');
    expect(standardBlock?.content).toContain('./gradlew installDebug');
  });

  it('works with react project commands', () => {
    const blocks = gen.generate(makeConfig({
      projectType: 'react-nextjs',
      buildCommands: { compile: 'npm run build', test: 'npm test' },
    }));
    const quickBlock = blocks.find(b => b.id === 'track-quick');
    expect(quickBlock?.content).toContain('npm run build');
    expect(quickBlock?.content).toContain('npm test');
  });

  it('blocks are sorted by priority', () => {
    const blocks = gen.generate(makeConfig());
    for (let i = 1; i < blocks.length; i++) {
      expect(blocks[i].priority).toBeGreaterThanOrEqual(blocks[i - 1].priority);
    }
  });
});
