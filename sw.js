// 온결 스튜디오 전용 서비스워커 (범위: 이 앱 폴더만)
// 같은 github.io 주소를 쓰는 다른 앱과 섞이지 않도록 범위를 분리합니다.
// 캐시를 만들지 않으므로 다른 앱의 캐시와도 충돌하지 않습니다.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
