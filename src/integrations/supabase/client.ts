
import { createClient } from '@supabase/supabase-js'

// Vite provides type declarations for import.meta.env by default.
// No need to redeclare ImportMeta or ImportMetaEnv interfaces.

// Read from .env (Vite exposes values on import.meta.env)
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  throw new Error('Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY environment variables')
}

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
