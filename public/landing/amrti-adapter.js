/*
 * Amrti landing adapter.
 * Builds the window.AMRTI data global the vendored app bundle (amrti.min.js) reads,
 * then boots the bundle.
 *
 * Product data comes from the Go catalogue API (GET {apiBase}/products). If the API
 * is unreachable (backend down, cross-origin in dev, etc.) it falls back to the
 * baked-in catalogue below so the hero always renders. A later commit adds the
 * cart/nav bridge + Shopify fetch stubs.
 */
(function () {
  "use strict";

  // ---- Vendored image assets (public/landing/*). Keyed exactly as the bundle looks them up. ----
  var ASSET_NAMES = [
    "amla-bowl.webp","amla-burst.webp","amla-dry.webp","amla-gift.webp","amla-jar.webp","amla-jarback.webp","amla-jarcut.webp","amla-macro.webp","amla-wet.webp","amla-whole.webp",
    "amrti-logo-full.png","amrti-logo-wide.png",
    "art-amla-0.webp","art-beetroot-0.webp","art-carrot-0.webp","art-field.webp","art-flower.webp","art-full.png","art-jar.webp","art-logo.png","art-moringa-0.webp","art-pouch.webp","art-scene.webp","art-tomato-0.webp","art-turmeric-0.webp",
    "beetroot-bowl.webp","beetroot-burst.webp","beetroot-core.webp","beetroot-dry.webp","beetroot-gift.webp","beetroot-jar.webp","beetroot-jarback.webp","beetroot-jarcut.webp","beetroot-macro.webp","beetroot-ring.webp","beetroot-wet.webp","beetroot-whole.webp",
    "carrot-bowl.webp","carrot-burst.webp","carrot-core.webp","carrot-dry.webp","carrot-gift.webp","carrot-jar.webp","carrot-jarback.webp","carrot-jarcut.webp","carrot-macro.webp","carrot-ring.webp","carrot-wet.webp","carrot-whole.webp",
    "moringa-bowl.webp","moringa-burst.webp","moringa-core.webp","moringa-dry.webp","moringa-gift.webp","moringa-heap.webp","moringa-jar.webp","moringa-jarback.webp","moringa-jarcut.webp","moringa-macro.webp","moringa-ring.webp","moringa-sprig.webp","moringa-wet.webp","moringa-whole.webp",
    "replant.webp",
    "tomato-bowl.webp","tomato-burst.webp","tomato-core.webp","tomato-dry.webp","tomato-gift.webp","tomato-jar.webp","tomato-jarback.webp","tomato-jarcut.webp","tomato-macro.webp","tomato-ring.webp","tomato-wet.webp","tomato-whole.webp",
    "turmeric-bowl.webp","turmeric-burst.webp","turmeric-dry.webp","turmeric-gift.webp","turmeric-jar.webp","turmeric-jarback.webp","turmeric-jarcut.webp","turmeric-macro.webp","turmeric-wet.webp","turmeric-whole.webp"
  ];
  var img = {};
  ASSET_NAMES.forEach(function (n) { img[n] = "/landing/" + n; });

  // ---- The six grinds. Fallback price (paise) + static details; live data is merged over this. ----
  var PACKS = ["pouch", "jar", "gift"];
  var CATALOGUE = [
    { slug: "moringa",  name: "Moringa",  price: 29900, available: true,  id: "PROD00000004" },
    { slug: "tomato",   name: "Tomato",   price: 24900, available: true,  id: "PROD00000002" },
    { slug: "beetroot", name: "Beetroot", price: 24900, available: true,  id: "PROD00000006" },
    { slug: "amla",     name: "Amla",     price: 24900, available: true,  id: "PROD00000005" },
    { slug: "carrot",   name: "Carrot",   price: 24900, available: false, id: null },
    { slug: "turmeric", name: "Turmeric", price: 29900, available: false, id: null }
  ];
  var DETAILS = {
    moringa:  { ing: "Moringa leaf (100%).",   shelf: "12 months", farm: "Grown with Amrti partner farms.", label: "" },
    tomato:   { ing: "Tomato (100%).",         shelf: "12 months", farm: "Grown with Amrti partner farms.", label: "" },
    beetroot: { ing: "Beetroot (100%).",       shelf: "12 months", farm: "Grown with Amrti partner farms.", label: "" },
    amla:     { ing: "Amla (100%).",           shelf: "12 months", farm: "Grown with Amrti partner farms.", label: "" },
    carrot:   { ing: "Carrot (100%).",         shelf: "12 months", farm: "Grown with Amrti partner farms.", label: "" },
    turmeric: { ing: "Turmeric (100%).",       shelf: "12 months", farm: "Grown with Amrti partner farms.", label: "" }
  };

  // ---- Resolve the Go API base: explicit global > <meta> > same-origin default. ----
  function apiBase() {
    if (window.AMRTI_API_BASE) return String(window.AMRTI_API_BASE).replace(/\/$/, "");
    var m = document.querySelector('meta[name="amrti-api-base"]');
    if (m && m.content) return m.content.replace(/\/$/, "");
    return location.origin + "/api/v1";
  }

  // Pull the product array out of whatever envelope the API returns.
  function extractProducts(body) {
    if (!body) return [];
    if (Array.isArray(body)) return body;
    if (body.data && Array.isArray(body.data.products)) return body.data.products;
    if (Array.isArray(body.products)) return body.products;
    if (body.data && Array.isArray(body.data)) return body.data;
    return [];
  }

  function toPaise(p) {
    var n = Number(p);
    return isFinite(n) && n > 0 ? Math.round(n * 100) : 0;
  }

  function stockNum(p) {
    var s = p.stock != null ? p.stock : p.available_stock;
    var n = Number(s);
    return isFinite(n) ? n : null;
  }

  function isAvailable(p) {
    var st = (p.stock_status || "").toString().toLowerCase();
    if (st.indexOf("out") !== -1) return false;
    var n = stockNum(p);
    if (n != null) return n > 0;
    return p.is_active !== false; // no stock info -> trust active flag
  }

  // Merge live Go products onto the baked-in catalogue by name match.
  function mergeLive(products) {
    products.forEach(function (p) {
      var name = (p.name || "").toString().toLowerCase();
      for (var i = 0; i < CATALOGUE.length; i++) {
        var c = CATALOGUE[i];
        if (name.indexOf(c.slug) !== -1) {
          var paise = toPaise(p.price);
          if (paise) c.price = paise;
          if (p.id) c.id = String(p.id);
          c.available = isAvailable(p);
          break;
        }
      }
    });
  }

  function buildAMRTI() {
    var v = {}; // "{slug}-{pack}" -> { id, price, available }
    var d = {}; // slug -> { ing, shelf, farm, label }
    CATALOGUE.forEach(function (c) {
      PACKS.forEach(function (pack) {
        v[c.slug + "-" + pack] = { id: c.id || (c.slug + "-" + pack), price: c.price, available: c.available };
      });
      d[c.slug] = DETAILS[c.slug];
    });

    window.AMRTI = {
      root: location.origin + "/",
      start: "",
      three: "/landing/three.min.js",
      title: "Amrti",
      edit: false,
      batch: "",
      open: false, // keep the bundle's own Shopify/Razorpay checkout off; Buy bridges to React
      img: img,
      v: v,
      d: d,
      biz: {
        name: "Agros Link Private Limited",
        address: "Hyderabad, Telangana, India",
        origin: "India",
        fssai: "23624030001453",
        gstin: "36AAWCA6575D1Z7",
        email: "help@amrti.com",
        phone: "",
        veg: true,
        teaqty: "",
        teashelf: ""
      }
    };
  }

  function bootBundle() {
    var s = document.createElement("script");
    s.src = "/landing/amrti.min.js";
    s.defer = true;
    document.head.appendChild(s);
  }

  // ---- Bridge: hand the bundle's purchase/bag actions to the React + Go store. ----
  // The premium in-bundle browsing (product views, scene) is kept; only the actual
  // commerce commit leaves the landing for the real cart/checkout.
  function reactProductPath(slug) {
    var jar = window.AMRTI && window.AMRTI.v && window.AMRTI.v[slug + "-jar"];
    var id = jar && jar.id;
    return id && /^PROD/i.test(id) ? "/product/" + encodeURIComponent(id) : "/products";
  }

  function closestEl(node, sel) {
    var el = node && (node.closest ? node : node.parentElement);
    return el && el.closest ? el.closest(sel) : null;
  }

  // Navigate the whole tab (the React app), escaping the iframe when the landing is framed.
  function go(path) {
    try {
      (window.top || window).location.href = path;
    } catch (e) {
      window.location.href = path; // cross-origin top -> fall back to this frame
    }
  }

  function installBridge() {
    // Intercept commerce clicks in the capture phase, before the bundle's own handlers.
    document.addEventListener("click", function (e) {
      var buy = closestEl(e.target, "[data-buy]");
      if (buy && buy.getAttribute("data-buy")) {
        e.preventDefault();
        e.stopImmediatePropagation();
        go(reactProductPath(buy.getAttribute("data-buy")));
        return;
      }
      var bag = closestEl(e.target, "#openbag");
      if (bag) {
        e.preventDefault();
        e.stopImmediatePropagation();
        go("/cart");
      }
    }, true);

    // Stub the Shopify AJAX cart endpoints the bundle pokes, so they never 404 or error.
    // The bundle reassigns window.fetch at boot, so expose the wrapper via a getter and
    // capture whatever real fetch the bundle installs through the setter.
    var realFetch = window.fetch ? window.fetch.bind(window) : null;
    var wrapped = function (input, init) {
      var url = typeof input === "string" ? input : (input && input.url) || "";
      if (/\/cart\.js(\?|$)/.test(url) || /\/cart\/(add|update|change|clear)/.test(url)) {
        var emptyCart = { token: "landing", item_count: 0, items: [], total_price: 0, items_subtotal_price: 0, currency: "INR" };
        return Promise.resolve(new Response(JSON.stringify(emptyCart), {
          status: 200, headers: { "Content-Type": "application/json" }
        }));
      }
      return realFetch ? realFetch(input, init) : Promise.reject(new Error("fetch unavailable"));
    };
    try {
      Object.defineProperty(window, "fetch", {
        configurable: true,
        get: function () { return wrapped; },
        set: function (v) { if (typeof v === "function") realFetch = v.bind(window); }
      });
    } catch (e) {
      window.fetch = wrapped; // fallback if fetch can't be redefined
    }
  }

  // v1: teas are not in the catalogue — if the bundle routes to #tea, send it to #shop.
  function guardTeaRoute() {
    var redirect = function () {
      if (location.hash === "#tea") location.hash = "shop";
    };
    window.addEventListener("hashchange", redirect);
    redirect();
  }

  function init() {
    installBridge();
    guardTeaRoute();
    var url = apiBase() + "/products?per_page=100";
    var done = false;
    var finish = function () { if (done) return; done = true; buildAMRTI(); bootBundle(); };

    // Never let a slow/failed API hold the hero hostage.
    var timer = setTimeout(finish, 4000);

    fetch(url, { headers: { Accept: "application/json" } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (body) {
        var products = extractProducts(body);
        if (products.length) mergeLive(products);
        else console.warn("[amrti] no products from API; using fallback catalogue");
      })
      .catch(function (e) {
        console.warn("[amrti] products API unreachable; using fallback catalogue", e && e.message);
      })
      .then(function () { clearTimeout(timer); finish(); });
  }

  init();
})();
