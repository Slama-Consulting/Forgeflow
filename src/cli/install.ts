/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

import { log } from '../utils/logger.js';

export interface InstallOptions {
  nonInteractive: boolean;
  directory: string;
}

/**
 * Main install command handler.
 * Orchestrates detection, prompts, generation, and file writing.
 */
export async function runInstall(options: InstallOptions): Promise<void> {
  log.info(`Installing Forgeflow in: ${options.directory}`);
  // Phase 3+ will implement the full flow
  log.warn('Install command is under construction. Scaffolding complete.');
}
