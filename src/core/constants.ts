/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

import type { SkillDefinition, SkillName } from '../types/index.js';

// ── Version ────────────────────────────────────────────────────────────────

export const FORGEFLOW_VERSION = '1.0.0';

// ── Skills ─────────────────────────────────────────────────────────────────

export const SKILLS: SkillDefinition[] = [
  { name: 'sherlock', displayName: 'Sherlock', description: 'Debugging and bug resolution expert', category: 'debugging' },
  { name: 'atlas', displayName: 'Atlas', description: 'Mobile and framework development expert', category: 'development' },
  { name: 'archimede', displayName: 'Archimede', description: 'Software architecture expert', category: 'architecture' },
  { name: 'leonard', displayName: 'Leonard', description: 'UI/UX design expert', category: 'design' },
  { name: 'babel', displayName: 'Babel', description: 'Translation and localization expert', category: 'localization' },
  { name: 'turbo', displayName: 'Turbo', description: 'Performance and memory optimization expert', category: 'performance' },
  { name: 'midas', displayName: 'Midas', description: 'App monetization expert', category: 'monetization' },
  { name: 'magnet', displayName: 'Magnet', description: 'User engagement and retention expert', category: 'engagement' },
  { name: 'guardian', displayName: 'Guardian', description: 'Store and ad compliance expert', category: 'compliance' },
  { name: 'sentinel', displayName: 'Sentinel', description: 'Dependency and version management expert', category: 'dependencies' },
  { name: 'frugal', displayName: 'Frugal', description: 'API and infrastructure cost optimization expert', category: 'cost' },
  { name: 'palette', displayName: 'Palette', description: 'Art direction and visual choices expert', category: 'art-direction' },
  { name: 'kinetic', displayName: 'Kinetic', description: 'Animation, motion design, and interactive visual effects expert', category: 'animation' },
  { name: 'stratege', displayName: 'Stratege', description: 'Project planning and strategy expert', category: 'planning' },
  { name: 'scribe', displayName: 'Scribe', description: 'Git workflow and commit conventions expert', category: 'git' },
];

export const ALL_SKILL_NAMES: SkillName[] = SKILLS.map(s => s.name);

// ── Commit Prefixes ────────────────────────────────────────────────────────

export const COMMIT_PREFIXES = [
  { prefix: 'dev', description: 'New features' },
  { prefix: 'fix', description: 'Bug fixes' },
  { prefix: 'refactor', description: 'Code refactoring' },
  { prefix: 'chore', description: 'Version bumps, config, CI' },
  { prefix: 'loc', description: 'Localization only' },
  { prefix: 'test', description: 'Tests only' },
];

// ── Language Codes ─────────────────────────────────────────────────────────

export const COMMON_LANGUAGES = [
  { code: 'en', name: 'English', rtl: false },
  { code: 'fr', name: 'French', rtl: false },
  { code: 'ar', name: 'Arabic', rtl: true },
  { code: 'de', name: 'German', rtl: false },
  { code: 'es', name: 'Spanish', rtl: false },
  { code: 'it', name: 'Italian', rtl: false },
  { code: 'pt', name: 'Portuguese', rtl: false },
  { code: 'nl', name: 'Dutch', rtl: false },
  { code: 'pl', name: 'Polish', rtl: false },
  { code: 'ro', name: 'Romanian', rtl: false },
  { code: 'el', name: 'Greek', rtl: false },
  { code: 'hu', name: 'Hungarian', rtl: false },
  { code: 'cs', name: 'Czech', rtl: false },
  { code: 'sv', name: 'Swedish', rtl: false },
  { code: 'nb', name: 'Norwegian', rtl: false },
  { code: 'da', name: 'Danish', rtl: false },
  { code: 'zh', name: 'Chinese', rtl: false },
  { code: 'hi', name: 'Hindi', rtl: false },
  { code: 'he', name: 'Hebrew', rtl: true },
  { code: 'id', name: 'Indonesian', rtl: false },
  { code: 'tr', name: 'Turkish', rtl: false },
  { code: 'ru', name: 'Russian', rtl: false },
  { code: 'ja', name: 'Japanese', rtl: false },
  { code: 'ko', name: 'Korean', rtl: false },
  { code: 'th', name: 'Thai', rtl: false },
  { code: 'vi', name: 'Vietnamese', rtl: false },
];

