/* BUYHAVEN: Add to Cart, Checkout, Login / Sign Up / Logout, My Account */
(function () {
  var K_CART = "bh_cart", K_TOKEN = "bh_token", K_USER = "bh_user";
  var app = document.getElementById("app");
  if (!app) return;

  // ---------- helpers ----------
  var IC = {
    cart: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'
  };
  function ico(p) {
    return '<svg class="ico" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function rupee(v) { var n = Number(v); return isNaN(n) ? esc(v) : "\u20B9" + n.toLocaleString("en-IN"); }
  function lsGet(k) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function lsDel(k) { try { localStorage.removeItem(k); } catch (e) {} }
  function plist(s) { return String(s || "").split(",").map(function (x) { return x.trim(); }).filter(Boolean); }
  function P() { return (typeof products !== "undefined") ? products : []; }
  function byId(id) { var l = P(); for (var i = 0; i < l.length; i++) { if (String(l[i].ProductID) === String(id)) return l[i]; } return null; }
  function byName(n) { var l = P(); for (var i = 0; i < l.length; i++) { if (String(l[i].Name) === n) return l[i]; } return null; }
  function inStockP(p) { var a = String(p.Availability || "").toLowerCase(); return a.indexOf("out") < 0 && a.indexOf("no") !== 0 && a !== "unavailable"; }
  function hasAff(p) { return /^https?:\/\//i.test(String(p.AffiliateLink || "").trim()); }
  function waitingHtml() { return "<p>Loading...</p>"; }

  var toastEl = null, toastTimer = null;
  function toast(html) {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "toast"; document.body.appendChild(toastEl); }
    toastEl.innerHTML = html;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2600);
  }

  // ---------- cart ----------
  function getCart() { var c = lsGet(K_CART); return Array.isArray(c) ? c : []; }
  function cartCount() { return getCart().reduce(function (n, it) { return n + it.qty; }, 0); }
  function updateBadge() {
    var n = cartCount();
    document.querySelectorAll(".cn").forEach(function (e) { e.textContent = n; e.style.display = n ? "" : "none"; });
  }
  function setCart(c) { lsSet(K_CART, c); updateBadge(); }
  function addToCart(id, size, colour, qty) {
    var c = getCart(), found = false;
    qty = qty || 1; size = size || ""; colour = colour || "";
    c.forEach(function (it) { if (it.id === id && it.size === size && it.colour === colour) { it.qty = Math.min(20, it.qty + qty); found = true; } });
    if (!found) c.push({ id: id, size: size, colour: colour, qty: Math.min(20, qty) });
    setCart(c);
    toast('Added to cart. <a href="#cart">View cart</a>');
  }

  // ---------- auth ----------
  function token() { return lsGet(K_TOKEN); }
  function user() { return lsGet(K_USER); }
  function setAuth(t, u) { lsSet(K_TOKEN, t); lsSet(K_USER, u); renderAcct(); }
  function setUser(u) { lsSet(K_USER, u); renderAcct(); }
  function logout(msg) { lsDel(K_TOKEN); lsDel(K_USER); renderAcct(); if (msg) toast(msg); location.hash = "home"; }
  function api(body) {
    var t = token();
    if (t) body.token = t;
    return fetch(CONFIG.API, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body) })
      .then(function (r) { return r.json(); })
      .then(function (r) { if (r && r.auth === false) { logout("Please log in again."); } return r; });
  }
  function apiOk() { return CONFIG.API.indexOf("PASTE_") !== 0; }

  // ---------- header ----------
  function renderAcct() {
    var el = document.getElementById("hacct");
    if (!el) return;
    var u = user();
    if (token() && u) {
      el.innerHTML = '<span class="hname" tabindex="0">Hi, ' + esc(String(u.name).split(" ")[0]) + ' &#9662;</span>' +
        '<div class="hmenu"><a href="#account">My Account</a><a href="#account/orders">My Orders</a><a href="#account/addresses">Saved Addresses</a><a href="#" data-act="logout">Logout</a></div>';
    } else {
      el.innerHTML = '<a class="hlogin" href="#login">Login / Sign Up</a>';
    }
  }
  function addHeaderBits() {
    var bar = document.querySelector("header .bar");
    if (bar && !document.getElementById("hacts")) {
      bar.insertAdjacentHTML("beforeend", '<div id="hacts" class="hacts"><div id="hacct" class="hdd"></div><a class="hcart" href="#cart" aria-label="Cart">' + ico(IC.cart) + '<span class="cn">0</span></a></div>');
      renderAcct(); updateBadge();
    }
    var bn = document.getElementById("bnavbar");
    if (bn && !bn.querySelector('a[href="#cart"]')) {
      bn.insertAdjacentHTML("beforeend", '<a href="#cart"><span>' + ico(IC.cart) + '</span>Cart</a><a href="#account"><span>' + ico(IC.user) + '</span>Account</a>');
    }
  }

  // ---------- product cards + detail page ----------
  function needsOptions(p) { return plist(p.Sizes).length > 0 || plist(p.Colours).length > 0; }
  function augmentCards() {
    document.querySelectorAll("#app .prod").forEach(function (c) {
      if (c.dataset.cart) return;
      var nm = c.querySelector(".nm"), p = nm && byName(nm.textContent);
      if (!p) return;
      c.dataset.cart = "1";
      if (hasAff(p) || !inStockP(p)) return;
      var ob = c.querySelector('a.btn[href^="#order"]');
      if (!ob) return;
      ob.insertAdjacentHTML("beforebegin", '<button type="button" class="btn cartbtn">Add to Cart</button>');
      ob.previousElementSibling.addEventListener("click", function () {
        if (needsOptions(p)) { toast("Please choose size / colour"); location.hash = "product/" + encodeURIComponent(p.ProductID); }
        else addToCart(String(p.ProductID), "", "", 1);
      });
    });
  }
  function augmentDetail() {
    var pi = app.querySelector(".pdetail .pinfo");
    if (!pi || pi.querySelector(".cartbox")) return;
    var h1 = pi.querySelector("h1"), p = h1 && byName(h1.textContent);
    if (!p || hasAff(p) || !inStockP(p)) return;
    var sz = plist(p.Sizes), co = plist(p.Colours);
    function opts(a) { return a.map(function (x) { return "<option>" + esc(x) + "</option>"; }).join(""); }
    var html = '<div class="cartbox">' +
      (sz.length ? '<label>Size</label><select id="cb_size">' + opts(sz) + '</select>' : '') +
      (co.length ? '<label>Colour</label><select id="cb_col">' + opts(co) + '</select>' : '') +
      '<label>Quantity</label><input id="cb_qty" type="number" min="1" max="20" value="1">' +
      '<button type="button" class="btn dark" id="cb_add">Add to Cart</button></div>';
    var btn = pi.querySelector("a.btn, button.btn");
    if (btn) btn.insertAdjacentHTML("beforebegin", html); else pi.insertAdjacentHTML("beforeend", html);
    document.getElementById("cb_add").onclick = function () {
      var s = document.getElementById("cb_size"), c = document.getElementById("cb_col");
      var q = parseInt(document.getElementById("cb_qty").value, 10);
      if (!(q >= 1 && q <= 20)) { toast("Quantity must be 1 to 20"); return; }
      addToCart(String(p.ProductID), s ? s.value : "", c ? c.value : "", q);
    };
  }

  // ---------- page shell ----------
  function shell(key, sub, inner) {
    app.innerHTML = '<section class="shoppage" data-page="' + key + '" data-sub="' + (sub || "") + '"><div class="wrap">' + inner + '</div></section>';
    window.scrollTo(0, 0);
  }
  function msg(id, text, good) { var e = document.getElementById(id); if (e) e.innerHTML = text ? '<div class="msg ' + (good ? "good" : "err") + '">' + esc(text) + '</div>' : ""; }
  function val(id) { var e = document.getElementById(id); return e ? e.value.trim() : ""; }
  function goAfterAuth() {
    var r = ""; try { r = sessionStorage.getItem("bh_redirect") || ""; sessionStorage.removeItem("bh_redirect"); } catch (e) {}
    location.hash = r ? r.replace(/^#/, "") : "account";
  }
  function needLogin() {
    if (token() && user()) return false;
    try { sessionStorage.setItem("bh_redirect", location.hash); } catch (e) {}
    location.hash = "login";
    return true;
  }
  var RE_MOB = /^[6-9][0-9]{9}$/, RE_PIN = /^[0-9]{6}$/;

  // ---------- cart page ----------
  function pageCart() {
    var list = P();
    if (!list.length) { shell("cart", "", "<h2>Your Cart</h2>" + waitingHtml()); return; }
    var cart = getCart().filter(function (it) { return byId(it.id); });
    if (cart.length !== getCart().length) setCart(cart);
    if (!cart.length) {
      shell("cart", "", '<div class="box"><h2>Your cart is empty</h2><p>Add some products to your cart and they will show up here.</p><a class="btn dark" href="#shop">Continue Shopping</a></div>');
      return;
    }
    var total = 0, n = 0, blocked = false;
    var rows = cart.map(function (it, i) {
      var p = byId(it.id), line = Number(p.Price) * it.qty, ok = inStockP(p);
      if (!ok) blocked = true; else { total += line; n += it.qty; }
      var meta = [it.size ? "Size: " + esc(it.size) : "", it.colour ? "Colour: " + esc(it.colour) : ""].filter(Boolean).join(" | ");
      var im = /^https?:\/\//i.test(String(p.Image || "")) ? '<img src="' + esc(p.Image) + '" alt="">' : '<div class="noimg" style="width:84px;height:84px"></div>';
      return '<div class="crow">' + im + '<div class="cinfo"><a class="cname" href="#product/' + encodeURIComponent(p.ProductID) + '">' + esc(p.Name) + '</a>' +
        (meta ? '<div class="cmeta">' + meta + '</div>' : '') + (ok ? '' : '<div class="cwarn">Out of stock. Please remove it.</div>') +
        '<div class="cprice">' + rupee(p.Price) + '</div></div>' +
        '<div class="cqty"><button type="button" data-act="dec" data-i="' + i + '">&minus;</button><span>' + it.qty + '</span><button type="button" data-act="inc" data-i="' + i + '">+</button></div>' +
        '<div class="cline">' + rupee(line) + '</div><button type="button" class="cdel" data-act="del" data-i="' + i + '" aria-label="Remove">&times;</button></div>';
    }).join("");
    shell("cart", "", '<h2>Your Cart</h2><div class="cartgrid"><div class="cartlist">' + rows + '</div>' +
      '<div class="csum"><h3>Order Summary</h3><div class="srow"><span>Items (' + n + ')</span><span>' + rupee(total) + '</span></div>' +
      '<div class="srow"><span>Delivery</span><span class="free">FREE</span></div><div class="srow tot"><span>Total</span><span>' + rupee(total) + '</span></div>' +
      '<p class="smute">Payment: Cash on Delivery</p>' +
      (blocked ? '<button type="button" class="btn" disabled>Remove out of stock items</button>' : '<a class="btn dark" href="#checkout">Proceed to Checkout</a>') +
      '<p style="text-align:center;margin-top:10px"><a href="#shop">Continue Shopping</a></p></div></div>');
  }

  // ---------- checkout ----------
  function defaultAddr(u) {
    var a = (u && u.addresses) || [];
    for (var i = 0; i < a.length; i++) { if (a[i].isDefault) return a[i]; }
    return a[0] || null;
  }
  function pageCheckout() {
    var list = P();
    if (!list.length) { shell("checkout", "", "<h2>Checkout</h2>" + waitingHtml()); return; }
    var cart = getCart().filter(function (it) { return byId(it.id); });
    if (!cart.length) { location.hash = "cart"; return; }
    var total = 0;
    var sumRows = cart.map(function (it) {
      var p = byId(it.id); total += Number(p.Price) * it.qty;
      return '<div class="srow"><span>' + esc(p.Name) + ' &times; ' + it.qty + (it.size || it.colour ? ' (' + esc([it.size, it.colour].filter(Boolean).join(", ")) + ')' : '') + '</span><span>' + rupee(Number(p.Price) * it.qty) + '</span></div>';
    }).join("");
    var u = user(), a = token() ? defaultAddr(u) : null;
    var saved = (token() && u && u.addresses && u.addresses.length) ? '<label>Use a saved address</label><select id="ck_saved"><option value="">Select saved address</option>' +
      u.addresses.map(function (x, i) { return '<option value="' + i + '">' + esc((x.label || "Address") + " - " + x.city) + '</option>'; }).join("") + '</select>' : '';
    shell("checkout", "", '<h2>Checkout</h2><div class="cartgrid"><div class="box" style="max-width:none">' +
      (token() ? '' : '<div class="pbox">Have an account? <a href="#login" data-act="loginback">Log in</a> for faster checkout, or continue as a guest.</div>') +
      saved +
      '<label>Full name *</label><input id="ck_name" maxlength="80" value="' + esc(a ? a.name : (u ? u.name : "")) + '">' +
      '<div class="two"><div><label>Mobile number *</label><input id="ck_mobile" type="tel" inputmode="numeric" maxlength="10" value="' + esc(a ? a.mobile : (u ? u.mobile : "")) + '"></div>' +
      '<div><label>Email (optional)</label><input id="ck_email" type="email" maxlength="100" value="' + esc(u ? u.email : "") + '"></div></div>' +
      '<label>Full address *</label><textarea id="ck_address" rows="3" maxlength="300">' + esc(a ? a.address : "") + '</textarea>' +
      '<div class="two"><div><label>State *</label><input id="ck_state" maxlength="50" value="' + esc(a ? a.state : "") + '"></div><div><label>City *</label><input id="ck_city" maxlength="50" value="' + esc(a ? a.city : "") + '"></div></div>' +
      '<label>PIN code *</label><input id="ck_pin" inputmode="numeric" maxlength="6" value="' + esc(a ? a.pin : "") + '">' +
      '<label>Notes (optional)</label><textarea id="ck_notes" rows="2" maxlength="300"></textarea><div id="ck_err"></div></div>' +
      '<div class="csum"><h3>Order Summary</h3>' + sumRows + '<div class="srow"><span>Delivery</span><span class="free">FREE</span></div>' +
      '<div class="srow tot"><span>Total</span><span>' + rupee(total) + '</span></div><p class="smute">Payment: Cash on Delivery. Our team will call or WhatsApp you to confirm.</p>' +
      '<button type="button" class="btn dark" id="ck_go">Place Order</button></div></div>');
    var sel = document.getElementById("ck_saved");
    if (sel) sel.onchange = function () {
      var x = u.addresses[Number(sel.value)]; if (!x) return;
      document.getElementById("ck_name").value = x.name; document.getElementById("ck_mobile").value = x.mobile;
      document.getElementById("ck_address").value = x.address; document.getElementById("ck_state").value = x.state;
      document.getElementById("ck_city").value = x.city; document.getElementById("ck_pin").value = x.pin;
    };
    var go = document.getElementById("ck_go");
    go.onclick = function () {
      var d = { action: "cartOrder", items: cart.map(function (it) { return { id: it.id, size: it.size, colour: it.colour, qty: it.qty }; }),
        name: val("ck_name"), mobile: val("ck_mobile"), email: val("ck_email"), address: val("ck_address"),
        state: val("ck_state"), city: val("ck_city"), pin: val("ck_pin"), notes: val("ck_notes") };
      if (!d.name || !d.address || !d.state || !d.city) return msg("ck_err", "Please fill in all required (*) details.");
      if (!RE_MOB.test(d.mobile)) return msg("ck_err", "Please enter a valid 10-digit mobile number.");
      if (!RE_PIN.test(d.pin)) return msg("ck_err", "Please enter a valid 6-digit PIN code.");
      if (d.email && !/^\S+@\S+\.\S+$/.test(d.email)) return msg("ck_err", "The email address is not valid.");
      if (!apiOk()) return msg("ck_err", "Website setup is incomplete.");
      go.disabled = true; go.textContent = "Placing order...";
      api(d).then(function (r) {
        if (!r.success) { msg("ck_err", r.error || "The order could not be placed. Please try again."); go.disabled = false; go.textContent = "Place Order"; return; }
        lsDel(K_CART); updateBadge();
        shell("checkout", "done", '<div class="box"><div class="msg good"><div class="big">Order received!</div><p>Your Order ID: <strong>' + esc(r.orderId) + '</strong><br>Total (Cash on Delivery): <strong>' + rupee(r.total) + '</strong></p></div>' +
          '<p>Our team will contact you shortly to confirm your order.</p><a class="btn dark" href="#track/' + encodeURIComponent(r.orderId) + '">Track your order</a>' +
          (token() ? '<p style="margin-top:12px"><a href="#account/orders">View my orders</a></p>' : '<p style="margin-top:12px">Create an account to see all your orders in one place. <a href="#signup">Sign up</a></p>') + '</div>');
      }).catch(function () { msg("ck_err", "Network problem. Please try again."); go.disabled = false; go.textContent = "Place Order"; });
    };
  }

  // ---------- login / signup / forgot ----------
  function pageLogin() {
    shell("login", "", '<div class="box authbox"><h2>Login</h2><p>Welcome back! Log in to see your orders and saved addresses.</p>' +
      '<label>Mobile number</label><input id="lg_mobile" type="tel" inputmode="numeric" maxlength="10" placeholder="10 digit mobile number">' +
      '<label>Password</label><input id="lg_pass" type="password" maxlength="64"><div id="lg_err"></div>' +
      '<button type="button" class="btn dark" id="lg_go">Login</button>' +
      '<p class="authlinks"><a href="#forgot">Forgot password?</a></p><p class="authlinks">New customer? <a href="#signup">Create an account</a></p></div>');
    var go = document.getElementById("lg_go");
    function submit() {
      var d = { action: "login", mobile: val("lg_mobile"), password: document.getElementById("lg_pass").value };
      if (!RE_MOB.test(d.mobile)) return msg("lg_err", "Please enter a valid 10-digit mobile number.");
      if (!d.password) return msg("lg_err", "Please enter your password.");
      if (!apiOk()) return msg("lg_err", "Website setup is incomplete.");
      go.disabled = true; go.textContent = "Logging in...";
      api(d).then(function (r) {
        if (!r.success) { msg("lg_err", r.error || "Login failed."); go.disabled = false; go.textContent = "Login"; return; }
        setAuth(r.token, r.user); toast("Logged in successfully"); goAfterAuth();
      }).catch(function () { msg("lg_err", "Network problem. Please try again."); go.disabled = false; go.textContent = "Login"; });
    }
    go.onclick = submit;
    document.getElementById("lg_pass").onkeydown = function (e) { if (e.key === "Enter") submit(); };
  }
  function pageSignup() {
    shell("signup", "", '<div class="box authbox"><h2>Create Account</h2><p>New customer? Sign up in a minute. You can still order without an account.</p>' +
      '<label>Full name *</label><input id="su_name" maxlength="80">' +
      '<label>Mobile number * (this will be your login)</label><input id="su_mobile" type="tel" inputmode="numeric" maxlength="10">' +
      '<label>Email (recommended, needed to reset your password)</label><input id="su_email" type="email" maxlength="100">' +
      '<label>Password * (at least 6 characters)</label><input id="su_pass" type="password" maxlength="64">' +
      '<label>Confirm password *</label><input id="su_pass2" type="password" maxlength="64"><div id="su_err"></div>' +
      '<p class="smute">By creating an account you agree to our <a href="#terms">Terms &amp; Conditions</a> and <a href="#privacy">Privacy Policy</a>.</p>' +
      '<button type="button" class="btn dark" id="su_go">Sign Up</button><p class="authlinks">Already have an account? <a href="#login">Login</a></p></div>');
    var go = document.getElementById("su_go");
    go.onclick = function () {
      var d = { action: "signup", name: val("su_name"), mobile: val("su_mobile"), email: val("su_email"), password: document.getElementById("su_pass").value };
      if (d.name.length < 2) return msg("su_err", "Please enter your name.");
      if (!RE_MOB.test(d.mobile)) return msg("su_err", "Please enter a valid 10-digit mobile number.");
      if (d.email && !/^\S+@\S+\.\S+$/.test(d.email)) return msg("su_err", "Please enter a valid email address.");
      if (d.password.length < 6) return msg("su_err", "Password must be at least 6 characters.");
      if (d.password !== document.getElementById("su_pass2").value) return msg("su_err", "Passwords do not match.");
      if (!apiOk()) return msg("su_err", "Website setup is incomplete.");
      go.disabled = true; go.textContent = "Creating account...";
      api(d).then(function (r) {
        if (!r.success) { msg("su_err", r.error || "Sign up failed."); go.disabled = false; go.textContent = "Sign Up"; return; }
        setAuth(r.token, r.user); toast("Account created. Welcome!"); goAfterAuth();
      }).catch(function () { msg("su_err", "Network problem. Please try again."); go.disabled = false; go.textContent = "Sign Up"; });
    };
  }
  function pageForgot() {
    shell("forgot", "", '<div class="box authbox"><h2>Forgot Password</h2><p>Enter your mobile number. If your account has an email address, we will send a 6-digit code to it.</p>' +
      '<div id="fg_step1"><label>Mobile number</label><input id="fg_mobile" type="tel" inputmode="numeric" maxlength="10"><div id="fg_err"></div>' +
      '<button type="button" class="btn dark" id="fg_go">Send Code</button></div>' +
      '<div id="fg_step2" style="display:none"><label>6-digit code</label><input id="fg_code" inputmode="numeric" maxlength="6"><label>New password (at least 6 characters)</label><input id="fg_pass" type="password" maxlength="64"><div id="fg_err2"></div>' +
      '<button type="button" class="btn dark" id="fg_reset">Reset Password</button></div>' +
      '<p class="smute">No email on your account? Contact us on WhatsApp and we will help you reset it.</p><p class="authlinks"><a href="#login">Back to login</a></p></div>');
    document.getElementById("fg_go").onclick = function () {
      var m = val("fg_mobile");
      if (!RE_MOB.test(m)) return msg("fg_err", "Please enter a valid 10-digit mobile number.");
      var b = this; b.disabled = true;
      api({ action: "forgot", mobile: m }).then(function (r) {
        b.disabled = false;
        if (!r.success) return msg("fg_err", r.error || "Something went wrong.");
        msg("fg_err", "If this mobile number has an account with an email, a code has been sent. Check your inbox and spam folder.", true);
        document.getElementById("fg_step2").style.display = "";
      }).catch(function () { b.disabled = false; msg("fg_err", "Network problem. Please try again."); });
    };
    document.getElementById("fg_reset").onclick = function () {
      var d = { action: "reset", mobile: val("fg_mobile"), code: val("fg_code"), newPassword: document.getElementById("fg_pass").value };
      if (d.code.length !== 6) return msg("fg_err2", "Please enter the 6-digit code.");
      if (d.newPassword.length < 6) return msg("fg_err2", "Password must be at least 6 characters.");
      var b = this; b.disabled = true;
      api(d).then(function (r) {
        b.disabled = false;
        if (!r.success) return msg("fg_err2", r.error || "Could not reset the password.");
        toast("Password updated. Please log in."); location.hash = "login";
      }).catch(function () { b.disabled = false; msg("fg_err2", "Network problem. Please try again."); });
    };
  }

  // ---------- my account ----------
  function acctShell(tab, inner) {
    var tabs = [["profile", "Profile"], ["addresses", "Saved Addresses"], ["orders", "My Orders"], ["password", "Change Password"]];
    shell("account", tab, '<h2>My Account</h2><div class="acctgrid"><div class="acctnav">' +
      tabs.map(function (t) { return '<a class="' + (t[0] === tab ? "on" : "") + '" href="#account/' + t[0] + '">' + t[1] + '</a>'; }).join("") +
      '<a href="#" data-act="logout">Logout</a></div><div class="acctbody box" style="max-width:none" id="acctbody">' + inner + '</div></div>');
  }
  function pageAccount(tab) {
    if (needLogin()) return;
    tab = ({ profile: 1, addresses: 1, orders: 1, password: 1 })[tab] ? tab : "profile";
    acctShell(tab, "<p>Loading...</p>");
    var body = document.getElementById("acctbody");
    if (tab === "orders") {
      api({ action: "myOrders" }).then(function (r) {
        if (!r.success) { body.innerHTML = '<div class="msg err">' + esc(r.error || "Could not load orders.") + '</div>'; return; }
        if (!r.orders.length) { body.innerHTML = "<h3>My Orders</h3><p>You have not placed any orders yet.</p><a class='btn dark' href='#shop'>Start Shopping</a>"; return; }
        body.innerHTML = "<h3>My Orders</h3>" + r.orders.map(function (o) {
          var bad = o.status === "Cancelled", ok = o.status === "Delivered";
          return '<div class="ordcard"><div><strong>' + esc(o.orderId) + '</strong><div class="cmeta">' + esc(o.date) + '</div><div>' + esc(o.product) + '</div>' +
            (o.total ? '<div class="cmeta">Total: ' + rupee(o.total) + ' (Cash on Delivery)</div>' : '') + '</div><div class="ordside"><span class="sbadge ' + (bad ? "bad" : (ok ? "okk" : "")) + '">' + esc(o.status) + '</span>' +
            '<a href="#track/' + encodeURIComponent(o.orderId) + '">Track order</a><a href="#return-request/' + encodeURIComponent(o.orderId) + '">Return / Replace</a></div></div>';
        }).join("");
      }).catch(function () { body.innerHTML = '<div class="msg err">Network problem. Please try again.</div>'; });
      return;
    }
    if (tab === "password") {
      body.innerHTML = '<h3>Change Password</h3><label>Current password</label><input id="pw_old" type="password" maxlength="64"><label>New password (at least 6 characters)</label><input id="pw_new" type="password" maxlength="64">' +
        '<label>Confirm new password</label><input id="pw_new2" type="password" maxlength="64"><div id="pw_err"></div><button type="button" class="btn dark" id="pw_go">Update Password</button>';
      document.getElementById("pw_go").onclick = function () {
        var o = document.getElementById("pw_old").value, n = document.getElementById("pw_new").value;
        if (!o) return msg("pw_err", "Please enter your current password.");
        if (n.length < 6) return msg("pw_err", "New password must be at least 6 characters.");
        if (n !== document.getElementById("pw_new2").value) return msg("pw_err", "Passwords do not match.");
        var b = this; b.disabled = true;
        api({ action: "changePassword", oldPassword: o, newPassword: n }).then(function (r) {
          b.disabled = false;
          if (!r.success) return msg("pw_err", r.error || "Could not update the password.");
          msg("pw_err", "Your password has been updated.", true);
          ["pw_old", "pw_new", "pw_new2"].forEach(function (i) { document.getElementById(i).value = ""; });
        }).catch(function () { b.disabled = false; msg("pw_err", "Network problem. Please try again."); });
      };
      return;
    }
    api({ action: "me" }).then(function (r) {
      if (!r.success) { if (r.auth !== false) body.innerHTML = '<div class="msg err">' + esc(r.error || "Could not load your account.") + '</div>'; return; }
      setUser(r.user);
      if (tab === "profile") profilePane(body, r.user); else addressPane(body, r.user);
    }).catch(function () { body.innerHTML = '<div class="msg err">Network problem. Please try again.</div>'; });
  }
  function profilePane(body, u) {
    body.innerHTML = '<h3>Profile</h3><label>Full name</label><input id="pf_name" maxlength="80" value="' + esc(u.name) + '">' +
      '<label>Mobile number</label><input value="' + esc(u.mobile) + '" disabled><p class="smute">Your mobile number is your login. To change it, please contact us on WhatsApp.</p>' +
      '<label>Email</label><input id="pf_email" type="email" maxlength="100" value="' + esc(u.email) + '"><div id="pf_err"></div><button type="button" class="btn dark" id="pf_go">Save Changes</button>';
    document.getElementById("pf_go").onclick = function () {
      var d = { action: "updateProfile", name: val("pf_name"), email: val("pf_email") };
      if (d.name.length < 2) return msg("pf_err", "Please enter your name.");
      if (d.email && !/^\S+@\S+\.\S+$/.test(d.email)) return msg("pf_err", "Please enter a valid email address.");
      var b = this; b.disabled = true;
      api(d).then(function (r) {
        b.disabled = false;
        if (!r.success) return msg("pf_err", r.error || "Could not save.");
        setUser(r.user); msg("pf_err", "Profile updated.", true);
      }).catch(function () { b.disabled = false; msg("pf_err", "Network problem. Please try again."); });
    };
  }
  function addressPane(body, u) {
    var list = (u.addresses || []).slice(), editing = -1;
    function persist(next, done) {
      api({ action: "saveAddresses", addresses: next }).then(function (r) {
        if (!r.success) { msg("ad_err", r.error || "Could not save the address."); return; }
        setUser(r.user); list = r.user.addresses.slice(); editing = -1; done && done(); draw();
      }).catch(function () { msg("ad_err", "Network problem. Please try again."); });
    }
    function form(a) {
      a = a || {};
      return '<div class="addrform"><h4>' + (editing >= 0 ? "Edit address" : "Add a new address") + '</h4>' +
        '<label>Label (Home, Work...)</label><input id="a_label" maxlength="30" value="' + esc(a.label || "") + '">' +
        '<label>Full name *</label><input id="a_name" maxlength="80" value="' + esc(a.name || (u.name || "")) + '">' +
        '<label>Mobile number *</label><input id="a_mobile" type="tel" inputmode="numeric" maxlength="10" value="' + esc(a.mobile || u.mobile || "") + '">' +
        '<label>Full address *</label><textarea id="a_address" rows="3" maxlength="300">' + esc(a.address || "") + '</textarea>' +
        '<div class="two"><div><label>State *</label><input id="a_state" maxlength="50" value="' + esc(a.state || "") + '"></div><div><label>City *</label><input id="a_city" maxlength="50" value="' + esc(a.city || "") + '"></div></div>' +
        '<label>PIN code *</label><input id="a_pin" inputmode="numeric" maxlength="6" value="' + esc(a.pin || "") + '">' +
        '<label class="chk"><input type="checkbox" id="a_def"' + (a.isDefault ? " checked" : "") + '> Make this my default address</label><div id="ad_err"></div>' +
        '<button type="button" class="btn dark" id="a_save">Save Address</button> <button type="button" class="btn share" id="a_cancel" style="width:auto">Cancel</button></div>';
    }
    function draw() {
      var cards = list.map(function (a, i) {
        return '<div class="addr"><strong>' + esc(a.label || "Address") + '</strong>' + (a.isDefault ? ' <span class="sbadge okk">Default</span>' : '') +
          '<div>' + esc(a.name) + ', ' + esc(a.mobile) + '</div><div class="cmeta">' + esc(a.address) + ', ' + esc(a.city) + ', ' + esc(a.state) + ' - ' + esc(a.pin) + '</div>' +
          '<div class="addrbtns"><a href="#" data-ad="edit" data-i="' + i + '">Edit</a><a href="#" data-ad="del" data-i="' + i + '">Delete</a>' + (a.isDefault ? '' : '<a href="#" data-ad="def" data-i="' + i + '">Set as default</a>') + '</div></div>';
      }).join("");
      body.innerHTML = '<h3>Saved Addresses</h3>' + (cards || '<p>You have no saved addresses yet.</p>') + '<div id="ad_err"></div>' +
        (editing === -2 || editing >= 0 ? form(editing >= 0 ? list[editing] : null) : (list.length < 5 ? '<button type="button" class="btn dark" id="a_new">Add New Address</button>' : '<p class="smute">You can save up to 5 addresses.</p>'));
      var nb = document.getElementById("a_new"); if (nb) nb.onclick = function () { editing = -2; draw(); };
      var cb = document.getElementById("a_cancel"); if (cb) cb.onclick = function () { editing = -1; draw(); };
      var sb = document.getElementById("a_save");
      if (sb) sb.onclick = function () {
        var a = { id: editing >= 0 ? list[editing].id : "a" + Date.now(), label: val("a_label"), name: val("a_name"), mobile: val("a_mobile"), address: val("a_address"),
          state: val("a_state"), city: val("a_city"), pin: val("a_pin"), isDefault: document.getElementById("a_def").checked };
        if (!a.name || !a.address || !a.state || !a.city) return msg("ad_err", "Please fill in all required (*) details.");
        if (!RE_MOB.test(a.mobile)) return msg("ad_err", "Please enter a valid 10-digit mobile number.");
        if (!RE_PIN.test(a.pin)) return msg("ad_err", "Please enter a valid 6-digit PIN code.");
        var next = list.map(function (x) { var c = {}; for (var k in x) c[k] = x[k]; if (a.isDefault) c.isDefault = false; return c; });
        if (editing >= 0) next[editing] = a; else next.push(a);
        sb.disabled = true; persist(next);
      };
    }
    body.onclick = function (e) {
      var t = e.target.closest("[data-ad]"); if (!t) return;
      e.preventDefault();
      var i = Number(t.getAttribute("data-i")), act = t.getAttribute("data-ad");
      var next = list.map(function (x) { var c = {}; for (var k in x) c[k] = x[k]; return c; });
      if (act === "edit") { editing = i; draw(); return; }
      if (act === "del") { next.splice(i, 1); persist(next); return; }
      if (act === "def") { next.forEach(function (x, j) { x.isDefault = (j === i); }); persist(next); }
    };
    draw();
  }

  // ---------- clicks ----------
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-act]");
    if (!t) return;
    var act = t.getAttribute("data-act");
    if (act === "logout") { e.preventDefault(); logout("Logged out"); return; }
    if (act === "loginback") { try { sessionStorage.setItem("bh_redirect", "#checkout"); } catch (x) {} return; }
    var i = Number(t.getAttribute("data-i")), c = getCart();
    if (!c[i]) return;
    if (act === "inc") c[i].qty = Math.min(20, c[i].qty + 1);
    else if (act === "dec") c[i].qty = Math.max(1, c[i].qty - 1);
    else if (act === "del") c.splice(i, 1);
    else return;
    setCart(c); pageCart();
  });

  // ---------- router ----------
  function ensure(key, sub, fn) {
    var cur = app.querySelector(".shoppage");
    if (cur && cur.getAttribute("data-page") === key && (cur.getAttribute("data-sub") || "") === (sub || "")) return;
    fn();
  }
  function tick() {
    addHeaderBits(); augmentCards(); augmentDetail();
    var h = location.hash.replace(/^#/, ""), parts = h.split("/"), k = parts[0];
    if (k === "cart") ensure("cart", "", pageCart);
    else if (k === "checkout") ensure("checkout", "", pageCheckout);
    else if (k === "login") ensure("login", "", pageLogin);
    else if (k === "signup") ensure("signup", "", pageSignup);
    else if (k === "forgot") ensure("forgot", "", pageForgot);
    else if (k === "account") { var tab = parts[1] || "profile"; ensure("account", tab, function () { pageAccount(tab); }); }
  }

  var css = ".toast{position:fixed;left:50%;bottom:90px;transform:translateX(-50%) translateY(20px);background:#1f1f2b;color:#fff;padding:12px 18px;border-radius:10px;font-size:.92rem;z-index:200;opacity:0;pointer-events:none;transition:all .25s;box-shadow:0 8px 24px rgba(0,0,0,.25)}" +
    ".toast.show{opacity:1;transform:translateX(-50%) translateY(0);pointer-events:auto}.toast a{color:#9ed8ea;font-weight:700;margin-left:8px}" +
    ".hacts{display:flex;align-items:center;gap:10px;margin-left:6px}.hdd{position:relative}" +
    ".hlogin,.hname{display:block;color:#fff;font-weight:700;font-size:.9rem;padding:8px 14px;border:1.5px solid rgba(255,255,255,.7);border-radius:999px;cursor:pointer;white-space:nowrap}" +
    ".hlogin:hover,.hname:hover{background:rgba(255,255,255,.18)}" +
    ".hmenu{display:none;position:absolute;right:0;top:100%;margin-top:4px;min-width:190px;background:#fff;border:1px solid var(--line);border-radius:12px;box-shadow:0 14px 30px rgba(31,31,43,.18);padding:6px;z-index:40}" +
    ".hdd:hover .hmenu,.hdd:focus-within .hmenu{display:block}.hmenu a{display:block;padding:10px 14px;border-radius:8px;color:#3a3a4a;font-weight:600}.hmenu a:hover{background:#e6f4fa;color:var(--brand)}" +
    ".hcart{position:relative;color:#fff;font-size:1.5rem;padding:4px 8px;line-height:1}.hcart .cn{position:absolute;top:-4px;right:-2px;background:#fff;color:var(--brand);font-size:.7rem;font-weight:800;min-width:18px;height:18px;border-radius:9px;display:flex;align-items:center;justify-content:center;padding:0 4px}" +
    ".cartbtn{background:#fff!important;color:var(--brand)!important;border:2px solid var(--brand);margin-top:10px}.cartbtn:hover{background:#e6f4fa!important}" +
    ".cartbox{margin:12px 0}.cartbox .btn{width:100%;margin-top:10px}" +
    ".cartgrid{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:24px;align-items:start}@media(max-width:860px){.cartgrid{grid-template-columns:1fr}}" +
    ".crow{display:grid;grid-template-columns:84px minmax(0,1fr) auto auto 28px;gap:12px;align-items:center;background:#fff;border:1px solid var(--line);border-radius:12px;padding:12px;margin-bottom:10px}" +
    ".crow img{width:84px;height:84px;object-fit:contain;background:#eef5f8;border-radius:8px}.cname{font-weight:700;color:var(--ink)}.cmeta{font-size:.82rem;color:var(--mute)}.cprice{font-weight:700;margin-top:2px}.cwarn{color:#b91c1c;font-size:.82rem;font-weight:700}" +
    ".cqty{display:flex;align-items:center;gap:8px}.cqty button{width:30px;height:30px;border-radius:8px;border:1px solid var(--line);background:#fff;font-size:1.1rem;cursor:pointer}.cline{font-weight:800;min-width:70px;text-align:right}" +
    ".cdel{border:0;background:none;font-size:1.4rem;color:#999;cursor:pointer}.cdel:hover{color:#b91c1c}" +
    "@media(max-width:560px){.crow{grid-template-columns:70px minmax(0,1fr) 24px}.crow img{width:70px;height:70px}.cqty{grid-column:2}.cline{grid-column:2;text-align:left}.cdel{grid-row:1;grid-column:3}}" +
    ".csum{background:#fff;border:1px solid var(--line);border-radius:12px;padding:18px;position:sticky;top:130px}.csum h3{margin-top:0}.srow{display:flex;justify-content:space-between;gap:10px;padding:6px 0;font-size:.95rem}.srow.tot{border-top:1px solid var(--line);margin-top:6px;padding-top:12px;font-size:1.15rem;font-weight:800}.free{color:#16a34a;font-weight:800}.smute{font-size:.82rem;color:var(--mute)}.csum .btn{width:100%;text-align:center;margin-top:8px}" +
    ".authbox{margin:0 auto}.authlinks{text-align:center;margin:10px 0 0}.authbox .btn{width:100%;margin-top:14px}" +
    ".acctgrid{display:grid;grid-template-columns:220px minmax(0,1fr);gap:20px;align-items:start}@media(max-width:760px){.acctgrid{grid-template-columns:1fr}}" +
    ".acctnav{background:#fff;border:1px solid var(--line);border-radius:12px;padding:8px}.acctnav a{display:block;padding:11px 14px;border-radius:8px;color:#3a3a4a;font-weight:600}.acctnav a.on,.acctnav a:hover{background:#e6f4fa;color:var(--brand)}" +
    ".ordcard,.addr{display:flex;justify-content:space-between;gap:14px;border:1px solid var(--line);border-radius:12px;padding:14px;margin-bottom:10px}.addr{display:block}.ordside{display:flex;flex-direction:column;align-items:flex-end;gap:6px;font-size:.88rem}" +
    ".addrbtns{margin-top:8px;display:flex;gap:14px;font-size:.88rem}.addrform{border-top:1px solid var(--line);margin-top:14px;padding-top:6px}label.chk{display:flex;align-items:center;gap:8px;font-weight:600}label.chk input{width:auto}";
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  if (window.MutationObserver) new MutationObserver(tick).observe(app, { childList: true });
  new MutationObserver(function () { addHeaderBits(); }).observe(document.body, { childList: true });
  tick();
  window.addEventListener("storage", updateBadge);
})();
