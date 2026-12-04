# 🐻 BusBear (`busbear.app`)

[![CI](https://github.com/nicufarmache/busbear/actions/workflows/ci.yml/badge.svg)](https://github.com/nicufarmache/busbear/actions/workflows/ci.yml) [![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](LICENSE)

> Fast, real-time public transit departure board for Berlin (U-Bahn, S-Bahn, Tram, Bus, Ferry, and Regional rail).

Live web app: **[busbear.app](https://busbear.app)** · Android: **[Google Play Store](https://play.google.com/store/apps/details?id=com.nicufrm.BerlinTransitBoard)**

<p align="center">
  <img src="store-assets/screenshots/1_departures_alexanderplatz_light.png" alt="Alexanderplatz departures (Light)" width="200" />
  <img src="store-assets/screenshots/1_departures_alexanderplatz_dark.png" alt="Alexanderplatz departures (Dark)" width="200" />
  <img src="store-assets/screenshots/3_departures_ostkreuz_dark.png" alt="Ostkreuz departures with line filters" width="200" />
  <img src="store-assets/screenshots/4_trip_ostkreuz_light.png" alt="Live trip timeline view" width="200" />
</p>

---

## ✨ Features

- ⚡ **Instant Departures** — Live departure times, delays, platform/track numbers, cancellations, and line filters for any Berlin station.
- 📍 **Smart Proximity** — One-tap closest stop discovery using device geolocation with fast-start bootstrapping.
- 🚆 **Live Trip Timelines** — Inspect upcoming stops, arrival times, and progress along any active trip.
- ⭐ **Favorites & Offline Resilience** — Save frequent stops locally with persistent AsyncStorage caching and seamless domain migration.
- 🎨 **Modern Theming** — Clean transit-board aesthetics with full Light, Dark, and System theme support.
- 🌍 **Multilingual** — Localized in 8 languages: English, German, Spanish, French, Italian, Polish, Romanian, and Turkish.
- 📲 **Cross-Platform** — Single codebase shipping to Android (Google Play), iOS, and Web PWA.

---

## 🏗️ Architecture & Engineering Highlights

- **Cross-platform routing:** File-based navigation with **Expo Router** across Android, iOS, and static Web/PWA output.
- **Data layer & caching:** **TanStack Query v5** handles background polling, retry backoff, stale-while-revalidate caching, and optimistic fast-start hydration from geolocation.
- **Styling & motion:** **NativeWind** (Tailwind CSS for React Native) paired with **React Native Reanimated** and edge-to-edge layout handling.
- **Release pipeline:** Automated **EAS Build** profiles (`development`, `preview`, `production`) and **EAS Update** over-the-air JavaScript deployments.

---

## 🛠️ Tech Stack

- **Framework:** [Expo](https://expo.dev) (SDK 57) · [React Native](https://reactnative.dev/) · [Expo Router](https://docs.expo.dev/router/introduction/) · TypeScript
- **UI & Styling:** [NativeWind](https://www.nativewind.dev/) (Tailwind CSS) · [Reanimated](https://docs.swmansion.com/react-native-reanimated/)
- **Data & State:** [TanStack Query v5](https://tanstack.com/query/latest) · AsyncStorage · React Context · VBB / HAFAS Realtime Transit API

---

## 🚀 Quick Start

### 1. Clone & Install
```bash
git clone https://github.com/nicufarmache/busbear.git
cd busbear
npm install
```

### 2. Configure Environment (Optional)
```bash
cp .env.example .env.local
```
By default, `EXPO_PUBLIC_API_URL` falls back to the public VBB endpoint (`https://v6.vbb.transport.rest/`). Override it in `.env.local` if you run your own VBB/HAFAS or fast-start backend.

### 3. Run Locally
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
| `npm run build-android-preview` | Builds an internal preview APK via EAS Build |
| `npm run build-android` | Builds production Android bundle via EAS Build |
| `npm run update-android` | Deploys OTA JavaScript updates to the production channel |
| `npm run lint` | Runs Expo ESLint checks |

---

## 📄 License & Privacy

- **License:** [ISC](LICENSE) © Nicolae Farmache
- **Privacy Policy:** [busbear.app/privacy.html](https://busbear.app/privacy.html)
- **Contact:** `apps@nicu.ro`
