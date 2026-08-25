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

const webStyles = `
body {
  --expo-router-tabs-background-color: hsl(var(--muted));

  background-color: #fff;
  max-width: 650px;
  margin-inline: auto !important;
}

@media (prefers-color-scheme: dark) {
  body {
    background-color: #000;
  }
}`;

