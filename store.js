/* ============================================================
   compre_minhas_tralhas.exe — a lojinha flutuante.
   Mora fora do #app, igual o som.exe, só que no canto oposto:
   superior esquerdo. Dá pra arrastar pela barra de título,
   encolher no "_" e fechar no "x" (volta pelo botão da barra
   de tarefas). O catálogo abre e fecha no botão do meio.
   A lista das tralhas fica em window.STORE, no content.js.
   ============================================================ */
(function () {
  var STORE = window.STORE || {};
  var ITEMS = (STORE.items || []).slice();
  var mount = document.getElementById("store");
  if (!mount || !ITEMS.length) return;

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  function ls(k, v) {
    try { if (v === undefined) return localStorage.getItem("store." + k); localStorage.setItem("store." + k, v); } catch (e) {}
    return null;
  }

  /* ---------- link do zap, com a mensagem já escrita ---------- */
  function waLink(it) {
    var n = String(STORE.whatsapp || "").replace(/\D/g, "");
    if (!n) return "";
    var msg = 'Salve! Vi "' + it.name + '" em compre minhas tralhas no teu site. Ainda tá disponível? Manda mais foto e detalhe aí.';
    return "https://wa.me/" + n + "?text=" + encodeURIComponent(msg);
  }

  function itemHTML(it) {
    var href = waLink(it);
    var thumb = it.image
      ? '<img src="' + esc(it.image) + '" alt="" loading="lazy" onerror="this.style.visibility=\'hidden\'">'
      : '<span class="store-nothumb">' + esc(it.emoji || "$") + "</span>";
    var inner = '<span class="store-thumb">' + thumb + "</span>" +
      '<span class="store-info">' +
        '<span class="store-name">' + esc(it.name) + "</span>" +
        (it.note ? '<span class="store-note">' + esc(it.note) + "</span>" : "") +
        '<span class="store-foot"><span class="store-price">' + esc(it.price || "a combinar") + "</span>" +
        '<span class="store-cta">' + (href ? "chamar no zap &gt;" : "zap não configurado") + "</span></span>" +
      "</span>";
    return href
      ? '<a class="store-item" href="' + esc(href) + '" target="_blank" rel="noopener">' + inner + "</a>"
      : '<span class="store-item off" aria-disabled="true">' + inner + "</span>";
  }

  function deco(src, cls) {
    return src ? '<img class="store-deco ' + cls + '" src="' + esc(src) + '" alt="" aria-hidden="true" onerror="this.style.display=\'none\'">' : "";
  }

  /* ---------- markup ---------- */
  var n = ITEMS.length;
  mount.innerHTML =
    '<section class="win store tone-2" id="store-win">' +
      '<div class="titlebar"><span aria-hidden="true">$</span><span class="ttl">' + esc(STORE.file || "compre_minhas_tralhas.exe") + "</span>" +
        '<button class="wbtn" data-s="shade" aria-label="Encolher" title="Encolher">_</button>' +
        '<button class="wbtn" data-s="hide" aria-label="Fechar" title="Fechar">x</button></div>' +
      '<div class="win-body store-body">' +
        '<div class="store-head">' +
          deco(STORE.gif, "store-gif") +
          '<div class="store-pitch">' +
            '<div class="store-label">' + esc(STORE.label || "compre minhas tralhas") + "</div>" +
            '<div class="store-count">' + n + " tralha" + (n > 1 ? "s" : "") + " à venda</div>" +
          "</div>" +
          deco(STORE.face, "store-face") +
        "</div>" +
        '<button class="btn store-toggle" id="store-toggle" type="button" aria-expanded="false" aria-controls="store-pane">&gt; abrir o catálogo</button>' +
        '<div class="store-pane" id="store-pane" hidden>' +
          (STORE.blurb ? '<p class="store-blurb">' + esc(STORE.blurb) + "</p>" : "") +
          '<div class="store-list">' + ITEMS.map(itemHTML).join("") + "</div>" +
          (STORE.fine ? '<p class="store-fine">' + esc(STORE.fine) + "</p>" : "") +
        "</div>" +
      "</div>" +
    "</section>";

  var win = document.getElementById("store-win");

  /* ---------- arrastar pela barra de título ---------- */
  (function drag() {
    var bar = win.querySelector(".titlebar");
    var pos = { x: 0, y: 0 };
    bar.addEventListener("pointerdown", function (e) {
      if (e.target.closest(".wbtn")) return;
      pos.x = parseFloat(win.style.getPropertyValue("--dx")) || 0;
      pos.y = parseFloat(win.style.getPropertyValue("--dy")) || 0;
      var sx = e.clientX - pos.x, sy = e.clientY - pos.y;
      win.classList.add("dragging");
      try { bar.setPointerCapture(e.pointerId); } catch (err) {}
      function move(ev) {
        pos.x = ev.clientX - sx; pos.y = ev.clientY - sy;
        win.style.setProperty("--dx", pos.x + "px"); win.style.setProperty("--dy", pos.y + "px");
      }
      function up() {
        win.classList.remove("dragging");
        bar.removeEventListener("pointermove", move); bar.removeEventListener("pointerup", up); bar.removeEventListener("pointercancel", up);
      }
      bar.addEventListener("pointermove", move); bar.addEventListener("pointerup", up); bar.addEventListener("pointercancel", up);
    });
  })();

  /* ---------- encolher, fechar, abrir o catálogo ---------- */
  function setShade(on) { win.classList.toggle("shaded", !!on); ls("shade", on ? "1" : "0"); }
  function setHidden(on) {
    mount.classList.toggle("hidden", !!on);
    ls("hidden", on ? "1" : "0");
    var t = document.getElementById("store-tray");
    if (t) t.setAttribute("aria-pressed", String(!on));
  }
  function setOpen(on) {
    var pane = document.getElementById("store-pane");
    var btn = document.getElementById("store-toggle");
    if (on) pane.removeAttribute("hidden"); else pane.setAttribute("hidden", "");
    btn.setAttribute("aria-expanded", String(!!on));
    btn.innerHTML = on ? "&gt; fechar o catálogo" : "&gt; abrir o catálogo";
    ls("open", on ? "1" : "0");
  }

  win.querySelectorAll("[data-s]").forEach(function (b) {
    b.addEventListener("click", function () {
      if (b.dataset.s === "shade") setShade(!win.classList.contains("shaded"));
      else if (b.dataset.s === "hide") setHidden(true);
    });
  });
  document.getElementById("store-toggle").addEventListener("click", function () {
    setOpen(document.getElementById("store-pane").hasAttribute("hidden"));
  });

  /* ---------- botão na barra de tarefas, pra janela fechada voltar ---------- */
  (function addToggle() {
    var tray = document.querySelector(".taskbar .tray");
    if (!tray) return;
    var b = document.createElement("button");
    b.className = "btn"; b.id = "store-tray"; b.type = "button";
    b.textContent = "$ tralhas"; b.title = "Mostrar/esconder a lojinha";
    b.addEventListener("click", function () { setHidden(!mount.classList.contains("hidden")); });
    tray.insertBefore(b, tray.firstChild);
  })();

  /* ---------- como ela nasce ---------- */
  var shadePref = ls("shade");
  if (shadePref === "1" || (shadePref === null && window.innerWidth < 860)) win.classList.add("shaded");
  if (ls("hidden") === "1") mount.classList.add("hidden");
  setOpen(ls("open") === "1");
  var tray = document.getElementById("store-tray");
  if (tray) tray.setAttribute("aria-pressed", String(!mount.classList.contains("hidden")));
})();
