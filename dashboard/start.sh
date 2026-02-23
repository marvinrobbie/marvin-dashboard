#!/bin/bash
# Quick start script for Marvin Dashboard

cd "$(dirname "$0")"

# Install deps if needed
if [ ! -d "node_modules" ]; then
  echo "Installing dependencies..."
  npm install
fi

# Start dashboard
echo "Starting Marvin Dashboard on http://localhost:3000"
npm start
