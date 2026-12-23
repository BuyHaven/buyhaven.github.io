/* BUYHAVEN design upgrade: WhatsApp button, trust strip, product card hover, back-to-top */
(function () {
  // Resolve banner assets relative to this script file (works on GitHub Pages routes too).
  var BH_SCRIPT = document.currentScript || document.querySelector('script[src*="design.js"]');
  var SCRIPT_BASE = BH_SCRIPT && BH_SCRIPT.src
    ? new URL(".", BH_SCRIPT.src).href
    : new URL("/", window.location.origin).href;
  // ---- Line icons (professional SVG, emoji nahi) ----
  var ICONS = {
    truck: '<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
    cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
    replace: '<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',
    chat: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    bag: '<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    sun: '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>',
    box: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>'
  };
  function ico(p) {
    return '<svg class="ico" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
  }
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
  /* ===== Strawberry theme ===== */
  :root{--ink:#0b2a3c;--bg:#f3f9fc;--line:#d5e6ee;--brand:#0369a1;--brand-d:#064e7a;--warm:#8fd3e8;--mute:#5b6b78}
  body{background:var(--bg)}
  header{background:linear-gradient(90deg,#064e7a,#0369a1)}
  .logo span{color:#cfe8f3}
  nav a{color:#e3f3fa}
  .hero{display:none}
  .btn{background:var(--warm);color:#0b2a3c}
  .btn.dark{background:var(--brand);color:#fff}
  .btn.dark:hover{background:var(--brand-d)}
  .off{background:#e0f2fa;color:#0369a1}
  input:focus,select:focus,textarea:focus{outline:2px solid var(--brand);border-color:var(--brand)}
  footer{background:var(--ink);color:#b4d3e1}
  footer a{color:#fff}
  .cat{border-left-color:var(--brand)}
  .cat:hover{border-left-color:var(--warm)}
  .ann{background:#0b2a3c;color:#cfe8f3;text-align:center;font-size:.85rem;padding:7px 12px;font-weight:600;letter-spacing:.2px}
  .bslider{position:relative;overflow:hidden;min-height:280px}
  .bslide{position:absolute;inset:0;display:flex;align-items:center;opacity:0;transition:opacity .6s;color:#fff;pointer-events:none}
  .bslide.on{opacity:1;z-index:1;pointer-events:auto}
  .bslide .wrap{width:100%;position:relative;z-index:2}
  .bslide h1{font-size:clamp(1.8rem,5vw,3.1rem);font-weight:800;margin:0 0 10px}
  .bslide p{max-width:520px;font-size:1.05rem;color:#e3f3fa;margin:0 0 18px}
  .bslide .btn{background:#fff;color:var(--brand);padding:13px 26px}
  .bslide::before{content:"";position:absolute;right:-60px;top:-60px;width:340px;height:340px;border-radius:50%;background:rgba(255,255,255,.10)}
  .bslide::after{content:"";position:absolute;right:140px;bottom:-90px;width:240px;height:240px;border-radius:50%;background:rgba(255,255,255,.08)}
  .bs1{background:linear-gradient(120deg,#064e7a,#1a9c8a)}
  .bs2{background:linear-gradient(120deg,#075985,#22a58b)}
  .bs3{background:linear-gradient(120deg,#064e7a,#0369a1)}
  .bs4{background:linear-gradient(120deg,#075985,#2bb39a)}
  .bnav{position:absolute;top:50%;transform:translateY(-50%);z-index:5;background:rgba(255,255,255,.85);color:var(--brand);border:0;width:38px;height:38px;border-radius:50%;font-size:1.4rem;line-height:1;cursor:pointer}
  .bprev{left:10px}.bnext{right:10px}
  .bdots{position:absolute;bottom:12px;left:0;right:0;text-align:center;z-index:5}
  .bdot{display:inline-block;width:9px;height:9px;border-radius:50%;background:rgba(255,255,255,.5);margin:0 4px;cursor:pointer;border:0;padding:0}
  .bdot.on{background:#fff;width:24px;border-radius:6px}
  @media(max-width:560px){.bslider{min-height:300px}.bnav{display:none}.bslide::before{width:220px;height:220px}}
  .btn.share{background:#fff;color:#128c4a;border:2px solid #25d366;margin-top:8px}
  .tl{list-style:none;margin:12px 0;padding:0}
  .tl li{position:relative;padding:0 0 14px 30px;color:#8a97a1;font-weight:500}
  .tl li::before{content:"";position:absolute;left:9px;top:20px;bottom:-2px;width:2px;background:var(--line)}
  .tl li:last-child::before{display:none}
  .tl .dot{position:absolute;left:0;top:2px;width:20px;height:20px;border-radius:50%;background:#fff;border:2px solid var(--line)}
  .tl li.done{color:var(--ink)}
  .tl li.done .dot{background:var(--brand);border-color:var(--brand)}
  .tl li.done::before{background:var(--brand)}
  .tl li.cur{color:var(--brand);font-weight:800}
  .tl li.cur .dot{background:#fff;border-color:var(--brand);box-shadow:0 0 0 4px #d6eef7}
  .sbadge{display:inline-block;background:#e0f2fa;color:#0369a1;font-weight:800;font-size:.85rem;padding:3px 10px;border-radius:999px}
  .sbadge.bad{background:#fde8e8;color:#9b1c1c}
  .sbadge.okk{background:#e3f6ec;color:#15803d}
  .trkbox{border:1px solid var(--line);border-radius:10px;padding:14px;margin:14px 0;background:#fff}
  /* ===== Marketplace look ===== */
  :root{--ink:#1f1f2b;--bg:#f4f4f8;--line:#d5e6ee;--brand:#0369a1;--brand-d:#075985;--warm:#e0f2fa;--mute:#6b6b7b}
  body{background:var(--bg)}
  header{background:#fff;color:var(--ink);box-shadow:0 2px 12px rgba(31,31,43,.08)}
  .logo{color:var(--ink)}.logo span{color:var(--brand)}
  nav a{color:#3a3a4a}nav a:hover{background:#e6f4fa;color:var(--brand)}
  .hsearch{flex:1;min-width:220px;max-width:620px;display:flex;border:2px solid var(--brand);border-radius:10px;overflow:hidden;background:#fff}
  .hsearch input{border:0;border-radius:0;padding:11px 14px;min-width:0}
  .hsearch input:focus{outline:0;border:0}
  .hsearch button{background:var(--brand);color:#fff;border:0;padding:0 18px;font-size:1.05rem;cursor:pointer}
  @media(max-width:760px){.hsearch{order:3;flex:1 1 100%;max-width:none}}
  .catbar{border-top:1px solid var(--line);background:#fff}
  .catbar .wrap{display:flex;gap:4px;overflow-x:auto;padding-top:0;padding-bottom:0;scrollbar-width:none}
  .catbar a{flex:0 0 auto;padding:11px 14px;font-size:.9rem;font-weight:600;color:#3a3a4a;border-bottom:3px solid transparent;white-space:nowrap}
  .catbar a:hover{color:var(--brand)}
  .catbar a.on{color:var(--brand);border-bottom-color:var(--brand)}
  .catbar .hi{display:none}
  .btn{background:var(--brand);color:#fff;border-radius:10px}
  .btn:hover{background:var(--brand-d);filter:none}
  .prod{background:#fff;border:1px solid var(--line);border-radius:12px;position:relative}
  .prod:hover{box-shadow:0 12px 28px rgba(31,31,43,.12)}
  .prod .in{padding:12px 14px 14px}
  .prod .nm{font-weight:600;font-size:.98rem;color:var(--ink)}
  .prod .ct{text-transform:uppercase;letter-spacing:.4px;font-size:.7rem;color:var(--mute)}
  .price{color:var(--ink);font-size:1.2rem;font-weight:800}
  .off{background:none;color:#16a34a;padding:0;font-size:.85rem;font-weight:700;margin-left:4px}
  .dbadge{position:absolute;top:10px;left:10px;z-index:2;background:var(--brand);color:#fff;font-size:.72rem;font-weight:800;padding:3px 8px;border-radius:6px}
  .tag.ok{color:#16a34a}
  section h2::before{content:"";display:inline-block;width:5px;height:1em;background:var(--brand);border-radius:3px;margin-right:10px;vertical-align:-.12em}
  .cat:hover{border-color:var(--brand);box-shadow:0 6px 16px rgba(3,105,161,.15)}
  .ann{background:var(--brand);color:#fff}
  .ann .hi{color:#fff}
  .trust{border-bottom:1px solid var(--line)}
  footer{background:#1f1f2b}
  /* ===== Compact category tiles + richer colours ===== */
  :root{--bg:#f3f8fa}
  .cats{grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:12px}
  .cat{background:#fff;border:1px solid var(--line);border-radius:14px;padding:14px 8px 12px;font-size:.84rem;font-weight:600;text-align:center;line-height:1.3}
  .catico{display:flex;flex-direction:column;align-items:center;gap:8px}
  .cic{width:52px;height:52px;border-radius:50%;background:#e0f2fa;display:flex;align-items:center;justify-content:center;font-size:1.5rem;flex:0 0 auto;transition:transform .2s}
  .cat:hover .cic{transform:scale(1.1)}
  .cat:nth-child(9n+2) .cic{background:#e6f0ff}.cat:nth-child(9n+3) .cic{background:#fff1cf}
  .cat:nth-child(9n+4) .cic{background:#dff5e8}.cat:nth-child(9n+5) .cic{background:#efe3ff}
  .cat:nth-child(9n+6) .cic{background:#ffe6dc}.cat:nth-child(9n+7) .cic{background:#dcf4f8}
  .cat:nth-child(9n+8) .cic{background:#fde2e2}.cat:nth-child(9n+9) .cic{background:#eaf5cf}
  .btn.dark{background:linear-gradient(135deg,#0b86c4,#0369a1)}
  .btn.dark:hover{background:linear-gradient(135deg,#0a75ad,#064e7a)}
  .dbadge{background:linear-gradient(135deg,#0b86c4,#0369a1)}
  .ann{background:linear-gradient(90deg,#0369a1,#0b86c4)}
  .bs1{background:linear-gradient(120deg,#0369a1,#22a58b)}
  .bs2{background:linear-gradient(120deg,#075985,#2bb39a)}
  .bs3{background:linear-gradient(120deg,#075985,#2bb39a)}
  .bs4{background:linear-gradient(120deg,#2aa88e,#1a9c8a)}
  section{padding:28px 0}
  h2{font-size:1.35rem}
  /* ===== Category bar: kate nahi, poori dikhe ===== */
  .catbar a{padding:10px 13px;font-size:.88rem}
  @media(min-width:761px){.catbar .wrap{flex-wrap:wrap;overflow:visible;gap:0 2px}}
  @media(max-width:760px){.catbar .wrap{-webkit-mask-image:linear-gradient(to right,#000 88%,transparent);mask-image:linear-gradient(to right,#000 88%,transparent);padding-right:30px}}
  /* ===== Bold strawberry header + single search bar ===== */
  :root{--bg:#f1f8fb}
  header{background:linear-gradient(90deg,#064e7a,#0369a1 55%,#22a58b);box-shadow:0 3px 14px rgba(6,78,122,.25)}
  .logo{color:#fff}.logo span{color:#d6eef7}
  nav a{color:#fff}nav a:hover{background:rgba(255,255,255,.2);color:#fff}
  .hsearch{border:0;box-shadow:0 2px 8px rgba(0,0,0,.15)}
  .hsearch button{background:#064e7a}
  .catbar{background:#fff}
  .ann{background:#0b2a3c;color:#cfe8f3}
  .ann .hi{color:#cfe8f3}
  footer{background:#0b2a3c;color:#b4d3e1}
  .tools #q{display:none}
  .tools select{flex:1;min-width:180px}
  /* ===== Category tiles: sirf text (icon nahi) + trust strip bottom mein ===== */
  .cic{display:none}
  .cats{grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px}
  .cat{text-align:left;padding:14px 16px;font-size:.92rem;font-weight:600;border-left:4px solid var(--brand);border-radius:10px}
  .cat:hover{border-color:var(--brand)}
  .trust{border-top:1px solid var(--line);border-bottom:0;margin-top:30px}
  footer{margin-top:0}
  /* ===== Mamaearth-style layout (rang wahi strawberry) ===== */
  header nav a[href="#home"],header nav a[href="#shop"],header nav a[href="#about"],header nav a[href="#contact"]{display:none}
  .hsearch{max-width:720px}
  .catbar .wrap{justify-content:center}
  .ctr{text-align:center}
  .ctr::before{display:none}
  .ctr::after{content:"";display:block;width:56px;height:3px;background:var(--brand);margin:8px auto 0;border-radius:3px}
  .cats{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}
  .cat{flex:0 0 auto;background:#fff;border:1px solid #bcdceb;border-left:1px solid #bcdceb;border-radius:999px;padding:10px 20px;font-size:.9rem;font-weight:600;text-align:center;color:var(--ink)}
  .cat:hover{background:var(--brand);color:#fff;border-color:var(--brand);box-shadow:none}
  #featured .grid,#latest .grid{display:flex;overflow-x:auto;scroll-snap-type:x proximity;gap:16px;padding:4px 2px 12px;scrollbar-width:thin}
  #featured .prod,#latest .prod{flex:0 0 clamp(200px,22vw,250px);scroll-snap-align:start}
  .vall{text-align:center;margin-top:14px}
  .vall .btn{display:inline-block;width:auto;padding:12px 34px;border-radius:999px}
  .prod{border:0;border-radius:16px;overflow:hidden;box-shadow:0 2px 10px rgba(31,31,43,.08)}
  .prod:hover{box-shadow:0 14px 30px rgba(31,31,43,.16)}
  .prod img,.prod .noimg{background:#eef5f8;border-bottom:0;padding:12px}
  .prod .ct{color:var(--brand);font-weight:700}
  .prod .ds{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:.82rem}
  .prod .btn{border-radius:10px;padding:11px;font-weight:700}
  .fcols{grid-template-columns:1.4fr 1fr 1fr 1.2fr;gap:28px}
  @media(max-width:760px){.fcols{grid-template-columns:1fr 1fr}}
  .fh{font-weight:800;color:#fff;font-size:.9rem;margin-bottom:10px;text-transform:uppercase;letter-spacing:.6px}
  .ftag{color:#cfe8f3;margin:0 0 10px}
  .bottomnav{display:none}
  @media(max-width:760px){
    .bottomnav{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:60;background:#fff;border-top:1px solid var(--line);padding:6px 0 calc(6px + env(safe-area-inset-bottom,0px));box-shadow:0 -4px 14px rgba(0,0,0,.08)}
    .bottomnav a{flex:1;text-align:center;font-size:.72rem;font-weight:700;color:#555}
    .bottomnav span{display:block;font-size:1.25rem}
    body{padding-bottom:66px}
    .wa{bottom:calc(78px + env(safe-area-inset-bottom,0px))}
  }
  /* ===== Header top links, Clothing dropdown, neat category tiles ===== */
  header nav a[href="#about"],header nav a[href="#contact"]{display:block}
  header nav a{padding:8px 11px}
  .hsearch{max-width:560px}
  .dd{position:relative;flex:0 0 auto}
  .catbar .ddtop{display:block;padding:10px 13px;font-size:.88rem;font-weight:600;color:#3a3a4a;border-bottom:3px solid transparent;cursor:pointer;white-space:nowrap}
  .dd:hover .ddtop,.dd:focus-within .ddtop{color:var(--brand)}
  .catbar .ddtop.on{color:var(--brand);border-bottom-color:var(--brand)}
  .ddmenu{display:none;position:absolute;top:100%;left:0;z-index:30;min-width:210px;background:#fff;border:1px solid var(--line);border-radius:12px;box-shadow:0 14px 30px rgba(31,31,43,.16);padding:6px}
  .dd:hover .ddmenu,.dd:focus-within .ddmenu{display:block}
  .catbar .ddmenu a{display:block;padding:10px 14px;border-bottom:0;border-radius:8px;color:#3a3a4a}
  .catbar .ddmenu a:hover{background:#e6f4fa;color:var(--brand)}
  .catbar a.mob{display:none}
  @media(max-width:760px){.dd{display:none}.catbar a.mob{display:block}}
  .cats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
  .cat{display:flex;align-items:center;justify-content:center;min-height:68px;border-radius:14px;padding:14px 12px;font-size:1rem;font-weight:700;background:#fff;border:1px solid #bcdceb;box-shadow:0 2px 8px rgba(3,105,161,.06);transition:all .2s}
  .cat:hover{background:linear-gradient(135deg,#0b86c4,#0369a1);color:#fff;border-color:transparent;transform:translateY(-2px);box-shadow:0 10px 22px rgba(3,105,161,.25)}
  @media(max-width:760px){.cats{grid-template-columns:repeat(2,1fr)!important}.cat{min-height:56px;font-size:.92rem}}
  .bslider.imgmode{min-height:0;aspect-ratio:1600/520;max-height:520px}
  .bslide.bimg{background:#e4f1f6}
  .bslide.bimg::before,.bslide.bimg::after{display:none}
  .bslide.bimg a{display:block;width:100%;height:100%}
  .bslide.bimg img{width:100%;height:100%;object-fit:cover;display:block}
  @media(max-width:560px){.bslider.imgmode{aspect-ratio:16/9}}
  /* ===== Sky blue + sea green theme, ticker, icons ===== */
  :root{--ink:#14232e;--bg:#f1f8fb;--line:#d5e6ee;--brand:#0369a1;--brand-d:#075985;--mute:#5b6b78}
  header{background:linear-gradient(90deg,#064e7a,#0369a1 55%,#1a9c8a);box-shadow:0 3px 14px rgba(6,78,122,.25)}
  .ann{background:#0b2a3c;color:#cfe8f3}
  .btn.dark{background:linear-gradient(135deg,#0b86c4,#0369a1)}
  .btn.dark:hover{background:linear-gradient(135deg,#0a75ad,#075985)}
  .dbadge{background:linear-gradient(135deg,#1aa388,#0f8a72)}
  .off,.tag.ok,.free{color:#0f8a72}
  .bs1{background:linear-gradient(120deg,#064e7a,#1a9c8a)}
  .bs2{background:linear-gradient(120deg,#0369a1,#2bb39a)}
  .bs3{background:linear-gradient(120deg,#075985,#0b86c4)}
  .bs4{background:linear-gradient(120deg,#0f8a72,#0369a1)}
  .cat:hover{background:linear-gradient(135deg,#0b86c4,#0369a1);color:#fff}
  .ctr::after{background:linear-gradient(90deg,#0369a1,#1a9c8a)}
  footer{background:#0b2a3c;color:#b4d3e1}
  .ico{flex:none;vertical-align:middle}
  .hcart .ico{width:26px;height:26px}
  .hsearch button .ico{width:20px;height:20px}
  .bottomnav svg.ico{display:block;margin:0 auto 2px;width:22px;height:22px}
  .trust{overflow:hidden;background:#fff;border-top:1px solid var(--line);border-bottom:0;margin-top:30px}
  .ttrack{display:flex;width:max-content;animation:tmove 45s linear infinite}
  .trust:hover .ttrack{animation-play-state:paused}
  .tset{display:flex;flex:none}
  .titem{display:flex;align-items:center;gap:12px;padding:16px 38px;white-space:nowrap}
  .titem .ic{display:flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:50%;background:#e6f4fa;color:#0369a1}
  .titem .ic .ico{width:22px;height:22px}
  .titem b{display:block;font-size:.92rem;color:var(--ink)}
  .titem small{display:block;font-size:.78rem;color:var(--mute);font-weight:500}
  @keyframes tmove{to{transform:translateX(-50%)}}
  @media(prefers-reduced-motion:reduce){.ttrack{animation:none;width:auto;flex-wrap:wrap}.tset:last-child{display:none}}
  /* ===== Home: category section hata diya, Top Deals, dark mode ===== */
  #app > section:has(.cats){display:none}
  #deals .grid{display:flex;overflow-x:auto;scroll-snap-type:x proximity;gap:16px;padding:4px 2px 12px;scrollbar-width:thin}
  #deals .prod{flex:0 0 clamp(200px,22vw,250px);scroll-snap-align:start}
  .themebtn{order:4;background:transparent;border:1.5px solid rgba(255,255,255,.7);color:#fff;border-radius:50%;width:38px;height:38px;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}
  .themebtn:hover{background:rgba(255,255,255,.18)}
  .hacts{order:5}
  html[data-theme="dark"]{--ink:#e6eef3;--bg:#0e1a22;--line:#223644;--mute:#93a7b5;--brand:#38b6ee;--brand-d:#7fd0f5;color-scheme:dark}
  html[data-theme="dark"] body{background:#0e1a22;color:#e6eef3}
  html[data-theme="dark"] .prod,html[data-theme="dark"] .box,html[data-theme="dark"] .crow,html[data-theme="dark"] .csum,html[data-theme="dark"] .acctnav,
  html[data-theme="dark"] .ordcard,html[data-theme="dark"] .addr,html[data-theme="dark"] .trkbox,html[data-theme="dark"] .pbox,html[data-theme="dark"] .catbar,
  html[data-theme="dark"] .trust,html[data-theme="dark"] .hmenu,html[data-theme="dark"] .ddmenu,html[data-theme="dark"] .cqty button,html[data-theme="dark"] .pthumb,
  html[data-theme="dark"] input,html[data-theme="dark"] select,html[data-theme="dark"] textarea{background:#15252f;color:#e6eef3;border-color:#223644}
  html[data-theme="dark"] .hsearch{background:#15252f}
  html[data-theme="dark"] .hsearch input{background:transparent;color:#e6eef3}
  html[data-theme="dark"] ::placeholder{color:#7f95a4}
  html[data-theme="dark"] .catbar a,html[data-theme="dark"] .ddtop,html[data-theme="dark"] .ddmenu a,html[data-theme="dark"] .hmenu a,html[data-theme="dark"] .acctnav a{color:#c9dbe6}
  html[data-theme="dark"] .catbar a.on,html[data-theme="dark"] .catbar .ddtop.on{color:#38b6ee}
  html[data-theme="dark"] .prod .nm,html[data-theme="dark"] .price,html[data-theme="dark"] .titem b,html[data-theme="dark"] .cname{color:#e6eef3}
  html[data-theme="dark"] .titem .ic{background:#1d3342;color:#38b6ee}
  html[data-theme="dark"] .acctnav a.on,html[data-theme="dark"] .acctnav a:hover,html[data-theme="dark"] .ddmenu a:hover,html[data-theme="dark"] .hmenu a:hover{background:#1d3342;color:#38b6ee}
  html[data-theme="dark"] .cartbtn{background:#15252f!important;color:#38b6ee!important}
  html[data-theme="dark"] .bottomnav{background:#15252f;border-top-color:#223644}
  html[data-theme="dark"] .bottomnav a{color:#c9dbe6}
  html[data-theme="dark"] .btn.share{background:#15252f;color:#4ade80}
  html[data-theme="dark"] .tl .dot{background:#15252f}
  .hero .btn{padding:14px 28px;font-size:1.05rem}
  .nm{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  `;
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  // ---- BuyHaven marketplace refresh: Flipkart/Myntra-inspired, original branding ----
  var marketStyle = document.createElement("style");
  marketStyle.textContent = `
    :root{
      --ink:#203047;--bg:#fffdf9;--line:#e9e3da;--brand:#173f5f;
      --brand-d:#102f49;--warm:#ff6b5f;--mute:#687386;
    }
    body{background:var(--bg);color:var(--ink)}
    header{
      background:#173f5f;
      box-shadow:0 2px 10px rgba(20,45,90,.16);
      color:#fff;position:relative;z-index:40
    }
    header .bar{min-height:68px;gap:18px;padding-top:10px;padding-bottom:10px}
    .logo{color:#fff;font-weight:900;letter-spacing:-.7px}
    .logo span{color:#ffe36e}
    header nav{gap:4px}
    header nav a{color:#fff;font-weight:650;border-radius:5px;padding:9px 10px}
    header nav a:hover{background:rgba(255,255,255,.16);color:#fff}
    .hsearch{
      max-width:650px;min-height:42px;border:0;border-radius:7px;
      box-shadow:0 2px 7px rgba(0,0,0,.12);background:#fff
    }
    .hsearch input{padding:12px 16px;color:#26364b}
    .hsearch button{background:#fff;color:#173f5f;padding:0 16px}
    .hsearch button:hover{background:#f0f5ff}
    .catbar{background:#fff;box-shadow:0 2px 5px rgba(0,0,0,.05);border:0}
    .catbar .wrap{justify-content:center;gap:2px}
    .catbar a,.catbar .ddtop{color:#273449;font-weight:700;padding:14px 16px;border:0}
    .catbar a:hover,.catbar .ddtop:hover{color:#ff6b5f;background:#fff5f7}
    .catbar a.on,.catbar .ddtop.on{color:#ff6b5f;border-bottom:3px solid #ff6b5f}
    .ddmenu{border:1px solid #edf0f4;border-radius:8px}
    .ann{background:#172337;color:#fff;font-size:.82rem;letter-spacing:.25px}
    .ann .hi{color:#ffe36e}
    .bslider{border-radius:0;overflow:hidden}
    .bslide h1{font-weight:850;letter-spacing:-1px}
    .bslide p{line-height:1.55}
    .bslide .btn{background:#fff;color:#173f5f;border-radius:5px;font-weight:800}
    .bnav{box-shadow:0 2px 8px rgba(0,0,0,.12)}
    .bdot.on{background:#fff}
    section{padding:26px 0}
    section h2{font-size:1.35rem;font-weight:800;letter-spacing:-.25px;color:#172337}
    section h2::before{background:#ff6b5f}
    .ctr::after{background:#ff6b5f}
    .cats{gap:12px}
    .cat{
      background:#fff;border:1px solid #edf0f4;border-radius:7px;
      box-shadow:0 1px 4px rgba(20,35,55,.05);font-weight:700
    }
    .cat:hover{background:#fff0f4;color:#e83260;border-color:#ffd2de;transform:translateY(-2px);box-shadow:0 5px 14px rgba(30,40,60,.08)}
    #deals .grid,#featured .grid,#latest .grid{
      gap:14px;padding:5px 2px 14px
    }
    .prod{
      background:#fff;border:1px solid #edf0f4;border-radius:8px;
      box-shadow:0 1px 5px rgba(25,40,60,.06);overflow:hidden
    }
    .prod:hover{transform:translateY(-3px);box-shadow:0 8px 22px rgba(25,40,60,.13)}
    .prod img,.prod .noimg{
      background:#f8f9fb;border:0;padding:12px;object-fit:contain
    }
    .prod .in{padding:12px 13px 14px}
    .prod .ct{color:#ff6b5f;font-size:.72rem;font-weight:800;letter-spacing:.55px}
    .prod .nm{color:#172337;font-size:.94rem;font-weight:650;line-height:1.4}
    .price{color:#172337;font-size:1.08rem;font-weight:850}
    .mrp{font-size:.82rem}
    .off{color:#16834a;font-weight:800;font-size:.8rem}
    .dbadge{background:#ff6b5f;border-radius:3px}
    .prod .btn,.btn{
      background:#173f5f;color:#fff;border:0;border-radius:5px;
      font-weight:750;transition:background .18s,transform .18s
    }
    .prod .btn:hover,.btn:hover{background:#1558bd;transform:translateY(-1px)}
    .btn.share{background:#fff;color:#16834a;border:1px solid #16834a}
    .vall .btn{border-radius:5px}
    .trust{background:#fff;border-top:1px solid #e9edf2}
    .titem .ic{background:#eef4ff;color:#173f5f}
    .titem b{color:#172337}
    footer{background:#172337;color:#c5cedb}
    footer a{color:#fff}
    .fh{color:#fff}
    .wa{background:#20bd5a}
    .pdetail .pbox,.trkbox{border-color:#e5eaf0;border-radius:8px}
    .pmain{border-radius:8px}
    input:focus,select:focus,textarea:focus{outline:2px solid #8db5ff;border-color:#173f5f}
    .themebtn{border-color:rgba(255,255,255,.65)}
    html[data-theme="dark"] header{background:#142b4f}
    html[data-theme="dark"] .catbar a:hover{background:#1d3342;color:#ff7895}

    /* Compact navigation, clear theme contrast, green purchase actions */
    header nav a,.catbar a,.catbar .ddtop{font-size:12.5px;padding:8px 9px}
    .logo{font-size:21px}
    header .bar{gap:12px}
    .hacts a,.hacts button{font-size:12px}
    /* Separate action colours: Buy/Order = green, Add to Cart = blue */
    .prod a.btn[href^="#order/"],.pdetail a.btn[href^="#order/"],
    .prod a.btn.buy-now,.pdetail a.btn.buy-now{
      background:#159447!important;color:#fff!important;border-color:#159447!important
    }
    .prod a.btn[href^="#order/"]:hover,.pdetail a.btn[href^="#order/"]:hover,
    .prod a.btn.buy-now:hover,.pdetail a.btn.buy-now:hover{background:#08763a!important}
    .prod a.btn.add-cart,.prod button.add-cart,.pdetail a.btn.add-cart,.pdetail button.add-cart{
      background:#2874c7!important;color:#fff!important;border-color:#2874c7!important
    }
    .prod a.btn.add-cart:hover,.prod button.add-cart:hover,.pdetail a.btn.add-cart:hover,.pdetail button.add-cart:hover{
      background:#1558a8!important
    }
    .prod .btn:not(.share):not([href^="#order/"]):not(.buy-now):not(.add-cart),
    .pdetail .btn:not(.share):not([href^="#order/"]):not(.buy-now):not(.add-cart){
      background:#2874c7;color:#fff;border-color:#2874c7
    }
    .vall .btn{background:#173f5f;color:#fff;border:1px solid #173f5f}
    .vall .btn:hover{background:#ff6b5f;color:#fff}
    .bslider.imgmode{position:relative;background:#f5f0e8}
    .bslider.imgmode .bslide{display:none;position:relative;inset:auto}
    .bslider.imgmode .bslide.on{display:block}
    .bslider.imgmode .bslide img{display:block;width:100%;height:clamp(190px,31vw,410px);object-fit:cover}
    .bslider.imgmode .bnav{display:flex;align-items:center;justify-content:center;position:absolute;top:50%;transform:translateY(-50%);z-index:4;width:42px;height:42px;border:0;border-radius:50%;background:rgba(255,255,255,.92);color:#173f5f;font-size:30px;box-shadow:0 3px 14px rgba(0,0,0,.18);cursor:pointer}
    .bslider.imgmode .bprev{left:16px}.bslider.imgmode .bnext{right:16px}
    .bslider.imgmode .bdots{bottom:12px}
    .bslider.imgmode .bdot{background:rgba(255,255,255,.55)}
    .bslider.imgmode .bdot.on{background:#159447}
    .ann{display:flex;justify-content:center;gap:22px;flex-wrap:wrap;padding:8px 12px;font-size:12px}
    .ann .hi{color:#d9ef78}
    footer{padding:20px 0 12px}
    footer .fcols{gap:18px}
    footer .fh{font-size:14px;margin-bottom:8px}
    footer .ftag,footer p,footer a{font-size:11.5px;line-height:1.55}
    footer .fcols>div{min-width:0}
    footer .fcols a{margin:3px 0}
    footer .copy,footer .copyright{font-size:10.5px}
    html[data-theme="dark"] .catbar{background:#172733;border-color:#263b49}
    html[data-theme="dark"] .catbar a,html[data-theme="dark"] .catbar .ddtop{color:#e6eef3}
    html[data-theme="dark"] .catbar a.on,html[data-theme="dark"] .catbar .ddtop.on{color:#d9ef78;border-color:#d9ef78}
    html[data-theme="dark"] section h2,html[data-theme="dark"] .prod .nm,html[data-theme="dark"] .price{color:#e6eef3}
    html[data-theme="dark"] .prod,html[data-theme="dark"] .cat,html[data-theme="dark"] .trust{background:#172733;border-color:#29404f}
    html[data-theme="dark"] .prod img{background:#10212c}
    @media(max-width:760px){
      header .bar{gap:10px}
      .hsearch{order:3;flex:1 1 100%}
      .catbar .wrap{justify-content:flex-start}
      .catbar a,.catbar .ddtop{padding:12px 13px}
      #deals .prod,#featured .prod,#latest .prod{flex-basis:190px}
      section{padding:20px 0}
      .bslider.imgmode{border-radius:0}
      .bottomnav{box-shadow:0 -3px 12px rgba(0,0,0,.08)}
    }

    .bslider.imgmode{aspect-ratio:16/5;max-height:600px;background:#f6f0e8}
    .bslider.imgmode .bslide{display:none;position:relative;inset:auto}
    .bslider.imgmode .bslide.on{display:block}
    .bslider.imgmode .bslide img{display:block;width:100%;height:auto;aspect-ratio:16/5;object-fit:cover}
    .bslider.imgmode .bnav{display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.94);color:#173f5f;border:1px solid rgba(23,63,95,.16);box-shadow:0 3px 12px rgba(0,0,0,.16)}
    .bslider.imgmode .bdot.on{background:#ff6b5f}
    .prod a.btn.add-cart,.prod button.add-cart,.pdetail a.btn.add-cart,.pdetail button.add-cart{background:#2874c7!important;color:#fff!important;border-color:#2874c7!important}
    .prod a.btn.buy-now,.prod a.btn[href^="#order/"],.pdetail a.btn.buy-now,.pdetail a.btn[href^="#order/"]{background:#159447!important;color:#fff!important;border-color:#159447!important}
    html[data-theme="dark"] .bslider.imgmode{background:#152633}
    html[data-theme="dark"] .bslider.imgmode .bnav{background:#203847;color:#fff}
    @media(max-width:560px){.bslider.imgmode,.bslider.imgmode .bslide img{aspect-ratio:16/9}}
  `;
  document.head.appendChild(marketStyle);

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
  var trustItems =
    '<div class="titem"><span class="ic">' + ico(ICONS.truck) + '</span><span><b>Free Delivery</b><small>Standard delivery free</small></span></div>' +
    '<div class="titem"><span class="ic">' + ico(ICONS.cash) + '</span><span><b>Cash on Delivery</b><small>Pay when delivered</small></span></div>' +
    '<div class="titem"><span class="ic">' + ico(ICONS.replace) + '</span><span><b>Easy Replacement</b><small>Request within 48 hours</small></span></div>' +
    '<div class="titem"><span class="ic">' + ico(ICONS.chat) + '</span><span><b>WhatsApp Support</b><small>Via Email and WhatsApp</small></span></div>';
  var trustHtml =
    '<div class="trust"><div class="ttrack"><div class="tset">' + trustItems + trustItems + '</div><div class="tset" aria-hidden="true">' + trustItems + trustItems + '</div></div></div>';

  function addTrust() {
    if (document.getElementById("trustbar")) return;
    var f = document.querySelector("footer");
    if (!f) return;
    f.insertAdjacentHTML("beforebegin", trustHtml.replace('<div class="trust">', '<div class="trust" id="trustbar">'));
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
      if (h) {
        pr.outerHTML = h;
        card.insertAdjacentHTML("afterbegin", '<span class="dbadge">' + Math.round((Number(p.MRP) - Number(p.Price)) / Number(p.MRP) * 100) + '% OFF</span>');
      }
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
      '<section id="featured"><div class="wrap"><h2>Trending Now</h2><div class="grid">' + f.map(card).join("") + '</div></div></section>');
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
    var shareTxt = p.Name + " - " + rupee(p.Price) + " | BuyHaven " + location.origin + "/#product/" + encodeURIComponent(p.ProductID);
    var share = '<a class="btn share" href="https://wa.me/?text=' + encodeURIComponent(shareTxt) + '" target="_blank" rel="noopener">Share on WhatsApp</a>';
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
      btn + share + '</div></div></div></section>';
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

  // ---- Announcement bar (sabse upar) ----
  if (!document.getElementById("annbar")) {
    var ann = document.createElement("div");
    ann.id = "annbar"; ann.className = "ann";
    ann.innerHTML = 'Free Delivery  |  Cash on Delivery  |  WhatsApp Support <span class="hi">&bull; मुफ़्त डिलीवरी | कैश ऑन डिलीवरी | व्हाट्सऐप सहायता</span>';
    document.body.insertBefore(ann, document.body.firstChild);
  }
  var tc = document.createElement("meta"); tc.name = "theme-color"; tc.content = "#0369a1"; document.head.appendChild(tc);

  // ---- Home banner slider (text yahin se badal sakte ho) ----
  var SLIDES = [
    { c: "bs1", t: "One Basket.<br>Endless Choices.", th: "एक टोकरी, अनगिनत विकल्प।", s: "Clothing, footwear, electronics, beauty and home essentials, all in one place.", sh: "कपड़े, जूते, इलेक्ट्रॉनिक्स, ब्यूटी और घर का सामान, सब एक ही जगह।", b: "Shop All", bh: "सभी देखें", h: "#shop" },
    { c: "bs2", t: 'Mega Sale<br><span class="bmaxw">Up to <span class="bmax"></span>% OFF</span>', th: 'मेगा सेल: <span class="bmaxw"><span class="bmax"></span>% तक की छूट</span>', s: "Savings on selected products. Order now.", sh: "चुनिंदा उत्पादों पर बचत। अभी ऑर्डर करें।", b: "View Offers", bh: "ऑफ़र देखें", h: "#shop" },
    { c: "bs3", t: "Free Delivery +<br>Cash on Delivery", th: "मुफ़्त डिलीवरी + कैश ऑन डिलीवरी", s: "Order now and pay when it is delivered.", sh: "ऑर्डर करें और डिलीवरी पर भुगतान करें।", b: "Order Now", bh: "अभी ऑर्डर करें", h: "#shop" },
    { c: "bs4", t: "New Arrivals", th: "नए उत्पाद", s: "New products have just arrived. Be the first to see them.", sh: "नए उत्पाद अभी आए हैं। सबसे पहले आप देखें।", b: "See What's New", bh: "नया देखें", h: "#shop" }
  ];
  function maxOff() {
    var m = 0;
    if (typeof products === "undefined") return 0;
    products.forEach(function (p) {
      var sp = Number(p.Price), mr = Number(p.MRP);
      if (mr > sp && sp > 0) m = Math.max(m, Math.round((mr - sp) / mr * 100));
    });
    return m;
  }
  function updateMax() {
    var m = maxOff();
    document.querySelectorAll("#app .bmax").forEach(function (e) { e.textContent = m; });
    document.querySelectorAll("#app .bmaxw").forEach(function (e) { e.style.display = m > 0 ? "" : "none"; });
  }
  var BANNERS = [
    { image: "banner-skincare.webp", alt: "BuyHaven skincare collection", link: "#shop" },
    { image: "banner-jewellery.webp", alt: "BuyHaven jewellery collection", link: "#shop" },
    { image: "banner-men.webp", alt: "BuyHaven men's clothing", link: "#shop" },
    { image: "banner-women.webp", alt: "BuyHaven women's clothing", link: "#shop" },
    { image: "banner-sale.webp", alt: "BuyHaven shopping sale", link: "#shop" }
  ];
  function addBanner() {
    var hero = document.querySelector("#app .hero");
    if (!hero || document.querySelector("#app .bslider")) return;
    var imgMode = !!(BANNERS && BANNERS.length);
    var list = imgMode ? BANNERS : SLIDES;
    var html = '<div class="bslider' + (imgMode ? ' imgmode' : '') + '">' + list.map(function (x, i) {
      if (imgMode) {
        var lk = String(x.link || "");
        var ext = /^https?:/i.test(lk);
        return '<div class="bslide bimg' + (i === 0 ? ' on' : '') + '">' + (lk ? '<a href="' + esc2(lk) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' : '') +
          '<img src="' + esc2(new URL('./' + x.image, SCRIPT_BASE).href) + '" alt="' + esc2(x.alt || "Banner") + '" loading="eager">' + (lk ? '</a>' : '') + '</div>';
      }
      return '<div class="bslide ' + x.c + (i === 0 ? ' on' : '') + '"><div class="wrap"><h1>' + x.t + '<span class="hi">' + x.th + '</span></h1><p>' + x.s + '<span class="hi">' + x.sh + '</span></p><a class="btn" href="' + x.h + '">' + x.b + '<span class="hi">' + x.bh + '</span></a></div></div>';
    }).join("") +
      '<button type="button" class="bnav bprev" aria-label="Pichla">&lsaquo;</button><button type="button" class="bnav bnext" aria-label="Agla">&rsaquo;</button>' +
      '<div class="bdots">' + list.map(function (x, i) { return '<button type="button" class="bdot' + (i === 0 ? ' on' : '') + '" data-i="' + i + '" aria-label="Slide ' + (i + 1) + '"></button>'; }).join("") + '</div></div>';
    hero.insertAdjacentHTML("beforebegin", html);
    var el = document.querySelector("#app .bslider"), idx = 0, timer = null;
    el.querySelectorAll(".bslide img").forEach(function(img){
      img.addEventListener("error", function(){
        img.closest(".bslide").classList.add("bh-banner-missing");
        img.style.display = "none";
      }, { once:true });
    });
    var slides = el.querySelectorAll(".bslide"), dots = el.querySelectorAll(".bdot");
    function go(n) {
      idx = (n + slides.length) % slides.length;
      slides.forEach(function (x, i) { x.classList.toggle("on", i === idx); });
      dots.forEach(function (x, i) { x.classList.toggle("on", i === idx); });
    }
    function start() { stop(); timer = setInterval(function () { if (!document.body.contains(el)) { stop(); return; } go(idx + 1); }, 5000); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    el.querySelector(".bprev").onclick = function () { go(idx - 1); start(); };
    el.querySelector(".bnext").onclick = function () { go(idx + 1); start(); };
    dots.forEach(function (d) { d.onclick = function () { go(Number(d.getAttribute("data-i"))); start(); }; });
    var sx = null;
    el.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    el.addEventListener("touchend", function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 40) { go(idx + (dx < 0 ? 1 : -1)); start(); }
      sx = null;
    }, { passive: true });
    start();
  }

  // ---- Sort option (Shop All / category page) ----
  function addSort() {
    var tools = document.querySelector("#app .tools");
    if (!tools || document.getElementById("sortsel")) return;
    tools.insertAdjacentHTML("beforeend", '<select id="sortsel" aria-label="Sort"><option value="">Sort: Default</option><option value="pa">Price: Low to High</option><option value="pd">Price: High to Low</option><option value="df">Biggest Discount</option></select>');
    var sel = document.getElementById("sortsel");
    function key(c) {
      var nm = c.querySelector(".nm"), p = nm && findByName(nm.textContent);
      if (!p) return 0;
      var pr = Number(p.Price) || 0, m = Number(p.MRP) || 0;
      if (sel.value === "df") return (m > pr && pr > 0) ? (m - pr) / m : 0;
      return pr;
    }
    function sortGrid() {
      var g = document.querySelector("#res .grid");
      if (!g || !sel.value) return;
      var items = [].slice.call(g.children);
      items.sort(function (a, b) { return (sel.value === "pa") ? key(a) - key(b) : key(b) - key(a); });
      items.forEach(function (c) { g.appendChild(c); });
    }
    sel.onchange = sortGrid;
    var q = document.getElementById("q"), cf = document.getElementById("cf");
    if (q) q.addEventListener("input", function () { setTimeout(sortGrid, 0); });
    if (cf) cf.addEventListener("change", function () { setTimeout(sortGrid, 0); });
  }

  // ---- Return / Replacement Request page (#return-request) ----
  var RR_REASONS = ["Wrong product delivered", "Product received in damaged condition", "Missing item in the order", "Defective or non-functional product", "Product significantly different from description", "Other (details mein likhein)"];
  function waLink(msg) {
    return digits.length >= 11 ? "https://wa.me/" + digits + "?text=" + encodeURIComponent(msg) : "";
  }
  function renderReturnForm(pre) {
    var a = document.getElementById("app");
    window.scrollTo(0, 0);
    a.innerHTML = '<section class="rrform"><div class="wrap"><div class="box">' +
      '<h2>Return / Replacement Request</h2>' +
      '<p>Report any problem with your product here. Please submit your request within <strong>48 hours</strong> of delivery. Our team will contact you within 24 hours. See our <a href="#returns">Return &amp; Replacement Policy</a>.<span class="hi">उत्पाद में कोई समस्या हो तो यहाँ अनुरोध करें। डिलीवरी के 48 घंटे के अंदर अनुरोध करें। हमारी टीम 24 घंटे में आपसे संपर्क करेगी।</span></p>' +
      '<div id="rrf">' +
      '<label>Order ID *</label><input id="rr_oid" maxlength="30" placeholder="Jaise BH261210-1002" value="' + esc2(pre || "") + '">' +
      '<label>Order ke time diya gaya mobile number *</label><input id="rr_mob" type="tel" inputmode="numeric" maxlength="10" placeholder="10 digit mobile number">' +
      '<label>Aap kya chahte hain? *</label><select id="rr_type"><option value="Replacement">Replacement (product badalna)</option><option value="Return">Return (refund ke liye)</option></select>' +
      '<label>Reason *</label><select id="rr_reason">' + RR_REASONS.map(function (r) { return '<option>' + esc2(r) + '</option>'; }).join("") + '</select>' +
      '<label>Problem ki details *</label><textarea id="rr_det" rows="4" maxlength="500" placeholder="Kya problem hai, kaunsa hissa kharab hai ya kya galat aaya, yahan likhein"></textarea>' +
      '<div class="pbox">After submitting, please send photos or an unboxing video on <strong>WhatsApp</strong> along with your Request ID. This speeds up approval.<span class="hi">सबमिट करने के बाद फ़ोटो या अनबॉक्सिंग वीडियो अनुरोध आईडी के साथ व्हाट्सऐप पर भेजें। इससे मंज़ूरी जल्दी मिलती है।</span></div>' +
      '<div id="rr_err"></div><button type="button" class="btn dark" id="rr_go">Submit Request</button>' +
      '</div></div></div></section>';
    var go = document.getElementById("rr_go");
    go.onclick = function () {
      var err = document.getElementById("rr_err");
      function bad(m) { err.innerHTML = '<div class="msg err">' + esc2(m) + '</div>'; }
      function v(id) { return document.getElementById(id).value.trim(); }
      var d = { action: "return", orderId: v("rr_oid").toUpperCase(), mobile: v("rr_mob"), type: v("rr_type"), reason: v("rr_reason"), details: v("rr_det") };
      if (!/^BH[0-9]{6}-[0-9]{3,6}$/.test(d.orderId)) return bad("Sahi Order ID daalein (jaise BH261210-1002).");
      if (!/^[6-9][0-9]{9}$/.test(d.mobile)) return bad("Sahi 10 digit mobile number daalein.");
      if (d.details.length < 10) return bad("Kripya problem ki thodi details likhein (kam se kam 10 akshar).");
      if (CONFIG.API.indexOf("PASTE_") === 0) return bad("Website setup adhura hai.");
      go.disabled = true; go.textContent = "Bhej rahe hain...";
      fetch(CONFIG.API, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(d) })
        .then(function (r) { return r.json(); })
        .then(function (r) {
          if (!r.success) { bad(r.error || "Request submit nahi hui. Dobara try karein."); go.disabled = false; go.textContent = "Submit Request"; return; }
          var wa = waLink("Hello BuyHaven, meri " + d.type + " request ke liye photos/video bhej raha hoon. Request ID: " + r.requestId + ", Order ID: " + d.orderId);
          document.getElementById("rrf").innerHTML =
            '<div class="msg good"><div class="big">' + (r.duplicate ? 'Request pehle se darj hai' : 'Request mil gayi!') + '</div>' +
            '<p>Request ID: <strong>' + esc2(r.requestId) + '</strong><br>Order ID: <strong>' + esc2(d.orderId) + '</strong>' + (r.productName ? '<br>Product: ' + esc2(r.productName) : '') + '<br>Type: ' + esc2(d.type) + '</p></div>' +
            '<h3>Aage kya hoga</h3><ol class="pbul"><li>Hamari team 24 ghante ke andar aapko phone ya WhatsApp par contact karegi.</li>' +
            '<li>Photos ya unboxing video WhatsApp par Request ID ke saath bhejein.</li>' +
            '<li>Request approve hone par pickup ya replacement arrange kiya jayega.</li></ol>' +
            (wa ? '<a class="btn dark" href="' + esc2(wa) + '" target="_blank" rel="noopener">WhatsApp par photos bhejein</a>' : '') +
            '<p style="margin-top:12px"><a href="#shop">Shopping jaari rakhein</a></p>';
        })
        .catch(function () { bad("Network problem. Internet check karke dobara try karein."); go.disabled = false; go.textContent = "Submit Request"; });
    };
  }
  function addReturnPage() {
    var h = location.hash.replace(/^#/, "");
    if (h.indexOf("return-request") !== 0) return false;
    if (!document.querySelector("#app .rrform")) renderReturnForm(decodeURIComponent(h.split("/")[1] || ""));
    return true;
  }
  function addReturnLinks() {
    var nav = document.querySelector("header nav");
    if (nav && !nav.querySelector('a[href="#return-request"]')) nav.insertAdjacentHTML("beforeend", '<a href="#return-request">Return / Replace</a>');
    var fl = document.querySelector('footer a[href="#returns"]');
    if (fl && !document.querySelector('footer a[href="#return-request"]')) fl.insertAdjacentHTML("afterend", '<a href="#return-request">Return / Replacement Request</a>');
    var t = document.querySelector("#app .text");
    var h2 = t && t.querySelector("h2");
    if (t && h2 && /^(Return|Refund)/.test(h2.textContent) && !t.querySelector(".rrcta")) {
      t.insertAdjacentHTML("beforeend", '<p class="rrcta" style="margin-top:18px"><a class="btn dark" href="#return-request">Return / Replacement Request karein</a></p>');
    }
  }

  // ---- Track Order page (#track): order status + return/replacement status ----
  var ORDER_STEPS = ["New Order", "Contacted", "Confirmed", "Processing", "Shipped", "Delivered"];
  var ORDER_MSG = {
    "New Order": "Aapka order mil gaya hai. Hamari team jaldi aapse contact karegi.",
    "Contacted": "Hamari team ne aapse contact kiya hai. Order confirm hone ka intezaar hai.",
    "Confirmed": "Aapka order confirm ho gaya hai.",
    "Processing": "Aapka order taiyaar kiya ja raha hai.",
    "Shipped": "Aapka order ship ho gaya hai aur raste mein hai.",
    "Delivered": "Aapka order deliver ho gaya hai. Dhanyavaad!",
    "Cancelled": "Ye order cancel ho chuka hai. Zyada jaankari ke liye humse contact karein."
  };
  var RET_MSG = {
    "Requested": "Aapki request mil gayi hai.",
    "Under Review": "Hamari team aapki request dekh rahi hai.",
    "Approved": "Aapki request approve ho gayi hai.",
    "Pickup Scheduled": "Product ka pickup schedule ho gaya hai.",
    "Replacement Shipped": "Aapka replacement product bhej diya gaya hai.",
    "Refunded": "Aapka refund process ho gaya hai.",
    "Completed": "Aapki request poori ho gayi hai.",
    "Rejected": "Aapki request approve nahi ho payi. Details ke liye humse contact karein."
  };
  function retSteps(type) {
    return ["Requested", "Under Review", "Approved", "Pickup Scheduled", type === "Return" ? "Refunded" : "Replacement Shipped", "Completed"];
  }
  function tlHtml(steps, cur) {
    var idx = steps.indexOf(cur);
    if (idx < 0) return "";
    return '<ol class="tl">' + steps.map(function (st, i) {
      var cls = i < idx ? "done" : (i === idx ? "cur" : "");
      if (idx === steps.length - 1) cls = "done";
      return '<li class="' + cls + '"><span class="dot"></span>' + esc2(st) + '</li>';
    }).join("") + '</ol>';
  }
  function badge(st) {
    var cls = (st === "Cancelled" || st === "Rejected") ? "bad" : ((st === "Delivered" || st === "Completed" || st === "Refunded") ? "okk" : "");
    return '<span class="sbadge ' + cls + '">' + esc2(st) + '</span>';
  }
  function trackResultHtml(r) {
    var o = r.order, h = '<div class="trkbox"><h3 style="margin-top:0">Order ' + esc2(o.orderId) + '</h3>' +
      '<p>' + esc2(o.product) + (o.quantity ? ' &times; ' + esc2(o.quantity) : '') +
      (o.size ? ' | Size: ' + esc2(o.size) : '') + (o.colour ? ' | Colour: ' + esc2(o.colour) : '') +
      '<br><span style="color:var(--mute)">Order date: ' + esc2(o.date) + '</span></p>' +
      '<p>Status: ' + badge(o.status) + '</p><p>' + esc2(ORDER_MSG[o.status] || "") + '</p>' + tlHtml(ORDER_STEPS, o.status);
    if (o.courier || o.trackingId) {
      h += '<div class="pbox"><strong>Courier details</strong><br>' + (o.courier ? 'Courier: ' + esc2(o.courier) + '<br>' : '') +
        (o.trackingId ? 'Tracking ID: ' + esc2(o.trackingId) : '') + '</div>';
      if (isUrl(o.trackingLink)) h += '<a class="btn dark" href="' + esc2(o.trackingLink) + '" target="_blank" rel="noopener">Courier site par track karein</a>';
    }
    h += '<p style="color:var(--mute);font-size:.85rem;margin-top:10px">Last updated: ' + esc2(o.updated) + '</p></div>';
    if (r.ret) {
      var q = r.ret;
      h += '<div class="trkbox"><h3 style="margin-top:0">' + esc2(q.type) + ' Request ' + esc2(q.requestId) + '</h3>' +
        '<p>Reason: ' + esc2(q.reason) + '</p><p>Status: ' + badge(q.status) + '</p><p>' + esc2(RET_MSG[q.status] || "") + '</p>' +
        (q.message ? '<div class="pbox"><strong>Team ka message:</strong><br>' + esc2(q.message) + '</div>' : '') +
        tlHtml(retSteps(q.type), q.status) +
        '<p style="color:var(--mute);font-size:.85rem">Last updated: ' + esc2(q.updated) + '</p></div>';
    } else {
      h += '<p><a href="#return-request/' + encodeURIComponent(o.orderId) + '">Is order ke liye Return / Replacement request karein</a></p>';
    }
    var wa = waLink("Hello BuyHaven, mujhe order " + o.orderId + " ke baare mein madad chahiye.");
    if (wa) h += '<a class="btn share" href="' + esc2(wa) + '" target="_blank" rel="noopener">WhatsApp par madad lein</a>';
    return h;
  }
  function renderTrackPage(pre) {
    var a = document.getElementById("app");
    window.scrollTo(0, 0);
    a.innerHTML = '<section class="trkpage"><div class="wrap"><div class="box">' +
      '<h2>Track Your Order</h2><p>Apna Order ID aur order ke time diya mobile number daalein. Order aur Return / Replacement dono ka status yahan dikhega.</p>' +
      '<label>Order ID *</label><input id="tk_oid" maxlength="30" placeholder="Jaise BH261210-1002" value="' + esc2(pre || "") + '">' +
      '<label>Mobile number *</label><input id="tk_mob" type="tel" inputmode="numeric" maxlength="10" placeholder="10 digit mobile number">' +
      '<div id="tk_err"></div><button type="button" class="btn dark" id="tk_go">Track Order</button>' +
      '<div id="tk_res"></div></div></div></section>';
    var go = document.getElementById("tk_go");
    go.onclick = function () {
      var err = document.getElementById("tk_err"), res = document.getElementById("tk_res");
      function bad(m) { err.innerHTML = '<div class="msg err">' + esc2(m) + '</div>'; }
      err.innerHTML = ""; res.innerHTML = "";
      var d = { action: "track", orderId: document.getElementById("tk_oid").value.trim().toUpperCase(), mobile: document.getElementById("tk_mob").value.trim() };
      if (!/^BH[0-9]{6}-[0-9]{3,6}$/.test(d.orderId)) return bad("Sahi Order ID daalein (jaise BH261210-1002).");
      if (!/^[6-9][0-9]{9}$/.test(d.mobile)) return bad("Sahi 10 digit mobile number daalein.");
      if (CONFIG.API.indexOf("PASTE_") === 0) return bad("Website setup adhura hai.");
      go.disabled = true; go.textContent = "Dhoondh rahe hain...";
      fetch(CONFIG.API, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(d) })
        .then(function (r) { return r.json(); })
        .then(function (r) {
          go.disabled = false; go.textContent = "Track Order";
          if (!r.success) return bad(r.error || "Order nahi mila.");
          res.innerHTML = trackResultHtml(r);
        })
        .catch(function () { go.disabled = false; go.textContent = "Track Order"; bad("Network problem. Dobara try karein."); });
    };
  }
  function addTrackPage() {
    var h = location.hash.replace(/^#/, "");
    if (h.indexOf("track") !== 0) return false;
    if (h !== "track" && h.indexOf("track/") !== 0) return false;
    if (!document.querySelector("#app .trkpage")) renderTrackPage(decodeURIComponent(h.split("/")[1] || ""));
    return true;
  }
  function addTrackLinks() {
    var nav = document.querySelector("header nav");
    if (nav && !nav.querySelector('a[href="#track"]')) nav.insertAdjacentHTML("beforeend", '<a href="#track">Track Order</a>');
    var fl = document.querySelector('footer a[href="#contact"]');
    if (fl && !document.querySelector('footer a[href="#track"]')) fl.insertAdjacentHTML("afterend", '<a href="#track">Track Order</a>');
  }
  // Order success box mein "Order track karein" link
  function addTrackLinkToSuccess() {
    var g = document.querySelector("#fm .msg.good");
    if (!g || g.querySelector(".trklink")) return;
    var st = g.querySelector("strong");
    if (!st) return;
    g.insertAdjacentHTML("beforeend", '<p class="trklink"><a href="#track/' + encodeURIComponent(st.textContent) + '">Order track karein</a></p>');
  }
  var appEl = document.getElementById("app");
  if (appEl && window.MutationObserver) {
    new MutationObserver(addTrackLinkToSuccess).observe(appEl, { childList: true, subtree: true });
  }

  // ---- Header search + category bar (marketplace style) ----
  function addHeaderExtras() {
    var hd = document.querySelector("header");
    if (!hd || document.getElementById("hsearch")) return;
    var nav = hd.querySelector(".bar nav");
    if (!nav || typeof CATS === "undefined") return;
    nav.insertAdjacentHTML("beforebegin", '<form id="hsearch" class="hsearch" role="search"><input id="hq" type="search" placeholder="Search for products..." aria-label="Search"><button type="submit" aria-label="Search">' + ico(ICONS.search) + '</button></form>');
    document.getElementById("hsearch").addEventListener("submit", function (e) {
      e.preventDefault();
      window.__pendingQ = document.getElementById("hq").value.trim();
      if (location.hash === "#shop") applyPendingSearch(); else location.hash = "shop";
    });
    var clothing = CATS.filter(function (c) { return / Clothing$/.test(c); });
    var others = CATS.filter(function (c) { return !/ Clothing$/.test(c) && c !== "Home & Kitchen"; });
    function lnk(c, cls, label) { return '<a ' + (cls ? 'class="' + cls + '" ' : '') + 'href="#cat/' + encodeURIComponent(c) + '">' + esc2(label || c) + '</a>'; }
    var bar = '<div class="catbar"><div class="wrap"><a href="#home">Home</a>';
    if (clothing.length) {
      bar += '<div class="dd"><span class="ddtop" tabindex="0">Clothing &#9662;</span><div class="ddmenu">' +
        clothing.map(function (c) { return lnk(c); }).join("") + '</div></div>' +
        clothing.map(function (c) { return lnk(c, "mob", c.replace(/ Clothing$/, "")); }).join("");
    }
    bar += others.map(function (c) { return lnk(c); }).join("") + '<a href="#shop">All Products</a></div></div>';
    hd.insertAdjacentHTML("beforeend", bar);
  }
  function applyPendingSearch() {
    if (window.__pendingQ === undefined) return;
    var q = document.getElementById("q");
    if (!q) return;
    q.value = window.__pendingQ;
    window.__pendingQ = undefined;
    q.dispatchEvent(new Event("input", { bubbles: true }));
  }
  function markCatbar() {
    var h = location.hash || "#home";
    document.querySelectorAll(".catbar a").forEach(function (a) {
      a.classList.toggle("on", a.getAttribute("href") === h);
    });
    var dt = document.querySelector(".catbar .ddtop");
    if (dt) {
      var dh = h;
      try { dh = decodeURIComponent(h); } catch (e) {}
      dt.classList.toggle("on", /^#cat\/.* Clothing$/.test(dh));
    }
  }

  // ---- Mamaearth-style: home headings, carousel "View all", footer columns, mobile bottom nav ----
  function addHomePolish() {
    if (!document.querySelector("#app .bslider, #app #latest")) return;
    document.querySelectorAll("#app > section h2").forEach(function (h) { h.classList.add("ctr"); });
    var cats = document.querySelector("#app .cats");
    if (cats && !cats.dataset.cols) {
      var n = cats.children.length;
      cats.dataset.cols = "1";
      cats.style.gridTemplateColumns = "repeat(" + (n % 4 === 0 ? 4 : (n % 3 === 0 ? 3 : (n % 5 === 0 ? 5 : 4))) + ",1fr)";
    }
  }
  function addViewAll() {
    document.querySelectorAll("#app .vall").forEach(function (e) { e.remove(); });
  }
  function buildFooter() {
    var fc = document.querySelector("footer .fcols");
    if (!fc || fc.dataset.built || typeof CATS === "undefined") return;
    fc.dataset.built = "1";
    fc.innerHTML =
      '<div><div class="fh">BUYHAVEN</div><p class="ftag">One Basket. Endless Choices.</p>' +
      '<p>Email: <a href="mailto:' + esc2(CONFIG.EMAIL) + '">' + esc2(CONFIG.EMAIL) + '</a><br>Phone / WhatsApp: ' + esc2(CONFIG.PHONE) + '</p></div>' +
      '<div><div class="fh">Quick Links</div><a href="#about">About Us</a><a href="#track">Track Order</a><a href="#return-request">Return / Replacement Request</a><a href="#contact">Contact Us</a></div>' +
      '<div><div class="fh">Categories</div>' + CATS.map(function (c) { return '<a href="#cat/' + encodeURIComponent(c) + '">' + esc2(c) + '</a>'; }).join("") + '</div>' +
      '<div><div class="fh">Information</div><a href="#privacy">Privacy Policy</a><a href="#terms">Terms &amp; Conditions</a><a href="#shipping">Shipping &amp; Delivery Policy</a><a href="#returns">Return &amp; Replacement Policy</a><a href="#refund">Refund Policy</a><a href="#cancellation">Order Cancellation Policy</a></div>';
  }
  function addBottomNav() {
    if (document.getElementById("bnavbar")) return;
    var d = document.createElement("div");
    d.id = "bnavbar";
    d.className = "bottomnav";
    d.innerHTML = '<a href="#home"><span>' + ico(ICONS.home) + '</span>Home</a><a href="#shop"><span>' + ico(ICONS.bag) + '</span>Shop</a><a href="#track"><span>' + ico(ICONS.box) + '</span>Track</a><a href="#return-request"><span>' + ico(ICONS.replace) + '</span>Return</a>';
    document.body.appendChild(d);
  }


  var bhExtraStyle = document.createElement("style");
  bhExtraStyle.textContent = `
    .bh-carousel-arrows{display:flex;gap:7px;justify-content:flex-end;margin:-8px 2px 8px}
    .bh-carousel-arrows button{width:34px;height:34px;border:1px solid #d8e1e9;border-radius:50%;background:#fff;color:#173f5f;font-size:25px;line-height:1;cursor:pointer;box-shadow:0 2px 7px rgba(20,40,60,.08)}
    .bh-carousel-arrows button:hover{background:#159447;color:#fff;border-color:#159447}
    html[data-theme="dark"] .bh-carousel-arrows button{background:#172733;color:#e6eef3;border-color:#38505f}
    html[data-theme="dark"] .bh-carousel-arrows button:hover{background:#159447;color:#fff}
    @media(max-width:760px){header nav a,.catbar a,.catbar .ddtop{font-size:11px;padding:7px 7px}.bh-carousel-arrows{margin-top:-5px}.bslider.imgmode .bnav{width:34px;height:34px;font-size:24px}.bslider.imgmode .bprev{left:8px}.bslider.imgmode .bnext{right:8px}footer{padding-bottom:70px}}
    /* Trendy action buttons */
    .prod a.btn[href^="#order/"],.pdetail a.btn[href^="#order/"],.prod a.btn.buy-now,.pdetail a.btn.buy-now{
      background:linear-gradient(135deg,#22c55e,#0f8f47)!important;border:0!important;border-radius:999px!important;
      font-weight:800;letter-spacing:.3px;box-shadow:0 6px 16px rgba(21,148,71,.35);transition:transform .2s,box-shadow .2s
    }
    .prod a.btn[href^="#order/"]::after,.pdetail a.btn[href^="#order/"]::after,.prod a.btn.buy-now::after,.pdetail a.btn.buy-now::after{
      content:"→";display:inline-block;margin-left:7px;transition:transform .2s
    }
    .prod a.btn[href^="#order/"]:hover,.pdetail a.btn[href^="#order/"]:hover,.prod a.btn.buy-now:hover,.pdetail a.btn.buy-now:hover{
      transform:translateY(-2px);box-shadow:0 10px 22px rgba(21,148,71,.45);background:linear-gradient(135deg,#1fb85c,#0b7a3b)!important
    }
    .prod a.btn[href^="#order/"]:hover::after,.pdetail a.btn[href^="#order/"]:hover::after,.prod a.btn.buy-now:hover::after,.pdetail a.btn.buy-now:hover::after{transform:translateX(4px)}
    .prod .cartbtn{background:#fff!important;color:#1d6fd1!important;border:2px solid #2874c7!important;border-radius:999px!important;font-weight:800;transition:all .2s}
    .prod .cartbtn:hover{background:linear-gradient(135deg,#2f86e6,#1558a8)!important;color:#fff!important;border-color:transparent!important;transform:translateY(-2px);box-shadow:0 10px 22px rgba(40,116,199,.4)}
    .pdetail #cb_add{background:linear-gradient(135deg,#2f86e6,#1558a8)!important;border:0!important;border-radius:999px!important;font-weight:800;box-shadow:0 6px 16px rgba(40,116,199,.35);transition:transform .2s,box-shadow .2s}
    .pdetail #cb_add:hover{transform:translateY(-2px);box-shadow:0 10px 22px rgba(40,116,199,.45)}
    .csum .btn.dark,.authbox .btn.dark{border-radius:999px!important;font-weight:800;box-shadow:0 6px 16px rgba(3,105,161,.3)}
    .bh-trend{display:inline-flex;align-items:center;margin-right:6px;padding:0 16px;height:34px;border-radius:999px;background:linear-gradient(135deg,#ff6b5f,#ff3d6e);color:#fff;font-size:.8rem;font-weight:800;letter-spacing:.3px;box-shadow:0 4px 12px rgba(255,61,110,.35);white-space:nowrap;transition:transform .2s,box-shadow .2s}
    .bh-trend:hover{transform:translateY(-2px);box-shadow:0 8px 18px rgba(255,61,110,.45);color:#fff}
    @media(max-width:560px){.bh-trend{padding:0 11px;font-size:.72rem}}

  `;
  document.head.appendChild(bhExtraStyle);

  // ---- Dark / Light theme toggle ----
  var DEFAULT_THEME = "light"; // "dark" likhoge to site pehle se dark khulegi
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem("bh_theme", t); } catch (e) {}
    var b = document.getElementById("themebtn");
    if (b) b.innerHTML = ico(t === "dark" ? ICONS.sun : ICONS.moon);
  }
  (function () {
    var t = DEFAULT_THEME;
    try { localStorage.removeItem("bh_theme"); } catch (e) {}
    document.documentElement.setAttribute("data-theme", t);
  })();
  function addThemeBtn() {
    var b = document.getElementById("themebtn");
    if (b) b.remove();
  }

  // ---- Home: "Shop by category" hatao, "Top Deals" jodo ----
  function removeCats() {
    var c = document.querySelector("#app .cats");
    var sec = c && c.closest("section");
    if (sec) sec.remove();
  }
  function addDeals() {
    if (typeof products === "undefined" || typeof card !== "function") return;
    var latest = document.getElementById("latest");
    if (!latest || document.getElementById("deals")) return;
    var list = products.filter(function (p) {
      var s = Number(p.Price), m = Number(p.MRP), av = String(p.Availability || "").toLowerCase();
      return m > s && s > 0 && av.indexOf("out") < 0;
    }).sort(function (a, b) {
      return (Number(b.MRP) - Number(b.Price)) / Number(b.MRP) - (Number(a.MRP) - Number(a.Price)) / Number(a.MRP);
    }).slice(0, 8);
    if (!list.length) return;
    var anchor = document.getElementById("featured") || latest.closest("section");
    if (!anchor) return;
    anchor.insertAdjacentHTML("beforebegin", '<section id="deals"><div class="wrap"><h2>Top Deals</h2><div class="grid">' + list.map(card).join("") + '</div></div></section>');
  }


  // ---- Promo strip and accessible product carousel arrows ----
  function addPromoStrip() {
    var ann = document.querySelector("#app .ann");
    if (!ann || ann.dataset.bhPromo) return;
    ann.dataset.bhPromo = "1";
    ann.innerHTML = '<span>✦ Fresh Finds, Better Prices</span><span class="hi">Limited-time offers across categories</span><span>Secure Checkout · Easy Returns</span>';
  }
  function addProductCarouselControls() {
    var first = true;
    ["deals", "featured", "latest"].forEach(function (id) {
      var el = document.getElementById(id), grid = el && el.querySelector(".grid");
      if (!grid) return;
      var host = id === "latest" ? el.parentNode : el;
      if (host.querySelector(".bh-carousel-arrows")) { first = false; return; }
      var wrap = document.createElement("div");
      wrap.className = "bh-carousel-arrows";
      wrap.innerHTML = (first ? '<a class="bh-trend" href="#shop">Explore Trending Picks &rarr;</a>' : '') +
        '<button type="button" class="bh-scroll-prev" aria-label="Scroll products left">\u2039</button><button type="button" class="bh-scroll-next" aria-label="Scroll products right">\u203A</button>';
      first = false;
      var heading = host.querySelector("h2");
      if (heading) heading.insertAdjacentElement("afterend", wrap);
      else host.insertBefore(wrap, host.firstChild);
      function move(dir) { grid.scrollBy({ left: dir * Math.max(240, grid.clientWidth * .78), behavior: "smooth" }); }
      wrap.querySelector(".bh-scroll-prev").addEventListener("click", function () { move(-1); });
      wrap.querySelector(".bh-scroll-next").addEventListener("click", function () { move(1); });
      wrap.querySelector(".bh-scroll-prev").addEventListener("mouseenter", function () { move(-1); });
      wrap.querySelector(".bh-scroll-next").addEventListener("mouseenter", function () { move(1); });
    });
  }
  function refresh() { addPromoStrip(); addHeaderExtras(); addThemeBtn(); buildFooter(); addBottomNav(); markCatbar(); applyPendingSearch(); addReturnLinks(); addTrackLinks(); if (addReturnPage() || addTrackPage()) return; addBanner(); removeCats(); updateMax(); addTrust(); addFeatured(); addDeals(); addViewAll(); addHomePolish(); addProductCarouselControls(); applyDiscounts(); applyAffiliate(); linkCards(); addDetail(); addSort(); }
  var app = document.getElementById("app");
  if (app && window.MutationObserver) {
    new MutationObserver(refresh).observe(app, { childList: true });
  }
  refresh();

  // ---- Favicon: browser tab mein chhota BH icon ----
  var fav = document.createElement("link");
  fav.rel = "icon";
  fav.href = "data:image/svg+xml," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0369a1"/>' +
    '<text x="32" y="44" font-size="34" font-weight="800" text-anchor="middle" font-family="Arial,sans-serif" fill="#ffffff">BH</text></svg>');
  document.head.appendChild(fav);

  // ---- BUYHAVEN: Soft Mint primary theme with Deep Teal accents ----
  var softMintStyle = document.createElement("style");
  softMintStyle.textContent = `
    :root{
      --ink:#153638;--bg:#d9efeb;--line:#b9dcd5;
      --brand:#0f5b5d;--brand-d:#083f42;--warm:#d9efeb;--mute:#587675;
    }
    body{background:#d9efeb;color:var(--ink)}
    header{background:linear-gradient(110deg,#083f42 0%,#0f5b5d 58%,#16817b 100%);box-shadow:0 3px 14px rgba(8,63,66,.2)}
    .logo{color:#fff}.logo span{color:#bce9df}
    header nav a{color:#f2fbf9}
    header nav a:hover{background:rgba(255,255,255,.16);color:#fff}
    .hsearch{border:1px solid #b9dcd5;background:#f8fdfb;box-shadow:0 2px 8px rgba(8,63,66,.12)}
    .hsearch input{color:#153638}
    .hsearch button{background:#0f5b5d;color:#fff}
    .hsearch button:hover{background:#083f42}
    .catbar{background:#eaf7f3;border-color:#b9dcd5}
    .catbar a,.catbar .ddtop{color:#29494a}
    .catbar a:hover,.catbar .ddtop:hover,.catbar a.on,.catbar .ddtop.on{color:#0f5b5d}
    .catbar a.on,.catbar .ddtop.on{border-bottom-color:#0f5b5d}
    .ddmenu{background:#f2faf7;border-color:#b9dcd5}
    .ddmenu a:hover{background:#d9efeb;color:#083f42}
    .ann{background:#083f42;color:#e7f7f3}
    .ann .hi{color:#bce9df}
    section h2{color:#153638}
    section h2::before,.ctr::after{background:#0f5b5d}
    .cat{background:#edf8f5;border-color:#b9dcd5;color:#244647;box-shadow:0 2px 8px rgba(15,91,93,.06)}
    .cat:hover{background:linear-gradient(135deg,#0f5b5d,#16817b);color:#fff;border-color:transparent;box-shadow:0 8px 20px rgba(15,91,93,.2)}
    .prod{background:#f3faf7;border:1px solid #c7e3dc;box-shadow:0 2px 9px rgba(8,63,66,.07)}
    .prod:hover{box-shadow:0 12px 26px rgba(8,63,66,.14)}
    .prod img,.prod .noimg{background:#e5f4ef}
    .prod .ct{color:#0f5b5d}
    .prod .nm,.price{color:#153638}
    .dbadge{background:linear-gradient(135deg,#16817b,#0f5b5d)}
    .off,.tag.ok,.free{color:#0f5b5d}
    .btn,.prod .btn,.vall .btn{background:#0f5b5d;color:#fff;border-color:#0f5b5d;border-radius:7px}
    .btn:hover,.prod .btn:hover,.vall .btn:hover{background:#083f42;color:#fff;border-color:#083f42}
    .btn.dark{background:linear-gradient(135deg,#16817b,#0f5b5d);color:#fff}
    .btn.dark:hover{background:linear-gradient(135deg,#0f5b5d,#083f42)}
    .prod a.btn.add-cart,.prod button.add-cart,.pdetail a.btn.add-cart,.pdetail button.add-cart,
    .prod .cartbtn,.pdetail #cb_add{background:#d9efeb!important;color:#083f42!important;border:1px solid #9fcfc5!important}
    .prod a.btn.add-cart:hover,.prod button.add-cart:hover,.pdetail a.btn.add-cart:hover,.pdetail button.add-cart:hover,
    .prod .cartbtn:hover,.pdetail #cb_add:hover{background:#c4e5dc!important;color:#083f42!important;border-color:#79b9ad!important}
    .prod a.btn[href^="#order/"],.pdetail a.btn[href^="#order/"],.prod a.btn.buy-now,.pdetail a.btn.buy-now{
      background:linear-gradient(135deg,#16817b,#0f5b5d)!important;color:#fff!important;border-color:transparent!important;
      box-shadow:0 5px 14px rgba(15,91,93,.22)
    }
    .prod a.btn[href^="#order/"]:hover,.pdetail a.btn[href^="#order/"]:hover,.prod a.btn.buy-now:hover,.pdetail a.btn.buy-now:hover{background:#083f42!important}
    .trust{background:#eaf7f3;border-color:#b9dcd5}
    .titem .ic{background:#d9efeb;color:#0f5b5d}
    .titem b{color:#153638}
    footer{background:#083f42;color:#c5e2dc}
    footer a{color:#fff}.fh{color:#fff}.ftag{color:#bce9df}
    .bh-carousel-arrows button{color:#0f5b5d;border-color:#b9dcd5;background:#edf8f5}
    .bh-carousel-arrows button:hover{background:#0f5b5d;color:#fff;border-color:#0f5b5d}
    .bh-trend{background:linear-gradient(135deg,#16817b,#0f5b5d);box-shadow:0 4px 12px rgba(15,91,93,.22)}
    .bh-trend:hover{background:#083f42;color:#fff}
    input:focus,select:focus,textarea:focus{outline:2px solid #16817b;border-color:#16817b}
    .sbadge{background:#d9efeb;color:#083f42}
    .tl li.done .dot{background:#0f5b5d;border-color:#0f5b5d}
    .tl li.done::before{background:#0f5b5d}
    .tl li.cur{color:#0f5b5d}.tl li.cur .dot{border-color:#0f5b5d;box-shadow:0 0 0 4px #d9efeb}
    .wa{background:#20bd5a}
    html[data-theme="dark"]{--ink:#e4f1ee;--bg:#0c1d1e;--line:#244344;--brand:#55b9ae;--brand-d:#8bd4ca;--mute:#9ab5b1}
    html[data-theme="dark"] body{background:#0c1d1e;color:#e4f1ee}
    html[data-theme="dark"] header{background:linear-gradient(110deg,#071f21,#0b4547 58%,#12635f)}
    html[data-theme="dark"] .catbar,html[data-theme="dark"] .prod,html[data-theme="dark"] .cat,html[data-theme="dark"] .trust,
    html[data-theme="dark"] .ddmenu,html[data-theme="dark"] input,html[data-theme="dark"] select,html[data-theme="dark"] textarea{background:#132a2b;color:#e4f1ee;border-color:#294849}
    html[data-theme="dark"] .catbar a,html[data-theme="dark"] .catbar .ddtop,html[data-theme="dark"] .ddmenu a{color:#d2e8e3}
    html[data-theme="dark"] section h2,html[data-theme="dark"] .prod .nm,html[data-theme="dark"] .price,html[data-theme="dark"] .titem b{color:#e4f1ee}
    html[data-theme="dark"] .prod img,html[data-theme="dark"] .prod .noimg{background:#102324}
    html[data-theme="dark"] .titem .ic{background:#1d4140;color:#8bd4ca}
    html[data-theme="dark"] .bottomnav{background:#132a2b;border-color:#294849}
    html[data-theme="dark"] .bottomnav a{color:#d2e8e3}
    html[data-theme="dark"] .prod a.btn.add-cart,html[data-theme="dark"] .prod .cartbtn,html[data-theme="dark"] .pdetail #cb_add{background:#1b4140!important;color:#aee5dc!important;border-color:#39736c!important}
  `;
  document.head.appendChild(softMintStyle);

  // ---- Banners Sheet se (agar Banners tab mein image links hon) ----
  if (CONFIG.API.indexOf("PASTE_") !== 0) {
    fetch(CONFIG.API + "?type=banners").then(function (r) { return r.json(); }).then(function (d) {
      if (d && d.success && d.banners && d.banners.length) {
        BANNERS = d.banners;
        var old = document.querySelector("#app .bslider");
        if (old) old.remove();
        refresh();
      }
    }).catch(function () {});
  }
})();