// ── Build Command Defaults ─────────────────────────────────────────────────

export const DEFAULT_BUILD_COMMANDS: Record<string, { compile: string; test: string; lint?: string; install?: string; run?: string }> = {
  'android-kotlin': {
    compile: './gradlew compileDebugKotlin',
    test: './gradlew testDebugUnitTest',
    lint: './gradlew lint',
    install: './gradlew installDebug',
  },
  'react-nextjs': {
    compile: 'npm run build',
    test: 'npm test',
    lint: 'npm run lint',
    run: 'npm run dev',
  },
  'python': {
    compile: 'python -m py_compile',
    test: 'pytest',
    lint: 'ruff check .',
  },
  'flutter': {
    compile: 'flutter build',
    test: 'flutter test',
    lint: 'flutter analyze',
    install: 'flutter install',
    run: 'flutter run',
  },
  'ios-swift': {
    compile: 'xcodebuild build',
    test: 'xcodebuild test',
    lint: 'swiftlint',
  },
};

// ── Skill Routing ──────────────────────────────────────────────────────────

export interface RoutingEntry {
  context: string;
  primary: string;
  secondary: string;
}

export const SKILL_ROUTING: RoutingEntry[] = [
  { context: 'Bug / crash / error', primary: 'sherlock', secondary: 'turbo (if perf-related), atlas (if framework-related)' },
  { context: 'New app / site / feature creation', primary: 'leonard + palette + kinetic', secondary: 'then brainstorming + atlas for implementation. Leonard defines UX/UI, Palette sets visual direction, Kinetic plans animations — BEFORE any code is written.' },
  { context: 'New feature / idea (no UI)', primary: 'brainstorming then atlas', secondary: 'archimede (if arch impact)' },
  { context: 'Architecture / refactoring', primary: 'archimede', secondary: 'turbo (if perf refactor), atlas (for framework patterns)' },
  { context: 'Performance / memory', primary: 'turbo', secondary: 'sherlock (if diagnosis needed)' },
  { context: 'Design / UX / UI', primary: 'leonard', secondary: 'kinetic (always — handles animations), palette (if visual choices), magnet (if engagement impact)' },
  { context: 'Translation / strings', primary: 'babel', secondary: '—' },
  { context: 'Monetization / ads / purchases', primary: 'midas', secondary: 'guardian (for compliance), magnet (for engagement)' },
  { context: 'Engagement / retention', primary: 'magnet', secondary: 'leonard (if UI impact)' },
  { context: 'Store / ad compliance', primary: 'guardian', secondary: 'midas (if monetization-related)' },
  { context: 'Dependencies / versions', primary: 'sentinel', secondary: '—' },
  { context: 'API / infra costs', primary: 'frugal', secondary: 'archimede (if refactor needed)' },
  { context: 'Art direction', primary: 'palette', secondary: 'kinetic (for animated visuals), leonard (for UI implementation)' },
  { context: 'Animation / motion / transitions', primary: 'kinetic', secondary: 'leonard (for UX context), turbo (if perf concerns)' },
  { context: 'Project planning', primary: 'stratege', secondary: '—' },
  { context: 'Commit / push / git', primary: 'scribe', secondary: '—' },
  { context: 'Parallel tasks', primary: 'dispatching-parallel-agents', secondary: '—' },
  { context: 'Code review', primary: 'code-reviewer', secondary: '—' },
];

// ── Platform Output Paths ──────────────────────────────────────────────────

export const PLATFORM_PATHS = {
  claude: {
    instructionFile: 'CLAUDE.md',
    skillsDir: '.claude/skills',
  },
  copilot: {
    instructionFile: '.github/copilot-instructions.md',
  },
  cursor: {
    rulesDir: '.cursor/rules',
  },
  gemini: {
    instructionFile: 'GEMINI.md',
  },
};
