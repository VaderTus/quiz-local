/* 最小 Service Worker：让 Chrome 允许「安装到主屏幕」。
   不做离线缓存，避免题库/进度缓存过期；所有请求直接走网络。 */
self.addEventListener('install', function (e) {
  self.skipWaiting();
});

self.addEventListener('activate', function (e) {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', function (e) {
  e.respondWith(
    fetch(e.request).catch(function () {
      return new Response('', { status: 503, statusText: 'offline' });
    })
  );
});
