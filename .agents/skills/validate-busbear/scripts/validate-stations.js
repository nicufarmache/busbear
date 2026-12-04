/**
 * Test & Validation Suite for BusBear
 * Tests Ostkreuz (900120003) and Wrangelstr. (900014153)
 */

const BASE_URL = (process.env.EXPO_PUBLIC_API_URL || 'https://v6.vbb.transport.rest').replace(/\/+$/, '');

const ProductColors = {
  suburban: '#009154',
  subway: '#0065ad',
  tram: '#e20613',
  bus: '#a61680',
  ferry: '#009ad8',
  express: '#e20613',
  regional: '#e20613'
};

function getColor(line) {
  if (!line || !line.product) return '#333333';
  if (line.product in ProductColors) return ProductColors[line.product];
  return '#333333';
}

function cleanStopName(name) {
  return (name || '').replaceAll(' (Berlin)', '').replaceAll('(Berlin)', '');
}

function formatTime(timeStr) {
  if (!timeStr) return '?';
  const date = new Date(timeStr);
  const now = new Date();
  const diffMinutes = Math.round((date.getTime() - now.getTime()) / 60000);
  if (diffMinutes <= 0) return 'Now';
  if (diffMinutes < 60) return `${diffMinutes}'`;
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}

async function testStation(stopName, stopId) {
  console.log(`\n========================================`);
  console.log(`TESTING STATION: ${stopName} (ID: ${stopId})`);
  console.log(`========================================`);

  // 1. Fetch Stop Details
  const stopUrl = `${BASE_URL}/stops/${stopId}`;
  const stopRes = await fetch(stopUrl);
  if (!stopRes.ok) throw new Error(`Failed to fetch stop info for ${stopId}`);
  const stopData = await stopRes.json();
  console.log(`[PASS] Stop Name: "${cleanStopName(stopData.name)}" (Raw: "${stopData.name}")`);

  // 2. Fetch Departures
  const depUrl = `${BASE_URL}/stops/${stopId}/departures?duration=60&results=30&linesOfStops=false&remarks=false`;
  const depRes = await fetch(depUrl);
  if (!depRes.ok) throw new Error(`Failed to fetch departures for ${stopId}`);
  const depData = await depRes.json();
  const departures = depData.departures || [];
  console.log(`[PASS] Fetched ${departures.length} live departures.`);

  if (departures.length === 0) {
    console.warn(`[WARN] No live departures found for ${stopName}`);
    return;
  }

  // 3. Process Departures Grouping
  const processedDepartures = departures
    .filter(trip => !!trip.when)
    .reduce((acc, newTrip) => {
      const firstIndex = acc.findIndex(trip => 
        trip.line?.name === newTrip.line?.name && trip.directionFlag === newTrip.directionFlag
      );
      const isFirst = firstIndex === -1;
      const isCanceled = newTrip.cancelled === true;
      if (!isFirst && !isCanceled) {
        acc[firstIndex].extraTimes = acc[firstIndex].extraTimes || [];
        acc[firstIndex].extraTimes.push(newTrip.when);
      }
      acc.push({ ...newTrip, isFirst });
      return acc;
    }, [])
    .sort((a, b) => (b.isFirst ? 1 : 0) - (a.isFirst ? 1 : 0));

  console.log(`[PASS] Processed into ${processedDepartures.length} cards (${processedDepartures.filter(t => t.isFirst).length} primary).`);

  // 4. Validate Keys & Props
  const keys = new Set();
  let duplicateKeyCount = 0;

  processedDepartures.forEach((trip, index) => {
    const key = `${trip.tripId || ''}-${trip.line?.name || ''}-${trip.direction || ''}-${trip.when || ''}-${index}`;
    if (keys.has(key)) {
      duplicateKeyCount++;
    }
    keys.add(key);

    const color = getColor(trip.line).toUpperCase();
    const formatted = formatTime(trip.when);
    const platform = !['subway', 'tram', 'bus'].includes(trip.line?.product) ? (trip.platform ?? '') : '';

    if (typeof platform !== 'string') {
      throw new Error(`Platform prop must be string, found ${typeof platform}`);
    }
    if (!color.startsWith('#')) {
      throw new Error(`Color must be valid hex, found ${color}`);
    }
  });

  if (duplicateKeyCount > 0) {
    throw new Error(`Found ${duplicateKeyCount} duplicate keys!`);
  }
  console.log(`[PASS] All ${keys.size} keys are unique and props are type-safe.`);

  // 5. Test Filter Bar Generation
  const lineNames = [...new Set(processedDepartures.map(t => t.line?.name).filter(Boolean))];
  console.log(`[PASS] Filter Bar Lines (${lineNames.length}): ${lineNames.join(', ')}`);

  // 6. Sample 3 Departures
  console.log(`\nSample Departures:`);
  processedDepartures.slice(0, 4).forEach((trip, i) => {
    const color = getColor(trip.line);
    const time = formatTime(trip.when);
    const line = trip.line?.name || '?';
    const dir = trip.direction || '?';
    const type = trip.isFirst ? '[PRIMARY]' : '[SUB]';
    console.log(`  ${i + 1}. ${type} Line ${line} -> ${dir} (${time}) [Color: ${color}]`);
  });
}

async function testSearch(query) {
  console.log(`\n========================================`);
  console.log(`TESTING SEARCH API: "${query}"`);
  console.log(`========================================`);

  const searchUrl = `${BASE_URL}/locations?query=${encodeURIComponent(query)}&results=10&addresses=false`;
  const res = await fetch(searchUrl);
  if (!res.ok) throw new Error(`Failed to search locations for "${query}"`);
  const results = await res.json();
  console.log(`[PASS] Fetched ${results.length} search results for "${query}".`);

  if (results.length === 0) throw new Error(`Expected search results for "${query}", got 0`);

  results.slice(0, 3).forEach((item, i) => {
    console.log(`  ${i + 1}. [STOP] ${item.name} (ID: ${item.id}) [Type: ${item.type}]`);
  });
}

async function runSuite() {
  try {
    console.log(`Starting Validation Test Suite...\n`);
    await testStation('S Ostkreuz Bhf', '900120003');
    await testStation('Wrangelstr.', '900014153');
    await testSearch('Ostkreuz');
    console.log(`\n========================================`);
    console.log(`ALL DATA & SEARCH VALIDATION TESTS PASSED!`);
    console.log(`========================================\n`);
  } catch (err) {
    console.error(`\nTEST FAILED:`, err);
    process.exit(1);
  }
}

runSuite();
