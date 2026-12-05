@echo off
setlocal
powershell.exe -NoProfile -Command "$ErrorActionPreference='Stop'; $pf=[Environment]::GetFolderPath('ProgramFiles'); $pf86=[Environment]::GetFolderPath('ProgramFilesX86'); $local=[Environment]::GetFolderPath('LocalApplicationData'); $paths=@((Join-Path $pf 'Google\Chrome\Application\chrome.exe'),(Join-Path $pf86 'Google\Chrome\Application\chrome.exe'),(Join-Path $local 'Google\Chrome\Application\chrome.exe'),(Join-Path $pf86 'Microsoft\Edge\Application\msedge.exe'),(Join-Path $pf 'Microsoft\Edge\Application\msedge.exe')); $browser=$paths | Where-Object { Test-Path -LiteralPath $_ } | Select-Object -First 1; if(-not $browser){throw 'Chrome or Edge was not found.'}; $desktop=[Environment]::GetFolderPath('DesktopDirectory'); $shell=New-Object -ComObject WScript.Shell; $shortcut=$shell.CreateShortcut((Join-Path $desktop 'Harf o Seda - Complete.lnk')); $shortcut.TargetPath=$browser; $shortcut.Arguments='--app=https://bahaaar99.github.io/harf-o-seda-kamel/'; $shortcut.IconLocation=$browser+',0'; $shortcut.Save(); Write-Host 'Desktop shortcut created successfully.'"
if errorlevel 1 (
  echo Could not create the shortcut. Make sure Chrome or Edge is installed.
  pause
  exit /b 1
)
echo Open Harf o Seda - Complete from your Desktop.
pause
