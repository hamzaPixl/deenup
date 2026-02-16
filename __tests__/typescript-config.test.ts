import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'fs';
import { join } from 'path';

describe('TypeScript Configuration', () => {
  it('should have shared tsconfig.json with correct settings', () => {
    const tsconfigPath = join(process.cwd(), 'shared', 'tsconfig.json');
    expect(existsSync(tsconfigPath)).toBe(true);

    const tsconfigContent = JSON.parse(readFileSync(tsconfigPath, 'utf-8'));

    expect(tsconfigContent.compilerOptions.target).toBe('ES2022');
    expect(tsconfigContent.compilerOptions.module).toBe('NodeNext');
    expect(tsconfigContent.compilerOptions.declaration).toBe(true);
    expect(tsconfigContent.compilerOptions.outDir).toBe('./dist');
    expect(tsconfigContent.include).toEqual(['src/**/*']);
  });

  it('should have backend tsconfig.json', () => {
    const tsconfigPath = join(process.cwd(), 'backend', 'tsconfig.json');
    expect(existsSync(tsconfigPath)).toBe(true);

    const tsconfigContent = JSON.parse(readFileSync(tsconfigPath, 'utf-8'));

    expect(tsconfigContent.compilerOptions.target).toBe('ES2022');
    expect(tsconfigContent.compilerOptions.strict).toBe(true);
  });
});