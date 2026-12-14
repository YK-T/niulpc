/* 共用：頁首、選單、頁尾、回到頂端、彈出視窗 */
(function () {
  var S = window.SITE;

  var NAV = [
    { href: "index.html", label: "首頁" },
    { href: "map.html", label: "展場地圖" },
    { href: "species.html", label: "物種介紹" },
    { href: "notice.html", label: "注意事項" },
    { href: "about.html", label: "關於我們" },
    { href: "partners.html", label: "合作廠商" },
    { href: "quest.html", label: "蘭地探索任務" }
  ];

  window.esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  var ICON = {
    fb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v8h4v-8h3l.5-4h-3.5V8.8c0-.5.3-.8.5-.8z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7.3A4.7 4.7 0 1 0 12 16.7 4.7 4.7 0 0 0 12 7.3zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm4.9-8.9a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2zM12 3c-2.4 0-2.7 0-3.7.1-3.4.2-5 1.8-5.2 5.2C3 9.3 3 9.6 3 12s0 2.7.1 3.7c.2 3.4 1.8 5 5.2 5.2 1 .1 1.3.1 3.7.1s2.7 0 3.7-.1c3.4-.2 5-1.8 5.2-5.2.1-1 .1-1.3.1-3.7s0-2.7-.1-3.7c-.2-3.4-1.8-5-5.2-5.2C14.7 3 14.4 3 12 3zm0 1.6c2.4 0 2.7 0 3.6.1 2.4.1 3.6 1.3 3.7 3.7.1.9.1 1.2.1 3.6s0 2.7-.1 3.6c-.1 2.4-1.3 3.6-3.7 3.7-.9.1-1.2.1-3.6.1s-2.7 0-3.6-.1c-2.4-.1-3.6-1.3-3.7-3.7-.1-.9-.1-1.2-.1-3.6s0-2.7.1-3.6c.1-2.4 1.3-3.6 3.7-3.7.9-.1 1.2-.1 3.6-.1z"/></svg>',
    threads: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.7 11.1c-.1 0-.2-.1-.3-.1-.2-3-1.8-4.7-4.6-4.7-1.7 0-3.1.7-3.9 2l1.5 1c.6-.9 1.5-1.1 2.4-1.1 1 0 1.7.3 2.1.9.3.4.5 1 .6 1.7-.8-.1-1.7-.2-2.6-.1-2.6.1-4.3 1.7-4.2 3.8.1 1.1.6 2 1.5 2.6.8.5 1.8.8 2.9.7 1.4-.1 2.5-.6 3.3-1.6.6-.7.9-1.7 1.1-2.9.7.4 1.2.9 1.4 1.6.5 1.1.5 2.9-1 4.4-1.3 1.3-2.9 1.9-5.3 1.9-2.7 0-4.7-.9-6-2.6-1.2-1.6-1.9-3.8-1.9-6.6s.6-5 1.9-6.6C5.3 3.9 7.3 3 10 3c2.7 0 4.8.9 6.2 2.6.7.8 1.2 1.9 1.5 3.1l1.8-.5c-.4-1.5-1-2.8-1.9-3.9C15.8 2.1 13.3 1 10 1 6.7 1 4.2 2.1 2.6 4.2 1.1 6.1.4 8.7.3 12c.1 3.3.8 5.9 2.3 7.8C4.2 21.9 6.7 23 10 23c2.9 0 4.9-.8 6.6-2.4 2.2-2.2 2.1-4.9 1.4-6.6-.4-1.2-1.4-2.2-2.7-2.9h1.4zm-4.9 4.9c-1.2.1-2.4-.5-2.5-1.5 0-.8.6-1.7 2.4-1.8h.6c.7 0 1.3.1 1.9.2-.2 2.6-1.4 3-2.4 3.1z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm.5-13H11v6l5.2 3.2.8-1.3-4.5-2.7V7z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg>',
    up: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4l-7 7 1.4 1.4L11 7.8V20h2V7.8l4.6 4.6L19 11z"/></svg>'
  };
  window.ICON = ICON;

  function socialLinks(cls, withThreads) {
    var s = S.social, out = "";
    if (s.facebook) out += '<a class="' + cls + '" href="' + esc(s.facebook) + '" target="_blank" rel="noopener" aria-label="Facebook">' + ICON.fb + "</a>";
    if (s.instagram) out += '<a class="' + cls + '" href="' + esc(s.instagram) + '" target="_blank" rel="noopener" aria-label="Instagram">' + ICON.ig + "</a>";
    if (withThreads && s.threads) out += '<a class="' + cls + '" href="' + esc(s.threads) + '" target="_blank" rel="noopener" aria-label="Threads">' + ICON.threads + "</a>";
    return out;
  }
  window.socialLinks = socialLinks;

  /* ---------- 頁首 + 側邊選單 ---------- */
  var here = location.pathname.split("/").pop() || "index.html";
  var header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML =
    '<button class="menu-btn" aria-label="開啟選單" aria-expanded="false" aria-controls="drawer"><span></span><span></span><span></span></button>' +
    '<a class="site-title" href="index.html">' + esc(S.clubName) + "</a>";
  document.body.prepend(header);

  var drawer = document.createElement("nav");
  drawer.id = "drawer";
  drawer.className = "drawer";
  drawer.setAttribute("aria-label", "主選單");
  drawer.innerHTML =
    '<div class="drawer-head">' + esc(S.clubNameShort) + "</div>" +
    NAV.map(function (n) {
      return '<a class="pill' + (n.href === here ? " active" : "") + '" href="' + n.href + '">' + n.label + "</a>";
    }).join("");
  var scrim = document.createElement("div");
  scrim.className = "scrim";
  document.body.append(drawer, scrim);

  var btn = header.querySelector(".menu-btn");
  function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    btn.setAttribute("aria-expanded", open);
    btn.setAttribute("aria-label", open ? "關閉選單" : "開啟選單");
  }
  btn.addEventListener("click", function () { setMenu(!document.body.classList.contains("menu-open")); });
  scrim.addEventListener("click", function () { setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { setMenu(false); closeModal(); } });

  /* ---------- 頁尾 ---------- */
  var c = S.contact;
  var footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML =
    '<div class="footer-top"><div class="footer-name">' + esc(S.clubName) + '</div><div class="footer-social">' + socialLinks("sq", false) + "</div></div>" +
    '<ul class="footer-info">' +
    (c.address ? "<li>" + ICON.pin + "<span>" + esc(c.address) + "</span></li>" : "") +
    (c.hours ? "<li>" + ICON.clock + "<span>" + esc(c.hours) + "</span></li>" : "") +
    (c.email ? "<li>" + ICON.mail + '<a href="mailto:' + esc(c.email) + '">' + esc(c.email) + "</a></li>" : "") +
    "</ul>" +
    '<button class="to-top" aria-label="回到頂端">' + ICON.up + "</button>";
  document.body.append(footer);
  footer.querySelector(".to-top").addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  /* ---------- 彈出視窗 ---------- */
  var modal = document.createElement("div");
  modal.className = "modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.hidden = true;
  modal.innerHTML = '<div class="modal-box"><button class="modal-close" aria-label="關閉">×</button><div class="modal-body"></div></div>';
  document.body.append(modal);
  var onClose = null;
  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (onClose) { var f = onClose; onClose = null; f(); }
  }
  modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
  modal.querySelector(".modal-close").addEventListener("click", closeModal);
  window.openModal = function (html, opts) {
    opts = opts || {};
    modal.querySelector(".modal-body").innerHTML = html;
    modal.querySelector(".modal-box").className = "modal-box" + (opts.cls ? " " + opts.cls : "");
    onClose = opts.onClose || null;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    modal.querySelector(".modal-close").focus();
    return modal.querySelector(".modal-body");
  };
  window.closeModal = closeModal;

  /* ---------- 小提示 ---------- */
  window.toast = function (msg) {
    var t = document.createElement("div");
    t.className = "toast";
    t.textContent = msg;
    document.body.append(t);
    setTimeout(function () { t.classList.add("show"); }, 10);
    setTimeout(function () { t.classList.remove("show"); setTimeout(function () { t.remove(); }, 400); }, 2600);
  };

  window.findSpecies = function (id) {
    for (var i = 0; i < ZONES.length; i++)
      for (var j = 0; j < ZONES[i].species.length; j++)
        if (ZONES[i].species[j].id === id) return { zone: ZONES[i], sp: ZONES[i].species[j] };
    return null;
  };
})();
