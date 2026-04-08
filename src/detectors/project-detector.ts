/*
 * Copyright (c) 2026 SLAMA Consulting.
 * All rights reserved. Unauthorized copying prohibited.
 */

import { join } from 'path';
import { exists, readJson, listFiles } from '../utils/fs.js';
import type { ProjectType, DetectionResult } from '../types/index.js';

/**
 * Detect the project type based on files present in the directory.
 * Returns the most likely project type with confidence level and signals found.
 */
export async function detectProjectType(dir: string): Promise<DetectionResult<ProjectType>> {
  const signals: string[] = [];

  // Android/Kotlin
  const hasGradleKts = await exists(join(dir, 'build.gradle.kts'));
  const hasGradle = await exists(join(dir, 'build.gradle'));
  const hasAppGradleKts = await exists(join(dir, 'app', 'build.gradle.kts'));
  const hasAndroidManifest = await exists(join(dir, 'app', 'src', 'main', 'AndroidManifest.xml'));

  if (hasGradleKts || hasGradle) signals.push('build.gradle found');
  if (hasAppGradleKts) signals.push('app/build.gradle.kts found');
  if (hasAndroidManifest) signals.push('AndroidManifest.xml found');

  if ((hasGradleKts || hasGradle) && (hasAppGradleKts || hasAndroidManifest)) {
    return { detected: 'android-kotlin', confidence: 'high', signals };
  }

  // Flutter
  const hasPubspec = await exists(join(dir, 'pubspec.yaml'));
  if (hasPubspec) {
    signals.push('pubspec.yaml found');
    return { detected: 'flutter', confidence: 'high', signals };
  }

  // iOS/Swift
  const hasPackageSwift = await exists(join(dir, 'Package.swift'));
  const hasPodfile = await exists(join(dir, 'Podfile'));
  const dirFiles = await listFiles(dir, '\\.xcodeproj$');
  const hasXcodeproj = dirFiles.length > 0;

  if (hasPackageSwift) signals.push('Package.swift found');
  if (hasPodfile) signals.push('Podfile found');
  if (hasXcodeproj) signals.push('.xcodeproj found');

  if (hasPackageSwift || hasXcodeproj) {
    return { detected: 'ios-swift', confidence: 'high', signals };
  }

  // React/Next.js
  const hasPackageJson = await exists(join(dir, 'package.json'));
  if (hasPackageJson) {
    signals.push('package.json found');
    const pkg = await readJson<Record<string, unknown>>(join(dir, 'package.json'));

    if (pkg) {
      const deps = { ...(pkg.dependencies as Record<string, string> ?? {}), ...(pkg.devDependencies as Record<string, string> ?? {}) };
      const hasNext = 'next' in deps;
      const hasReact = 'react' in deps;

      if (hasNext) signals.push('next in dependencies');
      if (hasReact) signals.push('react in dependencies');

      const hasNextConfig = await exists(join(dir, 'next.config.js'))
        || await exists(join(dir, 'next.config.mjs'))
        || await exists(join(dir, 'next.config.ts'));

      if (hasNextConfig) signals.push('next.config found');

      if (hasNext || (hasReact && hasNextConfig)) {
        return { detected: 'react-nextjs', confidence: 'high', signals };
      }

      if (hasReact) {
        return { detected: 'react-nextjs', confidence: 'medium', signals };
      }
    }
  }

  // Python
  const hasPyproject = await exists(join(dir, 'pyproject.toml'));
  const hasRequirements = await exists(join(dir, 'requirements.txt'));
  const hasSetupPy = await exists(join(dir, 'setup.py'));
  const hasManagePy = await exists(join(dir, 'manage.py'));

  if (hasPyproject) signals.push('pyproject.toml found');
  if (hasRequirements) signals.push('requirements.txt found');
  if (hasSetupPy) signals.push('setup.py found');
  if (hasManagePy) signals.push('manage.py found');

  if (hasPyproject || hasRequirements || hasSetupPy) {
    return { detected: 'python', confidence: hasPyproject ? 'high' : 'medium', signals };
  }

  // Fallback: Gradle without Android = could be Kotlin backend
  if (hasGradleKts || hasGradle) {
    return { detected: 'android-kotlin', confidence: 'low', signals };
  }

  return { detected: 'unknown', confidence: 'low', signals };
}
