# Prints the IPv4 Docker Desktop uses for the Windows host (use in browser.profiles.*.cdpUrl).
$cid = docker ps -qf "name=openclaw-gateway"
if (-not $cid) {
    Write-Error "No running container with name matching openclaw-gateway. Start the gateway first."
    exit 1
}
$ahosts = docker exec $cid getent ahostsv4 host.docker.internal 2>$null
$ipv4 = ($ahosts -split "`n" | ForEach-Object {
    if ($_ -match '^\s*(\d+\.\d+\.\d+\.\d+)\s') { $Matches[1] }
} | Select-Object -First 1)
if (-not $ipv4) {
    $line = docker exec $cid getent hosts host.docker.internal 2>$null
    $ipv4 = ($line -split '\s+' | Where-Object { $_ -match '^\d+\.\d+\.\d+\.\d+$' } | Select-Object -First 1)
}
if (-not $ipv4) {
    Write-Error "Could not resolve host.docker.internal to IPv4. Output:`n$ahosts"
    exit 1
}
Write-Output $ipv4
