import { ScrollViewStyleReset } from 'expo-router/html';
import { type PropsWithChildren } from 'react';

/**
 * This file is web-only and used to configure the root HTML for every web page during static rendering.
 * The contents of this function only run in Node.js environments and do not have access to the DOM or browser APIs.
 */
export default function Root({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no, viewport-fit=cover" />
        <title>busbear.app – Berlin Transit & Departures</title>
        <meta name="description" content="Live transit departures and real-time boards for Berlin U-Bahn, S-Bahn, Tram, and Bus." />

        {/* OpenGraph & Social Cards */}
        <meta property="og:title" content="busbear.app – Berlin Transit & Departures" />
        <meta property="og:description" content="Live transit departures and real-time boards for Berlin U-Bahn, S-Bahn, Tram, and Bus." />
        <meta property="og:site_name" content="BusBear" />
        <meta property="og:url" content="https://busbear.app" />
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: colorSchemeInitScript }} />
        <link rel="icon" type="image/png" href="/favicon-light.png" media="(prefers-color-scheme: light)" />
        <link rel="icon" type="image/png" href="/favicon-dark.png" media="(prefers-color-scheme: dark)" />
        <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#000000" media="(prefers-color-scheme: dark)" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />

        {/* Link the PWA manifest file. */}
        <link rel="manifest" href="/manifest.json" />

        {/* Inline script to safely migrate localStorage if accessed via legacy btb.nicu.ro origin */}
        <script dangerouslySetInnerHTML={{ __html: legacyMigrationScript }} />

        {/*
          Disable body scrolling on web. This makes ScrollView components work closer to how they do on native.
          However, body scrolling is often nice to have for mobile web. If you want to enable it, remove this line.
        */}
        <ScrollViewStyleReset />

        {/* Using raw CSS styles as an escape-hatch to ensure the background color never flickers in dark-mode. */}
        <style dangerouslySetInnerHTML={{ __html: webStyles }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

const legacyMigrationScript = `
(function() {
  if (typeof window !== 'undefined' && window.location.hostname === 'btb.nicu.ro') {
    try {
      if (window.location.pathname.indexOf('privacy') !== -1) {
        window.location.replace('https://busbear.app/privacy.html' + window.location.search);
        return;
      }

      var payload = {};
      var favs = localStorage.getItem('favorites');
      var theme = localStorage.getItem('theme');
      if (favs) {
        try { payload.favorites = JSON.parse(favs); } catch (e) { payload.favorites = []; }
      }
      if (theme) { payload.theme = theme; }

      var target = 'https://busbear.app' + window.location.pathname + window.location.search;
      var hasData = (payload.favorites && payload.favorites.length > 0) || payload.theme;
      if (hasData) {
        target += '#migration=' + encodeURIComponent(JSON.stringify(payload));
      } else {
        target += '#migrated=true';
      }
      window.location.replace(target);
    } catch (e) {
      window.location.replace('https://busbear.app');
    }
  }
})();
`;

const colorSchemeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var meta = document.querySelector('meta[name="color-scheme"]');
    if (stored === 'light' || stored === 'dark') {
      if (meta) meta.setAttribute('content', stored);
      document.documentElement.classList.toggle('dark', stored === 'dark');
    } else {
      if (meta) meta.setAttribute('content', 'light dark');
      var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      document.documentElement.classList.toggle('dark', prefersDark);
    }
  } catch (e) {}
})();
`;

const webStyles = `
:root {
  color-scheme: light dark;
}
:root:has(> head > meta[name="color-scheme"][content="dark"]) {
  color-scheme: dark;
}
:root:has(> head > meta[name="color-scheme"][content="light"]) {
  color-scheme: light;
}

body {
  --expo-router-tabs-background-color: hsl(var(--muted));

  background-color: hsl(var(--background, 0 0% 100%));
  max-width: 650px;
  margin-inline: auto !important;
}

html.dark body {
  background-color: hsl(var(--background, 240 10% 3.9%));
}`;

