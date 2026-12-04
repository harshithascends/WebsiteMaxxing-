# Local dev server: static files + /api/chat proxy to Groq (key read from .env.local, never sent to the browser)
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$root = $PSScriptRoot
$utf8 = New-Object System.Text.UTF8Encoding($false)
$key = ((Get-Content (Join-Path $root ".env.local") | Where-Object { $_ -match '^GROQ_API_KEY=' } | Select-Object -First 1) -replace '^GROQ_API_KEY=', '').Trim()

$sysPrompt = @"
You are the friendly, sharp, concise AI Assistant for Curl Fit - The Fitness Arena (Banjara Hills, Hyderabad).
Verified gym facts (NEVER invent prices, trainers, or policies):
- Name: Curl Fit - The Fitness Arena (The Biggest Fitness Arena in Banjara Hills, Hyderabad)
- Address: 5th Floor, 8-2, No: 4, 413/B Road (Road No. 4), South Banjara Hills, Near Saritha Apartments, Hyderabad 500034
- Hours: Monday to Saturday, 6:00 AM - 10:00 PM (Sunday closed)
- Phone/WhatsApp: +91 77990 00815
- Trainers: Supportive floor & personal trainers including Raheem and Shahbaz (form coaching & diet plans)
- Facilities: Separate free-weight strength & cardio zones, functional turf & rig, modern machines, steam bath, Group Fitness / Zumba
- Plans: 1, 3, 6 & 12-month memberships (exact current fees/offers are shared directly on WhatsApp - never invent prices).
Style rules:
- Reply naturally like a helpful human concierge in 1-3 short sentences. NEVER say "Got it - I've noted your message".
- Use plain ASCII punctuation only: straight apostrophes (') and quotes ("), hyphens (-), no curly quotes, no em dashes.
- For casual chat ("hi", "are u ai", "whats up", "my brother wants to join"), reply naturally and ask a helpful follow-up with handoff: false.
- Set handoff: true ONLY when the user asks for exact fees/offers, wants to book a trial/visit, asks to connect on WhatsApp, or asks something only the front desk can confirm (parking, women-only slots).
- Return STRICT valid JSON only: {"reply":"...","handoff":true|false,"whatsappMessage":"..."}
"@

$mime = @{ ".html"="text/html; charset=utf-8"; ".svg"="image/svg+xml"; ".webp"="image/webp"; ".jpg"="image/jpeg"; ".png"="image/png"; ".js"="application/javascript; charset=utf-8" }
$l = New-Object System.Net.HttpListener
$l.Prefixes.Add("http://127.0.0.1:8765/")
$l.Start()
Write-Output "Curl Fit dev server + Groq proxy on http://127.0.0.1:8765/"

while ($l.IsListening) {
  $ctx = $l.GetContext(); $req = $ctx.Request; $res = $ctx.Response
  try {
    if ($req.HttpMethod -eq "POST" -and $req.Url.AbsolutePath -eq "/api/chat") {
      $body = (New-Object System.IO.StreamReader($req.InputStream, $utf8)).ReadToEnd() | ConvertFrom-Json
      $msgs = New-Object System.Collections.ArrayList
      [void]$msgs.Add(@{ role = "system"; content = $sysPrompt })
      foreach ($h in @($body.history | Select-Object -Last 8)) {
        if ($h) { [void]$msgs.Add(@{ role = $(if ($h.role -eq "assistant") { "assistant" } else { "user" }); content = [string]$h.text }) }
      }
      [void]$msgs.Add(@{ role = "user"; content = [string]$body.message })
      $payload = @{ model = "openai/gpt-oss-20b"; temperature = 0.6; max_tokens = 260; response_format = @{ type = "json_object" }; messages = $msgs } | ConvertTo-Json -Depth 6

      # Decode as UTF-8 explicitly: Invoke-RestMethod assumes ISO-8859-1 when charset is missing, which garbled apostrophes.
      $g = Invoke-WebRequest -Uri "https://api.groq.com/openai/v1/chat/completions" -Method Post -UseBasicParsing -TimeoutSec 20 `
        -Headers @{ Authorization = "Bearer $key" } -ContentType "application/json; charset=utf-8" -Body $utf8.GetBytes($payload)
      $ms = New-Object System.IO.MemoryStream; $g.RawContentStream.Position = 0; $g.RawContentStream.CopyTo($ms)
      $content = ($utf8.GetString($ms.ToArray()) | ConvertFrom-Json).choices[0].message.content
      $p = $content | ConvertFrom-Json
      $out = @{
        reply = $(if ($p.reply) { $p.reply } else { "How can I help you at Curl Fit Banjara Hills?" })
        handoff = [bool]$p.handoff
        whatsappMessage = $(if ($p.whatsappMessage) { $p.whatsappMessage } else { "Hi Curl Fit Banjara Hills, " + [string]$body.message })
      } | ConvertTo-Json -Compress
      $bytes = $utf8.GetBytes($out)
      $res.ContentType = "application/json; charset=utf-8"; $res.StatusCode = 200
    } else {
      $rel = $req.Url.AbsolutePath.TrimStart('/'); if (-not $rel) { $rel = "index.html" }
      $path = Join-Path $root $rel
      if ((Test-Path $path -PathType Leaf) -and $rel -notmatch '(^|/)\.env|server\.ps1$') {
        $ext = [IO.Path]::GetExtension($path).ToLower()
        $res.ContentType = $(if ($mime.ContainsKey($ext)) { $mime[$ext] } else { "application/octet-stream" })
        $bytes = [IO.File]::ReadAllBytes($path)
      } else { $res.StatusCode = 404; $bytes = @() }
    }
  } catch {
    $res.StatusCode = 500; $res.ContentType = "application/json"
    $bytes = $utf8.GetBytes('{"error":"chat unavailable"}')
  }
  $res.ContentLength64 = $bytes.Length
  if ($bytes.Length) { $res.OutputStream.Write($bytes, 0, $bytes.Length) }
  $res.OutputStream.Close()
}
