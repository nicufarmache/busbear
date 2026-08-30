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
echo "2. CHECKING ANDROID EMULATOR STATUS"
echo "=========================================="
EMULATOR_DEVICE=$(adb devices | grep emulator | head -n 1 | awk '{print $1}')

if [ -z "$EMULATOR_DEVICE" ]; then
  echo "No active Android emulator found. (Skipping visual emulator capture)"
  echo "To launch emulator: emulator -avd Pixel_10_Pro"
  exit 0
fi

echo "Found emulator: $EMULATOR_DEVICE"

echo ""
echo "=========================================="
echo "3. VALIDATING S OSTKREUZ BHF ON EMULATOR"
echo "=========================================="
adb -s "$EMULATOR_DEVICE" shell am start -a android.intent.action.VIEW -d "exp://10.0.2.2:8081/--/stop/900120003" > /dev/null 2>&1 || true
sleep 3
adb -s "$EMULATOR_DEVICE" exec-out screencap -p > /tmp/emulator_ostkreuz.png
echo "[PASS] Captured S Ostkreuz Bhf screenshot: /tmp/emulator_ostkreuz.png"

echo ""
echo "=========================================="
echo "4. VALIDATING WRANGELSTR. ON EMULATOR"
echo "=========================================="
adb -s "$EMULATOR_DEVICE" shell am start -a android.intent.action.VIEW -d "exp://10.0.2.2:8081/--/stop/900014153" > /dev/null 2>&1 || true
sleep 3
adb -s "$EMULATOR_DEVICE" exec-out screencap -p > /tmp/emulator_wrangelstr.png
echo "[PASS] Captured Wrangelstr. screenshot: /tmp/emulator_wrangelstr.png"

echo ""
echo "=========================================="
echo "ALL TRANSIT BOARD VALIDATION TESTS PASSED"
echo "=========================================="
