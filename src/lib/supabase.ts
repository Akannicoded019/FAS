import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL ?? 'https://odjalrwodyitweonoqfj.supabase.co';
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ??
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9kamFscndvZHlpdHdlb25vcWZqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ1NzU0MjEsImV4cCI6MjEwMDE1MTQyMX0.SIgOb8WZbClydyWeiQitYY7yUu3fhMxX7ImNJlOv59s';

export const supabaseConfigError = null;

export const supabase: SupabaseClient = createClient(
  supabaseUrl ?? 'https://placeholder.supabase.co',
  supabaseAnonKey ?? 'placeholder-anon-key',
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  },
);
