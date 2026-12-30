/* آفلاین‌سازی: فایل‌های برنامه + همه‌ی فونت‌های fonts/fonts.json کش می‌شوند. اول شبکه، بعد کش. */
const C = 'pfk-4ef04ab358'; // ⬅️ این خط توسط گیت‌هاب به صورت خودکار تغییر می‌کند. دست نزنید!
const FILES = [
  "./",
  "index.html",
  "scripts.html",
  "keyboard.html",
  "templates.html",
  "samples.html",
  "about.html",
  "privacy-policy.html",
  "delete-account.html",
  "manifest.json",
  "css/style.css",
  "css/site.css",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "fonts/fonts.json",
  "samples/sample-text.png",
  "samples/sample-on-image.png",
  "js/custom-keyboard-view.js",
  "js/export-utils.js",
  "js/font-manager.js",
  "js/font-name-reader.js",
  "js/font-unicode-reader.js",
  "js/image-text-editor.js",
  "js/main.js",
  "learn.html",
  "js/translit.js",
  "js/learn.js",
  "js/sync.js",
  "js/saved-files.js",
  "js/site.js",
  "js/theme-manager.js",
  "js/unicode-scripts.js",
  "account.html",
  "js/utils.js"
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(C).then(async c => {
      await c.addAll(FILES);
      try {
        const a = await (await fetch('fonts/fonts.json')).json();
        await c.addAll(a.map(f => 'fonts/' + encodeURIComponent(f)));
      } catch (x) {}
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(k => 
      Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.status === 200) { const cp = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(e.request, cp))); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(m =>
      m || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error())))
  );
});
