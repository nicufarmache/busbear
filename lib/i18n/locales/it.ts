import { TranslationSchema } from '../types';

export const it: TranslationSchema = {
  common: {
    tabs: {
      home: 'Home',
      favorites: 'Preferiti',
      settings: 'Impostazioni',
      search: 'Cerca',
    },
  },
  findClosest: {
    title: 'Ricerca fermata più vicina',
    steps: {
      gettingLocation: 'Rilevamento posizione',
      findingStop: 'Ricerca fermata',
      gettingDepartures: 'Caricamento partenze',
      done: 'Fatto',
    },
    errors: {
      locationTitle: 'Errore di localizzazione',
      locationMessage: 'Assicurati di aver attivato i servizi di localizzazione',
      stopsTitle: 'Errore nel caricamento delle fermate',
      departuresTitle: 'Errore nel caricamento delle partenze',
      tryAgainLater: 'Riprova più tardi',
      details: 'Dettagli: {{details}}',
    },
    actions: {
      retry: 'Riprova',
    },
  },
  stop: {
    actions: {
      goBack: 'Indietro',
      findNearest: 'Trova fermata più vicina',
      toggleFavorite: 'Aggiungi/rimuovi dai preferiti',
    },
    arrival: {
      arrivingAt: 'Arrivo {{time}}',
      clear: 'Mostra partenze in tempo reale',
    },
    errors: {
      title: 'Errore nel caricamento delle partenze',
      tryAgainLater: 'Riprova più tardi',
      details: 'Dettagli: {{details}}',
    },
  },
  trip: {
    actions: {
      goBack: 'Indietro',
      findNearest: 'Trova fermata più vicina',
    },
    connections: {
      allAt: 'Tutte le partenze alle {{time}}',
      loading: 'Caricamento coincidenze...',
      none: 'Nessuna coincidenza trovata',
    },
    errors: {
      title: 'Errore nel caricamento del viaggio',
      tryAgainLater: 'Riprova più tardi',
      details: 'Dettagli: {{details}}',
    },
  },
  search: {
    title: 'Cerca',
    placeholder: 'Cerca una fermata o luogo...',
    results: 'Risultati: {{icon}}',
    nearbyStops: 'Fermate nelle vicinanze:',
    loadingResults: 'Caricamento risultati ...',
    loadingNearby: 'Caricamento fermate vicine...',
    errors: {
      locationTitle: 'Errore di localizzazione',
      locationMessage: 'Assicurati di aver attivato i servizi di localizzazione',
      stopsTitle: 'Errore nel caricamento delle fermate vicine',
      departuresTitle: 'Errore nel caricamento delle partenze',
      tryAgainLater: 'Riprova più tardi',
      details: 'Dettagli: {{details}}',
    },
  },
  favorites: {
    title: 'Preferiti',
    addFavorites: 'Aggiungi preferiti',
    addMoreFavorites: 'Aggiungi altri preferiti',
    addTitle: 'Aggiungi ai Preferiti',
    addPlaceholder: 'Cerca stazioni da aggiungere...',
    addHint: 'Tocca una stazione per aggiungerla o rimuoverla dai preferiti',
  },
  filter: {
    more: '...altro',
    showLess: 'mostra meno',
    reset: 'reimposta',
  },
  time: {
    now: 'Adesso',
    track: 'bin.',
  },
  settings: {
    title: 'Impostazioni',
    theme: {
      title: 'Tema colore',
      light: 'Chiaro',
      dark: 'Scuro',
      system: 'Sistema',
    },
    language: {
      title: 'Lingua',
      system: 'Predefinita di sistema',
    },
    about: {
      version: 'Versione app: {{version}}',
      build: 'Build: {{build}}',
    },
    updates: {
      check: 'Verifica aggiornamenti',
      title: 'Aggiornamenti',
      noUpdates: 'Nessun aggiornamento disponibile',
      error: "Errore durante l'aggiornamento: {{error}}",
      close: 'Chiudi',
    },
  },
};
