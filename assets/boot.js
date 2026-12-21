/* Sequential local loader for DKR Express Global Ltd */
(function () {
  if (window.__DKR_BOOT) return;
  window.__DKR_BOOT = true;
  var home = !!document.getElementById("heroGlobe");
  var libs = [
    "assets/vendor/lucide.min.js",
    "assets/vendor/gsap.min.js",
    "assets/vendor/ScrollTrigger.min.js",
    "assets/vendor/lenis.min.js",
  ];
  if (home) {
    libs.push(
      "assets/vendor/d3.min.js",
      "assets/vendor/topojson-client.min.js",
      "assets/data/land-data.js"
    );
  }
  libs.push(home ? "assets/home.js" : "assets/site.js");
  if (home) libs.push("assets/quotes.js");

  function load(i) {
    if (i >= libs.length) return;
    var s = document.createElement("script");
    s.src = libs[i];
    s.onload = function () { load(i + 1); };
    s.onerror = function () { load(i + 1); };
    document.body.appendChild(s);
  }
  load(0);
})();
