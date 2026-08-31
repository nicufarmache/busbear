const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const { PNG } = require('pngjs');

const OUTPUT_DIR = path.join(__dirname, '..', 'store-assets', 'screenshots');

function sleep(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

function getDevice() {
  const devices = execSync('adb devices', { encoding: 'utf8' });
  const match = devices.match(/(emulator-\d+)\s+device/);
  return match ? match[1] : null;
}

function captureScreenshot(device) {
  const buf = execSync(`adb -s ${device} exec-out screencap -p`, {
    maxBuffer: 20 * 1024 * 1024,
    stdio: ['ignore', 'pipe', 'ignore'],
  });
  return PNG.sync.read(buf);
}

function saveScreenshot(device, filename) {
  const png = captureScreenshot(device);
  const outPath = path.join(OUTPUT_DIR, filename);
  fs.writeFileSync(outPath, PNG.sync.write(png));
  console.log(`[SAVED] ${filename} (${(fs.statSync(outPath).size / 1024).toFixed(1)} KB)`);
  return png;
}

function setupDemoMode(device) {
  console.log('Enabling SystemUI Demo Mode...');
  execSync(`adb -s ${device} shell settings put global sysui_demo_allowed 1`);
  execSync(`adb -s ${device} shell am broadcast -a com.android.systemui.demo -e command enter`);
  execSync(`adb -s ${device} shell am broadcast -a com.android.systemui.demo -e command clock -e hhmm 1625`);
  execSync(`adb -s ${device} shell am broadcast -a com.android.systemui.demo -e command battery -e level 100 -e plugged false`);
  execSync(`adb -s ${device} shell am broadcast -a com.android.systemui.demo -e command network -e wifi show -e level 4 -e mobile show -e datatype none -e level 4`);
  execSync(`adb -s ${device} shell am broadcast -a com.android.systemui.demo -e command notifications -e visible false`);
}

function setAppTheme(device, theme) {
  console.log(`Switching app theme to: ${theme.toUpperCase()}`);
  execSync(`adb -s ${device} shell "cmd uimode night ${theme === 'dark' ? 'yes' : 'no'}"`);
  sleep(500);

  // TabBar Settings: x=780, y=2650
  execSync(`adb -s ${device} shell input tap 780 2650`);
  sleep(600);

  if (theme === 'light') {
    execSync(`adb -s ${device} shell input tap 175 1200`);
  } else {
    execSync(`adb -s ${device} shell input tap 500 1200`);
  }
  sleep(600);
}

async function captureStop(device, stopId, name, mode) {
  console.log(`\nNavigating to ${name} (${stopId}) [${mode}]...`);
  execSync(`adb -s ${device} shell am start -a android.intent.action.VIEW -d "exp://10.0.2.2:8081/--/stop/${stopId}"`);
  
  const start = Date.now();
  while (Date.now() - start < 8000) {
    sleep(400);
    const png = captureScreenshot(device);
    let nonGrayPixels = 0;
    const height = png.height;
    const width = png.width;
    for (let y = Math.floor(height * 0.25); y < Math.floor(height * 0.85); y += 20) {
      for (let x = 40; x < Math.floor(width * 0.35); x += 20) {
        const idx = (width * y + x) << 2;
        const r = png.data[idx];
        const g = png.data[idx + 1];
        const b = png.data[idx + 2];
        if (Math.abs(r - g) > 25 || Math.abs(g - b) > 25 || Math.abs(r - b) > 25) {
          nonGrayPixels++;
        }
      }
    }
    if (nonGrayPixels > 10) {
      break;
    }
  }

  sleep(600);
  const filename = `${name}_${mode}.png`;
  return saveScreenshot(device, filename);
}

async function captureTrip(device, mode) {
  console.log(`\nNavigating to Ostkreuz Stop to tap coming soon train [${mode}]...`);
  execSync(`adb -s ${device} shell am start -a android.intent.action.VIEW -d "exp://10.0.2.2:8081/--/stop/900120003"`);
  sleep(3000);

  // Filter by S-Bahn / tap on an S-Bahn card:
  // Tap the S3/S5/S75 filter pill or first departure card at y=1050, x=500
  console.log('Tapping train departure card at Ostkreuz...');
  execSync(`adb -s ${device} shell input tap 500 1050`);
  sleep(2000);

  // Center Ostkreuz nicely
  execSync(`adb -s ${device} shell input swipe 600 1800 600 1200 300`);
  sleep(600);

  const filename = `4_trip_ostkreuz_${mode}.png`;
  return saveScreenshot(device, filename);
}

async function captureFindClosest(device, mode) {
  console.log(`\nNavigating to Find Closest Loading State [${mode}]...`);
  execSync(`adb -s ${device} shell am start -a android.intent.action.VIEW -d "exp://10.0.2.2:8081/--/?preview=2.3"`);
  sleep(1000);

  const filename = `5_find_closest_loading_${mode}.png`;
  return saveScreenshot(device, filename);
}

async function main() {
  const device = getDevice();
  if (!device) {
    console.error('No connected Android emulator found!');
    process.exit(1);
  }

  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  setupDemoMode(device);

  const stations = [
    { id: '900100003', name: '1_departures_alexanderplatz' },
    { id: '900260009', name: '2_departures_ber' },
    { id: '900120003', name: '3_departures_ostkreuz' },
  ];

  for (const mode of ['light', 'dark']) {
    console.log(`\n==================================================`);
    console.log(`Starting Captures for ${mode.toUpperCase()} MODE`);
    console.log(`==================================================`);
    
    setAppTheme(device, mode);

    // 1. Alexanderplatz, BER, Ostkreuz
    for (const station of stations) {
      await captureStop(device, station.id, station.name, mode);
    }

    // 2. Trip Page for coming soon train at Ostkreuz
    await captureTrip(device, mode);

    // 3. Find Closest Stop Loading Page
    await captureFindClosest(device, mode);
  }

  console.log('\n==================================================');
  console.log('ALL SCREENSHOTS CAPTURED SUCCESSFULLY!');
  console.log(`Directory: ${OUTPUT_DIR}`);
  console.log('==================================================');
}

main().catch(err => {
  console.error('Error during screenshot generation:', err);
  process.exit(1);
});
