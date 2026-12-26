$ErrorActionPreference = "SilentlyContinue"

function Stop-IfRunning {
  param(
    [Parameter(Mandatory = $true)]
    [object[]]$Processes,
    [Parameter(Mandatory = $true)]
    [string]$Label
  )

  if (-not $Processes -or $Processes.Count -eq 0) {
    Write-Host "${Label}: none found"
    return
  }

  $pids = $Processes | Select-Object -ExpandProperty ProcessId -Unique
  foreach ($pid in $pids) {
    Stop-Process -Id $pid -Force
  }

  Write-Host "${Label}: stopped $($pids.Count) process(es)"
}

# Stop backend node server (server.js under backend folder).
$backendNode = Get-CimInstance Win32_Process |
  Where-Object {
    $_.Name -match '^node(\.exe)?$' -and
    $_.CommandLine -match 'server\.js' -and
    $_.CommandLine -match '\\backend\\'
  }

# Stop Flutter web tooling (dart/flutter processes started by flutter tools).
$flutterTooling = Get-CimInstance Win32_Process |
  Where-Object {
    ($_.Name -match '^dart(\.exe)?$' -or $_.Name -match '^flutter(\.bat|\.exe)?$') -and
    $_.CommandLine -match 'flutter_tools'
  }

# Stop only Edge instances launched by Flutter tooling.
$flutterEdge = Get-CimInstance Win32_Process |
  Where-Object {
    $_.Name -match '^msedge(\.exe)?$' -and
    $_.CommandLine -match 'flutter_tools'
  }

Stop-IfRunning -Processes $backendNode -Label "Backend"
Stop-IfRunning -Processes $flutterTooling -Label "Flutter tooling"
Stop-IfRunning -Processes $flutterEdge -Label "Edge (Flutter)"

Write-Host "Done."
