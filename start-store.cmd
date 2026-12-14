@echo off
setlocal
cd /d "%~dp0"

set "NODE_HOME=C:\nodejs\node-v26.15.0-win-x64"
if not exist "%NODE_HOME%\node.exe" (
  echo Node.js was not found at %NODE_HOME%.
  echo Check that the extracted Node.js folder is still there.
  pause
  exit /b 1
)

if not exist "node_modules\@next\swc-wasm-nodejs\wasm.js" (
  echo The Next.js WASM compiler is missing.
  echo From this folder, run: npm install --no-save @next/swc-wasm-nodejs@16.5.0
  pause
  exit /b 1
)

set "PATH=%NODE_HOME%;%PATH%"
set "NEXT_TEST_WASM_DIR=%CD%\node_modules\@next\swc-wasm-nodejs"
set "PORT=3002"

echo Starting Trendoraa.pk. Keep this window open while using the store.
"%NODE_HOME%\node.exe" scripts\dev.cjs --webpack --hostname 127.0.0.1
pause
