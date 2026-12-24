/* BUYHAVEN theme: Off-White + Dark Pink + Green Order button. index.html mein sabse aakhri script rakhein. */
(function () {
  // Colour yahin badlo
  var PINK = "#9d174d", PINK2 = "#be185d", BORDER = "#d98aab", SOFT = "#fcebf2",
      PAGE = "#faf7f2", CARD = "#fffdfa", GREEN = "#15803d", GREEN2 = "#166534", INK = "#26151d";

  var rules = [
    ["header", "background:" + PINK + ";box-shadow:0 2px 10px rgba(157,23,77,.25)"],
    [".logo", "color:#fff"],
    [".logo span", "color:#ffd3e3"],
    [".ann", "background:#6f0f36;color:#ffe4ee"],
    [".catbar", "background:" + CARD + ";border-bottom:1px solid " + BORDER],
    [".catbar a, .catbar .ddtop", "color:" + INK],
    [".catbar a:hover, .catbar a.on, .catbar .ddtop.on", "color:" + PINK + ";border-bottom-color:" + PINK],
    [".hsearch", "background:#fff;border:2px solid #fff"],
    [".hsearch button", "background:transparent;color:" + PINK],
    [".hlogin", "color:" + PINK],
    [".hcart .cn", "background:#fff;color:" + PINK],

    [".prod", "background:" + CARD + ";border:1px solid " + BORDER + ";border-radius:14px;box-shadow:none"],
    [".prod:hover", "border-color:" + PINK + ";box-shadow:0 10px 24px rgba(157,23,77,.14)"],
    [".prod img, .prod .noimg", "background:" + CARD],
    [".panel > .wrap", "background:" + PAGE + ";border:1px solid " + BORDER + ";border-radius:14px;box-shadow:none"],
    [".box, .fside, .sorttabs, .csum, .crow, .trkbox, .pmain, .cat", "background:" + CARD + ";border:1px solid " + BORDER],
    ["input, select, textarea", "border-color:" + BORDER],
    [".hsearch input", "border:0"],
    [".dbadge", "background:" + PINK + ";color:#fff"],
    [".off", "color:" + GREEN + ";background:none"],
    [".prod .ct", "color:" + PINK2],

    [".btn.dark, .pdetail #cb_add", "background:" + PINK + ";color:#fff;box-shadow:none"],
    ['.prod a.btn[href^="#order/"], .pdetail a.btn[href^="#order/"], .prod a.btn.buy-now, .pdetail a.btn.buy-now, #ck_go, .csum a.btn.dark', "background:" + GREEN + ";color:#fff;box-shadow:0 5px 12px rgba(21,128,61,.28)"],
    ['.prod a.btn[href^="#order/"]:hover, .pdetail a.btn[href^="#order/"]:hover, #ck_go:hover', "background:" + GREEN2],
    [".prod .cartbtn", "background:" + CARD + ";color:" + PINK + ";border:1.5px solid " + PINK],
    [".prod .cartbtn:hover", "background:" + SOFT + ";color:" + PINK],
    [".btn[disabled]", "background:#c9ced8;color:#fff;box-shadow:none"],

    [".bs1", "background:linear-gradient(120deg," + PINK + "," + PINK2 + ")"],
    [".bs2", "background:linear-gradient(120deg,#6f0f36," + PINK2 + ")"],
    [".bs3", "background:linear-gradient(120deg," + PINK2 + ",#db2777)"],
    [".bs4", "background:linear-gradient(120deg," + PINK + ",#6f0f36)"],
    [".bslide .btn", "background:#fff;color:" + PINK],
    ["#offerbar", "background-image:linear-gradient(90deg,#6f0f36," + PINK2 + "," + PINK + "," + PINK2 + ",#6f0f36)"],
    [".bh-trend", "background:" + PINK + ";color:#fff;box-shadow:none"],
    ["section h2::before, .ctr::after", "background:" + PINK],
    ["footer", "background:#4c0a26;color:#f6d5e2"],
    ["footer a", "color:#fff"],
    ["footer .fh", "color:#f3a9c5"]
  ];

  function important(body) { return body.split(";").map(function (d) { return d + "!important"; }).join(";"); }
  var css = ":root,html[data-theme]{" + important("--brand:" + PINK + ";--brand-d:#6f0f36;--bg:" + PAGE + ";--line:#eccbd9;--ink:" + INK + ";--mute:#715c66") + "}" +
    "html body{" + important("background:" + PAGE + ";color:" + INK) + "}";

  rules.forEach(function (r) {
    var selector = r[0].split(", ").map(function (s) { return "html body " + s; }).join(",");
    css += selector + "{" + important(r[1]) + "}";
  });

  var st = document.createElement("style");
  st.id = "bh-theme";
  st.textContent = css;
  document.head.appendChild(st);

  document.querySelectorAll('meta[name="theme-color"]').forEach(function (m) { m.remove(); });
  var meta = document.createElement("meta");
  meta.name = "theme-color";
  meta.content = PINK;
  document.head.appendChild(meta);
})();
