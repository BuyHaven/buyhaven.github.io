/* BUYHAVEN: English + Hindi. English upar, Hindi neeche ya bracket mein.
   Naya text jodna ho to neeche D list mein ["English text", "हिंदी"] ki line jodo. */
(function () {
  // true = English + Hindi dono, false = sirf English (Hinglish text bhi English ban jata hai)
  var SHOW_HINDI = false;

  var D = [
    // Menu, footer
    ["Home", "होम"], ["Shop All", "सभी उत्पाद"], ["About Us", "हमारे बारे में"], ["Contact Us", "संपर्क करें"],
    ["Return / Replace", "रिटर्न / रिप्लेस"], ["Track Order", "ऑर्डर ट्रैक करें"], ["Privacy Policy", "गोपनीयता नीति"],
    ["Terms & Conditions", "नियम और शर्तें"], ["Shipping & Delivery Policy", "शिपिंग और डिलीवरी नीति"],
    ["Return & Replacement Policy", "रिटर्न और रिप्लेसमेंट नीति"], ["Refund Policy", "रिफ़ंड नीति"],
    ["Order Cancellation Policy", "ऑर्डर रद्द करने की नीति"], ["Return / Replacement Request", "रिटर्न / रिप्लेसमेंट अनुरोध"],
    ["One Basket. Endless Choices.", "एक टोकरी, अनगिनत विकल्प।"],
    ["Disclosure: Kuch links affiliate links hain. Un par se kharidne par humein chhota commission mil sakta hai, aapko koi extra kharcha nahi hota.",
      "सूचना: कुछ लिंक एफ़िलिएट लिंक हैं। उनसे खरीदने पर हमें छोटा कमीशन मिल सकता है, आपको कोई अतिरिक्त खर्च नहीं होता।",
      "Disclosure: Some links are affiliate links. We may earn a small commission if you buy through them, at no extra cost to you."],
    // Categories
    ["Men's Clothing", "पुरुषों के कपड़े"], ["Women's Clothing", "महिलाओं के कपड़े"], ["Kids' Clothing", "बच्चों के कपड़े"],
    ["Footwear & Accessories", "जूते और एक्सेसरीज़"], ["Electronics & Gadgets", "इलेक्ट्रॉनिक्स और गैजेट्स"],
    ["Beauty & Personal Care", "ब्यूटी और पर्सनल केयर"], ["Home & Kitchen", "घर और रसोई"],
    ["Grocery & Daily Needs", "किराना और रोज़मर्रा का सामान"], ["Jewellery", "ज्वेलरी (गहने)"],
    // Home, shop
    ["Shop by category", "श्रेणी के अनुसार खरीदें"], ["Featured Products", "चुने हुए उत्पाद"], ["New Arrivals", "नए उत्पाद"],
    ["Latest products", "नए उत्पाद", "New Arrivals"], ["All categories", "सभी श्रेणियाँ"],
    ["Sort: Default", "क्रमबद्ध करें: डिफ़ॉल्ट"], ["Price: Low to High", "कीमत: कम से ज़्यादा"],
    ["Price: High to Low", "कीमत: ज़्यादा से कम"], ["Biggest Discount", "सबसे ज़्यादा छूट"],
    ["Product search karein...", "उत्पाद खोजें...", "Search products..."],
    ["Products load ho rahe hain...", "उत्पाद लोड हो रहे हैं...", "Loading products..."],
    ["Products abhi load nahi ho paye. Thodi der baad page refresh karein.", "उत्पाद अभी लोड नहीं हो पाए। कुछ देर बाद पेज रीफ़्रेश करें।", "Products could not be loaded right now. Please refresh the page after some time."],
    ["Is category mein abhi koi product nahi hai. Jaldi hi aa raha hai!", "इस श्रेणी में अभी कोई उत्पाद नहीं है। जल्दी ही आ रहा है!", "No products in this category yet. Coming soon!"],
    ["Products jaldi hi aa rahe hain.", "उत्पाद जल्दी ही आ रहे हैं।", "Products are coming soon."],
    // Cards, product page
    ["In Stock", "स्टॉक में उपलब्ध"], ["Out of Stock", "स्टॉक में नहीं"], ["Order Now", "अभी ऑर्डर करें"], ["Buy Now", "अभी खरीदें"],
    ["No image", "फ़ोटो उपलब्ध नहीं"], ["Share on WhatsApp", "व्हाट्सऐप पर शेयर करें"], ["Reset", "रीसेट"],
    ["Sizes:", "आकार:"], ["Colours:", "रंग:"],
    ["Photo par click karke zoom karein", "ज़ूम करने के लिए फ़ोटो पर क्लिक करें", "Click the photo to zoom"],
    ["Free delivery • Cash on Delivery • 48 ghante mein replacement request", "मुफ़्त डिलीवरी • कैश ऑन डिलीवरी • 48 घंटे में रिप्लेसमेंट अनुरोध", "Free delivery • Cash on Delivery • Replacement request within 48 hours"],
    ["Product nahi mila", "उत्पाद नहीं मिला", "Product not found"],
    ["Ye product ab available nahi hai.", "यह उत्पाद अब उपलब्ध नहीं है।", "This product is no longer available."],
    // Trust strip
    ["Free Delivery", "मुफ़्त डिलीवरी"], ["Pay when delivered", "डिलीवरी पर भुगतान"], ["Request within 48 hours", "48 घंटे में अनुरोध"], ["Via Email and WhatsApp", "ईमेल और व्हाट्सऐप पर"], ["Standard delivery free", "स्टैंडर्ड डिलीवरी मुफ़्त"], ["Cash on Delivery", "कैश ऑन डिलीवरी"],
    ["Delivery par payment", "डिलीवरी पर भुगतान", "Pay when delivered"], ["Easy Replacement", "आसान रिप्लेसमेंट"],
    ["48 ghante mein request", "48 घंटे में अनुरोध", "Request within 48 hours"], ["WhatsApp Support", "व्हाट्सऐप सहायता"],
    ["Email aur WhatsApp par", "ईमेल और व्हाट्सऐप पर", "Via Email and WhatsApp"],
    // Order form
    ["Aapka naam *", "आपका नाम *", "Your name *"], ["Mobile number *", "मोबाइल नंबर *"], ["Email (optional)", "ईमेल (वैकल्पिक)"],
    ["Poora address *", "पूरा पता *", "Full address *"], ["State *", "राज्य *"], ["City *", "शहर *"], ["PIN code *", "पिन कोड *"],
    ["Quantity *", "मात्रा *"], ["Size", "साइज़"], ["Colour", "रंग"], ["Size (optional)", "साइज़ (वैकल्पिक)"],
    ["Colour (optional)", "रंग (वैकल्पिक)"], ["Notes (optional)", "नोट्स (वैकल्पिक)"],
    ["10 digit", "10 अंकों का", "10 digits"],
    ["Ghar no., gali, area, landmark", "घर नंबर, गली, क्षेत्र, लैंडमार्क", "House no., street, area, landmark"],
    ["Order ke baad hum aapko call/WhatsApp karke payment aur delivery confirm karenge.", "ऑर्डर के बाद हम आपको कॉल/व्हाट्सऐप करके भुगतान और डिलीवरी कन्फ़र्म करेंगे।", "After you order, we will call/WhatsApp you to confirm payment and delivery."],
    ["Kripya sab zaroori (*) details bharein.", "कृपया सभी ज़रूरी (*) जानकारी भरें।", "Please fill in all required (*) details."],
    ["Sahi 10 digit mobile number daalein.", "सही 10 अंकों का मोबाइल नंबर डालें।", "Please enter a valid 10-digit mobile number."],
    ["Sahi 6 digit PIN code daalein.", "सही 6 अंकों का पिन कोड डालें।", "Please enter a valid 6-digit PIN code."],
    ["Email sahi nahi hai.", "ईमेल सही नहीं है।", "The email address is not valid."],
    ["Quantity 1 se 20 ke beech rakhein.", "मात्रा 1 से 20 के बीच रखें।", "Please keep the quantity between 1 and 20."],
    ["Website setup adhura hai (API URL nahi lagaya).", "वेबसाइट सेटअप अधूरा है।", "Website setup is incomplete (API URL missing)."],
    ["Website setup adhura hai.", "वेबसाइट सेटअप अधूरा है।", "Website setup is incomplete."],
    ["Bhej rahe hain...", "भेजा जा रहा है...", "Sending..."],
    ["Order nahi ho paya. Dobara try karein.", "ऑर्डर नहीं हो पाया। दोबारा कोशिश करें।", "The order could not be placed. Please try again."],
    ["Order save nahi hua. Dobara try karein.", "ऑर्डर सेव नहीं हुआ। दोबारा कोशिश करें।", "The order could not be saved. Please try again."],
    ["Request save nahi hui. Dobara try karein.", "अनुरोध सेव नहीं हुआ। दोबारा कोशिश करें।", "The request could not be saved. Please try again."],
    ["Network problem. Internet check karke dobara try karein.", "नेटवर्क की समस्या। इंटरनेट जाँचकर दोबारा कोशिश करें।", "Network problem. Please check your internet and try again."],
    ["Network problem. Dobara try karein.", "नेटवर्क की समस्या। दोबारा कोशिश करें।", "Network problem. Please try again."],
    ["Zaroori details missing hain.", "ज़रूरी जानकारी छूटी हुई है।", "Required details are missing."],
    ["Order mil gaya!", "ऑर्डर मिल गया!", "Order received!"],
    ["Aapka Order ID:", "आपका ऑर्डर आईडी:", "Your Order ID:"],
    ["Aur shopping karein", "और खरीदारी करें", "Continue shopping"],
    ["Order track karein", "ऑर्डर ट्रैक करें", "Track your order"],
    // Contact
    ["Koi sawal ya order ki madad chahiye? Humse sampark karein.", "कोई सवाल या ऑर्डर में मदद चाहिए? हमसे संपर्क करें।", "Have a question or need help with an order? Contact us."],
    ["Email:", "ईमेल:"], ["Phone / WhatsApp:", "फ़ोन / व्हाट्सऐप:"],
    ["Hum aam taur par 24 ghante ke andar jawab dete hain.", "हम आमतौर पर 24 घंटे के अंदर जवाब देते हैं।", "We usually reply within 24 hours."],
    // Return / Replacement form
    ["Order ID *", "ऑर्डर आईडी *"], ["Reason *", "कारण *"], ["Submit Request", "अनुरोध भेजें"],
    ["Order ke time diya gaya mobile number *", "ऑर्डर के समय दिया गया मोबाइल नंबर *", "Mobile number used while ordering *"],
    ["Aap kya chahte hain? *", "आप क्या चाहते हैं? *", "What would you like? *"],
    ["Problem ki details *", "समस्या का विवरण *", "Details of the problem *"],
    ["Replacement (product badalna)", "रिप्लेसमेंट (उत्पाद बदलना)", "Replacement (exchange the product)"],
    ["Return (refund ke liye)", "रिटर्न (रिफ़ंड के लिए)", "Return (for a refund)"],
    ["Wrong product delivered", "गलत उत्पाद डिलीवर हुआ"], ["Product received in damaged condition", "उत्पाद खराब हालत में मिला"],
    ["Missing item in the order", "ऑर्डर में कोई आइटम कम है"], ["Defective or non-functional product", "खराब या काम न करने वाला उत्पाद"],
    ["Product significantly different from description", "उत्पाद विवरण से काफ़ी अलग है"],
    ["Other (details mein likhein)", "अन्य (विवरण में लिखें)", "Other (please explain in details)"],
    ["Jaise BH261210-1002", "जैसे BH261210-1002", "e.g. BH261210-1002"],
    ["10 digit mobile number", "10 अंकों का मोबाइल नंबर"],
    ["Kya problem hai, kaunsa hissa kharab hai ya kya galat aaya, yahan likhein", "क्या समस्या है, कौन सा हिस्सा खराब है या क्या गलत आया, यहाँ लिखें", "What is the problem? Tell us which part is damaged or what was wrong"],
    ["Sahi Order ID daalein (jaise BH261210-1002).", "सही ऑर्डर आईडी डालें (जैसे BH261210-1002)।", "Please enter a valid Order ID (e.g. BH261210-1002)."],
    ["Kripya problem ki thodi details likhein (kam se kam 10 akshar).", "कृपया समस्या की थोड़ी जानकारी लिखें (कम से कम 10 अक्षर)।", "Please describe the problem briefly (at least 10 characters)."],
    ["Request submit nahi hui. Dobara try karein.", "अनुरोध जमा नहीं हुआ। दोबारा कोशिश करें।", "The request could not be submitted. Please try again."],
    ["Order ID aur mobile number match nahi hue. Order ke time diya gaya number daalein.", "ऑर्डर आईडी और मोबाइल नंबर मेल नहीं खाए। ऑर्डर के समय दिया गया नंबर डालें।", "Order ID and mobile number do not match. Please enter the number used while ordering."],
    ["Return system abhi setup nahi hai.", "रिटर्न सिस्टम अभी सेटअप नहीं है।", "The return system is not set up yet."],
    ["Request mil gayi!", "अनुरोध मिल गया!", "Request received!"],
    ["Request pehle se darj hai", "अनुरोध पहले से दर्ज है", "A request is already recorded"],
    ["Request ID:", "अनुरोध आईडी:"], ["Order ID:", "ऑर्डर आईडी:"],
    ["Aage kya hoga", "आगे क्या होगा", "What happens next"],
    ["Hamari team 24 ghante ke andar aapko phone ya WhatsApp par contact karegi.", "हमारी टीम 24 घंटे के अंदर आपको फ़ोन या व्हाट्सऐप पर संपर्क करेगी।", "Our team will contact you by phone or WhatsApp within 24 hours."],
    ["Photos ya unboxing video WhatsApp par Request ID ke saath bhejein.", "फ़ोटो या अनबॉक्सिंग वीडियो व्हाट्सऐप पर अनुरोध आईडी के साथ भेजें।", "Send photos or an unboxing video on WhatsApp along with your Request ID."],
    ["Request approve hone par pickup ya replacement arrange kiya jayega.", "अनुरोध स्वीकृत होने पर पिकअप या रिप्लेसमेंट की व्यवस्था की जाएगी।", "Once approved, a pickup or replacement will be arranged."],
    ["WhatsApp par photos bhejein", "व्हाट्सऐप पर फ़ोटो भेजें", "Send photos on WhatsApp"],
    ["Shopping jaari rakhein", "खरीदारी जारी रखें", "Continue shopping"],
    ["Return / Replacement Request karein", "रिटर्न / रिप्लेसमेंट अनुरोध करें", "Request a Return / Replacement"],
    // Track page
    ["Track Your Order", "अपना ऑर्डर ट्रैक करें"],
    ["Apna Order ID aur order ke time diya mobile number daalein. Order aur Return / Replacement dono ka status yahan dikhega.", "अपना ऑर्डर आईडी और ऑर्डर के समय दिया मोबाइल नंबर डालें। ऑर्डर और रिटर्न/रिप्लेसमेंट दोनों की स्थिति यहाँ दिखेगी।", "Enter your Order ID and the mobile number used while ordering. The status of your order and any return/replacement will show here."],
    ["Dhoondh rahe hain...", "खोजा जा रहा है...", "Searching..."],
    ["Courier details", "कूरियर की जानकारी"], ["Courier site par track karein", "कूरियर साइट पर ट्रैक करें", "Track on courier website"],
    ["Courier:", "कूरियर:"], ["Tracking ID:", "ट्रैकिंग आईडी:"], ["Status:", "स्थिति:"], ["Last updated:", "आखिरी अपडेट:"],
    ["Team ka message:", "टीम का संदेश:", "Message from our team:"],
    ["Is order ke liye Return / Replacement request karein", "इस ऑर्डर के लिए रिटर्न / रिप्लेसमेंट अनुरोध करें", "Request a Return / Replacement for this order"],
    ["WhatsApp par madad lein", "व्हाट्सऐप पर मदद लें", "Get help on WhatsApp"],
    // Statuses
    ["New Order", "नया ऑर्डर"], ["Contacted", "संपर्क किया गया"], ["Confirmed", "कन्फ़र्म"], ["Processing", "तैयार हो रहा है"],
    ["Shipped", "भेज दिया गया"], ["Delivered", "डिलीवर हो गया"], ["Cancelled", "रद्द"], ["Requested", "अनुरोध मिला"],
    ["Under Review", "समीक्षा में"], ["Approved", "स्वीकृत"], ["Pickup Scheduled", "पिकअप तय"],
    ["Replacement Shipped", "रिप्लेसमेंट भेजा गया"], ["Refunded", "रिफ़ंड हो गया"], ["Completed", "पूरा हुआ"], ["Rejected", "अस्वीकृत"],
    // Status messages
    ["Aapka order mil gaya hai. Hamari team jaldi aapse contact karegi.", "आपका ऑर्डर मिल गया है। हमारी टीम जल्द आपसे संपर्क करेगी।", "We have received your order. Our team will contact you shortly."],
    ["Hamari team ne aapse contact kiya hai. Order confirm hone ka intezaar hai.", "हमारी टीम ने आपसे संपर्क किया है। ऑर्डर कन्फ़र्म होने का इंतज़ार है।", "Our team has contacted you. We are waiting for your order confirmation."],
    ["Aapka order confirm ho gaya hai.", "आपका ऑर्डर कन्फ़र्म हो गया है।", "Your order has been confirmed."],
    ["Aapka order taiyaar kiya ja raha hai.", "आपका ऑर्डर तैयार किया जा रहा है।", "Your order is being prepared."],
    ["Aapka order ship ho gaya hai aur raste mein hai.", "आपका ऑर्डर भेज दिया गया है और रास्ते में है।", "Your order has been shipped and is on its way."],
    ["Aapka order deliver ho gaya hai. Dhanyavaad!", "आपका ऑर्डर डिलीवर हो गया है। धन्यवाद!", "Your order has been delivered. Thank you!"],
    ["Ye order cancel ho chuka hai. Zyada jaankari ke liye humse contact karein.", "यह ऑर्डर रद्द हो चुका है। ज़्यादा जानकारी के लिए हमसे संपर्क करें।", "This order has been cancelled. Please contact us for more information."],
    ["Aapki request mil gayi hai.", "आपका अनुरोध मिल गया है।", "We have received your request."],
    ["Hamari team aapki request dekh rahi hai.", "हमारी टीम आपका अनुरोध देख रही है।", "Our team is reviewing your request."],
    ["Aapki request approve ho gayi hai.", "आपका अनुरोध स्वीकृत हो गया है।", "Your request has been approved."],
    ["Product ka pickup schedule ho gaya hai.", "उत्पाद का पिकअप तय हो गया है।", "Pickup of your product has been scheduled."],
    ["Aapka replacement product bhej diya gaya hai.", "आपका रिप्लेसमेंट उत्पाद भेज दिया गया है।", "Your replacement product has been shipped."],
    ["Aapka refund process ho gaya hai.", "आपका रिफ़ंड प्रोसेस हो गया है।", "Your refund has been processed."],
    ["Aapki request poori ho gayi hai.", "आपका अनुरोध पूरा हो गया है।", "Your request has been completed."],
    ["Aapki request approve nahi ho payi. Details ke liye humse contact karein.", "आपका अनुरोध स्वीकृत नहीं हो पाया। जानकारी के लिए हमसे संपर्क करें।", "Your request could not be approved. Please contact us for details."]
  ];

  // Dynamic text (numbers/IDs ke saath)
  var R = [
    [/^Isse sambhal kar rakhein\. Hum jaldi hi aapko ([0-9]+) par contact karenge\.$/, "Please keep this ID safe. We will contact you shortly on $1.", "इस आईडी को संभालकर रखें। हम जल्द ही $1 पर आपसे संपर्क करेंगे।"],
    [/^([0-9]+)% OFF$/, "$1% OFF", "$1% छूट"],
    [/^Order (BH[0-9]{6}-[0-9]+)$/, "Order $1", "ऑर्डर $1"],
    [/^(Return|Replacement) Request (RR[0-9]{6}-[0-9]+)$/, "$1 Request $2", "$1 अनुरोध $2"]
  ];

  // Mile-jule (fused) text ke prefix
  var INL = [
    ["Sizes:", "Sizes (आकार):"], ["Colours:", "Colours (रंग):"], ["Size:", "Size (साइज़):"], ["Colour:", "Colour (रंग):"],
    ["Order date:", "Order date (ऑर्डर की तारीख):"], ["Last updated:", "Last updated (आखिरी अपडेट):"],
    ["Reason:", "Reason (कारण):"], ["Type:", "Type (प्रकार):"], ["Product:", "Product (उत्पाद):"]
  ];

  var map = {};
  D.forEach(function (d) { map[d[0]] = d; });

  var css = ".hi{display:block;font-family:'Noto Sans Devanagari','Plus Jakarta Sans',system-ui,sans-serif;font-size:.84em;font-weight:500;opacity:.88;line-height:1.4;margin-top:1px}" +
    "nav a .hi{font-size:.72em;text-align:center}.btn .hi{font-size:.78em}.tl li .hi{font-size:.8em}" +
    ".bslide h1 .hi{font-size:.42em;font-weight:600;margin-top:8px;opacity:.95}.bslide p .hi{font-size:.88em;margin-top:4px}.bslide .btn .hi{font-size:.72em}" +
    ".trust .hi{font-size:.78rem}.ann .hi{display:inline;margin-left:6px}footer .hi{opacity:.85}.pbox .hi{margin-top:6px}";
  var st = document.createElement("style");
  st.textContent = SHOW_HINDI ? css : ".hi{display:none!important}";
  document.head.appendChild(st);
  if (SHOW_HINDI) {
    var fl = document.createElement("link");
    fl.rel = "stylesheet";
    fl.href = "https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;700&display=swap";
    document.head.appendChild(fl);
  }

  function inBi(n) {
    for (var p = n.parentNode; p && p !== document.body; p = p.parentNode) {
      if (p.nodeType === 1 && (p.classList.contains("bi") || p.classList.contains("hi"))) return true;
    }
    return false;
  }
  function isInline(par, key) {
    if (key.charAt(key.length - 1) === ":") return true;
    if (par.tagName === "OPTION") return true;
    return !!(par.closest && par.closest(".crumbs,.off,.sbadge,strong,option,.ct"));
  }
  function bracket(key, en, hi) {
    if (key.charAt(key.length - 1) === ":") return en.replace(/:$/, "") + " (" + hi.replace(/:$/, "") + "):";
    return en + " (" + hi + ")";
  }

  function handle(tn) {
    var text = tn.nodeValue, t = text.trim();
    if (!t || inBi(tn)) return;
    var par = tn.parentNode;
    var en = null, hi = null;
    var d = map[t];
    if (d) { en = d[2] || d[0]; hi = d[1]; }
    else {
      for (var i = 0; i < R.length; i++) {
        var m = t.match(R[i][0]);
        if (m) {
          en = R[i][1].replace("$1", m[1]).replace("$2", m[2]);
          hi = R[i][2].replace("$1", m[1]).replace("$2", m[2]);
          break;
        }
      }
    }
    if (en !== null) {
      var lead = text.match(/^\s*/)[0], trail = text.match(/\s*$/)[0];
      if (!SHOW_HINDI) {
        var nv = lead + en + trail;
        if (tn.nodeValue !== nv) tn.nodeValue = nv;
        return;
      }
      if (isInline(par, t)) { tn.nodeValue = lead + bracket(t, en, hi) + trail; return; }
      var wrap = document.createElement("span");
      wrap.className = "bi";
      wrap.appendChild(document.createTextNode(en));
      var h = document.createElement("span");
      h.className = "hi";
      h.textContent = hi;
      wrap.appendChild(h);
      par.replaceChild(wrap, tn);
      if (lead) par.insertBefore(document.createTextNode(lead), wrap);
      if (trail) par.insertBefore(document.createTextNode(trail), wrap.nextSibling);
      return;
    }
    if (!SHOW_HINDI) return;
    var out = text;
    for (var k = 0; k < INL.length; k++) {
      if (out.indexOf(INL[k][0]) > -1) out = out.split(INL[k][0]).join(INL[k][1]);
    }
    if (out !== text) tn.nodeValue = out;
  }

  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, NOSCRIPT: 1 };
  function pass() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) { return SKIP[n.parentNode.tagName] ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; }
    });
    var nodes = [];
    while (w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach(handle);
    document.querySelectorAll("[placeholder]").forEach(function (el) {
      if (el.dataset.ph) return;
      el.dataset.ph = "1";
      var d = map[el.getAttribute("placeholder")];
      if (d) el.setAttribute("placeholder", SHOW_HINDI ? (d[2] || d[0]) + " (" + d[1] + ")" : (d[2] || d[0]));
    });
  }

  var timer = null, obs = null;
  function run() {
    obs.disconnect();
    try { pass(); } catch (e) {}
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  obs = new MutationObserver(function () {
    if (timer) clearTimeout(timer);
    timer = setTimeout(run, 30);
  });
  run();
})();
