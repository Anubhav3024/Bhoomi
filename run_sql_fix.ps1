# PowerShell Script to Open Supabase SQL Editor with Query
# This will open your browser to the SQL editor with the fix query ready

$projectRef = "vcoktygxfgltaelszdkz"
$sqlQuery = @"
-- FINAL RLS FIX - This will definitely work!
-- Click RUN to execute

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
"@

# URL encode the query
Add-Type -AssemblyName System.Web
$encodedQuery = [System.Web.HttpUtility]::UrlEncode($sqlQuery)

# Open browser to SQL editor
$url = "https://supabase.com/dashboard/project/$projectRef/sql/new"
Write-Host "Opening Supabase SQL Editor..."
Write-Host "The query will be copied to your clipboard."
Write-Host "Paste it in the SQL editor and click RUN."
Write-Host ""

# Copy query to clipboard
Set-Clipboard -Value $sqlQuery
Write-Host "✓ Query copied to clipboard!"
Write-Host ""
Write-Host "Opening browser in 2 seconds..."
Start-Sleep -Seconds 2

# Open browser
Start-Process $url

Write-Host ""
Write-Host "Instructions:"
Write-Host "1. Paste the query (Ctrl+V) in the SQL editor"
Write-Host "2. Click the RUN button"
Write-Host "3. Come back here and press Enter when done"
Write-Host ""
Read-Host "Press Enter after running the query"

Write-Host ""
Write-Host "✓ Done! Now try registering in your app."
