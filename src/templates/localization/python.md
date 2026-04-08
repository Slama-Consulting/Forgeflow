- **Localization**: {{languageCount}} languages mandatory for every new string.
  {{languageList}}.
  Directories: {{directoryList}}. RTL: {{rtlList}}.
  - **Hardcoded text forbidden** [Full only]: Before localization phase, scan all modified Python files for hardcoded user-facing strings. Wrap in `_()` or `gettext()` and add to `.po` files.
  - **Plurals**: Use `ngettext()` for plural forms. Ensure plural formulas in `.po` headers match target language (e.g., `Plural-Forms: nplurals=2; plural=(n != 1);` for English).
  - **Timing**: On Standard/Major, localize in batch at end of implementation (dedicated phase). On Quick, localize immediately if strings are added.
  - **Validation** [Full only]: After localization, run `msgfmt --check` on all `.po` files. Verify all {{languageCount}} locale directories have translations for newly added strings.
