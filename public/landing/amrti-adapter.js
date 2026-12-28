/*
 * Amrti landing adapter.
 * Builds the window.AMRTI data global the vendored app bundle (amrti.min.js) reads,
 * then boots the bundle. In this commit the product data is a hardcoded PLACEHOLDER
 * so the 3D hero renders standalone; a later commit replaces it with live data from
 * the Go API and adds the cart/nav bridge + fetch stubs.
 */
(function () {
  "use strict";

  // Vendored image assets (public/landing/*.webp|*.png). Keyed exactly as the bundle looks them up.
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

  // PLACEHOLDER catalogue — replaced by live Go products in a later commit.
  // price is in paise (the bundle formats money in minor units, like Shopify).
  var GRINDS = [
    { slug: "moringa",  name: "Moringa",  price: 29900, available: true,  id: "PROD00000004" },
    { slug: "tomato",   name: "Tomato",   price: 24900, available: true,  id: "PROD00000002" },
    { slug: "beetroot", name: "Beetroot", price: 24900, available: true,  id: "PROD00000006" },
    { slug: "amla",     name: "Amla",     price: 24900, available: true,  id: "PROD00000005" },
    { slug: "carrot",   name: "Carrot",   price: 24900, available: false, id: null },
    { slug: "turmeric", name: "Turmeric", price: 29900, available: false, id: null }
  ];

  var v = {}; // variant/pack map: "{slug}-{pack}" -> { id, price, available }
  var d = {}; // details map: slug -> { ing, shelf, farm, label }
  GRINDS.forEach(function (g) {
    ["pouch", "jar", "gift"].forEach(function (pack) {
      v[g.slug + "-" + pack] = { id: g.id || (g.slug + "-" + pack), price: g.price, available: g.available };
    });
    d[g.slug] = {
      ing: g.name + " (100%).",
      shelf: "12 months",
      farm: "Grown with Amrti partner farms.",
      label: ""
    };
  });

  window.AMRTI = {
    root: location.origin + "/",
    start: "",
    three: "/landing/three.min.js",
    title: "Amrti",
    edit: false,
    batch: "",
    open: false, // disables the bundle's own Shopify/Razorpay checkout; Buy will bridge to React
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

  // Boot the app bundle now that window.AMRTI is ready.
  var s = document.createElement("script");
  s.src = "/landing/amrti.min.js";
  s.defer = true;
  document.head.appendChild(s);
})();
