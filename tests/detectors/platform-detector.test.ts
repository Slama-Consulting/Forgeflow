/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

import { describe, it, expect } from 'vitest';
import { join } from 'path';
import { detectPlatforms } from '../../src/detectors/platform-detector.js';

const fixtures = join(import.meta.dirname, '..', 'fixtures');

describe('detectPlatforms', () => {
  it('returns all platforms with detection results', async () => {
    const results = await detectPlatforms(join(fixtures, 'android-project'));
    expect(results).toHaveLength(4);
    const platforms = results.map(r => r.platform);
    expect(platforms).toContain('claude');
    expect(platforms).toContain('copilot');
    expect(platforms).toContain('cursor');
    expect(platforms).toContain('gemini');
  });

  it('returns detection results with signals for each platform', async () => {
    const results = await detectPlatforms(join(fixtures, 'android-project'));
    for (const r of results) {
      expect(r.result).toHaveProperty('detected');
      expect(r.result).toHaveProperty('confidence');
      expect(r.result).toHaveProperty('signals');
      expect(Array.isArray(r.result.signals)).toBe(true);
    }
  });
});
