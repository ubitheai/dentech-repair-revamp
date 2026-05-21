# Packs config + workspace + compose for copying to a DigitalOcean Ubuntu droplet.
# Run from PowerShell. Output: ..\do-droplet-bundle\  (sibling of workspace folder).
# WARNING: The generated .env contains secrets. Treat the folder like a password.

$ErrorActionPreference = "Stop"
# This script lives in ...\openclaw-sandbox\workspace\
$sandboxRoot = Split-Path $PSScriptRoot -Parent
if (-not (Test-Path (Join-Path $sandboxRoot "openclaw-repo\docker-compose.yml"))) {
    throw "Could not find openclaw-repo next to sandbox root: $sandboxRoot"
}
$configDir = Join-Path $sandboxRoot "config"
$workspaceDir = Join-Path $sandboxRoot "workspace"
$composeSrc = Join-Path $sandboxRoot "openclaw-repo\docker-compose.yml"
$envSrc = Join-Path $sandboxRoot "openclaw-repo\.env"
$bundleRoot = Join-Path $sandboxRoot "do-droplet-bundle"

if (-not (Test-Path $configDir)) { throw "Missing config: $configDir" }
if (-not (Test-Path $workspaceDir)) { throw "Missing workspace: $workspaceDir" }
if (-not (Test-Path $composeSrc)) { throw "Missing compose: $composeSrc" }
if (-not (Test-Path $envSrc)) { throw "Missing .env: $envSrc" }

if (Test-Path $bundleRoot) { Remove-Item -Recurse -Force $bundleRoot }
New-Item -ItemType Directory -Path $bundleRoot | Out-Null
New-Item -ItemType Directory -Path (Join-Path $bundleRoot "config") | Out-Null
New-Item -ItemType Directory -Path (Join-Path $bundleRoot "workspace") | Out-Null

function Copy-TreeRobocopy([string]$src, [string]$dst) {
    New-Item -ItemType Directory -Path $dst -Force | Out-Null
    robocopy $src $dst /E /XD .git node_modules __pycache__ .venv .tox dist /NFL /NDL /NJH /NJS /nc /ns /np | Out-Null
    if ($LASTEXITCODE -ge 8) { throw "robocopy failed ($LASTEXITCODE): $src -> $dst" }
}
Copy-TreeRobocopy $configDir (Join-Path $bundleRoot "config")
Copy-TreeRobocopy $workspaceDir (Join-Path $bundleRoot "workspace")
Copy-Item -Path $composeSrc -Destination (Join-Path $bundleRoot "docker-compose.yml") -Force

$envText = Get-Content -Raw $envSrc
$remoteConfig = "/root/openclaw/data/config"
$remoteWorkspace = "/root/openclaw/data/workspace"
$envText = $envText -replace '(?m)^OPENCLAW_CONFIG_DIR=.*$', "OPENCLAW_CONFIG_DIR=$remoteConfig"
$envText = $envText -replace '(?m)^OPENCLAW_WORKSPACE_DIR=.*$', "OPENCLAW_WORKSPACE_DIR=$remoteWorkspace"
Set-Content -Path (Join-Path $bundleRoot ".env") -Value $envText -NoNewline:$false

$readme = @"
OpenClaw droplet bundle (generated)
===================================
On the Ubuntu droplet, layout should be:

  /root/openclaw/
    docker-compose.yml
    .env
    data/config/     <- contents of bundle/config
    data/workspace/  <- contents of bundle/workspace

1) scp -r this entire folder to the droplet:
     scp -r do-droplet-bundle root@YOUR_DROPLET_IP:/root/openclaw/

2) SSH in and arrange data dirs (if scp preserved flat structure):
     mkdir -p /root/openclaw/data/config /root/openclaw/data/workspace
     mv /root/openclaw/do-droplet-bundle/config/* /root/openclaw/data/config/
     mv /root/openclaw/do-droplet-bundle/workspace/* /root/openclaw/data/workspace/
     mv /root/openclaw/do-droplet-bundle/docker-compose.yml /root/openclaw/
     mv /root/openclaw/do-droplet-bundle/.env /root/openclaw/
   (Adjust if you copied bundle contents directly into /root/openclaw.)

3) Install Docker (official): https://docs.docker.com/engine/install/ubuntu/

4) From /root/openclaw:
     docker compose pull
     docker compose up -d

5) Firewall (ufw): allow 22/tcp; optionally 18789/tcp if you hit Control UI by IP.

6) Browser profile host-chrome pointed at Windows Docker IPs will NOT match Linux.
   Edit data/config/openclaw.json on the server (defaultProfile / cdpUrl) or use headless.

7) Ollama host.docker.internal in JSON was for your PC; on Linux use host-gateway or host IP.

Rotate any secret that ever sat on a shared drive if worried.
"@
Set-Content -Path (Join-Path $bundleRoot "README-DROPLET.txt") -Value $readme -Encoding UTF8

$archive = Join-Path $sandboxRoot "openclaw-droplet-bundle.zip"
if (Test-Path $archive) { Remove-Item -Force $archive }
Push-Location $bundleRoot
try {
    $tar = Get-Command tar -ErrorAction SilentlyContinue
    if ($tar) {
        & tar.exe -a -c -f $archive *
        if ($LASTEXITCODE -ne 0) { throw "tar zip failed with exit $LASTEXITCODE" }
    } else {
        Compress-Archive -Path (Get-ChildItem -Force | ForEach-Object { $_.FullName }) -DestinationPath $archive -Force
    }
} finally {
    Pop-Location
}

Write-Host "Bundle directory: $bundleRoot"
Write-Host "Zip archive:      $archive"
Write-Host "Next: doctl auth init   (paste DO API token)"
Write-Host "Then create droplet + scp zip or folder. See README-DROPLET.txt inside bundle."
