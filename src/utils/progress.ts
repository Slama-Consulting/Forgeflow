/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

import { log } from './logger.js';
import type { InstallStep } from '../types/index.js';

/**
 * Executes installation steps sequentially with progress reporting.
 * Each step displays its percentage, label, and result.
 */
export async function runWithProgress(
  steps: Array<InstallStep & { action: () => Promise<string | undefined> }>
): Promise<void> {
  for (const step of steps) {
    log.step(step.percentage, step.label, step.detail);
    try {
      const result = await step.action();
      log.stepDone(step.percentage, step.label, result ?? step.detail);
    } catch (error) {
      log.error(`Failed at ${step.percentage}%: ${step.label}`);
      throw error;
    }
  }
}
