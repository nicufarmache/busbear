#!/usr/bin/env bash
set -e

DIR="$(git rev-parse --show-toplevel 2>/dev/null || pwd)"
export PATH=$PATH:$HOME/Library/Android/sdk/platform-tools:$HOME/Library/Android/sdk/emulator

echo "=========================================="
echo "1. RUNNING API & PIPELINE VALIDATION TEST"
echo "=========================================="
node "$DIR/.agents/skills/validate-transit-board/scripts/validate-stations.js"

echo ""
echo "=========================================="
echo "2. RUNNING AUTOMATED FAST VISUAL VALIDATION"
echo "=========================================="
node "$DIR/.agents/skills/validate-transit-board/scripts/validate-visual.js"

echo ""
echo "=========================================="
echo "ALL TRANSIT BOARD VALIDATION TESTS PASSED"
echo "=========================================="
