/*
  sw.js — the "service worker". It lets the cookbook open with no internet.

  What is a service worker?
  A small script the browser keeps running in the background for this site.
  It sits between the pages and the internet: every time a page asks for a
  file (a page, the CSS, a picture), this script gets to answer first.

  What this one does:
  1. The first time the app opens, it saves a copy of every file the
     cookbook needs (the list below) on the phone.
  2. After that, when a page asks for a file, it tries the internet first
     so you always get the newest version, and keeps a fresh copy.
     If there is no internet, it hands back the saved copy instead.

  IMPORTANT when you change the site:
  Bump the number in CACHE_NAME (cookbook-v1 -> cookbook-v2). That tells
  phones to throw away the old saved copies and save the new files.
*/

const CACHE_NAME = "cookbook-v1";

// Every file the app needs to work offline.
const APP_FILES = [
  "./",
  "index.html",
  "people.html",
  "profile.html",
  "recipe.html",
  "css/style.css",
  "js/sample-data.js",
  "js/store.js",
  "js/search.js",
  "js/home.js",
  "js/profile.js",
  "js/recipe.js",
  "js/editor.js",
  "js/recipe-start.js",
  "js/app.js",
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/apple-touch-icon.png",
  "icons/favicon-32.png"
];

// Step 1: when the app is installed, save all the files.
self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(APP_FILES);
    })
  );
  // Start working straight away instead of waiting for old tabs to close.
  self.skipWaiting();
});

// When a new version takes over, delete the old saved copies.
self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(
        names
          .filter(function (name) { return name !== CACHE_NAME; })
          .map(function (name) { return caches.delete(name); })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

// Step 2: answer every file request. Internet first, saved copy if offline.
self.addEventListener("fetch", function (event) {
  const request = event.request;

  // Only plain "get a file" requests from this site. Leave everything else alone.
  if (request.method !== "GET") return;
  if (new URL(request.url).origin !== self.location.origin) return;
  // Videos are asked for in pieces ("ranges"); let the browser handle those itself.
  if (request.headers.has("range")) return;

  event.respondWith(
    fetch(request)
      .then(function (response) {
        // Got it from the internet: keep a fresh copy for next time.
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(function (cache) { cache.put(request, copy); });
        }
        return response;
      })
      .catch(function () {
        // No internet. "ignoreSearch" means recipe.html?id=pierogi
        // can be answered with the saved recipe.html.
        return caches.match(request, { ignoreSearch: true }).then(function (saved) {
          return saved || caches.match("index.html");
        });
      })
  );
});
