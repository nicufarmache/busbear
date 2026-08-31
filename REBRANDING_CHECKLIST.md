# 🐻 busbear.app Rebranding & Migration Checklist

Use this checklist to track the migration from **Berlin Transit Board** to **busbear.app**.

---

## Phase 1: Domain, DNS & Backend Setup (Pre-Launch)

- [x] **1.1 Domain Setup**
  - [x] Purchase / connect `busbear.app` domain.
  - [x] Configure DNS records (pointing to Cloudflare Pages / Vercel / hosting server).
  - [x] Verify SSL/TLS certificate is active for `https://busbear.app`.
- [ ] **1.2 URL Redirects**
  - [ ] Set up 301 Permanent Redirect: `btb.nicu.ro/*` $\rightarrow$ `https://busbear.app/*`.
  - [ ] Test redirect on root URL and `/privacy.html`.
- [ ] **1.3 Backend API & CORS Whitelisting**
  - [ ] Add `https://busbear.app` to allowed CORS origins on backend servers (`v6-vbb.nicu.ro`, `berlin-transit-api.nicu.ro`).
  - [ ] Keep `https://btb.nicu.ro` in CORS whitelist during the transition period.

---

## Phase 2: Codebase & Config Updates

- [x] **2.1 `app.json` Updates**
  - [x] Update `"name"` to `"BusBear"` (or `"busbear.app"`).
  - [x] Update `"slug"` to `"busbear"`.
  - [x] Update `"scheme"` to `"busbear"`.
  - [x] ⚠️ **Verify `android.package` is UNCHANGED** (`"com.nicufrm.BerlinTransitBoard"`).
  - [x] ⚠️ **Verify `ios.bundleIdentifier` is UNCHANGED** (`"com.nicufrm.BerlinTransitBoard"`).
  - [x] Update brand colors (`backgroundColor`) for splash / adaptive icon if changed.
- [x] **2.2 `package.json`**
  - [x] Update package name to `"busbear-app"`.
- [x] **2.3 PWA Manifest (`public/manifest.json`)**
  - [x] Update `"name"` to `"busbear.app"`.
  - [x] Update `"short_name"` to `"BusBear"` (keep $\le 12$ characters).
  - [x] Update `"description"` with new copy.
  - [x] Update theme / background colors if brand palette changed.
- [x] **2.4 Web Head & SEO (`app/+html.tsx`)**
  - [x] Add `<title>busbear.app – Berlin Transit & Departures</title>`.
  - [x] Add OpenGraph / Twitter meta tags (`og:title`, `og:site_name`, `og:url`, `og:image`).
- [x] **2.5 Privacy Policy**
  - [x] Update redirect URL in `app/privacy/index.tsx` to `https://busbear.app/privacy.html`.
  - [x] Update text, app name, and contact details in `public/privacy.html`.

---

## Phase 3: Brand Assets & Visual Identity

- [x] **3.1 Mobile App Icons**
  - [x] Update `assets/images/icon.png` (1024×1024).
  - [x] Update `assets/images/adaptive-icon.png` (Android adaptive foreground).
  - [x] Update `assets/images/transparent/icon.png` and `adaptive-icon.png`.
  - [x] Added vector sources `assets/images/busbear.svg` and `assets/images/icon.svg`.
- [x] **3.2 Splash Screen**
  - [x] Update `assets/images/splash.png` (Light mode splash).
  - [x] Update `assets/images/splash-bg.png` / `splash-icon.png` (Dark mode splash).
- [x] **3.3 Web & PWA Assets**
  - [x] Update `assets/images/favicon.png`.
  - [x] Update `public/pwa-assets/icon.png` (1024×1024 any + maskable).
  - [x] Update `public/pwa-assets/screenshot-narrow.png` and `screenshot-wide.png`.

---

## Phase 4: Google Play Console (Store Presence)

> **Important**: Do not attempt to change the package name in Google Play. Only update the listing metadata.

- [ ] **4.1 Main Store Listing**
  - [ ] Update **App name**: e.g., `BusBear – Berlin Transit` (max 30 chars).
  - [ ] Update **Short description** (max 80 chars) & **Full description** with keyword-rich transit terms.
  - [ ] Upload new **App icon** (512×512 PNG, 32-bit color).
  - [ ] Upload new **Feature graphic** (1024×500 PNG/JPEG).
  - [ ] Upload updated phone / tablet screenshots.
- [ ] **4.2 App Content & Policies**
  - [ ] Update **Privacy Policy URL** to `https://busbear.app/privacy.html`.

---

## Phase 5: Build, Test & Deployment

- [ ] **5.1 Web / PWA Build**
  - [ ] Run `npm run build-web` (`expo export --platform web` + `fix-cf.sh`).
  - [ ] Deploy to hosting (Cloudflare Pages / Vercel / server).
  - [ ] Test web app at `https://busbear.app`.
- [ ] **5.2 Android Preview Build**
  - [ ] Run `npm run build-android-preview` (`eas build -p android --profile preview`).
  - [ ] Install preview APK on test device to verify app name, icon, splash, and favorites persistence.
- [ ] **5.3 Production Android Release**
  - [ ] Increment version in `app.json` / `package.json`.
  - [ ] Run `npm run build-android` (`eas build --platform android`).
  - [ ] Submit to Google Play using `npm run submit-android` (or manual upload via Play Console).
- [ ] **5.4 OTA Updates (Optional)**
  - [ ] Run `npm run update-android` if publishing JS updates via EAS Update.

---

## Phase 6: Post-Launch & Verification

- [ ] **6.1 PWA Validation**
  - [ ] Test PWA installation on Chrome (Desktop/Android) and Safari (iOS).
  - [ ] Verify manifest detection using Chrome DevTools $\rightarrow$ Application $\rightarrow$ Manifest.
  - [ ] Verify `btb.nicu.ro` 301 redirect correctly resolves to `busbear.app`.
- [ ] **6.2 Production App Update Verification**
  - [ ] Once Google Play approves update, update an existing installed test device.
  - [ ] Verify existing saved favorites / settings are retained.
  - [ ] Verify new name "BusBear" and icon appear on home screen and app drawer.
- [ ] **6.3 Git & Repository (Optional cleanup)**
  - [ ] Update repository remote / project name on GitLab if desired.
  - [ ] Update `README.md`.
