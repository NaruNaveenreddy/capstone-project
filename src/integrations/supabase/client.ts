import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

const SUPABASE_URL = "https://tcxjoisaaurtvenmrncu.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRjeGpvaXNhYXVydHZlbm1ybmN1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY4ODAxNDMsImV4cCI6MjA3MjQ1NjE0M30.1sb17TLLzGNvv2R0j9Pzc1j1SpG9e5F-Wm_mWGRGXws";

// Import the supabase client like this:
// import { supabase } from "@/integrations/supabase/client";

export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    storage: localStorage,
    persistSession: true,
    autoRefreshToken: true,
  }
});