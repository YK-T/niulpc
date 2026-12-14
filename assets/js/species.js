/* 物種介紹 */
(function () {
  var PH = "assets/img/species-placeholder.svg";
  document.getElementById("zone-nav").innerHTML = ZONES.map(function (z) {
    return '<a class="pill" href="#zone-' + z.id + '">' + z.id + "</a>";
  }).join("");
  document.getElementById("zones").innerHTML = ZONES.map(function (z) {
    return '<section class="zone-section" id="zone-' + z.id + '"><h2>' + esc(z.name) + "</h2>" +
      z.species.map(function (s) {
        return '<article class="card sp-card" id="' + s.id + '"><span class="sp-id">' + s.id + "</span>" +
          '<div class="ph"><img loading="lazy" src="' + esc(s.image || PH) + '" alt="' + esc(s.name) + '"></div>' +
          '<div class="txt"><h3>' + esc(s.name) + "</h3>" + (s.sci ? '<div class="sci">' + esc(s.sci) + "</div>" : "") +
          "<p>" + esc(s.intro) + "</p>" +
          '<a class="btn ghost small" href="map.html?sp=' + s.id + '">展場地圖</a></div></article>';
      }).join("") + "</section>";
  }).join("");
  // 內容是動態產生的，載入後再跳到網址上的錨點
  if (location.hash) {
    var t = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (t) setTimeout(function () { t.scrollIntoView({ block: "start" }); }, 50);
  }
})();
