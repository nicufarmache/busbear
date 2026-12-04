import { TranslationSchema } from '../types';

export const fr: TranslationSchema = {
  common: {
    tabs: {
      home: 'Accueil',
      favorites: 'Favoris',
      settings: 'Paramètres',
      search: 'Recherche',
    },
  },
  findClosest: {
    title: 'Recherche de l’arrêt le plus proche',
    steps: {
      gettingLocation: 'Localisation',
      findingStop: 'Recherche de l’arrêt',
      gettingDepartures: 'Chargement des départs',
      done: 'Terminé',
    },
    errors: {
      locationTitle: 'Erreur de géolocalisation',
      locationMessage: 'Veuillez vous assurer que les services de localisation sont activés',
      stopsTitle: 'Erreur lors du chargement des arrêts',
      departuresTitle: 'Erreur lors du chargement des départs',
      tryAgainLater: 'Veuillez réessayer plus tard',
      details: 'Détails : {{details}}',
    },
    actions: {
      retry: 'Réessayer',
    },
  },
  stop: {
    actions: {
      goBack: 'Retour',
      findNearest: 'Trouver l’arrêt le plus proche',
      toggleFavorite: 'Ajouter/retirer des favoris',
    },
    arrival: {
      arrivingAt: 'Arrivée à {{time}}',
      clear: 'Afficher les départs en direct',
    },
    errors: {
      title: 'Erreur lors du chargement des départs',
      tryAgainLater: 'Veuillez réessayer plus tard',
      details: 'Détails : {{details}}',
    },
  },
  trip: {
    actions: {
      goBack: 'Retour',
      findNearest: 'Trouver l’arrêt le plus proche',
    },
    connections: {
      allAt: 'Tous les départs à {{time}}',
      loading: 'Chargement des correspondances...',
      none: 'Aucune correspondance trouvée',
    },
    errors: {
      title: 'Erreur lors du chargement du trajet',
      tryAgainLater: 'Veuillez réessayer plus tard',
      details: 'Détails : {{details}}',
    },
  },
  search: {
    title: 'Recherche',
    placeholder: 'Rechercher un arrêt ou un lieu...',
    results: 'Résultats : {{icon}}',
    nearbyStops: 'Arrêts à proximité :',
    loadingResults: 'Chargement des résultats ...',
    loadingNearby: 'Chargement des arrêts à proximité...',
    errors: {
      locationTitle: 'Erreur de géolocalisation',
      locationMessage: 'Veuillez vous assurer que les services de localisation sont activés',
      stopsTitle: 'Erreur lors du chargement des arrêts proches',
      departuresTitle: 'Erreur lors du chargement des départs',
      tryAgainLater: 'Veuillez réessayer plus tard',
      details: 'Détails : {{details}}',
    },
  },
  favorites: {
    title: 'Favoris',
    addFavorites: 'Ajouter des favoris',
    addMoreFavorites: 'Ajouter d\'autres favoris',
    addTitle: 'Ajouter aux favoris',
    addPlaceholder: 'Rechercher des stations à ajouter...',
    addHint: 'Appuyez sur une station pour l\'ajouter ou la retirer des favoris',
  },
  filter: {
    more: '...plus',
    showLess: 'moins',
    reset: 'réinitialiser',
  },
  time: {
    now: 'Maintenant',
    track: 'voie',
  },
  settings: {
    title: 'Paramètres',
    theme: {
      title: 'Thème de couleur',
      light: 'Clair',
      dark: 'Sombre',
      system: 'Système',
    },
    language: {
      title: 'Langue',
      system: 'Par défaut du système',
    },
    about: {
      version: 'Version de l’application : {{version}}',
      build: 'Build : {{build}}',
    },
    updates: {
      check: 'Vérifier les mises à jour',
      title: 'Mises à jour',
      noUpdates: 'Aucune mise à jour disponible',
      error: 'Erreur lors de la vérification de la mise à jour : {{error}}',
      close: 'Fermer',
    },
  },
};
