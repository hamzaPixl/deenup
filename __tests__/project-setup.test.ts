import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'fs';
import { join } from 'path';

describe('Project Setup', () => {
  it('should have root package.json with correct workspaces', () => {
    const packagePath = join(process.cwd(), 'package.json');
    expect(existsSync(packagePath)).toBe(true);

    const packageContent = JSON.parse(readFileSync(packagePath, 'utf-8'));

    expect(packageContent.name).toBe('deenup');
    expect(packageContent.workspaces).toEqual(['shared', 'backend']);
    expect(packageContent.scripts).toHaveProperty('db:migrate', 'supabase db push');
    expect(packageContent.scripts).toHaveProperty('seed:questions', 'node backend/src/seeds/run.js');
  });

  it('should have shared package with correct configuration', () => {
    const sharedPackagePath = join(process.cwd(), 'shared', 'package.json');
    expect(existsSync(sharedPackagePath)).toBe(true);

    const packageContent = JSON.parse(readFileSync(sharedPackagePath, 'utf-8'));

    expect(packageContent.name).toBe('@deenup/shared');
    expect(packageContent.main).toBe('dist/index.js');
    expect(packageContent.types).toBe('dist/index.d.ts');
  });

  it('should have backend package with correct dependencies', () => {
    const backendPackagePath = join(process.cwd(), 'backend', 'package.json');
    expect(existsSync(backendPackagePath)).toBe(true);

    const packageContent = JSON.parse(readFileSync(backendPackagePath, 'utf-8'));

    expect(packageContent.name).toBe('@deenup/backend');
    expect(packageContent.dependencies).toHaveProperty('@supabase/supabase-js');
  });
});