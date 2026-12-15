// Mude a versão a cada publicação para manter os arquivos da partida sincronizados.
const PREFIX = 'boom-arena-' + self.registration.scope + '-';
const CACHE = PREFIX + 'v1';
const FILES = [
  'index.html', 'style.css', 'manifest.webmanifest',
  'assets/icons/icon-32.png', 'assets/icons/icon-180.png', 'assets/icons/icon-192.png',
  'assets/icons/icon-512.png', 'assets/icons/icon-maskable-512.png',
  'assets/ui/boom-arena.svg', 'assets/ui/stadium.webp', 'assets/ui/stands.webp',
  'assets/fonts/barlow-latin-700-normal.woff2',
  'assets/fonts/barlow-condensed-latin-800-italic.woff2',
  'assets/models/player.glb', 'assets/models/enemy_botafogo.glb',
  'assets/models/enemy_flamengo.glb', 'assets/models/enemy_fluminense.glb',
  'vendor/three/three.module.min.js', 'vendor/three/geometries/RoundedBoxGeometry.js',
  'vendor/three/loaders/GLTFLoader.js', 'vendor/three/utils/SkeletonUtils.js',
  'vendor/three/utils/BufferGeometryUtils.js',
  'src/audio.js', 'src/bombs.js', 'src/boss.js', 'src/config.js', 'src/enemies.js',
  'src/flame.js', 'src/game.js', 'src/hazards.js', 'src/input.js', 'src/map.js',
  'src/model.js', 'src/mover.js', 'src/music.js', 'src/particles.js', 'src/player.js',
  'src/powerups.js', 'src/stadium.js', 'src/ui.js',
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES.map(file => new Request(file, { cache: 'reload' })));
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const old = (await caches.keys()).filter(key => key.startsWith(PREFIX) && key !== CACHE);
    await Promise.all(old.map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const { request } = event;
  const scope = self.registration.scope;
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return;
  const url = new URL(request.url);
  const key = url.pathname === new URL(scope).pathname ? scope + 'index.html' : request;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    return await cache.match(key) || fetch(request);
  })());
});
