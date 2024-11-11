import type { TripWithRealtimeData } from 'hafas-client';
const BASE_URL = 'https://v6-vbb.nicu.ro/';

export type ApiQueryKey = [ string, Record<string, string> ]

export type Location = {
  latitude: string;
  longitude: string;
}

export type Stop = {
  type: 'stop' | 'station' | 'address' | 'location';
  id: string;
  name: string;
  location: {
    type: 'location';
    id: string;
    latitude: number;
    longitude: number;
  };
  products: {
    suburban: boolean;
    subway: boolean;
    tram: boolean;
    bus: boolean;
    ferry: boolean;
    express: boolean;
    regional: boolean;
  };
  stationDHID?: string;
  distance: number;
};

export type Departure = {
  tripId: string;
  stop: Stop;
  when: string;
  plannedWhen: string;
  prognosedWhen: null | string;
  delay: number;
  platform: null | string;
  plannedPlatform: null | string;
  prognosisType: null | 'prognosed';
  direction: string;
  provenance: null | string;
  line: {
    type: 'line';
    id: string;
    fahrtNr: string;
    name: string;
    public: boolean;
    adminCode: string;
    productName: string;
    mode: string;
    product: string;
    operator: {
      type: 'operator';
      id: string;
      name: string;
    };
    color?: {
      fg: string,
      bg: string
    };
  };
  remarks: Array<any>;
  origin: null | Stop;
  destination: Stop;
  cancelled?: boolean;
  currentTripPosition?: {
    type: 'location',
    latitude: number,
    longitude: number
  }
}

export type Departures = {
  departures: Array<Departure>;
  realtimeDataUpdatedAt: number;
}

const delay = async (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const buildUrl = (path: string, params: Record<string, string> = {}) => {
  const url = new URL(path, BASE_URL);
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }
  return url.toString();
};

export function cleanStopName(name: string) {
  return name.replaceAll(' (Berlin)', '').replaceAll('(Berlin)', '');
}

export async function fetchData(path: string, params: Record<string, string> = {}): Promise<any> {
  console.log('Fetching data...')
  const url = buildUrl(path, params);
  console.log('URL:', url)
  // await new Promise(res => setTimeout(res, 1_000));
  const response = await fetch(url);
  if (!response.ok) {
    console.log('Error response:', response)
    throw new Error('Failed to fetch data');
  }
  const data = await response.json();
  return data;
};

export async function fetchStops(params: { latitude: string, longitude: string, results: string }): Promise<Stop[]> {
  return fetchData('locations/nearby', params);
}

export async function fetchStop(params: { id: string }): Promise<Stop> {
  return fetchData(`stops/${params.id}`, {});
}

export async function fetchDepartures(params: { stopId: string, results: string, duration: string }): Promise<Departures> {
  const data = await fetchData(`stops/${params.stopId}/departures`, { duration: params.duration, linesOfStops: 'false', remarks: 'false', results: params.results });
  if (!data?.departures) {
    console.log('fetchDepartures: Unexpected response from fetchData')
    throw new Error('Unexpected response from fetchData');
  }
  return data;
}

export async function fetchDeparturesWithRetry(params: { stopId: string, results: string, duration: string }): Promise<Departures> {
  let retryCount = 0;
  let data: Departures = {
    departures: [],
    realtimeDataUpdatedAt: 0,
  };
  while (retryCount < 3) {
    await delay(1000 * retryCount);
    data = await fetchDepartures(params);
    if ((data?.departures?.length ?? 0) !== 0) {
      return data;
    }
    console.log('fetchDeparturesWithRetry: No departures found')
    retryCount++;
  }
  return data;
}

export async function fetchTrip(params: { id: string }): Promise<TripWithRealtimeData> {
  return fetchData(`trips/${params.id}`, {});
}