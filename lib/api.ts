export type Departure = {
  tripId?: string;
  when?: string;
  direction?: string;
  directionFlag?: string;
  platform?: string;
  cancelled?: boolean;
  prognosisType?: string | null;
  line: {
    name: string;
    product: string;
    color?: { bg?: string; fg?: string };
  };
  extraTimes?: string[];
  isFirst?: boolean;
};

export type FastStartData = {
  stops?: any[];
  departures?: any[];
  realtimeDataUpdatedAt?: number;
  status?: string;
  message?: string;
};

const BASE_URL = 'https://v6-vbb.nicu.ro/';
const BASE_URL_FAST_START = 'https://berlin-transit-api.nicu.ro/';

const delay = async (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const buildUrl = (path: string, params: Record<string, string | boolean | number> = {}) => {
  const url = new URL(path, BASE_URL);
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, `${value}`);
  }
  return url.toString();
};

export function cleanStopName(name?: string | null): string {
  if (!name || typeof name !== 'string') return '';
  return name.replaceAll(' (Berlin)', '').replaceAll('(Berlin)', '');
}

export async function fetchData(path: string, params: Record<string, string | boolean | number> = {}): Promise<any> {
  const url = buildUrl(path, params);
  // await new Promise(res => setTimeout(res, 1_000));
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to fetch data');
  }
  const data = await response.json();
  return data;
};

export async function fetchLocations(params: { 
  query: string,
  fuzzy?: boolean
  results?: number,
  stops?: boolean,
  addresses?: boolean,
  poi?: boolean,
  linesOfStops?: boolean,
  language?: string,
  pretty?: boolean,
}): Promise<any[]> {
  return fetchData('locations', params);
}

export async function fetchStops(params: {
  latitude: string,
  longitude: string,
  results?: number,
  distance?: number,
  stops?: boolean,
  poi?: boolean,
  linesOfStops?: boolean,
  language?: string,
  pretty?: boolean,
}): Promise<any[]> {
  return fetchData('locations/nearby', params);
}

export async function fetchStop(params: { id: string }): Promise<any> {
  return fetchData(`stops/${params.id}`, {});
}

export async function fetchDepartures(params: { stopId: string, results: string, duration: string, when?: string }): Promise<{ departures: Departure[], realtimeDataUpdatedAt?: number }> {
  const queryParams: Record<string, string | boolean | number> = {
    duration: params.duration,
    linesOfStops: 'false',
    remarks: 'false',
    results: params.results,
  };
  if (params.when) {
    queryParams.when = params.when;
  }
  const data = await fetchData(`stops/${params.stopId}/departures`, queryParams);
  if (!data?.departures) {
    console.log('fetchDepartures: Unexpected response from fetchData')
    throw new Error('Unexpected response from fetchData');
  }
  return data;
}

export async function fetchDeparturesWithRetry(params: { stopId: string, results: string, duration: string, when?: string }): Promise<{ departures: Departure[], realtimeDataUpdatedAt?: number }> {
  let retryCount = 0;
  let data: { departures: Departure[], realtimeDataUpdatedAt?: number } = {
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

export async function fetchTrip(params: { id: string }): Promise<any> {
  return fetchData(`trips/${params.id}`, {});
}

export async function fetchFastStart(params: {
  latitude: string,
  longitude: string,
}): Promise<FastStartData> {
  const url = new URL('fast-start', BASE_URL_FAST_START);
  url.searchParams.set('latitude', params.latitude);
  url.searchParams.set('longitude', params.longitude);
  const urlString = url.toString();
  console.log('fetchFastStart: urlString', urlString)
  const response = await fetch(urlString);
  if (!response.ok) {
    throw new Error('Failed to fetch data');
  }
  const data = await response.json();
  if (data?.status === 'error') {
    throw new Error(data?.message ?? 'Generic error')
  }
  return data;
}