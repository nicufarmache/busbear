import { TranslationSchema } from '../types';

export const tr: TranslationSchema = {
  common: {
    tabs: {
      home: 'Ana Sayfa',
      favorites: 'Favoriler',
      settings: 'Ayarlar',
      search: 'Ara',
    },
  },
  findClosest: {
    title: 'En yakın durak aranıyor',
    steps: {
      gettingLocation: 'Konum alınıyor',
      findingStop: 'Durak aranıyor',
      gettingDepartures: 'Kalkışlar yükleniyor',
      done: 'Tamamlandı',
    },
    errors: {
      locationTitle: 'Konum alınamadı',
      locationMessage: 'Lütfen konum servislerinin etkinleştirildiğinden emin olun',
      stopsTitle: 'Duraklar yüklenirken hata oluştu',
      departuresTitle: 'Kalkış saatleri yüklenirken hata oluştu',
      tryAgainLater: 'Lütfen daha sonra tekrar deneyin',
      details: 'Ayrıntılar: {{details}}',
    },
    actions: {
      retry: 'Tekrar dene',
    },
  },
  stop: {
    actions: {
      goBack: 'Geri',
      findNearest: 'En yakın durağı bul',
      toggleFavorite: 'Favorilere ekle/çıkar',
    },
    arrival: {
      arrivingAt: 'Varış {{time}}',
      clear: 'Canlı kalkışları göster',
    },
    errors: {
      title: 'Kalkış saatleri yüklenirken hata oluştu',
      tryAgainLater: 'Lütfen daha sonra tekrar deneyin',
      details: 'Ayrıntılar: {{details}}',
    },
  },
  trip: {
    actions: {
      goBack: 'Geri',
      findNearest: 'En yakın durağı bul',
    },
    connections: {
      allAt: '{{time}} itibarıyla tüm kalkışlar',
      loading: 'Aktarmalar yükleniyor...',
      none: 'Aktarma bulunamadı',
    },
    errors: {
      title: 'Sefer bilgisi yüklenirken hata oluştu',
      tryAgainLater: 'Lütfen daha sonra tekrar deneyin',
      details: 'Ayrıntılar: {{details}}',
    },
  },
  search: {
    title: 'Ara',
    placeholder: 'Durak veya konum arayın...',
    results: 'Sonuçlar: {{icon}}',
    nearbyStops: 'Yakındaki duraklar:',
    loadingResults: 'Sonuçlar yükleniyor ...',
    loadingNearby: 'Yakındaki duraklar yükleniyor...',
    errors: {
      locationTitle: 'Konum alınamadı',
      locationMessage: 'Lütfen konum servislerinin etkinleştirildiğinden emin olun',
      stopsTitle: 'Yakındaki duraklar yüklenirken hata oluştu',
      departuresTitle: 'Kalkış saatleri yüklenirken hata oluştu',
      tryAgainLater: 'Lütfen daha sonra tekrar deneyin',
      details: 'Ayrıntılar: {{details}}',
    },
  },
  favorites: {
    title: 'Favoriler',
    addFavorites: 'Favori ekle',
    addMoreFavorites: 'Daha fazla favori ekle',
    addTitle: 'Favorilere Ekle',
    addPlaceholder: 'Eklemek için istasyon ara...',
    addHint: 'Favorilere eklemek veya kaldırmak için bir istasyona dokunun',
  },
  filter: {
    more: '...daha fazla',
    showLess: 'daha az',
    reset: 'sıfırla',
  },
  time: {
    now: 'Şimdi',
    track: 'peron',
  },
  settings: {
    title: 'Ayarlar',
    theme: {
      title: 'Renk teması',
      light: 'Açık',
      dark: 'Koyu',
      system: 'Sistem',
    },
    language: {
      title: 'Dil',
      system: 'Sistem Varsayılanı',
    },
    about: {
      version: 'Uygulama Sürümü: {{version}}',
      build: 'Yapı: {{build}}',
    },
    updates: {
      check: 'Güncellemeleri kontrol et',
      title: 'Güncellemeler',
      noUpdates: 'Kullanılabilir güncelleme yok',
      error: 'Güncelleme kontrol edilirken hata oluştu: {{error}}',
      close: 'Kapat',
    },
  },
};
