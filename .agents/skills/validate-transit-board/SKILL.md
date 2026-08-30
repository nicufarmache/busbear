---
name: validate-transit-board
description: >-
  Runs automated data pipeline tests and visual Android emulator validations for Berlin Transit Board stations,
  departures, filter pills, and animations (e.g. S Ostkreuz Bhf and Wrangelstr.).
---

# Validate Transit Board Skill

Use this skill whenever you want to validate the live data pipeline, component rendering, departure cards, filter pills, and visual appearance of stations on the Android emulator.

## Quick Execution

Run the complete test suite and emulator capture:

```bash
bash .agents/skills/validate-transit-board/scripts/validate-emulator.sh
```

Or run the Node test suite standalone:

```bash
node .agents/skills/validate-transit-board/scripts/validate-stations.js
```

## Stations Validated

1. **S Ostkreuz Bhf (`900120003`)**:
   - Multi-modal transport hub (S-Bahn, Regionalbahn, Bus).
   - Validates live departures, track labels (`tr. 11`, `tr. 3`), 19 line filter pills, and product colors.
   - Deep-link target: `exp://10.0.2.2:8081/--/stop/900120003`

2. **Wrangelstr. (`900014153`)**:
   - Single-line/bus station (Line `140`).
   - Validates primary card heading, relative minutes countdown, subsequent scheduled departures, and signal indicators.
   - Deep-link target: `exp://10.0.2.2:8081/--/stop/900014153`

## Step-by-Step Validation Guide

1. **Run Automated Unit & API Validation**:
   ```bash
   node .agents/skills/validate-transit-board/scripts/validate-stations.js
   ```
   Ensures:
   - Station names are cleaned via `cleanStopName()`.
   - Trip keys are 100% unique and stable for Reanimated layout transitions.
   - Platform props are string-typed (never boolean `false`).
   - Line colors match Berlin transit product standards (`#009154` S-Bahn, `#a61680` Bus, `#e20613` Regional).

2. **Run Lint and Expo Diagnostics**:
   ```bash
   npm run lint && npx expo-doctor
   ```

3. **Capture and Inspect Visual Screenshots on Emulator**:
   ```bash
   # Ostkreuz
   adb -s emulator-5554 shell am start -a android.intent.action.VIEW -d "exp://10.0.2.2:8081/--/stop/900120003"
   sleep 3
   adb -s emulator-5554 exec-out screencap -p > /tmp/emulator_ostkreuz.png

   # Wrangelstr
   adb -s emulator-5554 shell am start -a android.intent.action.VIEW -d "exp://10.0.2.2:8081/--/stop/900014153"
   sleep 3
   adb -s emulator-5554 exec-out screencap -p > /tmp/emulator_wrangelstr.png
   ```
