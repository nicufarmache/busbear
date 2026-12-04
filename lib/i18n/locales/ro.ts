import { TranslationSchema } from '../types';

export const ro: TranslationSchema = {
  common: {
    tabs: {
      home: 'Acasă',
      favorites: 'Favorite',
      settings: 'Setări',
      search: 'Căutare',
    },
  },
  findClosest: {
    title: 'Găsește cea mai apropiată stație',
    steps: {
      gettingLocation: 'Preluare locație',
      findingStop: 'Căutare stație',
      gettingDepartures: 'Încărcare plecări',
      done: 'Finalizat',
    },
    errors: {
      locationTitle: 'Eroare la preluarea locației',
      locationMessage: 'Asigură-te că serviciile de localizare sunt activate',
      stopsTitle: 'Eroare la încărcarea stațiilor',
      departuresTitle: 'Eroare la încărcarea plecărilor',
      tryAgainLater: 'Te rugăm să încerci din nou mai târziu',
      details: 'Detalii: {{details}}',
    },
    actions: {
      retry: 'Reîncearcă',
    },
  },
  stop: {
    actions: {
      goBack: 'Înapoi',
      findNearest: 'Găsește cea mai apropiată stație',
      toggleFavorite: 'Adaugă/elimină din favorite',
    },
    arrival: {
      arrivingAt: 'Sosire {{time}}',
      clear: 'Arată plecările live',
    },
    errors: {
      title: 'Eroare la încărcarea plecărilor',
      tryAgainLater: 'Te rugăm să încerci din nou mai târziu',
      details: 'Detalii: {{details}}',
    },
  },
  trip: {
    actions: {
      goBack: 'Înapoi',
      findNearest: 'Găsește cea mai apropiată stație',
    },
    connections: {
      allAt: 'Toate plecările la {{time}}',
      loading: 'Se încarcă legăturile...',
      none: 'Nu s-au găsit legături',
    },
    errors: {
      title: 'Eroare la încărcarea călătoriei',
      tryAgainLater: 'Te rugăm să încerci din nou mai târziu',
      details: 'Detalii: {{details}}',
    },
  },
  search: {
    title: 'Căutare',
    placeholder: 'Caută o stație sau un loc...',
    results: 'Rezultate: {{icon}}',
    nearbyStops: 'Stații în apropiere:',
    loadingResults: 'Se încarcă rezultatele ...',
    loadingNearby: 'Se încarcă stațiile apropiate...',
    errors: {
      locationTitle: 'Eroare la preluarea locației',
      locationMessage: 'Asigură-te că serviciile de localizare sunt activate',
      stopsTitle: 'Eroare la încărcarea stațiilor apropiate',
      departuresTitle: 'Eroare la încărcarea plecărilor',
      tryAgainLater: 'Te rugăm să încerci din nou mai târziu',
      details: 'Detalii: {{details}}',
    },
  },
  favorites: {
    title: 'Favorite',
    addFavorites: 'Adaugă favorite',
    addMoreFavorites: 'Adaugă mai multe favorite',
    addTitle: 'Adaugă la Favorite',
    addPlaceholder: 'Caută stații de adăugat...',
    addHint: 'Apasă pe o stație pentru a o adăuga sau elimina din favorite',
  },
  filter: {
    more: '...mai mult',
    showLess: 'mai puțin',
    reset: 'resetează',
  },
  time: {
    now: 'Acum',
    track: 'linia',
  },
  settings: {
    title: 'Setări',
    theme: {
      title: 'Temă de culori',
      light: 'Luminoasă',
      dark: 'Întunecată',
      system: 'Sistem',
    },
    language: {
      title: 'Limbă',
      system: 'Implicită de sistem',
    },
    about: {
      version: 'Versiune aplicație: {{version}}',
      build: 'Build: {{build}}',
    },
    updates: {
      check: 'Verifică actualizări',
      title: 'Actualizări',
      noUpdates: 'Nicio actualizare disponibilă',
      error: 'Eroare la verificarea actualizării: {{error}}',
      close: 'Închide',
    },
  },
};
