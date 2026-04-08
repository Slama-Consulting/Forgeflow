/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

// ── Project Types ──────────────────────────────────────────────────────────

export type ProjectType =
  | 'android-kotlin'
  | 'react-nextjs'
  | 'python'
  | 'flutter'
  | 'ios-swift'
  | 'unknown';

export type PlatformType = 'claude' | 'copilot' | 'cursor' | 'gemini';

export type Mode = 'light' | 'standard' | 'full';

// ── Skill Types ────────────────────────────────────────────────────────────

export type SkillName =
  | 'sherlock'
  | 'atlas'
  | 'archimede'
  | 'leonard'
  | 'babel'
  | 'turbo'
  | 'midas'
  | 'magnet'
  | 'guardian'
  | 'sentinel'
  | 'frugal'
  | 'palette'
  | 'kinetic'
  | 'stratege'
  | 'scribe';

export interface SkillDefinition {
  name: SkillName;
  displayName: string;
  description: string;
  category: SkillCategory;
}

export type SkillCategory =
  | 'debugging'
  | 'development'
  | 'architecture'
  | 'design'
  | 'localization'
  | 'performance'
  | 'monetization'
  | 'engagement'
  | 'compliance'
  | 'dependencies'
  | 'cost'
  | 'art-direction'
  | 'animation'
  | 'planning'
  | 'git';

// ── Localization Types ─────────────────────────────────────────────────────

export type LocalizationFramework =
  | 'android'    // strings.xml
  | 'react'      // i18n JSON
  | 'ios'        // Localizable.strings
  | 'flutter'    // ARB files
  | 'python';    // gettext .po

export interface LocalizationConfig {
  framework: LocalizationFramework;
  languageCount: number;
  languages: string[];
  rtlLanguages: string[];
}

// ── Copyright Types ────────────────────────────────────────────────────────

export interface CopyrightConfig {
  companyName: string;
  year: number;
}

// ── Build Commands ─────────────────────────────────────────────────────────

export interface BuildCommands {
  compile: string;
  test: string;
  lint?: string;
  install?: string;
  run?: string;
}

// ── Main Configuration ─────────────────────────────────────────────────────

export interface ForgeflowConfig {
  version: string;
  projectType: ProjectType;
  platforms: PlatformType[];
  mode: Mode;
  modules: {
    localization: LocalizationConfig | null;
    copyright: CopyrightConfig | null;
  };
  skills: {
    enabled: SkillName[];
    routing: boolean;
  };
  buildCommands: BuildCommands;
}

// ── Generator Types ────────────────────────────────────────────────────────

export interface ContentBlock {
  id: string;
  section: string;
  content: string;
  mode: Mode | 'all';
  priority: number;
}

export interface Generator {
  generate(config: ForgeflowConfig): ContentBlock[];
}

// ── Adapter Types ──────────────────────────────────────────────────────────

export interface OutputFile {
  path: string;
  content: string;
}

export interface PlatformAdapter {
  platform: PlatformType;
  supportsSkillFiles(): boolean;
  generateOutput(blocks: ContentBlock[], config: ForgeflowConfig): OutputFile[];
}

// ── Detection Types ────────────────────────────────────────────────────────

export interface DetectionResult<T> {
  detected: T;
  confidence: 'high' | 'medium' | 'low';
  signals: string[];
}

export interface DependencyStatus {
  claudeMem: boolean;
  existingInstructionFiles: string[];
}

// ── Installation Progress ──────────────────────────────────────────────────

export interface InstallStep {
  percentage: number;
  label: string;
  detail?: string;
}
