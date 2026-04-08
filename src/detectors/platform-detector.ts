/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

import { join } from 'path';
import { homedir } from 'os';
import { exists } from '../utils/fs.js';
import type { PlatformType, DetectionResult } from '../types/index.js';

interface PlatformDetection {
  platform: PlatformType;
  result: DetectionResult<boolean>;
}

/**
 * Detect which AI platforms are available based on directory structure and config files.
 * Checks both project-level and user-level signals.
 */
export async function detectPlatforms(dir: string): Promise<PlatformDetection[]> {
  const results: PlatformDetection[] = [];
  const home = homedir();

  // Claude Code
  const claudeSignals: string[] = [];
  const hasClaudeDir = await exists(join(dir, '.claude'));
  const hasClaudeMd = await exists(join(dir, 'CLAUDE.md'));
  const hasGlobalClaude = await exists(join(home, '.claude'));

  if (hasClaudeDir) claudeSignals.push('.claude/ directory in project');
  if (hasClaudeMd) claudeSignals.push('CLAUDE.md in project');
  if (hasGlobalClaude) claudeSignals.push('~/.claude/ global directory');

  results.push({
    platform: 'claude',
    result: {
      detected: claudeSignals.length > 0,
      confidence: claudeSignals.length >= 2 ? 'high' : claudeSignals.length === 1 ? 'medium' : 'low',
      signals: claudeSignals,
    },
  });

  // GitHub Copilot
  const copilotSignals: string[] = [];
  const hasGithubDir = await exists(join(dir, '.github'));
  const hasCopilotInstructions = await exists(join(dir, '.github', 'copilot-instructions.md'));

  if (hasGithubDir) copilotSignals.push('.github/ directory');
  if (hasCopilotInstructions) copilotSignals.push('copilot-instructions.md exists');

  results.push({
    platform: 'copilot',
    result: {
      detected: copilotSignals.length > 0,
      confidence: hasCopilotInstructions ? 'high' : hasGithubDir ? 'medium' : 'low',
      signals: copilotSignals,
    },
  });

  // Cursor
  const cursorSignals: string[] = [];
  const hasCursorDir = await exists(join(dir, '.cursor'));
  const hasCursorRules = await exists(join(dir, '.cursorrules'));
  const hasCursorRulesDir = await exists(join(dir, '.cursor', 'rules'));

  if (hasCursorDir) cursorSignals.push('.cursor/ directory');
  if (hasCursorRules) cursorSignals.push('.cursorrules file');
  if (hasCursorRulesDir) cursorSignals.push('.cursor/rules/ directory');

  results.push({
    platform: 'cursor',
    result: {
      detected: cursorSignals.length > 0,
      confidence: cursorSignals.length >= 2 ? 'high' : cursorSignals.length === 1 ? 'medium' : 'low',
      signals: cursorSignals,
    },
  });

  // Gemini CLI
  const geminiSignals: string[] = [];
  const hasGeminiDir = await exists(join(dir, '.gemini'));
  const hasGeminiMd = await exists(join(dir, 'GEMINI.md'));
  const hasGlobalGemini = await exists(join(home, '.gemini'));

  if (hasGeminiDir) geminiSignals.push('.gemini/ directory');
  if (hasGeminiMd) geminiSignals.push('GEMINI.md in project');
  if (hasGlobalGemini) geminiSignals.push('~/.gemini/ global directory');

  results.push({
    platform: 'gemini',
    result: {
      detected: geminiSignals.length > 0,
      confidence: geminiSignals.length >= 2 ? 'high' : geminiSignals.length === 1 ? 'medium' : 'low',
      signals: geminiSignals,
    },
  });

  return results;
}

/**
 * Returns only the platforms that were detected as available.
 */
export async function getDetectedPlatforms(dir: string): Promise<PlatformType[]> {
  const all = await detectPlatforms(dir);
  return all.filter(p => p.result.detected).map(p => p.platform);
}
