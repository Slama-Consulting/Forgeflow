- **Localization**: {{languageCount}} languages mandatory for every new string.
  {{languageList}}.
  Files: {{fileList}}. RTL: {{rtlList}}.
  - **Hardcoded text forbidden** [Full only]: Before localization phase, scan all modified widgets for hardcoded strings (directly in `Text()`, `Tooltip()`, `Semantics()`, etc.). Extract to ARB files and localize using `flutter_localizations`.
  - **Plurals**: Use ICU message format in ARB files (`{count, plural, one{...} other{...}}`). Ensure plural forms match target language requirements.
  - **Timing**: On Standard/Major, localize in batch at end of implementation (dedicated phase). On Quick, localize immediately if strings are added.
  - **Validation** [Full only]: After localization, verify all {{languageCount}} ARB files have the same keys for newly added strings.
