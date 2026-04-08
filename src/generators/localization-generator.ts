/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

import { join } from 'path';
import { readFile } from '../utils/fs.js';
import type { ContentBlock, ForgeflowConfig, LocalizationFramework } from '../types/index.js';
import { BaseGenerator } from './base-generator.js';

/**
 * Generates localization rules based on the selected framework and languages.
 */
export class LocalizationGenerator extends BaseGenerator {
  generate(config: ForgeflowConfig): ContentBlock[] {
    if (!config.modules.localization) {
      return [];
    }

    const loc = config.modules.localization;
    const content = this.buildLocalizationRules(loc.framework, loc.languages, loc.rtlLanguages);

    return [this.block('localization', '', content, 'all', 75)];
  }

  private buildLocalizationRules(
    framework: LocalizationFramework,
    languages: string[],
    rtlLanguages: string[],
  ): string {
    const langList = languages.join(', ');
    const rtlList = rtlLanguages.length > 0 ? rtlLanguages.join(', ') : 'none';
    const count = languages.length;

    const dirList = this.getDirectoryList(framework, languages);

    const scanTargets = this.getScanTargets(framework);
    const fileFormat = this.getFileFormat(framework);
    const pluralMethod = this.getPluralMethod(framework);

    return `- **Localization**: ${count} languages mandatory for every new string.
  ${langList}.
  ${dirList}. RTL: ${rtlList}.
  - **Hardcoded text forbidden** [Full only]: Before localization phase, scan all modified files for hardcoded strings (${scanTargets}). Extract to ${fileFormat} and localize in all ${count} languages.
  - **Plurals**: ${pluralMethod}
  - **Timing**: On Standard/Major, localize in batch at end of implementation (dedicated phase). On Quick, localize immediately if strings are added.
  - **Validation** [Full only]: After localization, verify all ${count} language files have the same entries for newly added strings.`;
  }

  private getDirectoryList(framework: LocalizationFramework, languages: string[]): string {
    switch (framework) {
      case 'android':
        const dirs = ['values/', ...languages.filter(l => l !== 'en').map(l => `values-${l}/`)];
        return `Directories: ${dirs.join(', ')}`;
      case 'ios':
        const lprojs = languages.map(l => `${l}.lproj/`);
        return `Directories: ${lprojs.join(', ')}`;
      case 'react':
        return `Files: ${languages.map(l => `${l}.json`).join(', ')}`;
      case 'flutter':
        return `Files: ${languages.map(l => `app_${l}.arb`).join(', ')}`;
      case 'python':
        const localeDirs = languages.map(l => `locale/${l}/LC_MESSAGES/`);
        return `Directories: ${localeDirs.join(', ')}`;
    }
  }

  private getScanTargets(framework: LocalizationFramework): string {
    switch (framework) {
      case 'android':
        return 'strings in `Text()`, `placeholder`, `label`, `contentDescription`, `title`';
      case 'react':
        return 'strings in JSX text, `placeholder`, `aria-label`, `title`, `alt`';
      case 'ios':
        return 'strings in `Text()`, `Label()`, `.accessibilityLabel()`, `.navigationTitle()`';
      case 'flutter':
        return 'strings in `Text()`, `Tooltip()`, `Semantics()`';
      case 'python':
        return 'user-facing strings not wrapped in `_()` or `gettext()`';
    }
  }

  private getFileFormat(framework: LocalizationFramework): string {
    switch (framework) {
      case 'android': return '`strings.xml`';
      case 'react': return 'translation JSON files';
      case 'ios': return '`Localizable.strings`';
      case 'flutter': return 'ARB files';
      case 'python': return '`.po` files';
    }
  }

  private getPluralMethod(framework: LocalizationFramework): string {
    switch (framework) {
      case 'android':
        return 'Use `<plurals>` in `strings.xml`. Localize plural forms per language (one, two, few, many, other).';
      case 'react':
        return 'Use ICU message format or i18next pluralization. Ensure forms match target language.';
      case 'ios':
        return 'Use `.stringsdict` for plural forms. Ensure categories match target language.';
      case 'flutter':
        return 'Use ICU format in ARB files (`{count, plural, one{...} other{...}}`).';
      case 'python':
        return 'Use `ngettext()`. Ensure `Plural-Forms` in `.po` headers match target language.';
    }
  }
}
