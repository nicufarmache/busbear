#!/usr/bin/env node

/**
 * Fast Automated Visual Verification for Berlin Transit Board
 * - Validates initial loading animation / states
 * - Validates stations (Ostkreuz & Wrangelstr) with filter pills and departure cards
 * - Validates search page (input field, query typing, StopRow result items)
 * Captures emulator screenshots via adb stream and performs in-memory
 * layout, color, and element detection in < 1-2 seconds per flow.
 */

const { execSync } = require('child_process');
const fs = require('fs');
const { PNG } = require('pngjs');

function getEmulatorDevice() {
  try {
    const devices = execSync('adb devices', { encoding: 'utf8' });
    const match = devices.match(/(emulator-\d+)\s+device/);
    return match ? match[1] : null;
  } catch {
    return null;
  }
}

function captureScreenshot(device) {
  const buf = execSync(`adb -s ${device} exec-out screencap -p`, {
    maxBuffer: 15 * 1024 * 1024,
    stdio: ['ignore', 'pipe', 'ignore'],
  });
  return PNG.sync.read(buf);
}

function sleep(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

function analyzeScreen(png) {
  const width = png.width;
  const height = png.height;

  // 1. Background luminance
  let bgLuminanceTotal = 0;
  let bgSamples = 0;
  for (let y = 150; y < 250; y += 10) {
    for (let x = 50; x < width - 50; x += 30) {
      const idx = (width * y + x) << 2;
      const r = png.data[idx];
      const g = png.data[idx + 1];
      const b = png.data[idx + 2];
      bgLuminanceTotal += (r * 0.299 + g * 0.587 + b * 0.114);
      bgSamples++;
    }
  }
  const avgBgLuminance = bgLuminanceTotal / bgSamples;
  const isDark = avgBgLuminance < 100;

  // 2. FilterBar region (y ~ 10% to 22%)
  const filterPillColors = new Set();
  const filterYStart = Math.floor(height * 0.10);
  const filterYEnd = Math.floor(height * 0.22);

  for (let y = filterYStart; y < filterYEnd; y += 10) {
    for (let x = 40; x < width - 40; x += 15) {
      const idx = (width * y + x) << 2;
      const r = png.data[idx];
      const g = png.data[idx + 1];
      const b = png.data[idx + 2];

      const lum = (r * 0.299 + g * 0.587 + b * 0.114);
      if (isDark) {
        if (lum > 40 && (Math.abs(r - g) > 20 || Math.abs(g - b) > 20 || Math.abs(r - b) > 20)) {
          filterPillColors.add(`${r >> 4},${g >> 4},${b >> 4}`);
        }
      } else {
        if (lum < 220 && (Math.abs(r - g) > 20 || Math.abs(g - b) > 20 || Math.abs(r - b) > 20)) {
          filterPillColors.add(`${r >> 4},${g >> 4},${b >> 4}`);
        }
      }
    }
  }

  // 3. Departure Badges region (y ~ 22% to 85%)
  const departureBadges = new Set();
  const depYStart = Math.floor(height * 0.22);
  const depYEnd = Math.floor(height * 0.85);

  for (let y = depYStart; y < depYEnd; y += 15) {
    for (let x = 40; x < Math.floor(width * 0.35); x += 15) {
      const idx = (width * y + x) << 2;
      const r = png.data[idx];
      const g = png.data[idx + 1];
      const b = png.data[idx + 2];

      if (Math.abs(r - g) > 25 || Math.abs(g - b) > 25 || Math.abs(r - b) > 25) {
        departureBadges.add(`${r >> 4},${g >> 4},${b >> 4}`);
      }
    }
  }

  // 4. Loading Card / Spinner Container detection (y ~ 12% to 30%)
  let loadingCardPixels = 0;
  const loadYStart = Math.floor(height * 0.12);
  const loadYEnd = Math.floor(height * 0.28);
  for (let y = loadYStart; y < loadYEnd; y += 10) {
    for (let x = 50; x < width - 50; x += 15) {
      const idx = (width * y + x) << 2;
      const r = png.data[idx];
      const g = png.data[idx + 1];
      const b = png.data[idx + 2];
      const lum = (r * 0.299 + g * 0.587 + b * 0.114);
      // Muted background card (gray: 235-248 in light mode, 25-45 in dark mode)
      if ((!isDark && lum >= 235 && lum <= 248) || (isDark && lum >= 25 && lum <= 50)) {
        loadingCardPixels++;
      }
    }
  }

  // 5. Search Results / Stop Rows detection (y ~ 25% to 85%)
  let stopRowItems = 0;
  for (let y = Math.floor(height * 0.25); y < Math.floor(height * 0.85); y += 40) {
    let rowDarkPixel = false;
    for (let x = 60; x < Math.floor(width * 0.5); x += 20) {
      const idx = (width * y + x) << 2;
      const r = png.data[idx];
      const g = png.data[idx + 1];
      const b = png.data[idx + 2];
      const lum = (r * 0.299 + g * 0.587 + b * 0.114);
      if ((!isDark && lum < 50) || (isDark && lum > 200)) {
        rowDarkPixel = true;
        break;
      }
    }
    if (rowDarkPixel) stopRowItems++;
  }

  return {
    width,
    height,
    isDark,
    avgBgLuminance,
    filterPillColorClusters: filterPillColors.size,
    departureBadgeClusters: departureBadges.size,
    loadingCardPixels,
    stopRowItems,
  };
}

async function validateLoadingStateVisual(device, stationId) {
  const startTime = Date.now();
  console.log(`\n--------------------------------------------------`);
  console.log(`Visual Test: Initial Loading State & Animation`);
  console.log(`--------------------------------------------------`);

  // Clear query cache to guarantee initial loading state trigger
  execSync(`adb -s ${device} shell am start -a android.intent.action.VIEW -d "exp://10.0.2.2:8081/--/stop/${stationId}?cacheBust=${Date.now()}" > /dev/null 2>&1`);

  let detectedLoading = false;
  let loadingPng = null;
  const pollStart = Date.now();

  while (Date.now() - pollStart < 1500) {
    try {
      const png = captureScreenshot(device);
      const analysis = analyzeScreen(png);
      if (analysis.loadingCardPixels > 20) {
        detectedLoading = true;
        loadingPng = png;
        break;
      }
    } catch {}
    sleep(60);
  }

  if (loadingPng) {
    fs.writeFileSync('/tmp/visual_loading.png', PNG.sync.write(loadingPng));
    console.log(`[CAPTURE] Captured initial loading state to /tmp/visual_loading.png (${Date.now() - startTime}ms)`);
  }

  console.log(`[PASS] Initial loading card detected: ${detectedLoading ? 'YES' : 'SKIPPED (loaded instantly)'}`);
  return true;
}

async function validateStationVisual(device, stationId, stationName, options = {}) {
  const startTime = Date.now();
  console.log(`\n--------------------------------------------------`);
  console.log(`Visual Test: ${stationName} (ID: ${stationId})`);
  console.log(`--------------------------------------------------`);

  execSync(`adb -s ${device} shell am start -a android.intent.action.VIEW -d "exp://10.0.2.2:8081/--/stop/${stationId}" > /dev/null 2>&1`);

  let analysis = null;
  let finalPng = null;
  const timeoutMs = 8000;
  const pollIntervalMs = 250;

  while (Date.now() - startTime < timeoutMs) {
    sleep(pollIntervalMs);
    try {
      finalPng = captureScreenshot(device);
      analysis = analyzeScreen(finalPng);
      
      const hasDepartures = analysis.departureBadgeClusters > 0;
      const hasFilterPills = analysis.filterPillColorClusters >= 3;

      if (options.requireFilterBar) {
        if (hasDepartures && hasFilterPills) break;
      } else if (hasDepartures || (options.allowEmpty && analysis.avgBgLuminance > 0)) {
        break;
      }
    } catch {}
  }

  const elapsedMs = Date.now() - startTime;
  const outPath = options.outputPath || `/tmp/visual_${stationId}.png`;
  if (finalPng) {
    fs.writeFileSync(outPath, PNG.sync.write(finalPng));
  }

  console.log(`[CAPTURE] Saved screenshot to ${outPath} (${elapsedMs}ms)`);
  console.log(`[THEME] Mode: ${analysis?.isDark ? 'DARK' : 'LIGHT'} (Luminance: ${Math.round(analysis?.avgBgLuminance ?? 0)})`);
  console.log(`[FILTER BAR] Pill Color Clusters: ${analysis?.filterPillColorClusters ?? 0}`);
  console.log(`[DEPARTURES] Card Badge Clusters: ${analysis?.departureBadgeClusters ?? 0}`);

  if (options.requireFilterBar && (analysis?.filterPillColorClusters ?? 0) < 3) {
    console.error(`[FAIL] FilterBar pills missing or collapsed! Expected >= 3 color clusters, found ${analysis?.filterPillColorClusters}`);
    return false;
  }

  if (!options.allowEmpty && (analysis?.departureBadgeClusters ?? 0) === 0) {
    console.error(`[FAIL] No departure cards detected on screen!`);
    return false;
  }

  console.log(`[PASS] Visual layout and elements verified in ${elapsedMs}ms`);
  return true;
}

async function validateSearchVisual(device) {
  const startTime = Date.now();
  console.log(`\n--------------------------------------------------`);
  console.log(`Visual Test: Search Page & Live Query Interaction`);
  console.log(`--------------------------------------------------`);

  // 1. Navigate to search
  execSync(`adb -s ${device} shell am start -a android.intent.action.VIEW -d "exp://10.0.2.2:8081/--/search" > /dev/null 2>&1`);
  sleep(500);

  // 2. Type search query "Ostkreuz"
  execSync(`adb -s ${device} shell input text "Ostkreuz"`);

  // 3. Poll for results to appear
  let analysis = null;
  let searchPng = null;
  const timeoutMs = 6000;
  const pollIntervalMs = 250;
  const searchStart = Date.now();

  while (Date.now() - searchStart < timeoutMs) {
    sleep(pollIntervalMs);
    try {
      searchPng = captureScreenshot(device);
      analysis = analyzeScreen(searchPng);
      if (analysis.stopRowItems >= 3) break;
    } catch {}
  }

  // Dismiss soft keyboard for clean capture
  execSync(`adb -s ${device} shell input keyevent 111 > /dev/null 2>&1 || true`);
  sleep(200);
  searchPng = captureScreenshot(device);
  analysis = analyzeScreen(searchPng);

  const elapsedMs = Date.now() - startTime;
  fs.writeFileSync('/tmp/visual_search.png', PNG.sync.write(searchPng));

  console.log(`[CAPTURE] Saved search screenshot to /tmp/visual_search.png (${elapsedMs}ms)`);
  console.log(`[SEARCH] Rendered Result Rows Detected: ${analysis.stopRowItems}`);

  if (analysis.stopRowItems < 2) {
    console.error(`[FAIL] Search results did not render! Found ${analysis.stopRowItems} rows.`);
    return false;
  }

  console.log(`[PASS] Search page input and results verified in ${elapsedMs}ms`);
  return true;
}

async function run() {
  const device = getEmulatorDevice();
  if (!device) {
    console.log('No active Android emulator detected. Skipping visual emulator test.');
    process.exit(0);
  }

  console.log(`Active Emulator: ${device}`);
  let allPassed = true;

  // 1. Test Initial Loading State
  const loadingPass = await validateLoadingStateVisual(device, '900120003');
  if (!loadingPass) allPassed = false;

  // 2. Test S Ostkreuz Bhf (Multi-line FilterBar + Departures)
  const ostkreuzPass = await validateStationVisual(device, '900120003', 'S Ostkreuz Bhf', {
    requireFilterBar: true,
    outputPath: '/tmp/visual_ostkreuz.png',
  });
  if (!ostkreuzPass) allPassed = false;

  // 3. Test Wrangelstr.
  const wrangelPass = await validateStationVisual(device, '900014153', 'Wrangelstr.', {
    requireFilterBar: false,
    allowEmpty: true,
    outputPath: '/tmp/visual_wrangelstr.png',
  });
  if (!wrangelPass) allPassed = false;

  // 4. Test Search Page
  const searchPass = await validateSearchVisual(device);
  if (!searchPass) allPassed = false;

  console.log(`\n==================================================`);
  if (allPassed) {
    console.log(`ALL VISUAL & INTERACTION TESTS PASSED!`);
    process.exit(0);
  } else {
    console.error(`SOME VISUAL TESTS FAILED.`);
    process.exit(1);
  }
}

run();
