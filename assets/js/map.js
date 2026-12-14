/* 展場地圖：區塊形狀（座標可依實際場地調整） */
(function () {
  // 展間一 viewBox 0 0 600 380；展間二 viewBox 0 0 600 300
  var SHAPES = {
    F: { d: "M40,62 Q40,30 92,30 L158,30 Q192,30 186,62 Q180,96 112,100 Q86,104 86,150 L86,292 Q86,322 61,322 Q36,322 36,292 Z", tx: 110, ty: 64 },
    C: { d: "M215,65 a85,38 0 1,0 170,0 a85,38 0 1,0 -170,0 Z", tx: 300, ty: 65 },
    A: { d: "M420,62 Q448,30 510,30 Q570,34 570,82 L570,282 Q570,312 549,308 Q530,302 530,272 L530,124 Q524,102 470,101 Q418,96 420,62 Z", tx: 500, ty: 66 },
    B: { d: "M390,235 a50,90 0 1,0 100,0 a50,90 0 1,0 -100,0 Z", tx: 440, ty: 235 },
    E: { d: "M182,255 a28,80 0 1,0 56,0 a28,80 0 1,0 -56,0 Z", tx: 210, ty: 255 },
    D: { d: "M245,322 a55,24 0 1,0 110,0 a55,24 0 1,0 -110,0 Z", tx: 300, ty: 322 },
    G: { d: "M200,222 a180,36 0 1,0 360,0 a180,36 0 1,0 -360,0 Z", tx: 380, ty: 222 }
  };
  var HALLS = {
    1: { title: "展間一", vb: "0 0 600 380", frame: '<rect class="hall-frame" x="10" y="10" width="580" height="360" rx="6"/>' +
         '<line x1="300" y1="104" x2="300" y2="190" stroke="#26302a" stroke-width="2.5"/>' +
         '<text class="door" x="26" y="356">出</text><text class="door" x="556" y="356">入</text>' },
    2: { title: "展間二", vb: "0 0 600 300", frame: '<rect class="hall-frame" x="10" y="10" width="580" height="280" rx="6"/>' +
         '<g class="zone static"><path class="shape" d="M34,140 a28,96 0 1,0 56,0 a28,96 0 1,0 -56,0 Z"/><text x="62" y="126">櫃<tspan x="62" dy="30">台</tspan></text></g>' +
         '<a href="partners.html" class="zone" aria-label="廠商區（前往合作廠商）"><path class="shape" d="M120,78 a230,40 0 1,0 460,0 a230,40 0 1,0 -460,0 Z" style="fill:#f1ead6;stroke:#8f7f52"/><text x="350" y="78" style="font-size:28px">廠 商</text></a>' +
         '<text class="door" x="26" y="278">出</text><text class="door" x="556" y="278">入</text>' }
  };

  var params = new URLSearchParams(location.search);
  var hlSp = params.get("sp") ? findSpecies(params.get("sp")) : null;
  var hlZone = hlSp ? hlSp.zone.id : (params.get("zone") || "").toUpperCase();

  var root = document.getElementById("halls");
  Object.keys(HALLS).forEach(function (h) {
    var H = HALLS[h];
    var zones = ZONES.filter(function (z) { return String(z.hall) === h && SHAPES[z.id]; });
    var svg = '<svg viewBox="' + H.vb + '" role="group" aria-label="' + H.title + '平面圖">' + H.frame +
      zones.map(function (z) {
        var s = SHAPES[z.id];
        return '<g class="zone' + (z.id === hlZone ? " hl" : "") + '" data-zone="' + z.id + '" tabindex="0" role="button" aria-label="' + esc(z.name) + '，查看物種清單">' +
          '<path class="shape" d="' + s.d + '"/><text x="' + s.tx + '" y="' + s.ty + '">' + z.id + "</text></g>";
      }).join("") + "</svg>";
    var sec = document.createElement("section");
    sec.className = "card hall";
    sec.id = "hall" + h;
    sec.innerHTML = "<h2>" + H.title + "</h2>" + svg;
    root.appendChild(sec);
  });

  function showZone(id) {
    var z = ZONES.filter(function (x) { return x.id === id; })[0];
    if (!z) return;
    openModal("<h2>" + esc(z.name) + "</h2>" +
      '<ul class="sp-list">' + z.species.map(function (s) {
        return '<li><a href="species.html#' + s.id + '"><span><b>' + s.id + "</b>" + esc(s.name) + '</span><span class="go">物種介紹 →</span></a></li>';
      }).join("") + "</ul>");
  }
  root.addEventListener("click", function (e) {
    var g = e.target.closest("[data-zone]");
    if (g) showZone(g.getAttribute("data-zone"));
  });
  root.addEventListener("keydown", function (e) {
    var g = e.target.closest("[data-zone]");
    if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); showZone(g.getAttribute("data-zone")); }
  });

  if (hlZone) {
    var zone = ZONES.filter(function (x) { return x.id === hlZone; })[0];
    if (zone) {
      var b = document.getElementById("hl-banner");
      b.hidden = false;
      b.innerHTML = (hlSp ? "<b>" + hlSp.sp.id + " " + esc(hlSp.sp.name) + "</b> 位於 " : "") +
        (zone.hall == 1 ? "展間一" : "展間二") + " <b>" + esc(zone.name) + "</b>（閃爍處）";
      var hall = document.getElementById("hall" + zone.hall);
      setTimeout(function () { hall.scrollIntoView({ behavior: "smooth", block: "center" }); }, 200);
    }
  }
})();
