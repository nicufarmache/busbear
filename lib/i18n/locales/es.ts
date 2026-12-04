import { TranslationSchema } from '../types';

export const es: TranslationSchema = {
  common: {
    tabs: {
      home: 'Inicio',
      favorites: 'Favoritos',
      settings: 'Ajustes',
      search: 'Buscar',
    },
  },
  findClosest: {
    title: 'Buscando parada más cercana',
    steps: {
      gettingLocation: 'Obteniendo ubicación',
      findingStop: 'Buscando parada',
      gettingDepartures: 'Cargando salidas',
      done: 'Listo',
    },
    errors: {
      locationTitle: 'Error al obtener la ubicación',
      locationMessage: 'Por favor, asegúrate de haber activado los servicios de ubicación',
      stopsTitle: 'Error al cargar las paradas',
      departuresTitle: 'Error al cargar las salidas',
      tryAgainLater: 'Por favor, inténtalo más tarde',
      details: 'Detalles: {{details}}',
    },
    actions: {
      retry: 'Reintentar',
    },
  },
  stop: {
    actions: {
      goBack: 'Volver',
      findNearest: 'Buscar parada más cercana',
      toggleFavorite: 'Añadir/eliminar de favoritos',
    },
    arrival: {
      arrivingAt: 'Llegada {{time}}',
      clear: 'Mostrar salidas en directo',
    },
    errors: {
      title: 'Error al cargar las salidas',
      tryAgainLater: 'Por favor, inténtalo más tarde',
      details: 'Detalles: {{details}}',
    },
  },
  trip: {
    actions: {
      goBack: 'Atrás',
      findNearest: 'Buscar parada más cercana',
    },
    connections: {
      allAt: 'Todas las salidas a las {{time}}',
      loading: 'Cargando conexiones...',
      none: 'No se encontraron conexiones',
    },
    errors: {
      title: 'Error al cargar el viaje',
      tryAgainLater: 'Por favor, inténtalo más tarde',
      details: 'Detalles: {{details}}',
    },
  },
  search: {
    title: 'Buscar',
    placeholder: 'Buscar una parada o lugar...',
    results: 'Resultados: {{icon}}',
    nearbyStops: 'Paradas cercanas:',
    loadingResults: 'Cargando resultados ...',
    loadingNearby: 'Cargando paradas cercanas...',
    errors: {
      locationTitle: 'Error al obtener la ubicación',
      locationMessage: 'Por favor, asegúrate de haber activado los servicios de ubicación',
      stopsTitle: 'Error al cargar paradas cercanas',
      departuresTitle: 'Error al cargar las salidas',
      tryAgainLater: 'Por favor, inténtalo más tarde',
      details: 'Detalles: {{details}}',
    },
  },
  favorites: {
    title: 'Favoritos',
    addFavorites: 'Añadir favoritos',
    addMoreFavorites: 'Añadir más favoritos',
    addTitle: 'Añadir a Favoritos',
    addPlaceholder: 'Buscar estaciones para añadir...',
    addHint: 'Toca una estación para añadirla o eliminarla de favoritos',
  },
  filter: {
    more: '...más',
    showLess: 'menos',
    reset: 'restablecer',
  },
  time: {
    now: 'Ahora',
    track: 'vía',
  },
  settings: {
    title: 'Ajustes',
    theme: {
      title: 'Tema de color',
      light: 'Claro',
      dark: 'Oscuro',
      system: 'Sistema',
    },
    language: {
      title: 'Idioma',
      system: 'Predeterminado del sistema',
    },
    about: {
      version: 'Versión de la app: {{version}}',
      build: 'Compilación: {{build}}',
    },
    updates: {
      check: 'Buscar actualizaciones',
      title: 'Actualizaciones',
      noUpdates: 'No hay actualizaciones disponibles',
      error: 'Error al buscar actualizaciones: {{error}}',
      close: 'Cerrar',
    },
  },
};
