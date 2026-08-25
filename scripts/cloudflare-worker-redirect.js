/**
 * Cloudflare Worker for btb.nicu.ro Migration
 *
 * This Worker intercepts traffic to btb.nicu.ro and responds with the
 * friendly migration page, giving users time to read the notice and tap
 * the button to transfer their favorites/settings to busbear.app via URL hash (#migration=...).
 *
 * Direct API/asset requests or privacy requests receive an immediate 301.
 */

const MIGRATION_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <script>
    if (window.location.pathname.indexOf('privacy') !== -1) {
      window.location.replace('https://busbear.app/privacy.html' + window.location.search);
    }
  </script>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Moving to BusBear (busbear.app)</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      background: #FFAD47;
      color: #1e293b;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .card {
      background: #ffffff;
      border-radius: 28px;
      padding: 40px 28px;
      max-width: 440px;
      width: 100%;
      text-align: center;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
      animation: fadeIn 0.4s ease-out;
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(12px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .logo-wrapper {
      width: 96px;
      height: 96px;
      margin: 0 auto 20px auto;
      border-radius: 24px;
      overflow: hidden;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
    }
    .app-logo {
      width: 100%;
      height: 100%;
      display: block;
      object-fit: cover;
    }
    h1 { font-size: 26px; font-weight: 800; color: #0f172a; margin-bottom: 8px; }
    .badge {
      display: inline-block;
      background: #FEF3C7;
      color: #92400E;
      font-size: 13px;
      font-weight: 700;
      padding: 4px 14px;
      border-radius: 9999px;
      margin-bottom: 18px;
    }
    p { font-size: 15px; line-height: 1.6; color: #475569; margin-bottom: 24px; }
    .info-box {
      background: #F8FAFC;
      border: 1px solid #E2E8F0;
      border-radius: 16px;
      padding: 14px 16px;
      margin-bottom: 24px;
      font-size: 13px;
      color: #64748B;
      text-align: left;
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .redirect-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      background: #F59E0B;
      color: #ffffff;
      font-weight: 700;
      font-size: 17px;
      padding: 16px 20px;
      border-radius: 18px;
      text-decoration: none;
      border: none;
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(245, 158, 11, 0.35);
      transition: all 0.2s ease;
    }
    .redirect-btn:hover {
      background: #D97706;
      transform: translateY(-1px);
      box-shadow: 0 6px 16px rgba(245, 158, 11, 0.45);
    }
    .redirect-btn:active {
      transform: translateY(1px);
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="logo-wrapper">
      <img src="https://busbear.app/pwa-assets/icon.png" alt="BusBear Logo" class="app-logo" />
    </div>
    <div class="badge">We have a new name!</div>
    <h1>Berlin Transit Board is now BusBear</h1>
    <p>
      We've moved to our new home at <strong>busbear.app</strong> with a fresh look. When you're ready, tap below and we'll automatically carry over all your saved favorites and settings!
    </p>

    <div class="info-box">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
      <span>Your saved stops and preferences will transfer smoothly.</span>
    </div>

    <button id="redirect-btn" class="redirect-btn" onclick="startMigration()">
      Take Me to BusBear
    </button>
  </div>

  <script>
    function getTargetUrl() {
      var payload = {};
      try {
        var favorites = localStorage.getItem('favorites');
        var theme = localStorage.getItem('theme');

        if (favorites) {
          try { payload.favorites = JSON.parse(favorites); } catch (e) { payload.favorites = []; }
        }
        if (theme) { payload.theme = theme; }
      } catch (e) {}

      var path = window.location.pathname || '/';
      var targetUrl = 'https://busbear.app' + path;

      var hasData = (payload.favorites && payload.favorites.length > 0) || payload.theme;
      if (hasData) {
        targetUrl += '#migration=' + encodeURIComponent(JSON.stringify(payload));
      } else {
        targetUrl += '#migrated=true';
      }

      return targetUrl;
    }

    function startMigration() {
      var btn = document.getElementById('redirect-btn');
      if (btn) {
        btn.innerText = 'Moving to BusBear...';
        btn.style.opacity = '0.8';
        btn.disabled = true;
      }
      var targetUrl = getTargetUrl();
      window.location.replace(targetUrl);
    }
  </script>
</body>
</html>`;

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const acceptHeader = request.headers.get('Accept') || '';

    // If request is for privacy policy, perform instant 301 redirect without showing any screen
    if (url.pathname.includes('privacy') || url.pathname === '/privacy.html') {
      return Response.redirect(`https://busbear.app/privacy.html${url.search}`, 301);
    }

    // If request is for HTML page navigation (browser / PWA launch), serve the migration page
    if (acceptHeader.includes('text/html') || url.pathname === '/' || url.pathname.endsWith('.html')) {
      return new Response(MIGRATION_HTML, {
        headers: {
          'Content-Type': 'text/html;charset=UTF-8',
          'Cache-Control': 'public, max-age=3600',
        },
      });
    }

    // Otherwise, perform direct 301 redirect for raw files / assets / APIs
    const target = `https://busbear.app${url.pathname}${url.search}`;
    return Response.redirect(target, 301);
  },
};
