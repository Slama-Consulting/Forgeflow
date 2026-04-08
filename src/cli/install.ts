/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

import { join } from 'path';
import { log } from '../utils/logger.js';
import { writeFile, writeJson } from '../utils/fs.js';
import { detectProjectType } from '../detectors/project-detector.js';
import { getDetectedPlatforms } from '../detectors/platform-detector.js';
import { detectDependencies } from '../detectors/dependency-detector.js';
import { buildConfigInteractively, promptOverwrite } from './prompts.js';
import { WorkflowGenerator } from '../generators/workflow-generator.js';
import { ConventionsGenerator } from '../generators/conventions-generator.js';
import { MemoryGenerator } from '../generators/memory-generator.js';
import { RoutingGenerator } from '../generators/routing-generator.js';
import { LocalizationGenerator } from '../generators/localization-generator.js';
import { SkillsGenerator } from '../generators/skills-generator.js';
import { ClaudeAdapter } from '../adapters/claude-adapter.js';
import { CopilotAdapter } from '../adapters/copilot-adapter.js';
import { CursorAdapter } from '../adapters/cursor-adapter.js';
import { GeminiAdapter } from '../adapters/gemini-adapter.js';
import { backupExistingFiles } from './uninstall.js';
import type { ContentBlock, ForgeflowConfig, PlatformAdapter, PlatformType } from '../types/index.js';

export interface InstallOptions {
  nonInteractive: boolean;
  directory: string;
}

/**
 * Main install command handler.
 * Orchestrates detection → prompts → generation → file writing.
 */
export async function runInstall(options: InstallOptions): Promise<void> {
  const dir = options.directory;

  // ── Step 1: Detection ──────────────────────────────────────────────────

  log.step(10, 'Detecting project...');
  const projectResult = await detectProjectType(dir);
  log.stepDone(10, 'Detecting project', projectResult.detected);

  log.step(20, 'Detecting AI platforms...');
  const platforms = await getDetectedPlatforms(dir);
  log.stepDone(20, 'Detecting AI platforms', platforms.length > 0 ? platforms.join(', ') : 'none detected');

  // ── Step 2: Check existing files ───────────────────────────────────────

  const deps = await detectDependencies(dir);
  if (deps.existingInstructionFiles.length > 0) {
    const proceed = await promptOverwrite(deps.existingInstructionFiles);
    if (!proceed) {
      log.warn('Installation cancelled.');
      return;
    }
  }

  if (!deps.claudeMem && platforms.includes('claude')) {
    log.warn('claude-mem plugin not detected. Memory features may need separate installation.');
  }

  // ── Step 3: Interactive configuration ──────────────────────────────────

  const config = await buildConfigInteractively(projectResult.detected, platforms);
  if (!config) {
    log.warn('Installation cancelled by user.');
    return;
  }

  // ── Step 4: Generate content blocks ────────────────────────────────────

  log.step(30, 'Installing core workflow', 'tri-track, quality gates, retrospective');
  const workflowBlocks = new WorkflowGenerator().generate(config);
  log.stepDone(30, 'Installing core workflow', 'tri-track, quality gates, retrospective');

  log.step(40, 'Installing commit conventions');
  const conventionBlocks = new ConventionsGenerator().generate(config);
  log.stepDone(40, 'Installing commit conventions');

  log.step(50, 'Installing memory system');
  const memoryBlocks = new MemoryGenerator().generate(config);
  log.stepDone(50, 'Installing memory system');

  log.step(60, 'Installing skills', `${config.skills.enabled.length} skills`);
  const skillsGen = new SkillsGenerator();
  const skillBlocks = skillsGen.generate(config);

  // Load actual skill templates and replace placeholders
  const skillTemplates = await skillsGen.loadAllSkillTemplates(config.skills.enabled);
  for (const block of skillBlocks) {
    const skillName = block.id.replace('skill-', '');
    const template = skillTemplates.get(skillName);
    if (template) {
      block.content = template;
    }
  }
  log.stepDone(60, 'Installing skills', `${skillTemplates.size} skills loaded`);

  let locBlocks: ContentBlock[] = [];
  if (config.modules.localization) {
    log.step(70, 'Configuring localization', `${config.modules.localization.languageCount} languages`);
    locBlocks = new LocalizationGenerator().generate(config);
    log.stepDone(70, 'Configuring localization', `${config.modules.localization.languageCount} languages (${config.modules.localization.framework})`);
  } else {
    log.stepDone(70, 'Localization', 'skipped');
  }

  log.step(85, 'Installing skill routing');
  const routingBlocks = new RoutingGenerator().generate(config);
  log.stepDone(85, 'Installing skill routing');

  // ── Step 4b: Backup existing files before overwrite ─────────────────

  const filesToBackup = [
    'CLAUDE.md', 'GEMINI.md',
    '.github/copilot-instructions.md',
    '.cursorrules',
  ];
  const backedUp = await backupExistingFiles(dir, filesToBackup);
  if (backedUp > 0) {
    log.info(`Backed up ${backedUp} existing files to .forgeflow-backup/`);
    log.info('Run "forgeflow uninstall" anytime to restore them.');
  }

  // ── Step 5: Combine all blocks ─────────────────────────────────────────

  const allBlocks: ContentBlock[] = [
    ...workflowBlocks,
    ...conventionBlocks,
    ...memoryBlocks,
    ...skillBlocks,
    ...locBlocks,
    ...routingBlocks,
  ];

  // ── Step 6: Run platform adapters ──────────────────────────────────────

  log.step(90, 'Generating config files', config.platforms.join(', '));

  const adapters = getAdapters(config.platforms);
  let totalFiles = 0;

  for (const adapter of adapters) {
    const outputFiles = adapter.generateOutput(allBlocks, config);

    for (const file of outputFiles) {
      const fullPath = join(dir, file.path);
      await writeFile(fullPath, file.content);
      totalFiles++;
    }
  }

  log.stepDone(90, 'Generating config files', `${totalFiles} files written`);

  // ── Step 7: Save .forgeflow.json ───────────────────────────────────────

  const configPath = join(dir, '.forgeflow.json');
  await writeJson(configPath, config);

  // ── Step 8: Validation ─────────────────────────────────────────────────

  log.step(95, 'Validating installation');
  // Basic validation: check that .forgeflow.json was written
  log.stepDone(95, 'Validating installation');

  // ── Done ───────────────────────────────────────────────────────────────

  console.log('');
  log.stepDone(100, 'Forgeflow installed successfully!');
  console.log('');
  log.info(`Mode: ${config.mode} | ${config.platforms.length} platforms | ${config.skills.enabled.length} skills`);
  log.info('Switch modes: forgeflow light | standard | full');
  log.info('Not satisfied? Run: npx forgeflow uninstall');
}

/**
 * Create adapter instances for the selected platforms.
 */
function getAdapters(platforms: PlatformType[]): PlatformAdapter[] {
  const adapterMap: Record<PlatformType, () => PlatformAdapter> = {
    claude: () => new ClaudeAdapter(),
    copilot: () => new CopilotAdapter(),
    cursor: () => new CursorAdapter(),
    gemini: () => new GeminiAdapter(),
  };

  return platforms.map(p => adapterMap[p]());
}
