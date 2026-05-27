"use strict";

if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("./service-worker.js").then(function () {
      console.log("Service Worker Registered");
    })["catch"](function (error) {
      console.log("Registration failed:", error);
    });
  });
}
//# sourceMappingURL=scripts.dev.js.map
