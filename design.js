/* BUYHAVEN design upgrade: WhatsApp button, trust strip, product card hover, back-to-top */
(function () {
  // ---- CSS ----
  var css = `
  .prod{transition:transform .2s,box-shadow .2s}
  .prod:hover{transform:translateY(-4px);box-shadow:0 10px 24px rgba(27,42,65,.12)}
  .prod img{transition:transform .3s}
  .prod:hover img{transform:scale(1.04)}
  .prod img{object-fit:contain;background:#fff;padding:8px;border-bottom:1px solid var(--line)}
  .prod{overflow:hidden}
  .cat{transition:transform .2s,box-shadow .2s}
  .cat:hover{transform:translateY(-2px);box-shadow:0 6px 16px rgba(27,42,65,.1)}
  .trust{background:#fff;border-bottom:1px solid var(--line)}
  .trust .wrap{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;padding:16px}
  .trust div{display:flex;align-items:center;gap:10px;font-weight:700;font-size:.92rem}
  .trust small{display:block;font-weight:500;color:var(--mute);font-size:.8rem}
  .trust .ic{font-size:1.5rem}
  @media(max-width:760px){.trust .wrap{grid-template-columns:1fr 1fr}}
  .wa{position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:50;background:#25d366;color:#fff;
      width:56px;height:56px;border-radius:50%;display:flex;align-items:center;justify-content:center;
      box-shadow:0 6px 18px rgba(0,0,0,.25);transition:transform .2s}
  .wa:hover{transform:scale(1.08)}
  .wa svg{width:30px;height:30px;fill:#fff}
  .mrp{text-decoration:line-through;color:#8a93a3;font-size:.9rem;font-weight:500}
  .off{background:#e3f6ec;color:#15803d;font-size:.75rem;font-weight:800;padding:2px 6px;border-radius:4px;margin-left:2px}
  .prod:hover .nm{color:var(--brand)}
  .pd{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:28px;align-items:start}
  @media(max-width:760px){.pd{grid-template-columns:1fr}}
  .pmain{width:100%;aspect-ratio:1/1;object-fit:contain;background:#fff;border:1px solid var(--line);border-radius:12px;padding:10px;display:block}
  .pthumbs{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}
  .pthumb{width:68px;height:68px;object-fit:contain;background:#fff;border:2px solid var(--line);border-radius:8px;padding:3px;cursor:pointer}
  .pthumb.on{border-color:var(--brand)}
  .pinfo h1{font-size:1.6rem}
  .crumbs{font-size:.85rem;color:var(--mute);margin-bottom:14px}
  .pprice .price{font-size:1.6rem}
  .pbul{padding-left:18px;margin:6px 0}
  .pbox{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:12px 14px;margin:14px 0;font-size:.9rem}
  .pinfo .btn{width:100%;text-align:center;margin-top:6px}
  #zoomov{position:fixed;inset:0;background:rgba(10,15,25,.93);z-index:100;display:flex;flex-direction:column}
  .zbar{display:flex;justify-content:flex-end;gap:8px;padding:10px;padding-top:calc(10px + env(safe-area-inset-top,0px))}
  .zbar button{background:#fff;color:#1b2a41;border:0;border-radius:8px;min-width:44px;height:44px;font-weight:700;font-size:1.2rem;font-family:inherit;cursor:pointer;padding:0 12px}
  .zstage{flex:1;overflow:hidden;display:flex;align-items:center;justify-content:center;touch-action:none}
  .zimg{max-width:96%;max-height:92%;transition:transform .12s;cursor:zoom-in;user-select:none;-webkit-user-select:none;background:#fff;border-radius:8px}
  .zhint{font-size:.8rem;color:var(--mute);margin-top:6px}
  .pmain{cursor:zoom-in}
  .hero .btn{padding:14px 28px;font-size:1.05rem}
  .nm{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  `;
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  // ---- WhatsApp floating button (number CONFIG.PHONE se) ----
  var digits = String(CONFIG.PHONE || "").replace(/\D/g, "");
  if (digits.length === 10) digits = "91" + digits;
  if (digits.length >= 11) {
    var wa = document.createElement("a");
    wa.className = "wa";
    wa.href = "https://wa.me/" + digits + "?text=" + encodeURIComponent("Hello BuyHaven, mujhe ek product ke baare mein jaankari chahiye.");
    wa.target = "_blank";
    wa.rel = "noopener";
    wa.setAttribute("aria-label", "WhatsApp par chat karein");
    wa.innerHTML = '<svg viewBox="0 0 32 32"><path d="M6 4h20a3 3 0 0 1 3 3v13a3 3 0 0 1-3 3H13l-6 5v-5H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z"/></svg>';
    document.body.appendChild(wa);
  }

  // ---- Trust strip: Home page ke hero ke neeche ----
  var trustHtml =
    '<div class="trust"><div class="wrap">' +
    '<div><span class="ic">🚚</span><span>Free Delivery<small>Standard delivery free</small></span></div>' +
    '<div><span class="ic">💵</span><span>Cash on Delivery<small>Delivery par payment</small></span></div>' +
    '<div><span class="ic">↩️</span><span>Easy Replacement<small>48 ghante mein request</small></span></div>' +
    '<div><span class="ic">💬</span><span>WhatsApp Support<small>Email aur WhatsApp par</small></span></div>' +
    '</div></div>';

  function addTrust() {
    var hero = document.querySelector("#app .hero");
    if (hero && !document.querySelector("#app .trust")) {
      hero.insertAdjacentHTML("afterend", trustHtml);
    }
  }
  // ---- Discount: MRP (J column) > Price ho to kati hui keemat aur % OFF dikhao ----
  function rupee(v) { var n = Number(v); return isNaN(n) ? v : "\u20B9" + n.toLocaleString("en-IN"); }
  function esc2(s) { return String(s).replace(/[&<>"']/g, function (c) { return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
  function priceHtml(p) {
    var s = Number(p.Price), m = Number(p.MRP);
    if (!(m > s && s > 0)) return null;
    var off = Math.round((m - s) / m * 100);
    return '<span class="price">' + rupee(s) + '</span> <span class="mrp">' + rupee(m) + '</span> <span class="off">' + off + '% OFF</span>';
  }
  function findByName(name) {
    if (typeof products === "undefined") return null;
    for (var i = 0; i < products.length; i++) { if (String(products[i].Name) === name) return products[i]; }
    return null;
  }
  function applyDiscounts() {
    document.querySelectorAll("#app .prod").forEach(function (card) {
      var nm = card.querySelector(".nm"), pr = card.querySelector(".price");
      if (!nm || !pr || card.querySelector(".mrp")) return;
      var p = findByName(nm.textContent), h = p && priceHtml(p);
      if (h) pr.outerHTML = h;
    });
    var box = document.querySelector("#app .box > p");
    if (box && box.querySelector(".price") && !box.querySelector(".mrp")) {
      var st = box.querySelector("strong"), p2 = st && findByName(st.textContent), h2 = p2 && priceHtml(p2);
      if (h2) box.querySelector(".price").outerHTML = h2;
    }
  }

  // ---- Featured Products (Sheet ke Featured column mein Yes likha ho) + New Arrivals ----
  function addFeatured() {
    if (typeof products === "undefined" || typeof card !== "function") return;
    var latest = document.getElementById("latest");
    if (!latest || document.getElementById("featured")) return;
    var sec = latest.closest("section");
    if (!sec) return;
    var h2 = sec.querySelector("h2");
    if (h2) h2.textContent = "New Arrivals";
    var f = products.filter(function (p) { return String(p.Featured || "").trim().toLowerCase() === "yes"; }).slice(0, 8);
    if (!f.length) return;
    sec.insertAdjacentHTML("beforebegin",
      '<section id="featured"><div class="wrap"><h2>Featured Products</h2><div class="grid">' + f.map(card).join("") + '</div></div></section>');
  }

  // ---- Affiliate links (Sheet ke AffiliateLink column mein link ho to Buy Now button) ----
  function isUrl(u) { return /^https?:\/\//i.test(String(u || "").trim()); }
  function applyAffiliate() {
    if (typeof products === "undefined") return;
    document.querySelectorAll("#app .prod").forEach(function (c) {
      if (c.dataset.aff) return;
      var nm = c.querySelector(".nm"), p = nm && findByName(nm.textContent);
      if (!p || !isUrl(p.AffiliateLink)) return;
      var b = c.querySelector("a.btn, button.btn");
      if (b) b.outerHTML = '<a class="btn dark" href="' + esc2(String(p.AffiliateLink).trim()) + '" target="_blank" rel="sponsored nofollow noopener">Buy Now</a>';
      c.dataset.aff = "1";
    });
    var any = products.some(function (p) { return isUrl(p.AffiliateLink); });
    var fw = document.querySelector("footer .wrap");
    if (any && fw && !document.getElementById("affnote")) {
      fw.insertAdjacentHTML("beforeend", '<p id="affnote" style="font-size:.85rem">Disclosure: Kuch links affiliate links hain. Un par se kharidne par humein chhota commission mil sakta hai, aapko koi extra kharcha nahi hota.</p>');
    }
  }

  // ---- Product detail page: card par click karne par #product/ID ----
  function linkCards() {
    document.querySelectorAll("#app .prod").forEach(function (c) {
      if (c.dataset.nav) return;
      var nm = c.querySelector(".nm"), p = nm && findByName(nm.textContent);
      if (!p) return;
      c.dataset.nav = "1";
      c.style.cursor = "pointer";
      c.addEventListener("click", function (e) {
        if (e.target.closest("a,button")) return;
        location.hash = "product/" + encodeURIComponent(p.ProductID);
      });
    });
  }

  // ---- Photo zoom: photo par click, +/- buttons, mouse wheel, pinch, drag ----
  var zoomEl = null, zoomKey = null;
  function closeZoom() {
    if (zoomEl) { zoomEl.remove(); zoomEl = null; document.body.style.overflow = ""; }
    if (zoomKey) { document.removeEventListener("keydown", zoomKey); zoomKey = null; }
  }
  function openZoom(src) {
    closeZoom();
    var ov = document.createElement("div");
    ov.id = "zoomov";
    ov.innerHTML = '<div class="zbar"><button type="button" data-z="out" aria-label="Zoom out">&minus;</button>' +
      '<button type="button" data-z="in" aria-label="Zoom in">+</button>' +
      '<button type="button" data-z="reset">Reset</button>' +
      '<button type="button" data-z="close" aria-label="Close">&times;</button></div>' +
      '<div class="zstage"><img class="zimg" src="' + esc2(src) + '" alt="Zoom" draggable="false"></div>';
    document.body.appendChild(ov);
    document.body.style.overflow = "hidden";
    var img = ov.querySelector(".zimg"), stage = ov.querySelector(".zstage");
    var sc = 1, tx = 0, ty = 0, pts = {}, startDist = 0, startSc = 1, drag = null, moved = false;
    function apply() { if (sc <= 1) { tx = 0; ty = 0; } img.style.transform = "translate(" + tx + "px," + ty + "px) scale(" + sc + ")"; }
    function setScale(v) { sc = Math.max(1, Math.min(5, v)); apply(); }
    ov.querySelector(".zbar").addEventListener("click", function (e) {
      var z = e.target.getAttribute("data-z");
      if (z === "in") setScale(sc + 0.5);
      else if (z === "out") setScale(sc - 0.5);
      else if (z === "reset") { sc = 1; apply(); }
      else if (z === "close") closeZoom();
    });
    stage.addEventListener("wheel", function (e) { e.preventDefault(); setScale(sc + (e.deltaY < 0 ? 0.3 : -0.3)); }, { passive: false });
    stage.addEventListener("pointerdown", function (e) {
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(pts);
      if (ids.length === 2) {
        var a = pts[ids[0]], b = pts[ids[1]];
        startDist = Math.hypot(a.x - b.x, a.y - b.y); startSc = sc;
      } else { drag = { x: e.clientX - tx, y: e.clientY - ty }; moved = false; }
    });
    stage.addEventListener("pointermove", function (e) {
      if (!pts[e.pointerId]) return;
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(pts);
      if (ids.length === 2) {
        var a = pts[ids[0]], b = pts[ids[1]];
        var d = Math.hypot(a.x - b.x, a.y - b.y);
        if (startDist) { setScale(startSc * d / startDist); moved = true; }
      } else if (drag && sc > 1) {
        var nx = e.clientX - drag.x, ny = e.clientY - drag.y;
        if (Math.abs(nx - tx) + Math.abs(ny - ty) > 3) moved = true;
        tx = nx; ty = ny; apply();
      }
    });
    function up(e) { delete pts[e.pointerId]; drag = null; startDist = 0; }
    stage.addEventListener("pointerup", up);
    stage.addEventListener("pointercancel", up);
    img.addEventListener("click", function () {
      if (moved) { moved = false; return; }
      setScale(sc > 1 ? 1 : 2.5);
    });
    stage.addEventListener("click", function (e) { if (e.target === stage) closeZoom(); });
    zoomKey = function (e) { if (e.key === "Escape") closeZoom(); };
    document.addEventListener("keydown", zoomKey);
    zoomEl = ov;
  }
  window.addEventListener("hashchange", closeZoom);

  function renderDetail(id) {
    var p = null;
    for (var i = 0; i < products.length; i++) { if (String(products[i].ProductID) === id) { p = products[i]; break; } }
    var a = document.getElementById("app");
    window.scrollTo(0, 0);
    if (!p) {
      a.innerHTML = '<section class="pdetail" data-id="' + esc2(id) + '"><div class="wrap"><div class="box"><h2>Product nahi mila</h2><p>Ye product ab available nahi hai.</p><a class="btn dark" href="#shop">Shop All</a></div></div></section>';
      return;
    }
    var imgs = [p.Image, p.Image2, p.Image3, p.Image4].map(function (u) { return String(u || "").trim(); }).filter(isUrl);
    var av = String(p.Availability || "").toLowerCase();
    var ok = av.indexOf("out") < 0 && av.indexOf("no") !== 0 && av !== "unavailable";
    var price = priceHtml(p) || '<span class="price">' + rupee(p.Price) + '</span>';
    var det = String(p.Details || "").split("|").map(function (x) { return x.trim(); }).filter(Boolean);
    var aff = isUrl(p.AffiliateLink) ? String(p.AffiliateLink).trim() : "";
    var btn = aff
      ? '<a class="btn dark" href="' + esc2(aff) + '" target="_blank" rel="sponsored nofollow noopener">Buy Now</a>'
      : (ok ? '<a class="btn dark" href="#order/' + encodeURIComponent(p.ProductID) + '">Order Now</a>' : '<button class="btn" disabled>Out of Stock</button>');
    var gallery = imgs.length
      ? '<img id="pmain" class="pmain" src="' + esc2(imgs[0]) + '" alt="' + esc2(p.Name) + '">' +
        (imgs.length > 1 ? '<div class="pthumbs">' + imgs.map(function (u, k) {
          return '<img class="pthumb' + (k === 0 ? ' on' : '') + '" src="' + esc2(u) + '" data-src="' + esc2(u) + '" alt="Photo ' + (k + 1) + '">';
        }).join("") + '</div>' : '') + '<div class="zhint">Photo par click karke zoom karein</div>'
      : '<div class="noimg pmain">No image</div>';
    a.innerHTML =
      '<section class="pdetail" data-id="' + esc2(id) + '"><div class="wrap">' +
      '<div class="crumbs"><a href="#home">Home</a> / <a href="#cat/' + encodeURIComponent(p.Category) + '">' + esc2(p.Category) + '</a> / ' + esc2(p.Name) + '</div>' +
      '<div class="pd"><div class="pgal">' + gallery + '</div>' +
      '<div class="pinfo"><h1>' + esc2(p.Name) + '</h1>' +
      '<div class="pprice">' + price + '</div>' +
      '<div class="tag ' + (ok ? 'ok' : 'no') + '" style="margin:6px 0">' + (ok ? 'In Stock' : 'Out of Stock') + '</div>' +
      '<p>' + esc2(p.Description) + '</p>' +
      (det.length ? '<ul class="pbul">' + det.map(function (x) { return '<li>' + esc2(x) + '</li>'; }).join("") + '</ul>' : '') +
      (p.Sizes ? '<p><strong>Sizes:</strong> ' + esc2(p.Sizes) + '</p>' : '') +
      (p.Colours ? '<p><strong>Colours:</strong> ' + esc2(p.Colours) + '</p>' : '') +
      '<div class="pbox">Free delivery &bull; Cash on Delivery &bull; 48 ghante mein replacement request</div>' +
      btn + '</div></div></div></section>';
    var pm = document.getElementById("pmain");
    if (pm && pm.tagName === "IMG") pm.onclick = function () { openZoom(pm.src); };
    a.querySelectorAll(".pthumb").forEach(function (t) {
      t.onclick = function () {
        document.getElementById("pmain").src = t.dataset.src;
        a.querySelectorAll(".pthumb").forEach(function (x) { x.classList.remove("on"); });
        t.classList.add("on");
      };
    });
  }

  function addDetail() {
    var h = location.hash.replace(/^#/, "");
    if (h.indexOf("product/") !== 0) return;
    if (typeof products === "undefined" || !products.length) return;
    var id = decodeURIComponent(h.slice(8));
    var cur = document.querySelector("#app .pdetail");
    if (cur && cur.dataset.id === id) return;
    renderDetail(id);
  }

  function refresh() { addTrust(); addFeatured(); applyDiscounts(); applyAffiliate(); linkCards(); addDetail(); }
  var app = document.getElementById("app");
  if (app && window.MutationObserver) {
    new MutationObserver(refresh).observe(app, { childList: true });
  }
  refresh();

  // ---- Favicon: browser tab mein chhota BH icon ----
  var fav = document.createElement("link");
  fav.rel = "icon";
  fav.href = "data:image/svg+xml," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#1b2a41"/>' +
    '<text x="32" y="44" font-size="34" font-weight="800" text-anchor="middle" font-family="Arial,sans-serif" fill="#e9a23b">BH</text></svg>');
  document.head.appendChild(fav);
})();
