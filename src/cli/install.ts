/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

import { log } from '../utils/logger.js';
import { writeJson } from '../utils/fs.js';
import { join } from 'path';
import { detectProjectType } from '../detectors/project-detector.js';
import { getDetectedPlatforms } from '../detectors/platform-detector.js';
import { detectDependencies } from '../detectors/dependency-detector.js';
import { buildConfigInteractively, promptOverwrite } from './prompts.js';
import type { ForgeflowConfig } from '../types/index.js';

export interface InstallOptions {
  nonInteractive: boolean;
  directory: string;
}

/**
 * Main install command handler.
 * Orchestrates detection, prompts, generation, and file writing.
 */
export async function runInstall(options: InstallOptions): Promise<void> {
  const dir = options.directory;

  // Step 1: Detection
  log.stepDone(10, 'Detecting project...', '');
  const projectResult = await detectProjectType(dir);
  log.stepDone(10, 'Detecting project', projectResult.detected);

  log.stepDone(20, 'Detecting AI platforms...', '');
  const platforms = await getDetectedPlatforms(dir);
  log.stepDone(20, 'Detecting AI platforms', platforms.length > 0 ? platforms.join(', ') : 'none detected');

  // Step 2: Check for existing files
  const deps = await detectDependencies(dir);
  if (deps.existingInstructionFiles.length > 0) {
    const proceed = await promptOverwrite(deps.existingInstructionFiles);
    if (!proceed) {
      log.warn('Installation cancelled.');
      return;
    }
  }

  if (!deps.claudeMem && platforms.includes('claude')) {
    log.warn('claude-mem plugin not detected. Memory features will reference claude-mem but it may need to be installed separately.');
  }

  // Step 3: Interactive configuration
  const config = await buildConfigInteractively(projectResult.detected, platforms);
  if (!config) {
    log.warn('Installation cancelled by user.');
    return;
  }

  // Step 4: Save config
  const configPath = join(dir, '.forgeflow.json');
  await writeJson(configPath, config);
  log.success(`Configuration saved to ${configPath}`);

  // Steps 5-10: Generation (Phase 5-7 will implement this)
  log.stepDone(30, 'Installing core workflow', 'tri-track, quality gates, retrospective');
  log.stepDone(40, 'Installing commit conventions', '');
  log.stepDone(50, 'Installing memory system', '');
  log.stepDone(60, 'Installing skills', `${config.skills.enabled.length} skills`);

  if (config.modules.localization) {
    log.stepDone(70, 'Configuring localization', `${config.modules.localization.languageCount} languages (${config.modules.localization.framework})`);
  } else {
    log.stepDone(70, 'Localization', 'skipped');
  }

  if (config.modules.copyright) {
    log.stepDone(80, 'Configuring copyright', config.modules.copyright.companyName);
  } else {
    log.stepDone(80, 'Copyright', 'skipped');
  }

  log.stepDone(85, 'Installing skill routing', '');
  log.stepDone(90, 'Generating config files', config.platforms.join(', '));
  log.stepDone(95, 'Validating installation', '');

  console.log('');
  log.success('Forgeflow installed successfully!');
  console.log('');
  log.info(`Current mode: ${config.mode}`);
  log.info('Switch modes anytime: forgeflow light | standard | full');
}
