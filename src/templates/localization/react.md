- **Localization**: {{languageCount}} languages mandatory for every new string.
  {{languageList}}.
  Files: {{fileList}}. RTL: {{rtlList}}.
  - **Hardcoded text forbidden** [Full only]: Before localization phase, scan all modified components for hardcoded strings (directly in JSX text, `placeholder`, `aria-label`, `title`, `alt`, etc.). Extract to translation files and localize.
  - **Plurals**: Use ICU message format or i18next pluralization rules. Ensure plural forms match target language requirements.
  - **Timing**: On Standard/Major, localize in batch at end of implementation (dedicated phase). On Quick, localize immediately if strings are added.
  - **Validation** [Full only]: After localization, verify all {{languageCount}} translation JSON files have the same keys for newly added strings.
