param([string]$AppFolder = $PSScriptRoot)
$ErrorActionPreference = 'Stop'
$resolved = (Resolve-Path -LiteralPath $AppFolder).Path
$appFile = Join-Path $resolved 'Meridian.exe'
if (-not (Test-Path -LiteralPath $appFile)) { throw 'Keep this launcher tool beside Meridian.exe and Meridian.html.' }
$shell = New-Object -ComObject WScript.Shell
$shortcut = $shell.CreateShortcut((Join-Path $resolved 'Meridian.lnk'))
$shortcut.TargetPath = $appFile
$shortcut.WorkingDirectory = $resolved
$shortcut.Description = 'Meridian personal research — key-free browser app with local-only static file host'
$shortcut.IconLocation = (Join-Path $resolved 'meridian.ico') + ',0'
$shortcut.Save()
Write-Output 'Created Meridian icon. It opens the local-only app; use its tray icon to exit the file host.'
