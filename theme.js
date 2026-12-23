/* BUYHAVEN theme: Deep Teal + Light Yellow + Orange. index.html mein sabse aakhri script rakhein. */
(function () {
  // Colour yahin badlo
  var TEAL = "#0b4f4a", TEAL2 = "#0f6b63", YELLOW = "#fff3c4", CREAM = "#fffbea", ORANGE = "#c95f08", BRIGHT = "#f59e2b", INK = "#163230";

  var rules = [
    ["header", "background:" + TEAL],
    [".logo", "color:#fff"],
    [".logo span", "color:#ffd766"],
    [".ann", "background:" + TEAL + ";color:" + YELLOW],
    [".catbar", "background:" + YELLOW],
    [".catbar a, .catbar .ddtop", "color:" + TEAL],
    [".catbar a:hover, .catbar a.on, .catbar .ddtop.on", "color:#a34d05;border-bottom-color:" + BRIGHT],
    [".hsearch", "border-color:" + BRIGHT],
    [".hsearch button", "background:" + BRIGHT + ";color:" + INK],
    [".hlogin", "color:" + TEAL],
    [".hcart .cn, .dbadge", "background:" + ORANGE + ";color:#fff"],
    [".btn.dark, .pdetail #cb_add", "background:" + TEAL2 + ";color:#fff"],
    ['.prod a.btn[href^="#order/"], .pdetail a.btn[href^="#order/"], .prod a.btn.buy-now, .pdetail a.btn.buy-now, #ck_go, .csum a.btn.dark', "background:" + ORANGE + ";color:#fff;box-shadow:0 6px 14px rgba(201,95,8,.3)"],
    [".prod .cartbtn", "background:#fff;color:" + TEAL + ";border:2px solid " + TEAL2],
    [".prod .cartbtn:hover", "background:" + TEAL2 + ";color:#fff"],
    [".btn[disabled]", "background:#c9ced8;color:#fff;box-shadow:none"],
    [".off", "color:#a34d05;background:none"],
    [".prod .ct", "color:" + TEAL2],
    [".bs1", "background:linear-gradient(120deg," + TEAL + "," + TEAL2 + ")"],
    [".bs2", "background:linear-gradient(120deg," + TEAL + "," + ORANGE + ")"],
    [".bs3", "background:linear-gradient(120deg," + TEAL2 + "," + TEAL + ")"],
    [".bs4", "background:linear-gradient(120deg," + ORANGE + "," + TEAL + ")"],
    [".bslide .btn", "background:" + YELLOW + ";color:" + TEAL],
    [".bslider .bdot.on", "background:" + BRIGHT],
    ["#offerbar", "background-image:linear-gradient(90deg," + TEAL + "," + TEAL2 + "," + ORANGE + "," + TEAL2 + "," + TEAL + ")"],
    [".bh-trend", "background:" + ORANGE + ";color:#fff;box-shadow:0 4px 12px rgba(201,95,8,.3)"],
    ["section h2::before, .ctr::after", "background:" + BRIGHT],
    ["footer", "background:#083b37;color:#f5ecc8"],
    ["footer a", "color:" + YELLOW],
    ["footer .fh", "color:#ffd766"]
  ];

  function important(body) { return body.split(";").map(function (d) { return d + "!important"; }).join(";"); }
  var css = ":root,html[data-theme]{" + important("--brand:" + TEAL2 + ";--brand-d:" + TEAL + ";--bg:" + CREAM + ";--line:#eadfb8;--ink:" + INK + ";--mute:#566a66") + "}" +
    "html body{" + important("background:" + CREAM + ";color:" + INK) + "}";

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
  meta.content = TEAL;
  document.head.appendChild(meta);
})();
