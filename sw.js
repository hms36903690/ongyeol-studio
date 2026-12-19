// 온결디자인PRO 전용 서비스워커 (범위: 이 앱 폴더만)
// - 바탕화면 설치(앱 설치)와 오프라인 실행을 위해 앱 파일을 기기에 저장해 둡니다.
// - 캐시 이름은 'ongyeol-studio-'로 시작하며, 이 이름의 옛 버전만 정리합니다. (다른 앱의 캐시는 건드리지 않음)
// - 화면은 항상 최신 버전을 먼저 받아오고, 인터넷이 없으면 저장된 것을 씁니다.
// 새 버전을 올릴 때는 아래 버전 숫자를 올려 주세요.
const CACHE = 'ongyeol-studio-v53';
const FILES = ['./', './index.html', './qrcode.js', './manifest.json', './icon.svg', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('ongyeol-studio-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return;
  e.respondWith(
    fetch(req, {cache: 'no-cache'})
      .then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req.mode === 'navigate' ? './index.html' : req, copy)); }
        return res;
      })
      .catch(() => caches.match(req.mode === 'navigate' ? './index.html' : req, {ignoreSearch: true}))
  );
});
