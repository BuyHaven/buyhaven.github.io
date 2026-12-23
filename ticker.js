/* BUYHAVEN: menu ke niche chalne wali colourful offer line */
(function () {
  // Offer ka text yahin badlo
  var OFFERS = [
    "COD Available | Pay Cash on Delivery",
    "UP TO 50% OFF",
    "Shop \u20B9699 & Above, Get FREE Shipping!",
    "COD Free | No Extra COD Charges"
  ];

  var header = document.querySelector("header");
  if (!header || document.getElementById("offerbar")) return;

  var st = document.createElement("style");
  st.textContent =
    "#offerbar{overflow:hidden;background:linear-gradient(90deg,#ff416c,#ff9f1c,#16a085,#2196f3,#8e44ad,#ff416c);background-size:300% 100%;animation:obcolor 12s linear infinite}" +
    "#offerbar .obtrack{display:flex;width:max-content;animation:obmove 30s linear infinite}" +
    "#offerbar:hover .obtrack{animation-play-state:paused}" +
    "#offerbar .obset{display:flex;flex:none}" +
    "#offerbar a{display:flex;align-items:center;gap:40px;padding:10px 0 10px 40px;color:#fff;font-weight:800;font-size:.9rem;letter-spacing:.3px;white-space:nowrap;text-shadow:0 1px 3px rgba(0,0,0,.35)}" +
    "#offerbar a::after{content:'\u2726';font-size:.75rem;opacity:.85}" +
    "@keyframes obmove{to{transform:translateX(-50%)}}" +
    "@keyframes obcolor{to{background-position:300% 0}}" +
    "@media(prefers-reduced-motion:reduce){#offerbar,#offerbar .obtrack{animation:none}#offerbar .obtrack{width:auto;flex-wrap:wrap;justify-content:center}#offerbar .obset+.obset{display:none}}" +
    /* niche wali chalti patti aur purani upar wali patti band */
    "#trustbar,.trust,#annbar,.ann{display:none!important}";
  document.head.appendChild(st);

  var items = OFFERS.map(function (t) {
    return '<a href="#shop">' + t.replace(/&/g, "&amp;") + "</a>";
  }).join("");
  var set = '<div class="obset">' + items + items + "</div>";

  var bar = document.createElement("div");
  bar.id = "offerbar";
  bar.innerHTML = '<div class="obtrack">' + set + set + "</div>";
  header.insertAdjacentElement("afterend", bar);
})();
