param(
  [string]$Device = "edge"
)

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$backendPath = Join-Path $root "backend"
$flutterPath = Join-Path $root "flutter_app"

if (-not (Test-Path $backendPath)) {
  Write-Error "Backend folder not found: $backendPath"
  exit 1
}

if (-not (Test-Path $flutterPath)) {
  Write-Error "Flutter app folder not found: $flutterPath"
  exit 1
}

Write-Host "Starting backend API in a new PowerShell window..."
Start-Process -FilePath "powershell.exe" -ArgumentList "-NoExit", "-Command", "npm.cmd start" -WorkingDirectory $backendPath | Out-Null

Write-Host "Starting Flutter app on device: $Device"
Set-Location -LiteralPath $flutterPath
flutter run -d $Device
