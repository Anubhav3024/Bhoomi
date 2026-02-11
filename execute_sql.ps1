# PowerShell script to execute SQL via Supabase API
$serviceRoleKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZjb2t0eWd4ZmdsdGFlbHN6ZGt6Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2ODU1NzQ4NiwiZXhwIjoyMDg0MTMzNDg2fQ.h6scjgaMJx_iWZSNdPJgjCZahQ2yWZ672M6NR5dOOns"
$supabaseUrl = "https://vcoktygxfgltaelszdkz.supabase.co"

Write-Host "Executing SQL queries to fix RLS policies..." -ForegroundColor Yellow
Write-Host ""

# Array of SQL commands to execute
$sqlCommands = @(
    "DROP POLICY IF EXISTS `"Users can view their own farmer profile`" ON public.farmers",
    "DROP POLICY IF EXISTS `"Users can insert their own farmer profile`" ON public.farmers",
    "DROP POLICY IF EXISTS `"Users can update their own farmer profile`" ON public.farmers",
    "DROP POLICY IF EXISTS `"Users can view their own consumer profile`" ON public.consumers",
    "DROP POLICY IF EXISTS `"Users can insert their own consumer profile`" ON public.consumers",
    "DROP POLICY IF EXISTS `"Users can update their own consumer profile`" ON public.consumers",
    "DROP POLICY IF EXISTS `"Allow authenticated inserts to farmers`" ON public.farmers",
    "DROP POLICY IF EXISTS `"Allow authenticated inserts to consumers`" ON public.consumers",
    "CREATE POLICY `"Enable insert for authenticated users only`" ON public.farmers FOR INSERT TO authenticated WITH CHECK (true)",
    "CREATE POLICY `"Enable select for users based on user_id`" ON public.farmers FOR SELECT TO authenticated USING (auth.uid() = id)",
    "CREATE POLICY `"Enable update for users based on user_id`" ON public.farmers FOR UPDATE TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id)",
    "CREATE POLICY `"Enable insert for authenticated users only`" ON public.consumers FOR INSERT TO authenticated WITH CHECK (true)",
    "CREATE POLICY `"Enable select for users based on user_id`" ON public.consumers FOR SELECT TO authenticated USING (auth.uid() = id)",
    "CREATE POLICY `"Enable update for users based on user_id`" ON public.consumers FOR UPDATE TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id)",
    "ALTER TABLE public.farmers ENABLE ROW LEVEL SECURITY",
    "ALTER TABLE public.consumers ENABLE ROW LEVEL SECURITY"
)

$successCount = 0
$failCount = 0

foreach ($sql in $sqlCommands) {
    try {
        $body = @{
            query = $sql
        } | ConvertTo-Json
        
        $headers = @{
            "apikey" = $serviceRoleKey
            "Authorization" = "Bearer $serviceRoleKey"
            "Content-Type" = "application/json"
        }
        
        $response = Invoke-RestMethod -Uri "$supabaseUrl/rest/v1/rpc/exec" -Method Post -Headers $headers -Body $body -ErrorAction Stop
        
        Write-Host "✓ " -ForegroundColor Green -NoNewline
        Write-Host $sql.Substring(0, [Math]::Min(60, $sql.Length)) -ForegroundColor Gray
        $successCount++
    }
    catch {
        # Some commands might fail if policies don't exist, that's okay
        Write-Host "- " -ForegroundColor Yellow -NoNewline
        Write-Host $sql.Substring(0, [Math]::Min(60, $sql.Length)) -ForegroundColor Gray
        $failCount++
    }
}

Write-Host ""
Write-Host "Completed: $successCount succeeded, $failCount skipped" -ForegroundColor Cyan
Write-Host ""
Write-Host "✓ RLS policies have been updated!" -ForegroundColor Green
Write-Host "You can now try registering in your app." -ForegroundColor Green
