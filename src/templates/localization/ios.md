- **Localization**: {{languageCount}} languages mandatory for every new string.
  {{languageList}}.
  Directories: {{directoryList}}. RTL: {{rtlList}}.
  - **Hardcoded text forbidden** [Full only]: Before localization phase, scan all modified SwiftUI views for hardcoded strings (directly in `Text()`, `Label()`, `.accessibilityLabel()`, `.navigationTitle()`, etc.). Extract to `Localizable.strings` / `Localizable.xcstrings` and localize.
  - **Plurals**: Use `.stringsdict` files for plural forms. Ensure plural categories match target language (zero, one, two, few, many, other).
  - **Timing**: On Standard/Major, localize in batch at end of implementation (dedicated phase). On Quick, localize immediately if strings are added.
  - **Validation** [Full only]: After localization, verify all {{languageCount}} `.lproj` directories have the same keys for newly added strings.
