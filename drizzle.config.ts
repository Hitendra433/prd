import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'postgresql',
  scheme: './supabase/schema.ts',
  out: './supabase/migrations',
  dbCredentials: {
    url: process.env['DATABASE_URL']!,
  },
  verbose: true,
});
