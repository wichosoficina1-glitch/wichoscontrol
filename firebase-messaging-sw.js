importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey: "AIzaSyDMwGrxezcVlzBqepWrOkqf4Ay-C6VZFhU",
  authDomain: "wichos-ce440.firebaseapp.com",
  projectId: "wichos-ce440",
  storageBucket: "wichos-ce440.firebasestorage.app",
  messagingSenderId: "559565443878",
  appId: "1:559565443878:web:55cb3d2f54e9c7712c27e7"
});
firebase.messaging();
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
