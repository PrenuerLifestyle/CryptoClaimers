#!/bin/bash
echo "[*] Ensuring script permissions..."
chmod +x cryptoclaimers_bundle/deploy.sh

echo "[*] Changing to project directory..."
cd "$(dirname "$0")" || exit 1

echo "[*] Installing dependencies..."
npm install

echo "[*] Starting app..."
npm start
