/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

import type { ContentBlock, ForgeflowConfig } from '../types/index.js';
import { BaseGenerator } from './base-generator.js';
import { MODE_FEATURES } from '../core/modes.js';

/**
 * Generates the tri-track workflow, quality gates, and retrospective content blocks.
 * Mode-aware: annotates rules with which modes they apply to.
 */
export class WorkflowGenerator extends BaseGenerator {
  generate(config: ForgeflowConfig): ContentBlock[] {
    const blocks: ContentBlock[] = [];
    const features = MODE_FEATURES[config.mode];
    const { compile, test, install } = config.buildCommands;

    // Track classification table (always present)
    blocks.push(this.block('workflow-header', '## Mandatory Workflow', this.buildClassificationTable(), 'all', 10));

    // Track Quick
    blocks.push(this.block('track-quick', '### Track Quick (≤ 3 files)', this.buildQuickTrack(compile, test), 'all', 20));

    // Track Standard
    blocks.push(this.block('track-standard', '### Track Standard (4-10 files)', this.buildStandardTrack(config), 'all', 30));

    // Track Major
    blocks.push(this.block('track-major', '### Track Major (10+ files, multi-layer)', this.buildMajorTrack(config), 'all', 40));

    // Retrospective
    blocks.push(this.block('retrospective', '### Retrospective', this.buildRetrospective(), 'full', 50));

    // Absolute rules
    blocks.push(this.block('absolute-rules', '', this.buildAbsoluteRules(), 'all', 60));

    return blocks;
  }

  private buildClassificationTable(): string {
    return `### Step 0 — Track Classification (MANDATORY before any action)

Every request MUST be classified into a track BEFORE starting:

| Track | Criteria | Process |
|---|---|---|
| **Quick** | Bug, fix, tweak, ≤ 3 files | Diagnosis → fix → test → commit. No plan. |
| **Standard** | Medium feature, 4-10 files | Plan → implementation → verification → finalization. |
| **Major** | Structural feature, 10+ files or multi-layer | Phased plan → implementation with **quality gates** → verification → finalization → **retrospective**. |

**Announce the chosen track** at the start of each request.
**Automatic reclassification**: if files exceed the current track threshold (Quick > 3 → Standard, Standard > 10 → Major), reclassify immediately and apply the corresponding process.`;
  }

  private buildQuickTrack(compile: string, test: string): string {
    return `
1. Direct diagnosis
2. Fix / modification
3. If UI strings added/modified → localize [Standard+Full]
4. \`${compile}\` — must compile
5. \`${test}\` — existing tests must pass
6. Commit (no ticket question on Quick unless user mentions one) + wait for approval before push`;
  }

  private buildStandardTrack(config: ForgeflowConfig): string {
    const { compile, test, install: installCmd } = config.buildCommands;

    let plan = '';
    plan += `
#### Step 1 — Plan [Standard+Full]
- Create a detailed plan: affected files, logic, impact, risk analysis
- Present plan → wait for user validation

#### Step 2 — Implementation
- Execute the plan
- Follow skill routing [Standard+Full]

#### Step 2b — Localization (if UI strings added/modified) [Standard+Full]
- Scan modified files for hardcoded text [Full only]
- Extract → localize all configured languages in batch
- Validate entry count across all language files

#### Step 3 — Gate + Double Verification
- \`${compile}\` — must compile
- \`${test}\` — existing tests must pass
- Review full diff: verify for crash, exception, regression, memory leak, latency
- [Standard+Full]: 2 verification passes. [Light]: 1 pass.
- Fix if found, then re-verify

#### Step 4 — Finalization`;

    if (installCmd) {
      plan += `\n- \`${installCmd}\` and launch the app`;
    }
    plan += '\n- Show commit message, wait for approval before push';

    return plan;
  }

  private buildMajorTrack(config: ForgeflowConfig): string {
    const { compile, test, install: installCmd } = config.buildCommands;

    let plan = `
#### Step 1 — Phased Plan [Standard+Full]
- Create plan with **phase breakdown** (e.g., Phase 1 Domain, Phase 2 Data, Phase 3 Presentation)
- Each phase = a coherent set of files that compiles independently
- Present phased plan → wait for user validation

#### Step 2 — Implementation with Quality Gates [Standard+Full]

**For each phase:**

1. Implement the phase
2. **QUALITY GATE** — mandatory before next phase:
   - \`${compile}\` — MUST compile
   - \`${test}\` — existing tests MUST pass
   - Architectural coherence review [Full only]
   - If gate fails → fix BEFORE continuing
3. Announce: "Phase N complete, gate passed" or "Phase N: gate failed, fixing"
4. Move to next phase

#### Step 3 — Final Double Verification
- Review full diff: verify 2x for crash, exception, regression, memory leak, latency
- \`${compile}\` + \`${test}\` — final validation
- Fix if found, then re-verify

#### Step 4 — Finalization`;

    if (installCmd) {
      plan += `\n- \`${installCmd}\` and launch the app`;
    }
    plan += '\n- Show commit message, wait for approval before push';

    return plan;
  }

  private buildRetrospective(): string {
    return `
**Trigger** [Full only]: mandatory on Major track. Also on Standard **if** reclassified (Quick→Standard or Standard→Major).

**Objective metrics** (collected automatically):
- Files planned vs files actually modified
- Number of quality gates failed — count correction iterations
- Track reclassification: yes/no, from which track to which
- Strings localized: number of new entries added

**Questions to ask the user**:
1. **What took longer than expected and why?**
2. **What would we do the same way again?**
3. **What would we change?**
4. **Was a lesson from a previous retrospective useful this time?**

Store responses + metrics as feedback for future sessions.`;
  }

  private buildAbsoluteRules(): string {
    return `---

**Absolute Rules:**
- Never push without explicit approval.
- **A failed quality gate blocks progression** — never "we'll see at the end".
- Read \`.forgeflow.json\` at session start to determine current mode and rules.`;
  }
}
