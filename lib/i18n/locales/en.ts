import { TranslationSchema } from '../types';

export const en: TranslationSchema = {
  common: {
    tabs: {
      home: 'Home',
      favorites: 'Favorites',
      settings: 'Settings',
      search: 'Search',
    },
  },
  findClosest: {
    title: 'Finding closest stop',
    steps: {
      gettingLocation: 'Getting Location',
      findingStop: 'Finding Stop',
      gettingDepartures: 'Getting Departures',
      done: 'Done',
    },
    errors: {
      locationTitle: 'Error getting location',
      locationMessage: 'Please make sure you have enabled location services',
      stopsTitle: 'Error fetching stops',
      departuresTitle: 'Error fetching departures',
      tryAgainLater: 'Please try again later',
      details: 'Details: {{details}}',
    },
    actions: {
      retry: 'Retry',
    },
  },
  stop: {
    actions: {
      goBack: 'Go back',
      findNearest: 'Find nearest stop',
      toggleFavorite: 'Toggle favorite',
    },
    arrival: {
      arrivingAt: 'Arriving {{time}}',
      clear: 'Show live departures',
    },
    errors: {
      title: 'Error fetching departures',
      tryAgainLater: 'Please try again later',
      details: 'Details: {{details}}',
    },
  },
  trip: {
    actions: {
      goBack: 'Go back',
      findNearest: 'Find nearest stop',
    },
    connections: {
      allAt: 'All departures at {{time}}',
      loading: 'Loading connections...',
      none: 'No connections found',
    },
    errors: {
      title: 'Error fetching trip',
      tryAgainLater: 'Please try again later',
      details: 'Details: {{details}}',
    },
  },
  search: {
    title: 'Search',
    placeholder: 'Search for a location...',
    results: 'Results: {{icon}}',
    nearbyStops: 'Nearby stops:',
    loadingResults: 'Loading results ...',
    loadingNearby: 'Loading nearby stops...',
    errors: {
      locationTitle: 'Error fetching location',
      locationMessage: 'Please make sure you have enabled location services',
      stopsTitle: 'Error fetching nearby stops',
      departuresTitle: 'Error fetching departures',
      tryAgainLater: 'Please try again later',
      details: 'Details: {{details}}',
    },
  },
  favorites: {
    title: 'Favorites',
    addFavorites: 'Add favorites',
    addMoreFavorites: 'Add more favorites',
    addTitle: 'Add to Favorites',
    addPlaceholder: 'Search stations to add...',
    addHint: 'Tap a station to add or remove it from favorites',
  },
  filter: {
    more: '...more',
    showLess: 'show less',
    reset: 'reset',
  },
  time: {
    now: 'Now',
    track: 'tr.',
  },
  settings: {
    title: 'Settings',
    theme: {
      title: 'Color theme',
      light: 'Light',
      dark: 'Dark',
      system: 'System',
    },
    language: {
      title: 'Language',
      system: 'System Default',
    },
    about: {
      version: 'App Version: {{version}}',
      build: 'Build: {{build}}',
    },
    updates: {
      check: 'Check for updates',
      title: 'Updates',
      noUpdates: 'No updates available',
      error: 'Error fetching latest Expo update: {{error}}',
      close: 'Close',
    },
  },
};
