/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

import { describe, it, expect } from 'vitest';
import { join } from 'path';
import { detectProjectType } from '../../src/detectors/project-detector.js';

const fixtures = join(import.meta.dirname, '..', 'fixtures');

describe('detectProjectType', () => {
  it('detects Android/Kotlin project', async () => {
    const result = await detectProjectType(join(fixtures, 'android-project'));
    expect(result.detected).toBe('android-kotlin');
    expect(result.confidence).toBe('high');
    expect(result.signals.length).toBeGreaterThan(0);
  });

  it('detects React/Next.js project', async () => {
    const result = await detectProjectType(join(fixtures, 'react-project'));
    expect(result.detected).toBe('react-nextjs');
    expect(result.confidence).toBe('high');
    expect(result.signals).toContain('next in dependencies');
  });

  it('detects Python project', async () => {
    const result = await detectProjectType(join(fixtures, 'python-project'));
    expect(result.detected).toBe('python');
    expect(result.confidence).toBe('high');
    expect(result.signals).toContain('pyproject.toml found');
  });

  it('detects Flutter project', async () => {
    const result = await detectProjectType(join(fixtures, 'flutter-project'));
    expect(result.detected).toBe('flutter');
    expect(result.confidence).toBe('high');
    expect(result.signals).toContain('pubspec.yaml found');
  });

  it('detects iOS/Swift project', async () => {
    const result = await detectProjectType(join(fixtures, 'ios-project'));
    expect(result.detected).toBe('ios-swift');
    expect(result.confidence).toBe('high');
    expect(result.signals).toContain('Package.swift found');
  });

  it('returns unknown for empty directory', async () => {
    const result = await detectProjectType(join(fixtures));
    expect(result.detected).toBe('unknown');
    expect(result.confidence).toBe('low');
  });
});
