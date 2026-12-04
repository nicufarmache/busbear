export type SupportedLanguage = 'en' | 'de' | 'it' | 'fr' | 'es' | 'pl' | 'ro' | 'tr';
export type AppLanguage = SupportedLanguage | 'system';

export interface LanguageOption {
  code: AppLanguage;
  name: string;
  nativeName: string;
}

export interface TranslationSchema {
  common: {
    tabs: {
      home: string;
      favorites: string;
      settings: string;
      search: string;
    };
  };
  findClosest: {
    title: string;
    steps: {
      gettingLocation: string;
      findingStop: string;
      gettingDepartures: string;
      done: string;
    };
    errors: {
      locationTitle: string;
      locationMessage: string;
      stopsTitle: string;
      departuresTitle: string;
      tryAgainLater: string;
      details: string;
    };
    actions: {
      retry: string;
    };
  };
  stop: {
    actions: {
      goBack: string;
      findNearest: string;
      toggleFavorite: string;
    };
    arrival: {
      arrivingAt: string;
      clear: string;
    };
    errors: {
      title: string;
      tryAgainLater: string;
      details: string;
    };
  };
  trip: {
    actions: {
      goBack: string;
      findNearest: string;
    };
    connections: {
      allAt: string;
      loading: string;
      none: string;
    };
    errors: {
      title: string;
      tryAgainLater: string;
      details: string;
    };
  };
  search: {
    title: string;
    placeholder: string;
    results: string;
    nearbyStops: string;
    loadingResults: string;
    loadingNearby: string;
    errors: {
      locationTitle: string;
      locationMessage: string;
      stopsTitle: string;
      departuresTitle: string;
      tryAgainLater: string;
      details: string;
    };
  };
  favorites: {
    title: string;
    addFavorites: string;
    addMoreFavorites: string;
    addTitle: string;
    addPlaceholder: string;
    addHint: string;
  };
  filter: {
    more: string;
    showLess: string;
    reset: string;
  };
  time: {
    now: string;
    track: string;
  };
  settings: {
    title: string;
    theme: {
      title: string;
      light: string;
      dark: string;
      system: string;
    };
    language: {
      title: string;
      system: string;
    };
    about: {
      version: string;
      build: string;
    };
    updates: {
      check: string;
      title: string;
      noUpdates: string;
      error: string;
      close: string;
    };
  };
}
