import { TranslationSchema } from '../types';

export const pl: TranslationSchema = {
  common: {
    tabs: {
      home: 'Główna',
      favorites: 'Ulubione',
      settings: 'Ustawienia',
      search: 'Szukaj',
    },
  },
  findClosest: {
    title: 'Szukanie najbliższego przystanku',
    steps: {
      gettingLocation: 'Pobieranie lokalizacji',
      findingStop: 'Szukanie przystanku',
      gettingDepartures: 'Pobieranie odjazdów',
      done: 'Gotowe',
    },
    errors: {
      locationTitle: 'Błąd pobierania lokalizacji',
      locationMessage: 'Upewnij się, że usługi lokalizacyjne są włączone',
      stopsTitle: 'Błąd podczas pobierania przystanków',
      departuresTitle: 'Błąd podczas pobierania odjazdów',
      tryAgainLater: 'Spróbuj ponownie później',
      details: 'Szczegóły: {{details}}',
    },
    actions: {
      retry: 'Ponów',
    },
  },
  stop: {
    actions: {
      goBack: 'Wstecz',
      findNearest: 'Znajdź najbliższy przystanek',
      toggleFavorite: 'Dodaj/usuń z ulubionych',
    },
    arrival: {
      arrivingAt: 'Przyjazd {{time}}',
      clear: 'Pokaż bieżące odjazdy',
    },
    errors: {
      title: 'Błąd podczas pobierania odjazdów',
      tryAgainLater: 'Spróbuj ponownie później',
      details: 'Szczegóły: {{details}}',
    },
  },
  trip: {
    actions: {
      goBack: 'Wstecz',
      findNearest: 'Znajdź najbliższy przystanek',
    },
    connections: {
      allAt: 'Wszystkie odjazdy o {{time}}',
      loading: 'Ładowanie przesiadek...',
      none: 'Brak przesiadek',
    },
    errors: {
      title: 'Błąd podczas pobierania trasy',
      tryAgainLater: 'Spróbuj ponownie później',
      details: 'Szczegóły: {{details}}',
    },
  },
  search: {
    title: 'Szukaj',
    placeholder: 'Szukaj przystanku lub miejsca...',
    results: 'Wyniki: {{icon}}',
    nearbyStops: 'Przystanki w pobliżu:',
    loadingResults: 'Ładowanie wyników ...',
    loadingNearby: 'Ładowanie pobliskich przystanków...',
    errors: {
      locationTitle: 'Błąd pobierania lokalizacji',
      locationMessage: 'Upewnij się, że usługi lokalizacyjne są włączone',
      stopsTitle: 'Błąd pobierania pobliskich przystanków',
      departuresTitle: 'Błąd pobierania odjazdów',
      tryAgainLater: 'Spróbuj ponownie później',
      details: 'Szczegóły: {{details}}',
    },
  },
  favorites: {
    title: 'Ulubione',
    addFavorites: 'Dodaj do ulubionych',
    addMoreFavorites: 'Dodaj więcej ulubionych',
    addTitle: 'Dodaj do ulubionych',
    addPlaceholder: 'Szukaj stacji do dodania...',
    addHint: 'Dotknij stacji, aby dodać lub usunąć ją z ulubionych',
  },
  filter: {
    more: '...więcej',
    showLess: 'mniej',
    reset: 'resetuj',
  },
  time: {
    now: 'Teraz',
    track: 'tor',
  },
  settings: {
    title: 'Ustawienia',
    theme: {
      title: 'Motyw kolorystyczny',
      light: 'Jasny',
      dark: 'Ciemny',
      system: 'Systemowy',
    },
    language: {
      title: 'Język',
      system: 'Domyślny systemowy',
    },
    about: {
      version: 'Wersja aplikacji: {{version}}',
      build: 'Kompilacja: {{build}}',
    },
    updates: {
      check: 'Sprawdź aktualizacje',
      title: 'Aktualizacje',
      noUpdates: 'Brak dostępnych aktualizacji',
      error: 'Błąd podczas sprawdzania aktualizacji: {{error}}',
      close: 'Zamknij',
    },
  },
};
