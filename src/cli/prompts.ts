/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

import { select, checkbox, confirm, input } from '@inquirer/prompts';
import chalk from 'chalk';
import type {
  ProjectType,
  PlatformType,
  Mode,
  SkillName,
  LocalizationConfig,
  LocalizationFramework,
  CopyrightConfig,
  BuildCommands,
  ForgeflowConfig,
} from '../types/index.js';
import { SKILLS, ALL_SKILL_NAMES, DEFAULT_BUILD_COMMANDS, COMMON_LANGUAGES, FORGEFLOW_VERSION } from '../core/constants.js';
import { MODE_DESCRIPTIONS } from '../core/modes.js';

// ── Project Type ───────────────────────────────────────────────────────────

export async function promptProjectType(detected: ProjectType): Promise<ProjectType> {
  const label = PROJECT_LABELS[detected] ?? detected;

  if (detected !== 'unknown') {
    const ok = await confirm({
      message: `Detected project type: ${chalk.cyan(label)}. Is this correct?`,
      default: true,
    });
    if (ok) return detected;
  }

  return await select<ProjectType>({
    message: 'Select your project type:',
    choices: [
      { value: 'android-kotlin', name: 'Android (Kotlin / Jetpack Compose)' },
      { value: 'react-nextjs', name: 'React / Next.js' },
      { value: 'python', name: 'Python' },
      { value: 'flutter', name: 'Flutter (Dart)' },
      { value: 'ios-swift', name: 'iOS (Swift / SwiftUI)' },
    ],
  });
}

const PROJECT_LABELS: Record<string, string> = {
  'android-kotlin': 'Android (Kotlin)',
  'react-nextjs': 'React / Next.js',
  'python': 'Python',
  'flutter': 'Flutter',
  'ios-swift': 'iOS (Swift)',
  'unknown': 'Unknown',
};

// ── Platforms ──────────────────────────────────────────────────────────────

export async function promptPlatforms(detected: PlatformType[]): Promise<PlatformType[]> {
  const all: PlatformType[] = ['claude', 'copilot', 'cursor', 'gemini'];

  return await checkbox<PlatformType>({
    message: 'Select AI platforms to configure:',
    choices: all.map(p => ({
      value: p,
      name: PLATFORM_LABELS[p],
      checked: detected.includes(p) || p === 'claude',
    })),
  });
}

const PLATFORM_LABELS: Record<PlatformType, string> = {
  claude: 'Claude Code',
  copilot: 'GitHub Copilot',
  cursor: 'Cursor',
  gemini: 'Gemini CLI',
};

// ── Mode ───────────────────────────────────────────────────────────────────

export async function promptMode(): Promise<Mode> {
  return await select<Mode>({
    message: 'Select operating mode:',
    choices: (['light', 'standard', 'full'] as Mode[]).map(m => {
      const desc = MODE_DESCRIPTIONS[m];
      const disabledStr = desc.disabled.length > 0
        ? chalk.dim(` (${desc.disabled.length} features disabled)`)
        : chalk.green(' (everything enabled)');
      return {
        value: m,
        name: `${desc.label}${disabledStr} — ${desc.tagline}`,
      };
    }),
    default: 'full',
  });
}

// ── Localization Module ────────────────────────────────────────────────────

const FRAMEWORK_MAP: Record<ProjectType, LocalizationFramework> = {
  'android-kotlin': 'android',
  'react-nextjs': 'react',
  'python': 'python',
  'flutter': 'flutter',
  'ios-swift': 'ios',
  'unknown': 'react',
};

export async function promptLocalization(projectType: ProjectType): Promise<LocalizationConfig | null> {
  const enable = await confirm({
    message: 'Enable localization module?',
    default: false,
  });
  if (!enable) return null;

  const detectedFramework = FRAMEWORK_MAP[projectType];
  const framework = await select<LocalizationFramework>({
    message: 'Localization framework:',
    choices: [
      { value: 'android', name: 'Android (strings.xml)' },
      { value: 'react', name: 'React (i18n JSON)' },
      { value: 'ios', name: 'iOS (Localizable.strings)' },
      { value: 'flutter', name: 'Flutter (ARB files)' },
      { value: 'python', name: 'Python (gettext .po)' },
    ],
    default: detectedFramework,
  });

  const countStr = await input({
    message: 'How many languages?',
    default: '26',
  });
  const languageCount = parseInt(countStr, 10) || 26;

  const selectedLangs = await checkbox<string>({
    message: `Select languages (${languageCount} recommended):`,
    choices: COMMON_LANGUAGES.map(l => ({
      value: l.code,
      name: `${l.name} (${l.code})${l.rtl ? ' [RTL]' : ''}`,
      checked: COMMON_LANGUAGES.indexOf(l) < languageCount,
    })),
  });

  const rtlLanguages = selectedLangs.filter(code => {
    const lang = COMMON_LANGUAGES.find(l => l.code === code);
    return lang?.rtl ?? false;
  });

  return {
    framework,
    languageCount: selectedLangs.length,
    languages: selectedLangs,
    rtlLanguages,
  };
}

