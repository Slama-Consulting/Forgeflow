/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

import { join } from 'path';
import { confirm } from '@inquirer/prompts';
import type { ForgeflowConfig } from '../types/index.js';
import { readJson } from '../utils/fs.js';
import { log } from '../utils/logger.js';
import { runInstall } from './install.js';
import { FORGEFLOW_VERSION } from '../core/constants.js';

/**
 * Update command: re-runs the install pipeline with the existing config.
 * Preserves user's previous choices while regenerating all output files.
 */
export async function runUpdate(): Promise<void> {
  const dir = process.cwd();
  const configPath = join(dir, '.forgeflow.json');

  const config = await readJson<ForgeflowConfig>(configPath);
  if (!config) {
    log.error('No .forgeflow.json found. Run `forgeflow install` first.');
    process.exit(1);
  }

  log.info(`Current config: v${config.version} | mode: ${config.mode} | ${config.platforms.join(', ')}`);
  log.info(`Latest Forgeflow: v${FORGEFLOW_VERSION}`);

  if (config.version === FORGEFLOW_VERSION) {
    log.info('Already up to date. Regenerating output files...');
  } else {
    log.info(`Updating from v${config.version} to v${FORGEFLOW_VERSION}`);
  }

  const proceed = await confirm({
    message: 'Regenerate all output files with current config?',
    default: true,
  });

  if (!proceed) {
    log.warn('Update cancelled.');
    return;
  }

  // Re-run install with the same directory, non-interactive
  // The install command will detect existing config and use it
  await runInstall({
    nonInteractive: false,
    directory: dir,
  });
}
