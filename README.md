# 🐻 BusBear (`busbear.app`)

> Fast, beautiful, real-time public transit departures for Berlin (U-Bahn, S-Bahn, Tram, Bus, and Regional rail).

Live web app: **[busbear.app](https://busbear.app)** · Android: **[Google Play Store](https://play.google.com/store/apps/details?id=com.nicufrm.BerlinTransitBoard)**

---

## ✨ Features

- ⚡ **Instant Departures** — Live departure times, delays, track numbers, and line filters for any Berlin station.
- 📍 **Smart Proximity** — One-tap closest stop discovery using device location.
- ⭐ **Favorites & Offline State** — Save frequent stops with seamless migration and fast local caching.
- 🎨 **Modern Design & Theming** — Clean transit-board aesthetics with full Light, Dark, and System theme support.
- 🌍 **Multilingual** — Localized in English, German, Spanish, French, Italian, Polish, Romanian, and Turkish.
- 📲 **Cross-Platform** — Built for Android, iOS, and PWA (installable directly to mobile & desktop home screens).

---

## 🛠️ Tech Stack

- **Framework**: [Expo](https://expo.dev) (SDK 57) + [Expo Router](https://docs.expo.dev/router/introduction/) (File-based navigation)
- **UI & Styling**: React Native, [NativeWind](https://www.nativewind.dev/) (Tailwind CSS), [Reanimated](https://docs.swmansion.com/react-native-reanimated/)
- **Data Fetching**: [TanStack Query v5](https://tanstack.com/query/latest) + VBB Realtime Transit API
- **Storage & State**: AsyncStorage + React Context

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Locally
```bash
npx expo start
```
- Press `a` for Android emulator
- Press `i` for iOS simulator
- Press `w` for Web preview

---

## 📦 Build & Deployment

| Command | Description |
| :--- | :--- |
| `npm run build-web` | Builds optimized static web output & applies routing fixes (`web-build/`) |
| `npm run build-android` | Builds production Android bundle via EAS Build |
| `npm run update-android` | Deploys OTA JavaScript updates to the production channel |

---

## 📄 License & Privacy

- Privacy Policy: [busbear.app/privacy.html](https://busbear.app/privacy.html)
- Contact: `apps@nicu.ro`