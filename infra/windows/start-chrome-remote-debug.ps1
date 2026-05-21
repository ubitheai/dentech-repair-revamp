# Starts Chrome with DevTools (CDP) on port 9222 so OpenClaw in Docker can attach via host.docker.internal.
# Keep this window running while using browser automation. Close Chrome normally when finished.

$cdpPort = 9222
$profileDir = Join-Path $env:LOCALAPPDATA "OpenClawCDP"
New-Item -ItemType Directory -Force -Path $profileDir | Out-Null

$candidates = @(
    "${env:ProgramFiles}\Google\Chrome\Application\chrome.exe",
    "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
    "${env:LocalAppData}\Google\Chrome\Application\chrome.exe"
)
$chrome = $candidates | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $chrome) {
    Write-Error "Chrome not found. Edit this script to set the path to chrome.exe (or Brave/Edge with CDP support)."
    exit 1
}

Write-Host "Chrome: $chrome"
Write-Host "User data: $profileDir"
Write-Host ""
Write-Host "Verify CDP (the root :${cdpPort}/ page is empty on purpose):"
Write-Host "  http://127.0.0.1:${cdpPort}/json/version"
Write-Host "  http://127.0.0.1:${cdpPort}/json"
Write-Host ""

Start-Process -FilePath $chrome -ArgumentList @(
    "--remote-debugging-port=$cdpPort",
    "--user-data-dir=$profileDir"
)

Start-Sleep -Seconds 2
$verify = "http://127.0.0.1:${cdpPort}/json/version"
try {
    $null = Invoke-WebRequest -Uri $verify -UseBasicParsing -TimeoutSec 5
    Start-Process $verify
} catch {
    Write-Host "CDP not up yet; open manually when Chrome finishes starting: $verify"
}
