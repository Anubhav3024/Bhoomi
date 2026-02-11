import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Check if we have valid Supabase credentials
const isValidUrl = (url: string) => {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
};

const hasValidCredentials =
  supabaseUrl &&
  supabaseAnonKey &&
  isValidUrl(supabaseUrl) &&
  supabaseUrl !== "YOUR_SUPABASE_URL" &&
  supabaseAnonKey !== "YOUR_SUPABASE_ANON_KEY";

if (!hasValidCredentials) {
  console.warn(
    "⚠️ Supabase is not configured. Authentication features will be disabled.\n" +
      "To enable authentication, add valid credentials to your .env file:\n" +
      "VITE_SUPABASE_URL=your-project-url\n" +
      "VITE_SUPABASE_ANON_KEY=your-anon-key"
  );
}

// Only create client if we have valid credentials, otherwise create a mock
export const supabase = hasValidCredentials
  ? createClient(supabaseUrl, supabaseAnonKey)
  : createClient("https://placeholder.supabase.co", "placeholder-key");

// Export flag to check if Supabase is configured
export const isSupabaseConfigured = hasValidCredentials;
