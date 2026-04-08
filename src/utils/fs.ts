/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

import fse from 'fs-extra';
import { join, dirname } from 'path';

/**
 * Write a file, creating parent directories as needed.
 */
export async function writeFile(filePath: string, content: string): Promise<void> {
  await fse.ensureDir(dirname(filePath));
  await fse.writeFile(filePath, content, 'utf-8');
}

/**
 * Read a file as UTF-8 string. Returns null if it doesn't exist.
 */
export async function readFile(filePath: string): Promise<string | null> {
  try {
    return await fse.readFile(filePath, 'utf-8');
  } catch {
    return null;
  }
}

/**
 * Check if a path exists (file or directory).
 */
export async function exists(filePath: string): Promise<boolean> {
  return fse.pathExists(filePath);
}

/**
 * Read and parse a JSON file. Returns null if it doesn't exist or fails.
 */
export async function readJson<T>(filePath: string): Promise<T | null> {
  try {
    return await fse.readJson(filePath) as T;
  } catch {
    return null;
  }
}

/**
 * Write an object as formatted JSON.
 */
export async function writeJson(filePath: string, data: unknown): Promise<void> {
  await fse.ensureDir(dirname(filePath));
  await fse.writeJson(filePath, data, { spaces: 2 });
}

/**
 * List files matching a pattern in a directory.
 */
export async function listFiles(dir: string, pattern?: string): Promise<string[]> {
  try {
    const files = await fse.readdir(dir);
    if (!pattern) return files;
    const regex = new RegExp(pattern);
    return files.filter(f => regex.test(f));
  } catch {
    return [];
  }
}

/**
 * Resolve a path relative to a base directory.
 */
export function resolvePath(base: string, ...segments: string[]): string {
  return join(base, ...segments);
}
