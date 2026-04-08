/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

import { join } from 'path';
import type { Mode, ForgeflowConfig } from '../types/index.js';
import { readJson, writeJson } from '../utils/fs.js';
import { log } from '../utils/logger.js';
import { MODE_DESCRIPTIONS } from '../core/modes.js';

/**
 * Switch the current Forgeflow mode by updating .forgeflow.json.
 */
export async function switchMode(mode: Mode): Promise<void> {
  const configPath = join(process.cwd(), '.forgeflow.json');
  const config = await readJson<ForgeflowConfig>(configPath);

  if (!config) {
    log.error('No .forgeflow.json found. Run `forgeflow install` first.');
    process.exit(1);
  }

  const previous = config.mode;
  config.mode = mode;
  await writeJson(configPath, config);

  const desc = MODE_DESCRIPTIONS[mode];
  log.success(`Mode switched: ${previous} → ${mode}`);
  log.info(`${desc.label}: ${desc.tagline}`);

  if (desc.disabled.length > 0) {
    log.warn('Disabled in this mode:');
    for (const item of desc.disabled) {
      console.log(`  - ${item}`);
    }
  }
}
