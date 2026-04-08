## Mandatory Workflow

### Step 0 — Track Classification (MANDATORY before any action)

Every request MUST be classified into a track BEFORE starting:

| Track | Criteria | Process |
|---|---|---|
| **Quick** | Bug, fix, tweak, ≤ 3 files | Diagnosis → fix → test → commit. No implementation plan. |
| **Standard** | Medium feature, 4-10 files | Plan → implementation → verification → tests → finalization. |
| **Major** | Structural feature, 10+ files or multi-layer | Phased plan → implementation with **quality gates between phases** → verification → tests → finalization → **retrospective**. |

**Announce the chosen track to the user** at the start of each request.
**Automatic reclassification**: if the number of files exceeds the current track threshold (Quick > 3 → Standard, Standard > 10 → Major), reclassify immediately, announce the new track, and apply the corresponding process.

---

### Track Quick (≤ 3 files)

1. Direct diagnosis
2. Fix / modification
3. If UI strings were added/modified → localize [Standard+Full only]
4. `{{compileCommand}}` — must compile
5. `{{testCommand}}` — existing tests must pass
6. Commit (no ticket question on Quick unless user mentions one) + wait for approval before push

---

### Track Standard (4-10 files)

#### Step 1 — Plan [Standard+Full only]
- Create a detailed plan: affected files, logic, impact, risk analysis [Full only: also on Standard]
- Present plan → wait for user validation

#### Step 2 — Implementation
- Execute the plan
- Follow skill routing (see dedicated section) [Standard+Full only]

#### Step 2b — Localization (if UI strings added/modified) [Standard+Full only]
- Scan modified files for hardcoded text [Full only]
- Extract → localize all configured languages in batch
- Validate entry count across all language files

#### Step 3 — Gate + Double Verification
- `{{compileCommand}}` — must compile
- `{{testCommand}}` — existing tests must pass
- Review full diff: verify 2x for crash, exception, regression, memory leak, latency [Standard+Full only: 2 passes, Light: 1 pass]
- Fix if found, then re-verify

#### Step 4 — Finalization
{{#if installCommand}}- `{{installCommand}}` and launch the app
{{/if}}- Show commit message, wait for approval before push

---

### Track Major (10+ files, multi-layer)

#### Step 1 — Phased Plan [Standard+Full only]
- Create plan with **phase breakdown** (e.g., Phase 1 Domain, Phase 2 Data, Phase 3 Presentation)
- Each phase = a coherent set of files that compiles independently
- Present phased plan → wait for user validation

#### Step 2 — Implementation with Quality Gates [Standard+Full only]

**For each phase:**

1. Implement the phase
2. **QUALITY GATE** — mandatory before moving to next phase:
   - `{{compileCommand}}` — MUST compile
   - `{{testCommand}}` — existing tests MUST pass
   - Architectural coherence review [Full only]
   - If gate fails → fix BEFORE continuing
3. Announce to user: "Phase N complete, gate passed" or "Phase N: gate failed, fixing"
4. Move to next phase

#### Step 3 — Final Double Verification
- Review full diff: verify 2x for crash, exception, regression, memory leak, latency
- `{{compileCommand}}` + `{{testCommand}}` — final validation
- Fix if found, then re-verify

#### Step 4 — Finalization
{{#if installCommand}}- `{{installCommand}}` and launch the app
{{/if}}- Show commit message, wait for approval before push
