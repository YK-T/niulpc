/* 蘭地探索任務：掃 QR code 集章 */
(function () {
  var KEY = "lpc-quest-v1";
  var STAMPS = SITE.stamps;
  var state = load();

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || { got: {} }; } catch (e) { return { got: {} }; }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function count() { return STAMPS.filter(function (s) { return state.got[s.id]; }).length; }
  function allDone() { return count() === STAMPS.length; }

  var params = new URLSearchParams(location.search);
  if (params.get("reset") === "1") { state = { got: {} }; save(); }

  function render(justId) {
    document.getElementById("stamps").innerHTML = STAMPS.map(function (s) {
      var on = !!state.got[s.id];
      return '<div class="stamp' + (on ? " on" : "") + (justId === s.id ? " just" : "") + '" aria-label="' + esc(s.name) + (on ? " 已集章" : " 尚未集章") + '">' +
        '<span class="num">' + s.id + '</span><span class="lbl">' + (on ? "已集章" : esc(s.name)) + "</span></div>";
    }).join("");
    document.getElementById("progress").textContent = "已集 " + count() + " / " + STAMPS.length + " 枚印章";
    var done = document.getElementById("done");
    if (allDone()) {
      done.hidden = false;
      done.innerHTML = "<h2>🎉 " + esc(SITE.questSuccess.title) + "</h2><p>" + esc(SITE.questSuccess.text) + "</p>" +
        '<div class="ts">完成時間：' + new Date(state.doneAt).toLocaleString("zh-TW") + "</div>" +
        (state.redeemedAt
          ? '<p style="margin:10px 0 0;font-weight:700;color:#9a5d0d">✔ 已於 ' + new Date(state.redeemedAt).toLocaleString("zh-TW") + " 兌換</p>"
          : '<p style="margin:12px 0 0"><button class="btn ghost small" id="redeem">工作人員確認兌換</button></p>');
      var r = document.getElementById("redeem");
      if (r) r.onclick = function () {
        var body = openModal('<h2>確認兌換</h2><p class="center">此按鈕由櫃台工作人員操作。<br>確認後此頁面會標示「已兌換」。</p><div class="center"><button class="btn" id="redeem-ok">確認已兌換</button></div>');
        body.querySelector("#redeem-ok").onclick = function () { state.redeemedAt = Date.now(); save(); closeModal(); render(); };
      };
    } else done.hidden = true;
  }

  function codeFrom(text) {
    text = String(text || "").trim();
    try {
      var u = new URL(text, location.href);
      if (u.searchParams.get("s")) return u.searchParams.get("s");
    } catch (e) {}
    return text;
  }

  function collect(raw) {
    var code = codeFrom(raw).toUpperCase();
    var st = STAMPS.filter(function (s) { return s.code.toUpperCase() === code; })[0];
    if (!st) { toast("這不是蘭地探索任務的 QR code 喔"); return false; }
    if (state.got[st.id]) { toast(st.name + " 已經集過囉！"); render(); return true; }
    state.got[st.id] = Date.now();
    var finished = allDone();
    if (finished) state.doneAt = Date.now();
    save();
    render(st.id);
    if (finished) {
      setTimeout(function () {
        openModal('<div class="success-box"><div class="big">🦎🎉</div><h2>' + esc(SITE.questSuccess.title) + "</h2><p>" + esc(SITE.questSuccess.text) + "</p>" +
          '<button class="btn" onclick="closeModal()">好的</button></div>');
      }, 700);
    } else {
      toast("點亮" + st.name + "！還差 " + (STAMPS.length - count()) + " 枚");
    }
    return true;
  }

  /* 用手機相機掃描網址進來：quest.html?s=代碼 */
  if (params.get("s")) {
    var c = params.get("s");
    history.replaceState(null, "", location.pathname);
    render();
    setTimeout(function () { collect(c); }, 300);
  } else render();

  /* ---------- 網頁內掃描器 ---------- */
  var stream = null, raf = 0;
  function stopScan() {
    cancelAnimationFrame(raf);
    if (stream) { stream.getTracks().forEach(function (t) { t.stop(); }); stream = null; }
  }
  /* 無法開啟相機時的權限說明 */
  function cameraHelp() {
    var ua = navigator.userAgent;
    var inApp = /Line\/|FBAN|FBAV|Instagram|Threads|MicroMessenger/i.test(ua);
    var ios = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    var android = /Android/i.test(ua);
    var secs = {
      inapp: "<h3>在 LINE／IG／FB 裡打開的？</h3><p>這些 App 內建的瀏覽器常常不能使用相機。請點右上角「⋯」或分享按鈕，選擇「用瀏覽器開啟」（Safari 或 Chrome）後再試一次。</p>",
      ios: "<h3>iPhone／iPad（Safari）</h3><ol>" +
        "<li>點網址列左邊的「<b>大小</b>」或「<b>ᴀA</b>」圖示 →「<b>網站設定</b>」→「相機」選「<b>允許</b>」，再重新整理頁面。</li>" +
        "<li>如果還是不行：打開「<b>設定</b>」App →「<b>Safari</b>」→「<b>相機</b>」，改成「<b>詢問</b>」或「<b>允許</b>」。</li>" +
        "<li>若用 Chrome：「設定」App →「<b>Chrome</b>」→ 開啟「<b>相機</b>」。</li></ol>",
      android: "<h3>Android（Chrome）</h3><ol>" +
        "<li>點網址列左邊的「<b>設定圖示</b>」或「<b>🔒</b>」→「<b>權限</b>」→ 開啟「<b>相機</b>」，再重新整理頁面。</li>" +
        "<li>如果還是不行：手機「<b>設定</b>」→「<b>應用程式</b>」→「<b>Chrome</b>」→「<b>權限</b>」→「相機」選「<b>使用應用程式時允許</b>」。</li></ol>",
      pc: "<h3>電腦瀏覽器</h3><p>點網址列左邊的鎖頭圖示，把「相機」改成「允許」，再重新整理頁面。</p>"
    };
    var order = inApp ? ["inapp", ios ? "ios" : "android"] : ios ? ["ios", "inapp"] : android ? ["android", "inapp"] : ["pc", "ios", "android"];
    return '<div class="cam-help"><p class="cam-help-lead">⚠️ 無法開啟相機，請依照下列步驟開啟相機權限：</p>' +
      order.map(function (k) { return secs[k]; }).join("") +
      '<p class="cam-help-alt">也可以直接用手機內建的<b>相機 App</b> 對準 QR code 掃描，一樣會自動集章。</p>' +
      '<div class="center"><button class="btn small" type="button" onclick="location.reload()">設定好了，重新整理</button></div></div>';
  }

  function manualForm() {
    return '<form class="code-input" id="code-form"><input id="code-in" placeholder="或輸入 QR code 下方的代碼" autocomplete="off"><button class="btn small">送出</button></form>';
  }
  function bindManual(body) {
    body.querySelector("#code-form").onsubmit = function (e) {
      e.preventDefault();
      var v = body.querySelector("#code-in").value;
      if (v && collect(v)) closeModal();
    };
  }

  document.getElementById("scan-btn").addEventListener("click", function () {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      var b0 = openModal('<h2>掃描 QR code</h2>' + cameraHelp() + manualForm());
      bindManual(b0);
      return;
    }
    var body = openModal('<h2>掃描 QR code</h2><div class="scan-box"><div class="scan-wrap"><video playsinline muted></video></div><p class="scan-msg">正在開啟相機…</p></div>' + manualForm(),
      { onClose: stopScan });
    bindManual(body);
    var video = body.querySelector("video"), msg = body.querySelector(".scan-msg");
    var canvas = document.createElement("canvas"), ctx = canvas.getContext("2d", { willReadFrequently: true });
    navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false }).then(function (s) {
      stream = s;
      video.srcObject = s;
      video.play();
      msg.textContent = "請將 QR code 對準框內";
      var tick = function () {
        if (!stream) return;
        if (video.readyState === video.HAVE_ENOUGH_DATA) {
          var w = video.videoWidth, h = video.videoHeight, k = Math.min(1, 640 / Math.max(w, h));
          canvas.width = w * k; canvas.height = h * k;
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          var img = ctx.getImageData(0, 0, canvas.width, canvas.height);
          var qr = jsQR(img.data, img.width, img.height, { inversionAttempts: "dontInvert" });
          if (qr && qr.data) {
            stopScan();
            closeModal();
            collect(qr.data);
            return;
          }
        }
        raf = requestAnimationFrame(tick);
      };
      tick();
    }).catch(function () {
      body.querySelector(".scan-box").innerHTML = cameraHelp();
    });
  });
})();
