// Shows a notification when a message arrives while the site is closed. Used by js/push.js.
self.window = self;
importScripts('firebase-config.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js', 'https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
try {
  firebase.initializeApp(self.FIREBASE_CONFIG);
  firebase.messaging().onBackgroundMessage((p) => {
    const d = p.data || {};
    self.registration.showNotification(d.title || 'New message', { body: d.body || '', icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: d.chatId || 'chat', renotify: true, data: { url: d.url || './' } });
  });
} catch (e) { /* not configured */ }
self.addEventListener('notificationclick', (e) => {
  e.notification.close(); const url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((l) => { for (const c of l) { if ('focus' in c) return c.focus(); } return self.clients.openWindow(url); }));
});
