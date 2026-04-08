#!/usr/bin/env node

/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

import { Command } from 'commander';
import { FORGEFLOW_VERSION } from '../src/core/constants.js';
import { log } from '../src/utils/logger.js';

const program = new Command();

program
  .name('forgeflow')
  .description('AI-assisted development workflow engine with tri-track system, quality gates, and specialized skills')
  .version(FORGEFLOW_VERSION);

program
  .command('install')
  .description('Install Forgeflow in the current project')
  .option('-y, --yes', 'Accept defaults and skip prompts')
  .option('-d, --directory <path>', 'Installation directory (default: current directory)')
  .action(async (options) => {
    log.banner();
    const { runInstall } = await import('../src/cli/install.js');
    await runInstall({
      nonInteractive: options.yes ?? false,
      directory: options.directory ?? process.cwd(),
    });
  });

program
  .command('update')
  .description('Update Forgeflow to the latest templates')
  .action(async () => {
    log.banner();
    const { runUpdate } = await import('../src/cli/update.js');
    await runUpdate();
  });

program
  .command('uninstall')
  .description('Remove Forgeflow and restore your original files')
  .option('-d, --directory <path>', 'Project directory (default: current directory)')
  .action(async (options) => {
    log.banner();
    const { runUninstall } = await import('../src/cli/uninstall.js');
    await runUninstall(options.directory);
  });

program
  .command('light')
  .description('Switch to Light mode (minimal token consumption)')
  .action(async () => {
    const { switchMode } = await import('../src/cli/switch-mode.js');
    await switchMode('light');
  });

program
  .command('standard')
  .description('Switch to Standard mode (balanced)')
  .action(async () => {
    const { switchMode } = await import('../src/cli/switch-mode.js');
    await switchMode('standard');
  });

program
  .command('full')
  .description('Switch to Full Power mode (everything enabled)')
  .action(async () => {
    const { switchMode } = await import('../src/cli/switch-mode.js');
    await switchMode('full');
  });

program.parse();
