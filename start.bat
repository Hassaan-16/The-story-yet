@echo off
cd /d "%~dp0"
set PORT=8080

echo Starting local server on http://localhost:%PORT% ...

where python >nul 2>nul
if %ERRORLEVEL%==0 (
    start "" "http://localhost:%PORT%"
    python -m http.server %PORT%
    exit /b
)

where npx >nul 2>nul
if %ERRORLEVEL%==0 (
    start "" "http://localhost:%PORT%"
    npx --yes serve -l %PORT% .
    exit /b
)

echo Neither Python nor Node/npx was found. Opening index.html directly...
start "" "%~dp0index.html"
