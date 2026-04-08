/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

import { join } from 'path';
import { homedir } from 'os';
import { exists, readJson } from '../utils/fs.js';
import type { DependencyStatus } from '../types/index.js';
import { PLATFORM_PATHS } from '../core/constants.js';

/**
 * Detect existing dependencies and instruction files that may conflict with installation.
 */
export async function detectDependencies(dir: string): Promise<DependencyStatus> {
  const home = homedir();

  // Check for claude-mem plugin
  let claudeMem = false;
  const settingsPath = join(home, '.claude', 'settings.json');
  const settings = await readJson<Record<string, unknown>>(settingsPath);
  if (settings) {
    const plugins = settings.enabledPlugins as string[] | undefined;
    if (plugins && plugins.some(p => p.includes('claude-mem'))) {
      claudeMem = true;
    }
  }

  // Check for existing instruction files that would be overwritten
  const existingFiles: string[] = [];

  const filesToCheck = [
    PLATFORM_PATHS.claude.instructionFile,
    PLATFORM_PATHS.copilot.instructionFile,
    PLATFORM_PATHS.gemini.instructionFile,
    '.cursorrules',
  ];

  for (const file of filesToCheck) {
    if (await exists(join(dir, file))) {
      existingFiles.push(file);
    }
  }

  // Check for existing .cursor/rules/forgeflow-*.mdc files
  if (await exists(join(dir, PLATFORM_PATHS.cursor.rulesDir))) {
    existingFiles.push(PLATFORM_PATHS.cursor.rulesDir + '/');
  }

  return {
    claudeMem,
    existingInstructionFiles: existingFiles,
  };
}
