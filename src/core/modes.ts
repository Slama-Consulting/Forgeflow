/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

import type { Mode } from '../types/index.js';

/**
 * Feature availability matrix per mode.
 * true = enabled, false = disabled for that mode.
 */
export interface ModeFeatures {
  makePlanQuick: boolean;
  makePlanStandard: boolean;
  makePlanMajor: boolean;
  skillRoutingPrimary: boolean;
  skillRoutingSecondary: boolean;
  qualityGatesMidPhase: boolean;
  qualityGatesCodeReviewer: boolean;
  localizationScanHardcoded: boolean;
  localizationBatch: boolean;
  localizationValidation: boolean;
  memorySystem: boolean;
  memoryFullProtocol: boolean;
  retrospective: boolean;
  doubleVerification: boolean;
  ticketInCommit: boolean;
  combinedBuildTest: boolean;
}

export const MODE_FEATURES: Record<Mode, ModeFeatures> = {
  light: {
    makePlanQuick: false,
    makePlanStandard: false,
    makePlanMajor: false,
    skillRoutingPrimary: false,
    skillRoutingSecondary: false,
    qualityGatesMidPhase: false,
    qualityGatesCodeReviewer: false,
    localizationScanHardcoded: false,
    localizationBatch: false,
    localizationValidation: false,
    memorySystem: false,
    memoryFullProtocol: false,
    retrospective: false,
    doubleVerification: false,
    ticketInCommit: false,
    combinedBuildTest: true,
  },
  standard: {
    makePlanQuick: false,
    makePlanStandard: false,
    makePlanMajor: true,
    skillRoutingPrimary: true,
    skillRoutingSecondary: false,
    qualityGatesMidPhase: true,
    qualityGatesCodeReviewer: false,
    localizationScanHardcoded: false,
    localizationBatch: true,
    localizationValidation: false,
    memorySystem: true,
    memoryFullProtocol: false,
    retrospective: false,
    doubleVerification: true,
    ticketInCommit: true,
    combinedBuildTest: false,
  },
  full: {
    makePlanQuick: false,
    makePlanStandard: true,
    makePlanMajor: true,
    skillRoutingPrimary: true,
    skillRoutingSecondary: true,
    qualityGatesMidPhase: true,
    qualityGatesCodeReviewer: true,
    localizationScanHardcoded: true,
    localizationBatch: true,
    localizationValidation: true,
    memorySystem: true,
    memoryFullProtocol: true,
    retrospective: true,
    doubleVerification: true,
    ticketInCommit: true,
    combinedBuildTest: false,
  },
};

/**
 * Human-readable descriptions of what each mode disables.
 */
export const MODE_DESCRIPTIONS: Record<Mode, { label: string; tagline: string; disabled: string[] }> = {
  light: {
    label: 'Light',
    tagline: 'Fast and minimal — compile + test, no ceremony',
    disabled: [
      'No implementation plans (make-plan)',
      'No skill routing',
      'No quality gates between phases (final gate only)',
      'No localization scanning (reminder only)',
      'No cross-session memory',
      'No retrospective',
      'Single verification pass',
      'No ticket references in commits',
    ],
  },
  standard: {
    label: 'Standard',
    tagline: 'Balanced — plans on Major, primary skills, core gates',
    disabled: [
      'No plan on Standard track (Major only)',
      'No secondary skill combinations',
      'No code-reviewer in quality gates (compile+test only)',
      'No hardcoded text scanning',
      'No retrospective',
    ],
  },
  full: {
    label: 'Full Power',
    tagline: 'Everything enabled — maximum quality and traceability',
    disabled: [],
  },
};
