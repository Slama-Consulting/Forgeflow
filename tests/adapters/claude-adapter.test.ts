/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

import { describe, it, expect } from 'vitest';
import { ClaudeAdapter } from '../../src/adapters/claude-adapter.js';
import type { ContentBlock, ForgeflowConfig } from '../../src/types/index.js';

function makeConfig(overrides?: Partial<ForgeflowConfig>): ForgeflowConfig {
  return {
    version: '1.0.0',
    projectType: 'android-kotlin',
    platforms: ['claude'],
    mode: 'full',
    modules: { localization: null, copyright: null },
    skills: { enabled: ['sherlock', 'atlas'], routing: true },
    buildCommands: { compile: './gradlew compileDebugKotlin', test: './gradlew testDebugUnitTest' },
    ...overrides,
  };
}

function makeBlocks(): ContentBlock[] {
  return [
    { id: 'workflow-header', section: '## Workflow', content: 'Track classification...', mode: 'all', priority: 10 },
    { id: 'commits', section: '## Conventions', content: 'Commit rules...', mode: 'all', priority: 70 },
    { id: 'skill-sherlock', section: '## Skill: Sherlock', content: 'Debugging expert content...', mode: 'standard', priority: 100 },
    { id: 'skill-atlas', section: '## Skill: Atlas', content: 'Mobile dev content...', mode: 'standard', priority: 101 },
  ];
}

describe('ClaudeAdapter', () => {
  const adapter = new ClaudeAdapter();

  it('supports skill files', () => {
    expect(adapter.supportsSkillFiles()).toBe(true);
  });

  it('generates CLAUDE.md + skill files + forgeflow skill', () => {
    const files = adapter.generateOutput(makeBlocks(), makeConfig());

    const paths = files.map(f => f.path);
    expect(paths).toContain('CLAUDE.md');
    expect(paths).toContain('.claude/skills/sherlock/SKILL.md');
    expect(paths).toContain('.claude/skills/atlas/SKILL.md');
    expect(paths).toContain('.claude/skills/forgeflow/SKILL.md');
  });

  it('CLAUDE.md does not contain skill content', () => {
    const files = adapter.generateOutput(makeBlocks(), makeConfig());
    const claudeMd = files.find(f => f.path === 'CLAUDE.md');

    expect(claudeMd?.content).toContain('Track classification');
    expect(claudeMd?.content).toContain('Commit rules');
    expect(claudeMd?.content).not.toContain('Debugging expert content');
  });

  it('skill files contain skill content', () => {
    const files = adapter.generateOutput(makeBlocks(), makeConfig());
    const sherlock = files.find(f => f.path === '.claude/skills/sherlock/SKILL.md');
    expect(sherlock?.content).toContain('Debugging expert content');
  });

  it('forgeflow skill contains mode reference table', () => {
    const files = adapter.generateOutput(makeBlocks(), makeConfig());
    const forgeflow = files.find(f => f.path === '.claude/skills/forgeflow/SKILL.md');
    expect(forgeflow?.content).toContain('Light');
    expect(forgeflow?.content).toContain('Standard');
    expect(forgeflow?.content).toContain('Full');
  });

  it('CLAUDE.md includes mode preamble', () => {
    const files = adapter.generateOutput(makeBlocks(), makeConfig());
    const claudeMd = files.find(f => f.path === 'CLAUDE.md');
    expect(claudeMd?.content).toContain('Forgeflow v1.0.0');
    expect(claudeMd?.content).toContain('.forgeflow.json');
  });
});
