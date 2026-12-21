/*
 * Inline SVG architecture diagrams for project cards (used by prerender.js).
 *
 * Each diagram shows how data actually moves through the system it illustrates.
 * Motion is limited to small "packets" travelling along the real data paths
 * (.dg-flow, stroke-dash animation), and runs only while the diagram is on
 * screen (app.js toggles .is-live). prefers-reduced-motion and print disable it.
 * Colours come from the site's CSS variables, so diagrams follow the theme.
 * Labels inside the SVG are supplementary; every fact is also in the card text.
 */
"use strict";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/* Rounded node with a caption underneath. */
function node(x, y, w, h, label, extraClass) {
  return (
    '<rect class="dg-node' + (extraClass ? " " + extraClass : "") + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/>' +
    (label ? '<text class="dg-label" x="' + (x + w / 2) + '" y="' + (y + h + 14) + '" text-anchor="middle">' + esc(label) + "</text>" : "")
  );
}

/* A connection: the static line plus an animated packet on the same path. */
function link(d, delay, opts) {
  opts = opts || {};
  return (
    '<path class="dg-link" d="' + d + '"' + (opts.arrow ? ' marker-end="url(#' + opts.arrow + ')"' : "") + "/>" +
    '<path class="dg-flow' + (opts.reverse ? " dg-flow--rev" : "") + '" d="' + d + '" pathLength="100" style="animation-delay:' + (delay || 0) + 's"/>'
  );
}

function arrowDef(id) {
  return (
    '<defs><marker id="' + id + '" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">' +
    '<path class="dg-arrow" d="M0 0L8 4L0 8z"/></marker></defs>'
  );
}

function wrap(id, title, desc, body) {
  return (
    '<figure class="diagram" data-diagram="' + id + '">' +
    '<svg viewBox="0 0 400 220" role="img" aria-labelledby="dg-' + id + '-t dg-' + id + '-d" focusable="false">' +
    '<title id="dg-' + id + '-t">' + esc(title) + "</title>" +
    '<desc id="dg-' + id + '-d">' + esc(desc) + "</desc>" +
    body +
    "</svg>" +
    '<figcaption class="diagram-cap">' + esc(title) + "</figcaption>" +
    "</figure>"
  );
}

