# Forgeflow

**AI-assisted development workflow engine** with tri-track system, quality gates, retrospectives, and 15 specialized skills — across Claude Code, GitHub Copilot, Cursor, and Gemini CLI.

Built by [SLAMA Consulting](https://github.com/Slama-Consulting).

---

## What is Forgeflow?

Forgeflow installs a structured, repeatable development workflow into your AI coding assistant. Instead of treating your AI as a generic chatbot, Forgeflow gives it:

- A **tri-track system** that adapts process weight to task complexity
- **Quality gates** that catch bugs between implementation phases
- **15 specialized expert skills** (debugging, architecture, design, animation, monetization, and more)
- **3 operating modes** to control token consumption and response time
- **Cross-session memory** so context survives between conversations

It works by generating platform-specific instruction files (CLAUDE.md, .cursorrules, copilot-instructions.md, GEMINI.md) from a single configuration.

---

## Features

### Tri-Track Workflow

| Track | When | Process |
|---|---|---|
| **Quick** | Bug fix, tweak, ≤ 3 files | Diagnose → fix → compile → test → commit |
| **Standard** | Medium feature, 4-10 files | Plan → implement → gate → verify → finalize |
| **Major** | Large feature, 10+ files | Phased plan → implement with **quality gates between phases** → verify → finalize → **retrospective** |

The track is chosen automatically based on scope. If scope grows mid-task, the track reclassifies automatically.

### Quality Gates

On Major tracks, every phase must pass a quality gate before the next phase begins:
- Compilation must succeed
- Existing tests must pass
- Architectural coherence is reviewed (Full mode)

A failed gate **blocks progression** — no "we'll fix it at the end."

### 3 Operating Modes

| | Light | Standard | Full Power |
|---|---|---|---|
| Plans | No | Major only | Standard + Major |
| Skill routing | No | Primary only | Primary + Secondary |
| Quality gates mid-phase | Final only | Compile + test | Compile + test + code review |
| Localization scan | No | Batch only | Hardcoded scan + batch + validation |
| Memory system | No | Search + save | Full protocol |
| Retrospective | No | No | Yes |
| Double verification | 1 pass | 2 passes | 2 passes |

Switch modes anytime: `forgeflow light`, `forgeflow standard`, `forgeflow full`.

### 15 Specialized Skills

| Skill | Expertise |
|---|---|
| **Sherlock** | Debugging, crash analysis, root cause investigation |
| **Atlas** | Framework and platform development |
| **Archimede** | Software architecture, design patterns, ADRs |
| **Leonard** | UI/UX design, wireframes, design systems |
| **Kinetic** | Animation, motion design, micro-interactions, transitions |
| **Babel** | Translation, localization, i18n/l10n |
| **Turbo** | Performance optimization, memory management |
| **Midas** | App monetization, in-app purchases, ad strategy |
| **Magnet** | User engagement, retention, onboarding |
| **Guardian** | Store compliance, ad policy, platform regulations |
| **Sentinel** | Dependency management, version compatibility |
| **Frugal** | API and infrastructure cost optimization |
| **Palette** | Art direction, color theory, typography |
| **Stratege** | Project planning, roadmap, task breakdown |
| **Scribe** | Git workflow, commit conventions, branching |

Skills are automatically routed based on context. Design tasks activate Leonard + Kinetic together. Bug reports activate Sherlock + Turbo if performance-related.

### Multi-Platform Support

| Platform | Output |
|---|---|
| **Claude Code** | `CLAUDE.md` + separate `SKILL.md` files in `.claude/skills/` |
| **GitHub Copilot** | `.github/copilot-instructions.md` (everything inlined) |
| **Cursor** | `.cursor/rules/forgeflow-*.mdc` (split by concern) |
| **Gemini CLI** | `GEMINI.md` (everything inlined) |

### Multi-Framework Support

| Framework | Build Commands | Localization Format |
|---|---|---|
| Android (Kotlin) | gradlew | strings.xml |
| React / Next.js | npm | i18n JSON |
| Python | pytest | gettext .po |
| Flutter | flutter | ARB files |
| iOS (Swift) | xcodebuild | Localizable.strings |

### Optional Modules

- **Localization**: Configurable number of languages, framework-specific rules, hardcoded text detection, plural support, validation
- **Copyright**: Automatic headers on all source files with configurable company name

---

## Installation

### Requirements

- Node.js >= 18

### Install

```bash
npx forgeflow install
```

The interactive installer will:

```
[10%]  Detecting project...        → Kotlin/Android (Jetpack Compose)      ✓
[20%]  Detecting AI platforms...   → Claude Code, Cursor                   ✓
[30%]  Installing core workflow    (tri-track, quality gates, retrospective) ✓
[40%]  Installing commit conventions                                        ✓
[50%]  Installing memory system                                             ✓
[60%]  Installing skills           15 skills loaded                         ✓
[70%]  Configuring localization    → 26 languages (android)                 ✓
[80%]  Configuring copyright       → SLAMA Consulting, 2026                ✓
[85%]  Installing skill routing                                             ✓
[90%]  Generating config files     (CLAUDE.md, .cursor/rules/)             ✓
[95%]  Validating installation                                              ✓
[100%] Forgeflow installed successfully!
```

### What gets created

- `.forgeflow.json` — your configuration (mode, skills, platforms, modules)
- Platform-specific instruction files based on your selected platforms
- Skill files (Claude Code only — other platforms get skills inlined)

### Non-interactive install

```bash
npx forgeflow install --yes --directory /path/to/project
```

### Uninstall

Not satisfied? One command to revert everything:

```bash
npx forgeflow uninstall
```

This will:
1. Remove all Forgeflow-generated files (CLAUDE.md, .cursor/rules/forgeflow-*.mdc, copilot-instructions.md, GEMINI.md, skill files)
2. Restore your original files from the automatic backup created during installation
3. Delete `.forgeflow.json`

Your project goes back to exactly how it was before Forgeflow was installed.

---

## Usage

### Switch modes

```bash
# Minimal token usage, fast responses
forgeflow light

# Balanced — plans on Major, primary skills
forgeflow standard

# Everything enabled — full quality pipeline
forgeflow full
```

### Update templates

```bash
forgeflow update
```

Re-generates all output files from your existing `.forgeflow.json` config with the latest Forgeflow templates.

### How it works at runtime

1. Your AI assistant reads the generated instruction file (CLAUDE.md, etc.) at session start
2. It reads `.forgeflow.json` to determine the current mode
3. It follows the tri-track workflow, applies quality gates, routes to the right skills
4. Mode-specific rules are annotated — the AI applies only the rules for the active mode

---

## Configuration

`.forgeflow.json` is the single source of truth:

```json
{
  "version": "1.0.0",
  "projectType": "android-kotlin",
  "platforms": ["claude", "cursor"],
  "mode": "full",
  "modules": {
    "localization": {
      "framework": "android",
      "languageCount": 26,
      "languages": ["en", "fr", "ar", "de", "es", "..."],
      "rtlLanguages": ["ar", "he"]
    },
    "copyright": {
      "companyName": "SLAMA Consulting",
      "year": 2026
    }
  },
  "skills": {
    "enabled": ["sherlock", "atlas", "archimede", "leonard", "kinetic", "..."],
    "routing": true
  },
  "buildCommands": {
    "compile": "./gradlew compileDebugKotlin",
    "test": "./gradlew testDebugUnitTest",
    "install": "./gradlew installDebug"
  }
}
```

---

## Commit Conventions

Forgeflow enforces structured commit messages:

| Prefix | Usage |
|---|---|
| `dev:` | New features |
| `fix:` | Bug fixes |
| `refactor:` | Code refactoring |
| `chore:` | Version bumps, config, CI |
| `loc:` | Localization only |
| `test:` | Tests only |

Optional ticket reference: `refs: TICKET-123` (added to commit body).

---

## Architecture

```
forgeflow/
├── bin/forgeflow.ts              # CLI entry point
├── src/
│   ├── cli/                      # Commands (install, update, switch-mode)
│   ├── detectors/                # Project type, platform, dependency detection
│   ├── generators/               # Content block generators (workflow, skills, etc.)
│   ├── adapters/                 # Platform-specific output (Claude, Copilot, Cursor, Gemini)
│   ├── templates/
│   │   ├── skills/               # 15 skill templates (English)
│   │   ├── workflow/             # Tri-track, quality gates, retrospective
│   │   ├── conventions/          # Commits, copyright
│   │   ├── memory/               # Cross-session memory protocol
│   │   ├── localization/         # Framework-specific l10n rules
│   │   └── project/              # Per-framework build commands
│   ├── core/                     # Constants, modes, types
│   ├── utils/                    # Logger, file system, progress
│   └── types/                    # TypeScript interfaces
└── tests/                        # Unit tests (vitest)
```

---

## License

MIT — free for everyone, forever.

Built by [SLAMA Consulting](https://github.com/Slama-Consulting).
