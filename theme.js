/* BUYHAVEN: Deep Teal theme. index.html mein sabse aakhri script rakhein. */
(function () {
  var css = `
  :root,html[data-theme]{--brand:#0b6e6e;--brand-d:#064e4e;--accent:#14b8a6;--bg:#f2f8f8;--line:#d6e8e7;--ink:#10292b;--mute:#56706f;--warm:#e6f4f3}
  html body{background:#f2f8f8}
  html body header{background:linear-gradient(90deg,#043b3b,#0b5d5e 55%,#0b6e6e)!important}
  html body .ann{background:#043b3b!important;color:#d5f5f0!important}
  html body .catbar{background:#fff}
  html body .catbar a:hover,html body .catbar a.on{color:#0b6e6e;border-bottom-color:#0b6e6e}
  html body .hsearch button{background:#043b3b!important;color:#fff!important}
  html body .hlogin{color:#0b5d5e!important}

  html body .btn:not(.share):not(.cartbtn):not([disabled]),
  html body .prod a.btn[href^="#order/"],html body .pdetail a.btn[href^="#order/"],
  html body .prod a.btn.buy-now,html body .pdetail a.btn.buy-now,html body .pdetail #cb_add{
    background:linear-gradient(135deg,#0f8a85,#064e4e)!important;color:#fff!important;border-color:transparent!important;
    box-shadow:0 6px 14px rgba(6,78,78,.28)!important}
  html body .btn:not(.share):not(.cartbtn):not([disabled]):hover,
  html body .prod a.btn[href^="#order/"]:hover,html body .pdetail a.btn[href^="#order/"]:hover,html body .pdetail #cb_add:hover{
    background:linear-gradient(135deg,#0b6e6e,#043b3b)!important}
  html body .prod .cartbtn{background:#fff!important;color:#0b6e6e!important;border:2px solid #0b6e6e!important}
  html body .prod .cartbtn:hover{background:#0b6e6e!important;color:#fff!important}
  html body .bslide .btn{background:#fff!important;color:#064e4e!important}

  html body .bs1{background:linear-gradient(120deg,#043b3b,#0f8a85)}
  html body .bs2{background:linear-gradient(120deg,#064e4e,#14a394)}
  html body .bs3{background:linear-gradient(120deg,#032f33,#0b6e6e)}
  html body .bs4{background:linear-gradient(120deg,#0b5d5e,#149e8c)}
  html body .bslider.imgmode .bdot.on{background:#0b6e6e!important}

  html body .dbadge{background:#f59e0b!important;color:#231a02!important}
  html body .off,html body .tag.ok,html body .free{color:#0b8a6f}
  html body section h2::before,html body .ctr::after{background:#0b6e6e}
  html body .bh-trend{background:linear-gradient(135deg,#14b8a6,#0b6e6e)!important;box-shadow:0 4px 12px rgba(11,110,110,.35)!important}
  html body .bh-scroll-prev:hover,html body .bh-scroll-next:hover{background:#0b6e6e!important;color:#fff!important}
  html body .cat:hover{background:#0b6e6e;color:#fff;border-color:#0b6e6e}
  html body footer{background:#032f33;color:#b9dcd8}
  `;
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var m = document.querySelector('meta[name="theme-color"]');
  if (!m) { m = document.createElement("meta"); m.name = "theme-color"; document.head.appendChild(m); }
  m.content = "#043b3b";
})();
