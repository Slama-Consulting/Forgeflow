/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

import chalk from 'chalk';

export const log = {
  info: (msg: string) => console.log(chalk.cyan('ℹ'), msg),
  success: (msg: string) => console.log(chalk.green('✓'), msg),
  warn: (msg: string) => console.log(chalk.yellow('⚠'), msg),
  error: (msg: string) => console.log(chalk.red('✗'), msg),
  step: (pct: number, label: string, detail?: string) => {
    const pctStr = chalk.dim(`[${String(pct).padStart(3)}%]`);
    const detailStr = detail ? chalk.dim(` → ${detail}`) : '';
    console.log(`${pctStr}  ${label}${detailStr}`);
  },
  stepDone: (pct: number, label: string, detail?: string) => {
    const pctStr = chalk.dim(`[${String(pct).padStart(3)}%]`);
    const detailStr = detail ? chalk.dim(` → ${detail}`) : '';
    console.log(`${pctStr}  ${label}${detailStr}  ${chalk.green('✓')}`);
  },
  title: (msg: string) => {
    console.log('');
    console.log(chalk.bold.cyan(msg));
    console.log(chalk.dim('─'.repeat(60)));
  },
  banner: () => {
    console.log('');
    console.log(chalk.bold.cyan('  ╔═══════════════════════════════════╗'));
    console.log(chalk.bold.cyan('  ║') + chalk.bold.white('        Forgeflow v1.0.0         ') + chalk.bold.cyan('║'));
    console.log(chalk.bold.cyan('  ║') + chalk.dim('  AI Workflow Engine by SLAMA     ') + chalk.bold.cyan('║'));
    console.log(chalk.bold.cyan('  ╚═══════════════════════════════════╝'));
    console.log('');
  },
  summary: (label: string, value: string) => {
    console.log(`  ${chalk.dim(label.padEnd(25))} ${chalk.white(value)}`);
  },
};
