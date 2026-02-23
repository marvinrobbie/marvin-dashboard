#!/bin/bash
# GitHub Setup Script for Marvin Dashboard
# Run this in terminal: bash github-setup.sh

echo "=== Marvin Dashboard GitHub Setup ==="
echo ""

# Check if gh is installed
if ! command -v gh &> /dev/null; then
    echo "Installing GitHub CLI..."
    if [[ "$OSTYPE" == "darwin"* ]]; then
        brew install gh
    else
        echo "Please install gh manually: https://github.com/cli/cli#installation"
        exit 1
    fi
fi

# Authenticate with GitHub
echo ""
echo "Step 1: Authenticating with GitHub..."
echo "This will open a browser window."
echo ""
gh auth login --web

echo ""
echo "Step 2: Creating GitHub repository..."
cd "$(dirname "$0")"
gh repo create marvin-dashboard --public --source=. --push

echo ""
echo "=== Setup Complete ==="
echo "Repository: https://github.com/$(gh api user -q .login)/marvin-dashboard"
