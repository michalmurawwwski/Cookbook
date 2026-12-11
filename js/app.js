/*
  app.js — turns on the "works offline" part, so the cookbook can be
  installed on a phone like an app. Every page loads this file.

  It asks the browser to start sw.js (the service worker). Service workers
  only run on a real web address (https://...), not when you double-click
  index.html, so on your computer this simply does nothing. That's fine.
*/

if ("serviceWorker" in navigator && window.location.protocol !== "file:") {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("sw.js");
  });
}
