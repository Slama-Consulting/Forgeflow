- **Localization**: {{languageCount}} languages mandatory for every new string.
  {{languageList}}.
  Directories: {{directoryList}}. RTL: {{rtlList}}.
  - **Hardcoded text forbidden** [Full only]: Before localization phase, scan all modified Compose/layout files for hardcoded strings (directly in `Text()`, `placeholder`, `label`, `contentDescription`, `title`, etc.). Extract to `strings.xml` and localize.
  - **Plurals**: If a string needs singular/plural variants, use `<plurals>` in `strings.xml` and localize plural forms for each language (some languages have 2-6 forms: one, two, few, many, other).
  - **Timing**: On Standard/Major, localize in batch at end of implementation (dedicated phase). On Quick, localize immediately if strings are added.
  - **Validation** [Full only]: After localization, verify all {{languageCount}} `strings.xml` files have the same number of entries for newly added strings. For plurals, verify each language has at minimum `one` and `other` forms.
