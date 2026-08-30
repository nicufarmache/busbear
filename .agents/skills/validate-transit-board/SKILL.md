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

## Stations & Screens Validated

1. **Initial Loading State & Animation**:
   - Validates the initial loading card / state container prior to departure data resolution.
   - Captured screenshot: `/tmp/visual_loading.png`

2. **S Ostkreuz Bhf (`900120003`)**:
   - Multi-modal transport hub (S-Bahn, Regionalbahn, Bus).
   - Validates live departures, track labels (`tr. 11`, `tr. 3`), multi-line filter pills, and product colors.
   - Deep-link target: `exp://10.0.2.2:8081/--/stop/900120003`
   - Captured screenshot: `/tmp/visual_ostkreuz.png`

3. **Wrangelstr. (`900014153`)**:
   - Single-line/bus station (Line `140`).
   - Validates primary card heading, relative minutes countdown, subsequent scheduled departures, and signal indicators.
   - Deep-link target: `exp://10.0.2.2:8081/--/stop/900014153`
   - Captured screenshot: `/tmp/visual_wrangelstr.png`

4. **Search Screen & Live Query Interaction**:
   - Validates search page layout, text input, automated ADB query typing (`"Ostkreuz"`), and rendered `StopRow` results with favorite star actions.
   - Deep-link target: `exp://10.0.2.2:8081/--/search`
   - Captured screenshot: `/tmp/visual_search.png`

## Step-by-Step Validation Guide

1. **Run Automated Unit & API Validation**:
   ```bash
   node .agents/skills/validate-transit-board/scripts/validate-stations.js
   ```
   Ensures:
   - Station names are cleaned via `cleanStopName()`.
   - Trip keys are 100% unique and stable for layout transitions.
   - Platform props are string-typed.
   - Line colors match Berlin transit product standards (`#009154` S-Bahn, `#a61680` Bus, `#e20613` Regional).
   - Search location API returns valid station objects.

2. **Run Fast Automated Visual & Screen Inspection**:
   ```bash
   node .agents/skills/validate-transit-board/scripts/validate-visual.js
   ```
   - Automatically polls the Android emulator stream (in sub-second intervals).
   - Validates initial loading animation state.
   - Validates presence of colored line filter pills, departure card badges, and background luminance.
   - Validates search input typing and live `StopRow` result lists.
   - Saves verified screenshots directly to `/tmp/visual_*.png`.
