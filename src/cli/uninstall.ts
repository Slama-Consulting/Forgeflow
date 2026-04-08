/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

import { join, dirname } from 'path';
import fse from 'fs-extra';
import { confirm } from '@inquirer/prompts';
import type { ForgeflowConfig } from '../types/index.js';
import { readJson, exists } from '../utils/fs.js';
import { log } from '../utils/logger.js';

const BACKUP_DIR = '.forgeflow-backup';

/**
 * Uninstall Forgeflow from the current project.
 * Restores backed-up files and removes all Forgeflow-generated files.
 */
export async function runUninstall(directory?: string): Promise<void> {
  const dir = directory ?? process.cwd();
  const configPath = join(dir, '.forgeflow.json');

  // ── Check if Forgeflow is installed ──────────────────────────────────
  const config = await readJson<ForgeflowConfig>(configPath);
  if (!config) {
    log.error('No .forgeflow.json found. Forgeflow is not installed in this directory.');
    process.exit(1);
  }

  // ── Collect all files to remove ──────────────────────────────────────
  const filesToRemove: string[] = [];
  const dirsToRemove: string[] = [];

  // Always remove config
  filesToRemove.push('.forgeflow.json');

  // Claude files
  if (config.platforms.includes('claude')) {
    filesToRemove.push('CLAUDE.md');
    // Remove each skill directory
    for (const skill of config.skills.enabled) {
      const skillDir = join('.claude', 'skills', skill);
      dirsToRemove.push(skillDir);
    }
    // Remove forgeflow mode switcher skill
    dirsToRemove.push(join('.claude', 'skills', 'forgeflow'));
  }

  // Copilot files
  if (config.platforms.includes('copilot')) {
    filesToRemove.push(join('.github', 'copilot-instructions.md'));
  }

  // Cursor files
  if (config.platforms.includes('cursor')) {
    const cursorRulesDir = join('.cursor', 'rules');
    if (await exists(join(dir, cursorRulesDir))) {
      const files = await fse.readdir(join(dir, cursorRulesDir));
      for (const f of files) {
        if (f.startsWith('forgeflow-')) {
          filesToRemove.push(join(cursorRulesDir, f));
        }
      }
    }
  }

  // Gemini files
  if (config.platforms.includes('gemini')) {
    filesToRemove.push('GEMINI.md');
  }

  // ── Show what will be removed ────────────────────────────────────────
  log.title('Forgeflow Uninstall');

  const existingFiles = [];
  for (const f of filesToRemove) {
    if (await exists(join(dir, f))) existingFiles.push(f);
  }
  const existingDirs = [];
  for (const d of dirsToRemove) {
    if (await exists(join(dir, d))) existingDirs.push(d);
  }

  if (existingFiles.length === 0 && existingDirs.length === 0) {
    log.warn('No Forgeflow files found to remove.');
    return;
  }

  console.log('');
  log.info('Files to remove:');
  for (const f of existingFiles) {
    console.log(`  - ${f}`);
  }
  for (const d of existingDirs) {
    console.log(`  - ${d}/`);
  }

  // ── Check for backup to restore ──────────────────────────────────────
  const backupPath = join(dir, BACKUP_DIR);
  const hasBackup = await exists(backupPath);

  if (hasBackup) {
    console.log('');
    log.info('Backup found! Your original files will be restored:');
    const backupFiles = await listBackupFiles(backupPath, dir);
    for (const f of backupFiles) {
      console.log(`  ← ${f}`);
    }
  }

  // ── Confirm ──────────────────────────────────────────────────────────
  console.log('');
  const proceed = await confirm({
    message: hasBackup
      ? 'Remove Forgeflow and restore your original files?'
      : 'Remove all Forgeflow files? This cannot be undone.',
    default: false,
  });

  if (!proceed) {
    log.warn('Uninstall cancelled.');
    return;
  }

  // ── Remove files ─────────────────────────────────────────────────────
  let removed = 0;

  for (const f of existingFiles) {
    await fse.remove(join(dir, f));
    removed++;
  }

  for (const d of existingDirs) {
    await fse.remove(join(dir, d));
    removed++;
  }

  log.success(`Removed ${removed} Forgeflow files/directories.`);

  // ── Restore backup ───────────────────────────────────────────────────
  if (hasBackup) {
    const backupFiles = await listBackupFiles(backupPath, dir);
    let restored = 0;

    for (const relativePath of backupFiles) {
      const src = join(backupPath, relativePath);
      const dest = join(dir, relativePath);
      await fse.ensureDir(dirname(dest));
      await fse.copy(src, dest);
      restored++;
    }

    // Remove backup directory
    await fse.remove(backupPath);
    log.success(`Restored ${restored} original files from backup.`);
  }

  console.log('');
  log.success('Forgeflow has been completely uninstalled.');
  log.info('Your project is back to its previous state.');
}

/**
 * Backup existing files before Forgeflow overwrites them.
 * Called during installation.
 */
export async function backupExistingFiles(dir: string, filePaths: string[]): Promise<number> {
  const backupPath = join(dir, BACKUP_DIR);
  let backed = 0;

  for (const relativePath of filePaths) {
    const src = join(dir, relativePath);
    if (await exists(src)) {
      const dest = join(backupPath, relativePath);
      await fse.ensureDir(dirname(dest));
      await fse.copy(src, dest);
      backed++;
    }
  }

  return backed;
}

/**
 * List all files in the backup directory (relative paths).
 */
async function listBackupFiles(backupPath: string, baseDir: string): Promise<string[]> {
  const result: string[] = [];

  async function walk(currentDir: string): Promise<void> {
    const entries = await fse.readdir(currentDir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = join(currentDir, entry.name);
      if (entry.isDirectory()) {
        await walk(fullPath);
      } else {
        const relative = fullPath.replace(backupPath + '\\', '').replace(backupPath + '/', '');
        result.push(relative);
      }
    }
  }

  await walk(backupPath);
  return result;
}
