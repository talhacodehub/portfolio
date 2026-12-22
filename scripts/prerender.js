#!/usr/bin/env node
/*
 * Prerender portfolio content from assets/site-data.js into index.html.
 *
 * The page ships fully rendered HTML so it works without JavaScript and is
 * readable by crawlers and link-preview bots. Run this after editing
 * assets/site-data.js:
 *
 *   node scripts/prerender.js
 *
 * Content is written between <!-- prerender:ID --> and <!-- /prerender:ID -->
 * markers inside index.html, so re-running is safe (idempotent).
 * No dependencies — plain Node.js.
 */
"use strict";

var fs = require("fs");
var path = require("path");
var vm = require("vm");
var diagram = require("./diagrams");

var ROOT = path.resolve(__dirname, "..");
var DATA_FILE = path.join(ROOT, "assets", "site-data.js");
var HTML_FILE = path.join(ROOT, "index.html");

/* ---------- Load data (site-data.js assigns window.SITE_DATA) ---------- */
var sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(DATA_FILE, "utf8"), sandbox, { filename: DATA_FILE });
var data = sandbox.window.SITE_DATA;
if (!data) throw new Error("window.SITE_DATA not defined in " + DATA_FILE);

var email = data.profile.email;

/* ---------- Helpers ---------- */
function esc(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function mailto(subject, body) {
  var href = "mailto:" + email + "?subject=" + encodeURIComponent(subject || "Project inquiry");
  if (body) href += "&body=" + encodeURIComponent(body);
  return href;
}

function tagsHtml(tags) {
  return (tags || [])
    .map(function (t) {
      return '<span class="tag">' + esc(t) + "</span>";
    })
    .join("");
}

function listHtml(items) {
  return (
    '<ul class="bullet-list">' +
    (items || [])
      .map(function (item) {
        return "<li>" + esc(item) + "</li>";
      })
      .join("") +
    "</ul>"
  );
}

function statusPill(c) {
  return '<span class="status-pill status-' + esc(c.status) + '">' + esc(c.statusLabel) + "</span>";
}

/* ---------- Section renderers ---------- */
function featuredService(s) {
  return (
    '<article class="service-card service-card--featured" id="service-' + esc(s.id) + '">' +
    '<h3 class="service-title">' + esc(s.name) + "</h3>" +
    '<p class="service-problem">' + esc(s.problem) + "</p>" +
    '<div class="service-label">What I deliver</div>' +
    listHtml(s.deliverables) +
    '<div class="service-label">Relevant systems</div>' +
    '<div class="tag-row">' + tagsHtml(s.tech) + "</div>" +
    '<a class="btn btn-ghost service-cta" href="' + esc(mailto(s.mailtoSubject)) + '">' + esc(s.cta) + "</a>" +
    "</article>"
  );
}

function moreService(s) {
  return (
    '<article class="service-card" id="service-' + esc(s.id) + '">' +
    '<h3 class="service-title">' + esc(s.name) + "</h3>" +
    '<p class="service-problem">' + esc(s.problem) + "</p>" +
    '<div class="service-label">What I deliver</div>' +
    listHtml((s.deliverables || []).slice(0, 4)) +
    '<div class="tag-row">' + tagsHtml(s.tech) + "</div>" +
    '<a class="text-link service-cta" href="' + esc(mailto(s.mailtoSubject)) + '">' + esc(s.cta) + " →</a>" +
    "</article>"
  );
}

function block(label, content) {
  return content ? '<div class="proj-block"><div class="service-label">' + esc(label) + "</div>" + content + "</div>" : "";
}

function para(text) {
  return text ? '<p class="feat-desc">' + esc(text) + "</p>" : "";
}

function caseStudy(c) {
  // Visible at a glance: summary, key contributions, stack. Depth sits in <details>
  // (crawlable, and app.js opens every <details> before printing).
  var key = c.highlights || (c.implementation || []).slice(0, 3);
  var rest = c.highlights ? c.implementation : (c.implementation || []).slice(3);
  var visual = c.visual ? diagram(c.visual) : "";
  var link = c.link
    ? '<a class="text-link proj-link" href="' + esc(c.link.url) + '" target="_blank" rel="noopener noreferrer">' + esc(c.link.label) + " ↗</a>"
    : "";
  return (
    '<article class="case-card case-card--' + esc(c.group) + (visual ? " case-card--visual" : "") + '" id="case-' + esc(c.id) + '">' +
    '<div class="case-top">' +
    '<div class="case-main">' +
    '<div class="case-meta"><span class="feat-tag">' + esc(c.category) + "</span>" + statusPill(c) + "</div>" +
    '<h3 class="feat-title">' + esc(c.title) + "</h3>" +
    '<p class="proj-summary">' + esc(c.summary) + "</p>" +
    block(c.status === "proposed" ? "Proposed scope" : c.highlightsLabel || "Key contributions", listHtml(key)) +
    '<div class="feat-stack" aria-label="Technologies">' + tagsHtml(c.stack) + "</div>" +
    link +
    "</div>" +
    visual +
    "</div>" +
    '<details class="proj-details"><summary>Architecture, challenges &amp; outcome</summary>' +
    '<div class="proj-body">' +
    '<div class="proj-col">' +
    block("Architecture", para(c.architecture)) +
    block("Technical challenge", para(c.challenges)) +
    "</div>" +
    '<div class="proj-col">' +
    block("Status & outcome", para(c.outcome)) +
    (rest && rest.length ? block("Further implementation detail", listHtml(rest)) : "") +
    "</div>" +
    "</div>" +
    "</details>" +
    (c.note ? '<p class="case-note">' + esc(c.note) + "</p>" : "") +
    "</article>"
  );
}

function archiveCard(c) {
  return (
    '<article class="feat-card archive-card" id="case-' + esc(c.id) + '">' +
    '<div class="case-meta"><span class="feat-tag">' + esc(c.category) + "</span>" + statusPill(c) + "</div>" +
    '<h3 class="feat-title">' + esc(c.title) + "</h3>" +
    '<p class="feat-desc">' + esc(c.summary) + "</p>" +
    '<div class="feat-stack">' + tagsHtml(c.stack) + "</div>" +
    "</article>"
  );
}

function experienceItem(e) {
  // A company entry with its role progression (most recent first).
  var roles = e.roles || [{ title: e.title, dates: e.dates }];
  return (
    '<div class="tl-item">' +
    '<div class="tl-dates">' + esc(e.dates) + "</div>" +
    // Several roles: the company is the heading and roles are listed beneath it.
    // One role: the role is the heading and the company sits underneath.
    '<h3 class="tl-title">' + esc(roles.length > 1 ? e.company : roles[0].title) + "</h3>" +
    '<div class="tl-co">' + (roles.length > 1 ? "" : esc(e.company) + " ") + (e.location ? '<span class="tl-loc">' + (roles.length > 1 ? "" : "· ") + esc(e.location) + "</span>" : "") + "</div>" +
    (roles.length > 1
      ? '<ul class="tl-roles" aria-label="Roles at ' + esc(e.company) + '">' +
        roles
          .map(function (r) {
            return '<li><span class="tl-role">' + esc(r.title) + '</span><span class="tl-role-dates">' + esc(r.dates) + "</span></li>";
          })
          .join("") +
        "</ul>"
      : "") +
    '<p class="tl-desc">' + esc(e.description) + "</p>" +
    (e.highlights && e.highlights.length ? listHtml(e.highlights).replace('class="bullet-list"', 'class="bullet-list tl-list"') : "") +
    (e.stack ? '<div class="feat-stack tl-stack">' + tagsHtml(e.stack) + "</div>" : "") +
    "</div>"
  );
}

function summaryHtml(paragraphs) {
  return (paragraphs || [])
    .map(function (p) {
      return "<p>" + esc(p) + "</p>";
    })
    .join("\n");
}

// Specialization icons (24×24, stroked). pathLength="1" lets CSS draw each stroke in.
var SPEC_ICONS = {
  code: '<path pathLength="1" d="M8 6l-6 6 6 6"/><path pathLength="1" d="M16 6l6 6-6 6"/><path pathLength="1" d="M14 4l-4 16"/>',
  nodes: '<circle pathLength="1" cx="5" cy="6" r="2.5"/><circle pathLength="1" cx="19" cy="6" r="2.5"/><circle pathLength="1" cx="12" cy="18" r="2.5"/><path pathLength="1" d="M7.5 6h9M6.3 8.2l4.4 7.6M17.7 8.2l-4.4 7.6"/>',
  commerce: '<path pathLength="1" d="M5 8h14l-1.2 12H6.2z"/><path pathLength="1" d="M9 10V6.5a3 3 0 0 1 6 0V10"/>',
  cloud: '<path pathLength="1" d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 17.9 8.6 4.2 4.2 0 0 1 17 18"/><path pathLength="1" d="M12 21v-8M9 16l3-3 3 3"/>',
  ai: '<rect pathLength="1" x="6" y="6" width="12" height="12" rx="2"/><path pathLength="1" d="M9 2.5v3.5M15 2.5v3.5M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5"/><path pathLength="1" d="M12 9l.9 2.1L15 12l-2.1.9L12 15l-.9-2.1L9 12l2.1-.9z"/>'
};
var TIER_LEVEL = { core: 3, supporting: 2, emerging: 1 };

function specializationItem(sp, i) {
  var level = TIER_LEVEL[sp.tier] || 1;
  var bars = "";
  for (var b = 1; b <= 3; b++) bars += '<i class="' + (b <= level ? "on" : "") + '"></i>';
  return (
    '<li class="spec spec--' + esc(sp.tier) + '" style="--i:' + i + '">' +
    '<span class="spec-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (SPEC_ICONS[sp.icon] || "") + "</svg></span>" +
    '<span class="spec-text"><span class="spec-title">' + esc(sp.title) + "</span>" +
    (sp.showTier === false
      ? ""
      : '<span class="spec-tier"><span class="spec-bars" aria-hidden="true">' + bars + "</span>" +
        esc(sp.tier.charAt(0).toUpperCase() + sp.tier.slice(1)) + " specialization</span>") +
    "</span>" +
    "</li>"
  );
}

function achievementCard(a) {
  return (
    '<div class="ach-card">' +
    '<div class="ach-value">' + esc(a.value) + "</div>" +
    '<div class="ach-label">' + esc(a.label) + "</div>" +
    '<p class="ach-detail">' + esc(a.detail) + "</p>" +
    "</div>"
  );
}

function educationCard(e) {
  return (
    '<div class="edu-card">' +
    '<div class="edu-years">' + esc(e.years) + "</div>" +
    '<div class="edu-degree">' + esc(e.degree) + "</div>" +
    '<div class="edu-school">' + esc(e.school) + "</div>" +
    "</div>"
  );
}

// Discipline icons (24×24). Elements with class "xa" animate on hover / focus.
var XP_ICONS = {
  backend: '<rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><path d="M7 7h5M7 17h5"/><circle class="xa xa-fill" cx="17" cy="7" r="1.1"/><circle class="xa xa-fill xa-d2" cx="17" cy="17" r="1.1"/>',
  frontend: '<rect x="2.5" y="4" width="19" height="16" rx="2"/><path d="M2.5 8.5h19"/><rect class="xa" x="6" y="11.5" width="5" height="5" rx="1"/><path class="xa xa-d2" d="M13.5 12.5h5M13.5 15.5h3"/>',
  database: '<ellipse cx="12" cy="5.5" rx="7.5" ry="2.8"/><path d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13"/><path class="xa" d="M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"/>',
  cms: '<rect x="3" y="3.5" width="18" height="17" rx="2"/><path d="M3 8h18M9 8v12.5"/><path class="xa" d="M12.5 12h5.5"/><path class="xa xa-d2" d="M12.5 15.5h3.5"/>',
  integrations: '<circle cx="5" cy="12" r="2.5"/><circle cx="19" cy="5.5" r="2.5"/><circle cx="19" cy="18.5" r="2.5"/><path d="M7.3 11l9.4-4.3M7.3 13l9.4 4.3"/><circle class="xa xa-fill xa-move" cx="9.5" cy="10" r="1.1"/>',
  cloud: '<path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 17.9 8.6 4.2 4.2 0 0 1 17 18z"/><path class="xa xa-up" d="M12 16v-5M9.5 13.5 12 11l2.5 2.5"/>',
  delivery: '<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><path d="M6 7v10M18 11c0 4-5.5 4.5-10.4 6.6"/><circle class="xa" cx="18" cy="9" r="2"/>',
  testing: '<path d="M12 3l7.5 3v5.5c0 4.5-3.2 8-7.5 9.5-4.3-1.5-7.5-5-7.5-9.5V6z"/><path class="xa" d="M8.5 12l2.5 2.5 4.5-5"/>',
  ai: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2.5v3.5M15 2.5v3.5M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5"/><path class="xa" d="M12 9l.9 2.1L15 12l-2.1.9L12 15l-.9-2.1L9 12l2.1-.9z"/>',
  assist: '<path d="M4.5 4.5l6.2 15 2.3-6.2 6.2-2.3z"/><path d="M13 13l5.5 5.5"/><path class="xa" d="M18.5 2.5v4M16.5 4.5h4"/><path class="xa xa-d2" d="M21 9.5v2M20 10.5h2"/>',
  perf: '<path d="M3.5 17a8.5 8.5 0 1 1 17 0"/><path d="M6 17h-.5M18.5 17H18M12 8.5V9"/><path class="xa" d="M12 17l4-5"/><circle class="xa xa-fill" cx="12" cy="17" r="1.2"/>',
  seo: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/><path class="xa" d="M7.5 12.5l2-2.5 1.8 1.6 2.2-3"/>'
};

function xpIcon(name) {
  // pathLength="1" on every shape lets CSS draw the strokes in when the section appears.
  var body = (XP_ICONS[name] || "").replace(/<(path|rect|circle|ellipse) /g, '<$1 pathLength="1" ');
  return (
    '<span class="xp-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' +
    body + "</svg></span>"
  );
}

function tierChips(label, cls, items) {
  if (!items || !items.length) return "";
  return (
    '<div class="xp-tier xp-tier--' + cls + '">' +
    '<span class="xp-tier-label">' + esc(label) + "</span>" +
    '<ul class="xp-chips" aria-label="' + esc(label) + '">' +
    items.map(function (t) { return '<li class="chip chip--' + cls + '">' + esc(t) + "</li>"; }).join("") +
    "</ul></div>"
  );
}

// One card per discipline: animated icon, short summary, technologies as tiered chips.
function capabilityCard(c, i) {
  return (
    '<article class="xp-card" style="--i:' + i + '">' +
    '<div class="xp-head">' + xpIcon(c.icon) +
    '<div><h3 class="xp-title">' + esc(c.title) + "</h3>" +
    '<p class="xp-summary">' + esc(c.summary) + "</p></div></div>" +
    tierChips("Core", "core", c.core) +
    tierChips("Applied", "applied", c.applied) +
    tierChips("Exploring", "exploring", c.exploring) +
    "</article>"
  );
}

function approachStep(a) {
  return (
    '<li class="approach-step-item">' +
    '<span class="approach-step">' + esc(a.step) + "</span>" +
    "<h3>" + esc(a.title) + "</h3>" +
    "<p>" + esc(a.text) + "</p>" +
    "</li>"
  );
}

function testimonialCard(t) {
  return (
    '<article class="ref-card">' +
    '<p class="ref-quote">' + esc(t.quote) + "</p>" +
    '<div class="ref-name">' + esc(t.name) + "</div>" +
    '<div class="ref-role">' + esc(t.role) + "</div>" +
    "</article>"
  );
}

var EXT_ICON =
  '<span class="ext" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg></span>';

function wpItem(p) {
  return (
    '<a class="wp-item" href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer">' +
    '<span class="dot" aria-hidden="true"></span>' +
    '<span class="name">' + esc(p.name) + "</span>" +
    EXT_ICON +
    "</a>"
  );
}

function isFeatured(x) { return !!x.featured; }
function notFeatured(x) { return !x.featured; }
function each(list, fn) { return "\n" + (list || []).map(fn).join("\n") + "\n"; }

function inGroup(g) {
  return function (x) {
    return x.group === g;
  };
}

var sections = {
  heroSpecializations: each(data.specializations, specializationItem),
  heroSummary: "\n" + summaryHtml(data.summary) + "\n",
  achievementsGrid: each(data.achievements, achievementCard),
  servicesFeatured: each(data.services.filter(isFeatured), featuredService),
  servicesMore: each(data.services.filter(notFeatured), moreService),
  caseStudies: each(data.caseStudies.filter(inGroup("featured")), caseStudy),
  projectArchive: each(data.caseStudies.filter(inGroup("archive")), archiveCard),
  experienceList: each(data.experience, experienceItem),
  educationGrid: each(data.education, educationCard),
  capabilitiesGrid: each(data.capabilities, capabilityCard),
  approachGrid: "\n" + diagram("workflow") + '\n<ol class="approach-steps">' + each(data.approach, approachStep) + "</ol>\n",
  referencesGrid: each(data.testimonials, testimonialCard),
  wpGrid: each(data.wpProjects, wpItem),
  wpCount: esc(data.wpProjects.length + " live sites listed · " + data.profile.wordpressProjects + " delivered")
};

/* ---------- Inject into index.html ---------- */
var html = fs.readFileSync(HTML_FILE, "utf8");

Object.keys(sections).forEach(function (id) {
  var re = new RegExp("(<!-- prerender:" + id + " -->)[\\s\\S]*?(<!-- /prerender:" + id + " -->)");
  if (!re.test(html)) throw new Error("Missing prerender markers for #" + id + " in index.html");
  html = html.replace(re, function (_, open, close) {
    return open + sections[id] + close;
  });
});

// Keep the contact form's mailto target in sync with profile.email.
html = html.replace(/(id="inquiryForm" data-email=")[^"]*(")/, "$1" + esc(email) + "$2");
html = html.replace(/(id="inquiryForm" data-email="[^"]*" action="https:\/\/formsubmit\.co\/)[^"]*(")/, "$1" + esc(email) + "$2");

fs.writeFileSync(HTML_FILE, html);
console.log("Prerendered " + Object.keys(sections).length + " sections into " + path.relative(process.cwd(), HTML_FILE));
