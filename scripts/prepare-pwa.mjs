import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const root = 'dist';
const lan = process.argv.includes('--lan');
async function list(directory) {
  const entries = await readdir(join(root, directory), { withFileTypes: true });
  const groups = await Promise.all(entries.map((entry) => {
    const path = [directory, entry.name].filter(Boolean).join('/');
    return entry.isDirectory() ? list(path) : [path];
  }));
  return groups.flat();
}

const manifest = {
  id: './', name: 'LoadForecast — прогноз нагрузки на сервер', short_name: 'LoadForecast', lang: 'ru',
  start_url: lan ? './load_patterns/feed' : './#/load_patterns/feed', scope: './', display: 'standalone',
  background_color: '#ffffff', theme_color: '#202124',
  icons: [
    { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
  ],
};
await writeFile(join(root, 'manifest.webmanifest'), JSON.stringify(manifest, null, 2));
const index = join(root, 'index.html');
const html = await readFile(index, 'utf8');
await writeFile(index, html.replace('</head>', '<link rel="manifest" href="./manifest.webmanifest"><meta name="theme-color" content="#202124"><link rel="apple-touch-icon" href="./icons/icon-192.png"></head>'));
const files = (await list('')).filter((path) => path !== 'sw.js').sort();
const digest = createHash('sha256');
for (const path of files) digest.update(path).update(await readFile(join(root, path)));
const version = digest.digest('hex').slice(0, 12);
await writeFile(join(root, 'sw.js'), `const scope = self.registration.scope;
const prefix = 'loadforecast:' + scope + ':';
const cacheName = prefix + ${JSON.stringify(version)};
const urls = ${JSON.stringify(files)}.map(path => new URL(path, scope).href);
const files = new Set(urls);
const entry = new URL('index.html', scope).href;
const lan = ${JSON.stringify(lan)};
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(urls)));
  self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith(prefix) && key !== cacheName)
    .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || !req.url.startsWith(scope)) return;
  const url = new URL(req.url);
  url.hash = '';
  const route = url.pathname.slice(new URL(scope).pathname.length);
  const spaRoute = lan && (route === 'login' || route === 'load_patterns' || route.startsWith('load_patterns/'));
  if (req.mode === 'navigate' && (url.href === scope || url.href === entry || spaRoute)) {
    event.respondWith(fetch(req).catch(() => caches.open(cacheName).then(cache => cache.match(entry))));
    return;
  }
  if (!files.has(req.url) || req.headers.has('Range')) return;
  event.respondWith(caches.open(cacheName).then(cache => cache.match(req)).then(saved => saved || fetch(req)));
});
`);
