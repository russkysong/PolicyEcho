#!/bin/bash
# ---------------------------------------------------------------------------
# Launcher for PolicyEcho (Next.js dev server).
#
# Zero external dependencies — runs entirely in Node.js/TypeScript.
# No Ollama, no model servers, no API keys required.
#
# Usage: double-click this file. Keep the Terminal window open while using
#        the app. Close it (or press Ctrl-C) when done.
# ---------------------------------------------------------------------------

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PORT=3010

cd "$SCRIPT_DIR" || { echo "ERROR: project folder not found."; exit 1; }

echo "PolicyEcho — dev server"
echo "────────────────────────────────────────"

# Make sure npm is available.
if ! command -v npm >/dev/null 2>&1; then
  echo "ERROR: npm not found. Install Node.js first (https://nodejs.org)."
  exit 1
fi

# Install dependencies on first run.
if [ ! -d "node_modules" ]; then
  echo "Installing dependencies (first run)…"
  npm install || { echo "ERROR: npm install failed."; exit 1; }
fi

# Free the port if something is already on it.
existing=$(lsof -ti tcp:"$PORT" 2>/dev/null)
if [ -n "$existing" ]; then
  echo "Freeing port $PORT…"
  echo "$existing" | xargs kill -9 2>/dev/null
  sleep 0.5
fi

echo "Starting server at http://localhost:$PORT …"
echo ""
echo "  →  If your browser doesn't open, paste this in manually:"
echo "      http://localhost:$PORT"
echo "      (use http://  — NOT https://)"
echo ""

# Open the browser only once the server returns a real HTTP 200.
(
  for _ in $(seq 1 90); do
    code=$(curl -s -o /dev/null -w "%{http_code}" "http://localhost:$PORT/" 2>/dev/null)
    if [ "$code" = "200" ]; then
      open "http://localhost:$PORT"
      break
    fi
    sleep 1
  done
) &

echo "Keep this window open while using the app."
echo "Press Ctrl-C to stop the server."
echo ""

# Keep the window open afterwards so any error message stays readable.
trap 'echo ""; echo "── Server stopped. Press Return to close this window. ──"; read -r _' EXIT

npm run dev
