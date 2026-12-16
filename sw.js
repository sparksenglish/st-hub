/* Senior Teacher Hub: lets the page be installed as an app. Nothing is cached; every request goes to the network. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
