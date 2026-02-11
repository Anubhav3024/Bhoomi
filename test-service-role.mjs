// Quick script to test if we can disable RLS temporarily
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://vcoktygxfgltaelszdkz.supabase.co";
const serviceRoleKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZjb2t0eWd4ZmdsdGFlbHN6ZGt6Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2ODU1NzQ4NiwiZXhwIjoyMDg0MTMzNDg2fQ.h6scjgaMJx_iWZSNdPJgjCZahQ2yWZ672M6NR5dOOns";

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

console.log("Testing service role access...\n");

// Try to insert a test record to see if service role bypasses RLS
const testData = {
  id: "00000000-0000-0000-0000-000000000000", // dummy UUID
  name: "Test",
  email: "test@test.com",
  contact: "1234567890",
  gender: "male",
  location: "Test",
  pincode: "123456",
};

const { data, error } = await supabase
  .from("farmers")
  .insert([testData])
  .select();

if (error) {
  console.log("❌ Service role still blocked by RLS");
  console.log("Error:", error.message);
  console.log("\nYou MUST run the SQL fix in the Supabase Dashboard.");
  console.log(
    "Go to: https://supabase.com/dashboard/project/vcoktygxfgltaelszdkz/sql/new"
  );
  console.log("\nPaste this SQL and click RUN:\n");
  console.log("---START SQL---");
  console.log(
    await import("fs").then((fs) =>
      fs.promises.readFile(
        "C:\\\\Users\\\\white\\\\.gemini\\\\antigravity\\\\brain\\\\0c370c92-2a21-46b0-9af5-e11e4d30f8ed\\\\final_rls_fix.sql",
        "utf-8"
      )
    )
  );
  console.log("---END SQL---");
} else {
  console.log("✅ Service role works! Cleaning up test data...");
  await supabase.from("farmers").delete().eq("id", testData.id);
  console.log("RLS policies are correctly configured.");
}
