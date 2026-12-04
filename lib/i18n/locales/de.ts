import { TranslationSchema } from '../types';

export const de: TranslationSchema = {
  common: {
    tabs: {
      home: 'Start',
      favorites: 'Favoriten',
      settings: 'Einstellungen',
      search: 'Suche',
    },
  },
  findClosest: {
    title: 'Nächste Haltestelle suchen',
    steps: {
      gettingLocation: 'Standort ermitteln',
      findingStop: 'Haltestelle suchen',
      gettingDepartures: 'Abfahrten laden',
      done: 'Fertig',
    },
    errors: {
      locationTitle: 'Fehler beim Standortabruf',
      locationMessage: 'Bitte überprüfe, ob die Standortdienste aktiviert sind',
      stopsTitle: 'Fehler beim Laden der Haltestellen',
      departuresTitle: 'Fehler beim Laden der Abfahrten',
      tryAgainLater: 'Bitte versuche es später erneut',
      details: 'Details: {{details}}',
    },
    actions: {
      retry: 'Wiederholen',
    },
  },
  stop: {
    actions: {
      goBack: 'Zurück',
      findNearest: 'Nächste Haltestelle suchen',
      toggleFavorite: 'Zu Favoriten hinzufügen/entfernen',
    },
    arrival: {
      arrivingAt: 'Ankunft {{time}}',
      clear: 'Aktuelle Abfahrten anzeigen',
    },
    errors: {
      title: 'Fehler beim Laden der Abfahrten',
      tryAgainLater: 'Bitte versuche es später erneut',
      details: 'Details: {{details}}',
    },
  },
  trip: {
    actions: {
      goBack: 'Zurück',
      findNearest: 'Nächste Haltestelle suchen',
    },
    connections: {
      allAt: 'Alle Abfahrten ab {{time}}',
      loading: 'Verbindungen werden geladen...',
      none: 'Keine Anschlüsse gefunden',
    },
    errors: {
      title: 'Fehler beim Laden der Fahrt',
      tryAgainLater: 'Bitte versuche es später erneut',
      details: 'Details: {{details}}',
    },
  },
  search: {
    title: 'Suche',
    placeholder: 'Haltestelle oder Ort suchen...',
    results: 'Ergebnisse: {{icon}}',
    nearbyStops: 'Haltestellen in der Nähe:',
    loadingResults: 'Ergebnisse laden ...',
    loadingNearby: 'Haltestellen in der Nähe laden...',
    errors: {
      locationTitle: 'Fehler beim Standortabruf',
      locationMessage: 'Bitte überprüfe, ob die Standortdienste aktiviert sind',
      stopsTitle: 'Fehler beim Laden naher Haltestellen',
      departuresTitle: 'Fehler beim Laden der Abfahrten',
      tryAgainLater: 'Bitte versuche es später erneut',
      details: 'Details: {{details}}',
    },
  },
  favorites: {
    title: 'Favoriten',
    addFavorites: 'Favoriten hinzufügen',
    addMoreFavorites: 'Weitere Favoriten hinzufügen',
    addTitle: 'Zu Favoriten hinzufügen',
    addPlaceholder: 'Stationen zum Hinzufügen suchen...',
    addHint: 'Station antippen, um sie zu Favoriten hinzuzufügen oder zu entfernen',
  },
  filter: {
    more: '...mehr',
    showLess: 'weniger',
    reset: 'zurücksetzen',
  },
  time: {
    now: 'Jetzt',
    track: 'Gl.',
  },
  settings: {
    title: 'Einstellungen',
    theme: {
      title: 'Farbschema',
      light: 'Hell',
      dark: 'Dunkel',
      system: 'System',
    },
    language: {
      title: 'Sprache',
      system: 'Systemstandard',
    },
    about: {
      version: 'App-Version: {{version}}',
      build: 'Build: {{build}}',
    },
    updates: {
      check: 'Nach Updates suchen',
      title: 'Updates',
      noUpdates: 'Keine Updates verfügbar',
      error: 'Fehler beim Abrufen des Updates: {{error}}',
      close: 'Schließen',
    },
  },
};