// ── Copyright Module ───────────────────────────────────────────────────────

export async function promptCopyright(): Promise<CopyrightConfig | null> {
  const enable = await confirm({
    message: 'Enable copyright headers module?',
    default: true,
  });
  if (!enable) return null;

  const companyName = await input({
    message: 'Company name for copyright:',
    default: 'SLAMA Consulting',
  });

  return {
    companyName,
    year: new Date().getFullYear(),
  };
}

// ── Skills ─────────────────────────────────────────────────────────────────

export async function promptSkills(): Promise<SkillName[]> {
  return await checkbox<SkillName>({
    message: 'Select skills to activate:',
    choices: SKILLS.map(s => ({
      value: s.name,
      name: `${s.displayName} — ${s.description}`,
      checked: true,
    })),
  });
}

// ── Build Commands ─────────────────────────────────────────────────────────

export async function promptBuildCommands(projectType: ProjectType): Promise<BuildCommands> {
  const defaults = DEFAULT_BUILD_COMMANDS[projectType] ?? {
    compile: 'echo "no compile command"',
    test: 'echo "no test command"',
  };

  const compile = await input({
    message: 'Compile command:',
    default: defaults.compile,
  });

  const test = await input({
    message: 'Test command:',
    default: defaults.test,
  });

  const lint = defaults.lint
    ? await input({ message: 'Lint command (optional):', default: defaults.lint })
    : undefined;

  const install = defaults.install
    ? await input({ message: 'Install/deploy command (optional):', default: defaults.install })
    : undefined;

  return { compile, test, lint, install };
}

// ── Existing Files Warning ─────────────────────────────────────────────────

export async function promptOverwrite(files: string[]): Promise<boolean> {
  if (files.length === 0) return true;

  console.log(chalk.yellow('\nExisting files that will be overwritten:'));
  for (const f of files) {
    console.log(chalk.yellow(`  - ${f}`));
  }

  return await confirm({
    message: 'Continue and overwrite these files?',
    default: false,
  });
}

// ── Summary ────────────────────────────────────────────────────────────────

export function printSummary(config: ForgeflowConfig): void {
  console.log('');
  console.log(chalk.bold('Installation summary:'));
  console.log(chalk.dim('─'.repeat(40)));
  console.log(`  ${chalk.dim('Project type'.padEnd(20))} ${chalk.white(PROJECT_LABELS[config.projectType] ?? config.projectType)}`);
  console.log(`  ${chalk.dim('Platforms'.padEnd(20))} ${chalk.white(config.platforms.map(p => PLATFORM_LABELS[p]).join(', '))}`);
  console.log(`  ${chalk.dim('Mode'.padEnd(20))} ${chalk.white(MODE_DESCRIPTIONS[config.mode].label)}`);
  console.log(`  ${chalk.dim('Skills'.padEnd(20))} ${chalk.white(`${config.skills.enabled.length} of ${ALL_SKILL_NAMES.length}`)}`);

  if (config.modules.localization) {
    console.log(`  ${chalk.dim('Localization'.padEnd(20))} ${chalk.white(`${config.modules.localization.languageCount} languages (${config.modules.localization.framework})`)}`);
  } else {
    console.log(`  ${chalk.dim('Localization'.padEnd(20))} ${chalk.dim('disabled')}`);
  }

  if (config.modules.copyright) {
    console.log(`  ${chalk.dim('Copyright'.padEnd(20))} ${chalk.white(config.modules.copyright.companyName)}`);
  } else {
    console.log(`  ${chalk.dim('Copyright'.padEnd(20))} ${chalk.dim('disabled')}`);
  }

  console.log(chalk.dim('─'.repeat(40)));
}

export async function promptConfirm(): Promise<boolean> {
  return await confirm({
    message: 'Proceed with installation?',
    default: true,
  });
}

// ── Full Config Builder ────────────────────────────────────────────────────

export async function buildConfigInteractively(
  detectedProject: ProjectType,
  detectedPlatforms: PlatformType[],
): Promise<ForgeflowConfig | null> {
  const projectType = await promptProjectType(detectedProject);
  const platforms = await promptPlatforms(detectedPlatforms);
  const mode = await promptMode();
  const localization = await promptLocalization(projectType);
  const copyright = await promptCopyright();
  const skills = await promptSkills();
  const buildCommands = await promptBuildCommands(projectType);

  const config: ForgeflowConfig = {
    version: FORGEFLOW_VERSION,
    projectType,
    platforms,
    mode,
    modules: { localization, copyright },
    skills: { enabled: skills, routing: skills.length > 0 },
    buildCommands,
  };

  printSummary(config);

  const proceed = await promptConfirm();
  if (!proceed) return null;

  return config;
}
