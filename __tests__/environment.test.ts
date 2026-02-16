import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'fs';
import { join } from 'path';

describe('Environment Setup', () => {
  it('should have .env.example with required variables', () => {
    const envExamplePath = join(process.cwd(), '.env.example');
    expect(existsSync(envExamplePath)).toBe(true);

    const envContent = readFileSync(envExamplePath, 'utf-8');

    expect(envContent).toContain('SUPABASE_URL=http://localhost:54321');
    expect(envContent).toContain('SUPABASE_ANON_KEY=your-anon-key');
    expect(envContent).toContain('SUPABASE_SERVICE_ROLE_KEY=your-service-role-key');
    expect(envContent).toContain('DATABASE_URL=postgresql://postgres:postgres@localhost:54322/postgres');
  });

  it('should have supabase config.toml after init', () => {
    const supabaseConfigPath = join(process.cwd(), 'supabase', 'config.toml');
    expect(existsSync(supabaseConfigPath)).toBe(true);

    const configContent = readFileSync(supabaseConfigPath, 'utf-8');
    expect(configContent).toContain('project_id =');
  });
});