var diagrams = {
  /* Cloudflare delivery: GitLab → CI/CD → Cloudflare Workers ⇄ R2, Workers → users */
  "cloud-pipeline": function () {
    return wrap(
      "cloud",
      "Delivery path: GitLab CI/CD to Cloudflare Workers and R2",
      "Code is pushed to GitLab, built and tested in CI/CD, and deployed to staging and production Cloudflare Workers. Workers read media from R2 object storage and serve users.",
      arrowDef("dg-cloud-a") +
        // GitLab repo
        node(14, 84, 66, 52, "GITLAB") +
        '<g class="dg-icon"><circle cx="38" cy="100" r="4"/><circle cx="38" cy="122" r="4"/><circle cx="58" cy="108" r="4"/><path d="M38 104v14M54 110c-6 3-12 4-14 8"/></g>' +
        // CI/CD
        node(106, 84, 70, 52, "CI / CD") +
        '<g class="dg-icon"><rect x="116" y="104" width="12" height="12" rx="3"/><rect x="135" y="104" width="12" height="12" rx="3"/><rect x="154" y="104" width="12" height="12" rx="3"/><path d="M128 110h7M147 110h7"/></g>' +
        // Workers (cloud with two environments)
        '<path class="dg-node dg-node--accent" d="M222 92c-12 0-20-8-20-18 0-9 7-17 17-18 3-12 13-20 26-20 11 0 21 6 25 16 2-1 5-1 7-1 12 0 21 9 21 20s-9 21-21 21z"/>' +
        '<text class="dg-label" x="250" y="110" text-anchor="middle">CLOUDFLARE WORKERS</text>' +
        '<rect class="dg-pill" x="224" y="58" width="24" height="14" rx="7"/><text class="dg-mini" x="236" y="68" text-anchor="middle">STG</text>' +
        '<rect class="dg-pill" x="254" y="58" width="30" height="14" rx="7"/><text class="dg-mini" x="269" y="68" text-anchor="middle">PROD</text>' +
        // R2 bucket
        node(214, 144, 72, 46, "R2 STORAGE") +
        '<g class="dg-icon"><ellipse cx="250" cy="158" rx="14" ry="4"/><path d="M236 158v16c0 2 6 4 14 4s14-2 14-4v-16"/></g>' +
        // Users / browser
        node(330, 52, 56, 44, "USERS") +
        '<g class="dg-icon"><rect x="344" y="62" width="28" height="22" rx="3"/><path d="M344 68h28"/></g>' +
        link("M80 110H106", 0, { arrow: "dg-cloud-a" }) +
        link("M176 110C192 110 194 80 206 78", 0.6, { arrow: "dg-cloud-a" }) +
        link("M250 144V114", 1.2, { reverse: true }) +
        link("M302 74H330", 1.6, { arrow: "dg-cloud-a" })
    );
  },

  /* Zoho CRM → OAuth 2.0 → WordPress CPT / meta / taxonomy / media (one-way) */
  "crm-sync": function () {
    var rows = [
      ["VENDOR POST TYPE", 44],
      ["POST META", 82],
      ["STATE / CITY TAXONOMY", 120],
      ["MEDIA LIBRARY", 158]
    ];
    var body =
      arrowDef("dg-crm-a") +
      node(14, 72, 96, 76, "ZOHO CRM") +
      '<g class="dg-icon"><rect x="30" y="86" width="64" height="10" rx="3"/><rect x="30" y="102" width="64" height="10" rx="3"/><rect x="30" y="118" width="44" height="10" rx="3"/></g>' +
      '<circle class="dg-node dg-node--accent" cx="160" cy="110" r="20"/>' +
      '<g class="dg-icon"><rect x="152" y="108" width="16" height="12" rx="2"/><path d="M155 108v-4a5 5 0 0 1 10 0v4"/></g>' +
      '<text class="dg-label" x="160" y="146" text-anchor="middle">OAUTH 2.0</text>' +
      '<rect class="dg-frame" x="222" y="26" width="166" height="168" rx="12"/>' +
      '<text class="dg-label" x="305" y="210" text-anchor="middle">WORDPRESS</text>' +
      link("M110 110H140", 0, { arrow: "dg-crm-a" });
    rows.forEach(function (r, i) {
      body +=
        '<rect class="dg-node" x="236" y="' + r[1] + '" width="140" height="24" rx="6"/>' +
        '<text class="dg-mini dg-mini--left" x="246" y="' + (r[1] + 16) + '">' + r[0] + "</text>" +
        link("M180 110C206 110 210 " + (r[1] + 12) + " 236 " + (r[1] + 12), 0.5 + i * 0.35, { arrow: "dg-crm-a" });
    });
    return wrap(
      "crm",
      "One-way sync: Zoho CRM to WordPress over OAuth 2.0",
      "Vendor records are read from Zoho CRM through an OAuth 2.0 authenticated API and written into a WordPress vendor post type, post metadata, State and City taxonomies, and the media library. Data flows one way only.",
      body
    );
  },

  /* ZKTeco F22 → ADMS/HTTPS → Laravel endpoint (auth, dedupe, map) → ERP attendance; rogue devices rejected */
  biometric: function () {
    var fp = "";
    [8, 13, 18, 23].forEach(function (r) {
      fp += '<path d="M' + (52 - r) + " 140a" + r + " " + r + " 0 0 1 " + r * 2 + ' 0"/>';
    });
    return wrap(
      "bio",
      "Biometric attendance: ZKTeco F22 to Laravel ERP over ADMS",
      "A ZKTeco F22 fingerprint terminal pushes attendance events over HTTPS using ADMS. Laravel endpoints authorize the device, remove duplicate events and map the device user to an employee, then record check-in and check-out in the ERP's attendance module. Unauthorized devices are rejected.",
      arrowDef("dg-bio-a") +
        // Terminal: screen, status LED, fingerprint sensor with scan line
        node(12, 46, 80, 128, "ZKTECO F22") +
        '<rect class="dg-screen" x="24" y="60" width="56" height="30" rx="4"/>' +
        '<circle class="dg-led" cx="74" cy="102" r="3"/>' +
        '<g class="dg-icon dg-fingerprint">' + fp + '<path d="M52 140v14"/></g>' +
        '<rect class="dg-scan" x="26" y="112" width="52" height="2" rx="1"/>' +
        // ADMS over HTTPS channel
        '<g class="dg-icon"><rect x="114" y="92" width="12" height="10" rx="2"/><path d="M116.5 92v-3a3.5 3.5 0 0 1 7 0v3"/></g>' +
        '<text class="dg-mini" x="120" y="126" text-anchor="middle">ADMS</text>' +
        '<text class="dg-mini" x="120" y="136" text-anchor="middle">HTTPS</text>' +
        // Laravel endpoint with its three checks
        node(148, 64, 92, 86, "LARAVEL") +
        '<g class="dg-check"><path d="M158 82l4 4 7-7"/><path d="M158 100l4 4 7-7"/><path d="M158 118l4 4 7-7"/></g>' +
        '<text class="dg-mini dg-mini--left" x="176" y="86">AUTHORIZE</text>' +
        '<text class="dg-mini dg-mini--left" x="176" y="104">DEDUPE</text>' +
        '<text class="dg-mini dg-mini--left" x="176" y="122">MAP USER</text>' +
        // Unauthorized devices are rejected
        '<path class="dg-link dg-link--dashed" d="M194 170V184"/>' +
        '<circle class="dg-reject" cx="194" cy="195" r="9"/><path class="dg-reject-x" d="M190 191l8 8M198 191l-8 8"/>' +
        '<text class="dg-mini dg-mini--left" x="209" y="198">UNKNOWN DEVICE REJECTED</text>' +
        // ERP employee attendance record
        node(282, 54, 106, 112, "ERP ATTENDANCE", "dg-node--accent") +
        '<g class="dg-icon"><circle cx="304" cy="80" r="9"/><path d="M320 76h52M320 86h34"/></g>' +
        '<rect class="dg-pill" x="296" y="106" width="34" height="16" rx="8"/><text class="dg-mini" x="313" y="117" text-anchor="middle">IN</text>' +
        '<rect class="dg-pill" x="338" y="106" width="40" height="16" rx="8"/><text class="dg-mini" x="358" y="117" text-anchor="middle">OUT</text>' +
        '<path class="dg-icon" d="M296 138h82M296 150h56"/>' +
        link("M92 108H148", 0, { arrow: "dg-bio-a" }) +
        link("M240 108H282", 0.9, { arrow: "dg-bio-a" })
    );
  },

  /* Laravel ERP hub with modules and MySQL */
  erp: function () {
    var mods = [
      ["PRODUCTS · STOCK", 12, 22],
      ["PURCHASING", 12, 90],
      ["SALES ORDERS", 12, 158],
      ["CUSTOMERS · LEDGER", 290, 22],
      ["HR · ATTENDANCE", 290, 90],
      ["PAYROLL · REPORTS", 290, 158]
    ];
    var body =
      '<rect class="dg-node dg-node--accent" x="152" y="70" width="96" height="60" rx="12"/>' +
      '<g class="dg-icon"><path d="M200 82l14 5v9c0 9-6 15-14 18-8-3-14-9-14-18v-9z"/><path d="M194 99l4 4 8-8"/></g>' +
      '<text class="dg-label" x="200" y="146" text-anchor="middle">LARAVEL ERP · RBAC</text>' +
      '<g class="dg-icon"><ellipse cx="200" cy="170" rx="18" ry="5"/><path d="M182 170v18c0 3 8 5 18 5s18-2 18-5v-18"/></g>' +
      '<text class="dg-mini" x="174" y="186" text-anchor="end">MYSQL</text>' +
      link("M240 130C252 150 244 178 220 180", 0.2, { reverse: true });
    mods.forEach(function (m, i) {
      var left = m[1] < 200;
      var x = m[1], y = m[2], w = 98, h = 34;
      var sx = left ? x + w : x, sy = y + h / 2;
      var ex = left ? 152 : 248, ey = 100 + (sy - 100) * 0.35;
      var cx = (sx + ex) / 2;
      body +=
        '<rect class="dg-node" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8"/>' +
        '<text class="dg-mini" x="' + (x + w / 2) + '" y="' + (y + 21) + '" text-anchor="middle">' + m[0] + "</text>" +
        link("M" + sx + " " + sy + "C" + cx + " " + sy + " " + cx + " " + ey + " " + ex + " " + ey, i * 0.45, { reverse: i % 2 === 1 });
    });
    return wrap(
      "erp",
      "Laravel ERP: modules sharing one permission-controlled core",
      "Products and stock, purchasing, sales orders, customers and ledgers, HR and attendance, and payroll and reporting modules exchange data through a Laravel core that enforces role-based access control, backed by MySQL.",
      body
    );
  },

  /* Shopify services: supplier feed → custom app ⇄ Shopify store, app ⇄ ERP / CRM */
  commerce: function () {
    var pills = [["REACT.JS UI", 82], ["GRAPHQL API", 106], ["WEBHOOKS", 130]];
    var body =
      arrowDef("dg-com-a") +
      // Shopify store
      node(14, 72, 92, 76, "SHOPIFY STORE") +
      '<g class="dg-icon"><path d="M44 96h32l-3 30h-26z"/><path d="M52 96v-4a8 8 0 0 1 16 0v4"/></g>' +
      // Custom app
      node(156, 62, 96, 96, "CUSTOM SHOPIFY APP", "dg-node--accent") +
      // External systems
      node(300, 26, 88, 50, "SUPPLIER DATA") +
      '<g class="dg-icon"><path d="M344 38l12 6v12l-12 6-12-6v-12z"/><path d="M332 44l12 6 12-6M344 50v12"/></g>' +
      node(300, 136, 88, 50, "ERP / CRM") +
      '<g class="dg-icon"><rect x="324" y="148" width="40" height="7" rx="2"/><rect x="324" y="159" width="40" height="7" rx="2"/><rect x="324" y="170" width="26" height="7" rx="2"/></g>' +
      // store events in, product/order updates out
      link("M106 98H156", 0, { arrow: "dg-com-a" }) +
      link("M156 124H106", 1.0, { arrow: "dg-com-a" }) +
      '<text class="dg-mini" x="131" y="92" text-anchor="middle">EVENTS</text>' +
      '<text class="dg-mini" x="131" y="140" text-anchor="middle">GRAPHQL</text>' +
      link("M300 52C276 52 274 84 252 86", 0.5, { arrow: "dg-com-a" }) +
      link("M252 134C274 136 276 160 300 161", 1.4, {}) +
      link("M300 168C278 168 270 146 252 144", 2.0, { arrow: "dg-com-a" });
    pills.forEach(function (p) {
      body +=
        '<rect class="dg-pill" x="168" y="' + p[1] + '" width="72" height="17" rx="8.5"/>' +
        '<text class="dg-mini" x="204" y="' + (p[1] + 11.5) + '" text-anchor="middle">' + p[0] + "</text>";
    });
    return wrap(
      "com",
      "Shopify integration: a custom app between the store and business systems",
      "A custom Shopify app with a React.js interface receives store events by webhook and reads and updates products and orders through Shopify's GraphQL APIs. It imports supplier product data and keeps the store synchronized with ERP and CRM systems.",
      body
    );
  },

  /* WooCommerce ⇄ CRM over the v4_1 REST API */
  "woo-crm": function () {
    return wrap(
      "woo",
      "WooCommerce and CRM: validation, record creation and status updates",
      "At checkout, WooCommerce validates customer data against CRM records. Account registrations and form submissions create records in the CRM. The CRM calls a custom WordPress endpoint to send status updates back to WooCommerce orders.",
      arrowDef("dg-woo-a") +
        node(14, 54, 104, 112, "WOOCOMMERCE") +
        '<g class="dg-icon"><path d="M34 70h6l6 22h28l5-15H44"/><circle cx="50" cy="99" r="3"/><circle cx="70" cy="99" r="3"/></g>' +
        '<rect class="dg-pill" x="26" y="116" width="80" height="17" rx="8.5"/><text class="dg-mini" x="66" y="127.5" text-anchor="middle">CHECKOUT</text>' +
        '<rect class="dg-pill" x="26" y="138" width="80" height="17" rx="8.5"/><text class="dg-mini" x="66" y="149.5" text-anchor="middle">ACCOUNTS</text>' +
        node(282, 54, 104, 112, "CRM · REST API", "dg-node--accent") +
        '<g class="dg-icon"><rect x="298" y="72" width="72" height="12" rx="3"/><rect x="298" y="92" width="72" height="12" rx="3"/><rect x="298" y="112" width="50" height="12" rx="3"/></g>' +
        '<g class="dg-icon"><circle cx="334" cy="146" r="9"/><path d="M330 146l3 3 5-6"/></g>' +
        // 1. checkout validation (request → response)
        '<text class="dg-mini" x="200" y="74" text-anchor="middle">VALIDATE AT CHECKOUT</text>' +
        link("M118 82H282", 0, { arrow: "dg-woo-a" }) +
        // 2. record creation
        '<text class="dg-mini" x="200" y="104" text-anchor="middle">CREATE RECORDS</text>' +
        link("M118 112H282", 0.9, { arrow: "dg-woo-a" }) +
        // 3. inbound status updates through a custom endpoint
        '<text class="dg-mini" x="200" y="134" text-anchor="middle">STATUS UPDATES → ENDPOINT</text>' +
        link("M282 142H118", 1.8, { arrow: "dg-woo-a" })
    );
  },

  /* Approach: six-step workflow with a validate → implement feedback loop */
  workflow: function () {
    var steps = 6, w = 720, gap = w / steps, y = 78, r = 26, body = arrowDef("dg-flow-a");
    // feedback loop: Validate (5th) back to Implement (4th)
    var vx = gap * 4.5, ix = gap * 3.5;
    body +=
      '<path class="dg-link dg-link--dashed" d="M' + vx + " " + (y - r) + "C" + (vx - 14) + " " + (y - 70) + " " + (ix + 14) + " " + (y - 70) + " " + ix + " " + (y - r - 4) + '" marker-end="url(#dg-flow-a)"/>' +
      '<text class="dg-mini" x="' + (ix + vx) / 2 + '" y="' + (y - 58) + '" text-anchor="middle">ITERATE</text>';
    for (var i = 0; i < steps; i++) {
      var cx = gap * (i + 0.5);
      if (i < steps - 1) {
        body += link("M" + (cx + r) + " " + y + "H" + (cx + gap - r), i * 0.5, { arrow: "dg-flow-a" });
      }
      body +=
        '<circle class="dg-node' + (i === steps - 1 ? " dg-node--accent dg-node--done" : "") + '" cx="' + cx + '" cy="' + y + '" r="' + r + '"/>' +
        '<text class="dg-step" x="' + cx + '" y="' + (y + 6) + '" text-anchor="middle">0' + (i + 1) + "</text>";
    }
    return (
      '<figure class="diagram diagram--flow" data-diagram="flow">' +
      '<svg viewBox="0 0 720 120" role="img" aria-labelledby="dg-flow-t dg-flow-d" focusable="false">' +
      '<title id="dg-flow-t">Engineering workflow</title>' +
      '<desc id="dg-flow-d">Six steps in sequence: understand, investigate, design, implement, validate and deliver, with a loop from validate back to implement until the change is verified.</desc>' +
      body +
      "</svg></figure>"
    );
  }
};

module.exports = function diagram(name) {
  var fn = diagrams[name];
  if (!fn) throw new Error("Unknown diagram: " + name);
  return fn();
};
