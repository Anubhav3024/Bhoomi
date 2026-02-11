// Node.js script to execute SQL using Supabase client
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://vcoktygxfgltaelszdkz.supabase.co";
const serviceRoleKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZjb2t0eWd4ZmdsdGFlbHN6ZGt6Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2ODU1NzQ4NiwiZXhwIjoyMDg0MTMzNDg2fQ.h6scjgaMJx_iWZSNdPJgjCZahQ2yWZ672M6NR5dOOns";

const supabase = createClient(supabaseUrl, serviceRoleKey);

const sqlCommands = `
-- Drop all existing policies
DROP POLICY IF EXISTS "Users can view their own farmer profile" ON public.farmers;
DROP POLICY IF EXISTS "Users can insert their own farmer profile" ON public.farmers;
DROP POLICY IF EXISTS "Users can update their own farmer profile" ON public.farmers;
DROP POLICY IF EXISTS "Users can view their own consumer profile" ON public.consumers;
DROP POLICY IF EXISTS "Users can insert their own consumer profile" ON public.consumers;
DROP POLICY IF EXISTS "Users can update their own consumer profile" ON public.consumers;
DROP POLICY IF EXISTS "Allow authenticated inserts to farmers" ON public.farmers;
DROP POLICY IF EXISTS "Allow authenticated inserts to consumers" ON public.consumers;

-- Create new permissive policies
CREATE POLICY "Enable insert for authenticated users only" ON public.farmers FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Enable select for users based on user_id" ON public.farmers FOR SELECT TO authenticated USING (auth.uid() = id);
CREATE POLICY "Enable update for users based on user_id" ON public.farmers FOR UPDATE TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);
CREATE POLICY "Enable insert for authenticated users only" ON public.consumers FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Enable select for users based on user_id" ON public.consumers FOR SELECT TO authenticated USING (auth.uid() = id);
CREATE POLICY "Enable update for users based on user_id" ON public.consumers FOR UPDATE TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

-- Verify RLS is enabled
ALTER TABLE public.farmers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.consumers ENABLE ROW LEVEL SECURITY;
`;

console.log("Executing SQL to fix RLS policies...\n");

// Execute via RPC
const { data, error } = await supabase.rpc("exec_sql", { sql: sqlCommands });

if (error) {
  console.error("❌ Error:", error.message);
  process.exit(1);
} else {
  console.log("✅ RLS policies updated successfully!");
  console.log("You can now try registering in your app.");
}
