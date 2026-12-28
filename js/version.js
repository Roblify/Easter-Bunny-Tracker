/*
 *  Easter Bunny Tracker  -  version.js
 *
 *  SINGLE SOURCE OF TRUTH for the app version.
 *
 *  Update APP_VERSION here and nowhere else — both index.html and
 *  tracker.html pick it up automatically at load time, so you no longer
 *  have to edit the version by hand in each HTML file.
 *
 *  Any element with the data-app-version attribute (or the legacy
 *  .help-version class) has its text replaced with this value.
 */
const APP_VERSION = "v2.3.5";

(function stampAppVersion() {
    function apply() {
        var els = document.querySelectorAll("[data-app-version], .help-version");
        for (var i = 0; i < els.length; i++) {
            els[i].textContent = APP_VERSION;
        }
    }
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", apply);
    } else {
        apply();
    }
})();
