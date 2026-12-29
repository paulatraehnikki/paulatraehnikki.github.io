/* Shared script for every page. Each part only runs if its page has the right elements.
   1 layout (header + footer)  2 project cards (home + works)  3 project page  4 intake demo
   Project content lives in js/projects.js. */
(function () {
  "use strict";

  var projects = window.PROJECTS || [];
  var page = document.body.getAttribute("data-page") || "";

  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (text !== undefined) n.textContent = text;
    return n;
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function byId(id) { for (var i = 0; i < projects.length; i++) if (projects[i].id === id) return i; return -1; }

  /* ---------- 1 · layout ---------- */
  var NAV = [
    ["index.html", "Home", "home"],
    ["works.html", "Works", "works"],
    ["about.html", "About", "about"],
    ["career.html", "Career", "career"],
    ["toolbox.html", "Toolbox", "toolbox"],
    ["contact.html", "Contact", "contact"]
  ];

  function buildHeader() {
    var host = document.getElementById("site-header");
    if (!host) return;
    var cur = page === "project" ? "works" : page;
    var h = '<header class="bar"><div class="wrap bar__in"><a class="bar__name" href="index.html">P. Florentino</a>' +
      '<nav class="bar__nav" aria-label="Main">';
    NAV.forEach(function (n) {
      h += '<a href="' + n[0] + '"' + (n[2] === cur ? ' aria-current="page"' : "") + ">" + n[1] + "</a>";
    });
    h += '<a class="bar__cv" href="assets/cv/Paula-Florentino-CV.pdf" target="_blank" rel="noopener">CV ↓</a></nav></div></header>';
    host.innerHTML = h;
  }

  function buildFooter() {
    var host = document.getElementById("site-footer");
    if (!host) return;
    host.innerHTML =
      '<footer class="foot"><div class="wrap foot__in">' +
      '<div><p class="foot__big">Let\'s fix the part that keeps breaking.</p>' +
      '<a href="mailto:traehflorentino@gmail.com">traehflorentino@gmail.com</a>' +
      "<small>© 2026 Paula Florentino. Written and designed by me, built with AI-assisted development. Anything marked fictional or simulated uses made-up data.</small></div>" +
      '<div><h2>Pages</h2><ul><li><a href="index.html">Home</a></li><li><a href="works.html">Works</a></li><li><a href="intake-desk.html">Intake desk (demo)</a></li><li><a href="next-issue.html">Next issue</a></li><li><a href="about.html">About</a></li><li><a href="career.html">Career</a></li><li><a href="toolbox.html">Toolbox</a></li></ul></div>' +
      '<div><h2>Elsewhere</h2><ul><li><a href="https://www.linkedin.com/in/paulaflorentino/" target="_blank" rel="noopener">LinkedIn</a></li><li><a href="https://github.com/paulatraehnikki" target="_blank" rel="noopener">GitHub</a></li><li><a href="https://wa.me/639477677381" target="_blank" rel="noopener">WhatsApp</a></li><li><a href="https://t.me/+639560927572" target="_blank" rel="noopener">Telegram</a></li><li><a href="assets/cv/Paula-Florentino-CV.pdf" target="_blank" rel="noopener">CV (PDF)</a></li></ul></div>' +
      "</div></footer>";
  }

  /* ---------- 2 · cards ---------- */
  function areaOf(p) { return p.kicker.split(" · ")[0]; }

  function buildCard(p, idx) {
    var a = el("a", { "class": "wcard", href: "project.html?id=" + p.id, "data-cats": p.cats.join(" ") });
    if (p.stamp) a.appendChild(el("p", { "class": "wcard__stamp", "aria-hidden": "true" }, p.stamp));
    var thumb = el("div", { "class": "wcard__thumb" });
    if (p.images && p.images.length) {
      var first = p.featured && p.images[1] ? p.images[1] : p.images[0];
      thumb.appendChild(el("img", { src: first.src, alt: "", loading: "lazy" }));
    } else {
      var t = el("div", { "class": "wcard__type", "aria-hidden": "true" });
      t.appendChild(el("b", null, "No. " + pad(idx + 1)));
      t.appendChild(el("small", null, p.type));
      thumb.appendChild(t);
    }
    a.appendChild(thumb);
    var body = el("div", { "class": "wcard__body" });
    body.appendChild(el("p", { "class": "wcard__meta" }, "No. " + pad(idx + 1) + " · " + p.type));
    body.appendChild(el("h3", null, p.title));
    body.appendChild(el("p", null, p.hook));
    body.appendChild(el("span", { "class": "wcard__go" }, "Open the file →"));
    a.appendChild(body);
    return a;
  }

  function nextCard() {
    var a = el("a", { "class": "wcard wcard--next", href: "next-issue.html" });
    var thumb = el("div", { "class": "wcard__thumb" });
    var t = el("div", { "class": "wcard__type", "aria-hidden": "true" });
    t.appendChild(el("b", null, "Next"));
    t.appendChild(el("small", null, "In development"));
    thumb.appendChild(t);
    a.appendChild(thumb);
    var body = el("div", { "class": "wcard__body" });
    body.appendChild(el("p", { "class": "wcard__meta" }, "Next issue · In development"));
    body.appendChild(el("h3", null, "Alder & Co. Consulting"));
    body.appendChild(el("p", null, "AI-powered sales and client onboarding automation with HubSpot and n8n. Planned, not yet built."));
    body.appendChild(el("span", { "class": "wcard__go" }, "See the plan →"));
    a.appendChild(body);
    return a;
  }

  var homeGrid = document.getElementById("home-cards");
  if (homeGrid) {
    (homeGrid.getAttribute("data-ids") || "").split(",").forEach(function (id) {
      var i = byId(id.trim());
      if (i > -1) homeGrid.appendChild(buildCard(projects[i], i));
    });
    homeGrid.appendChild(nextCard());
  }

  var grid = document.getElementById("works-grid");
  if (grid) {
    var countEl = document.getElementById("count");
    var chips = document.querySelectorAll(".chip");
    projects.forEach(function (p, i) { grid.appendChild(buildCard(p, i)); });
    grid.appendChild(nextCard());
    var applyFilter = function (key) {
      var shown = 0;
      grid.querySelectorAll(".wcard:not(.wcard--next)").forEach(function (c) {
        var ok = key === "all" || c.getAttribute("data-cats").split(" ").indexOf(key) > -1;
        c.hidden = !ok;
        if (ok) shown++;
      });
      grid.querySelector(".wcard--next").hidden = !(key === "all");
      chips.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-filter") === key)); });
      countEl.textContent = "Showing " + shown + " of " + projects.length + " case files";
    };
    chips.forEach(function (b) { b.addEventListener("click", function () { applyFilter(b.getAttribute("data-filter")); }); });
    var want = new URLSearchParams(location.search).get("cat");
    applyFilter(want || "all");
  }

  /* ---------- 3 · project page ---------- */
  var root = document.getElementById("project-root");
  if (root) {
    var id = new URLSearchParams(location.search).get("id");
    var idx = byId(id);
    if (idx < 0) {
      root.innerHTML = "";
      var m = el("div", { "class": "wrap page-head" });
      m.appendChild(el("h1", null, "File not found"));
      var pp = el("p", { "class": "lede" }, "That case file doesn't exist. ");
      pp.appendChild(el("a", { href: "works.html" }, "Back to all works"));
      m.appendChild(pp);
      root.appendChild(m);
    } else {
      renderProject(projects[idx], idx);
    }
  }

  var box = document.getElementById("lightbox");
  var boxImg = document.getElementById("lightbox-img");
  var boxCap = document.getElementById("lightbox-cap");
  function openLightbox(im) {
    if (!box) return;
    boxImg.src = im.src; boxImg.alt = im.alt; boxCap.textContent = im.caption;
    if (box.showModal) box.showModal(); else window.open(im.src, "_blank");
  }
  if (box) box.addEventListener("click", function (e) { if (e.target === box) box.close(); });

  function viewUrl(src) {
    if (src.indexOf("drive.google.com") > -1) return src.replace(/\/preview$/, "/view");
    if (src.indexOf("docs.google.com/spreadsheets") > -1) return src.replace(/\/preview$/, "/edit?usp=sharing");
    return src;
  }

  function renderProject(p, idx) {
    document.title = p.title + " · Paula Florentino";
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", p.hook);
    var ogt = document.querySelector('meta[property="og:title"]');
    if (ogt) ogt.setAttribute("content", p.title + " · Paula Florentino");

    var wrap = el("div", { "class": "wrap" });
    var crumbs = el("p", { "class": "crumbs" });
    crumbs.appendChild(el("a", { href: "works.html" }, "Works"));
    crumbs.appendChild(document.createTextNode(" / " + areaOf(p) + " / " + p.title));
    wrap.appendChild(crumbs);

    var strip = el("dl", { "class": "chart" });
    [["Chart", "No. " + pad(idx + 1)], ["Type", p.type], ["Area", areaOf(p)], ["Platform", p.tools[0]]].forEach(function (c) {
      var cell = el("div");
      cell.appendChild(el("dt", null, c[0]));
      cell.appendChild(el("dd", null, c[1]));
      strip.appendChild(cell);
    });
    wrap.appendChild(strip);

    var pj = el("div", { "class": "pj" });
    if (p.stamp) pj.appendChild(el("p", { "class": "pj__stamp", "aria-hidden": "true" }, p.stamp));

    var left = el("div");
    left.appendChild(el("h1", null, p.title));
    left.appendChild(el("p", { "class": "pj__hook" }, p.hook));
    var dl = el("dl", { "class": "sbar" });
    [["S", "Situation", p.sbar.s], ["B", "Background", p.sbar.b], ["A", "Assessment", p.sbar.a], ["R", "Recommendation", p.sbar.r]].forEach(function (r) {
      var row = el("div");
      row.appendChild(el("dt", { "aria-hidden": "true" }, r[0]));
      var dd = el("dd");
      dd.appendChild(el("b", null, r[1]));
      dd.appendChild(document.createTextNode(r[2]));
      row.appendChild(dd);
      dl.appendChild(row);
    });
    left.appendChild(dl);
    if (p.margin) left.appendChild(el("p", { "class": "pj__margin" }, p.margin));
    if (p.note) left.appendChild(el("p", { "class": "pj__note" }, p.note));
    pj.appendChild(left);

    var right = el("div");
    if (p.images && p.images.length) {
      var hero = el("button", { type: "button", "class": "pj__hero", "aria-label": "View larger" });
      var heroImg = el("img", { src: p.images[0].src, alt: p.images[0].alt });
      hero.appendChild(heroImg);
      var cap = el("p", { "class": "pj__cap" }, p.images[0].caption + " (click to enlarge)");
      var cur = p.images[0];
      hero.addEventListener("click", function () { openLightbox(cur); });
      right.appendChild(hero);
      right.appendChild(cap);
      if (p.images.length > 1) {
        var shots = el("div", { "class": "shots", role: "group", "aria-label": "More screenshots" });
        var btns = [];
        p.images.forEach(function (im, k) {
          var b = el("button", { type: "button", "class": "shot", "aria-label": "Show: " + im.caption });
          if (k === 0) b.setAttribute("aria-current", "true");
          b.appendChild(el("img", { src: im.src, alt: "", loading: "lazy" }));
          b.appendChild(el("span", null, im.caption));
          b.addEventListener("click", function () {
            cur = im; heroImg.src = im.src; heroImg.alt = im.alt;
            cap.textContent = im.caption + " (click to enlarge)";
            btns.forEach(function (x) { x.removeAttribute("aria-current"); });
            b.setAttribute("aria-current", "true");
          });
          btns.push(b);
          shots.appendChild(b);
        });
        right.appendChild(shots);
      }
    }
    if (p.skills && p.skills.length) {
      right.appendChild(el("h2", { "class": "mini" }, "What it covers"));
      var chips2 = el("ul", { "class": "pj__chips" });
      p.skills.forEach(function (s) { chips2.appendChild(el("li", null, s)); });
      right.appendChild(chips2);
    }
    right.appendChild(el("h2", { "class": "mini" }, "Tools"));
    var tl = el("ul", { "class": "pj__chips" });
    p.tools.forEach(function (t) { tl.appendChild(el("li", null, t)); });
    right.appendChild(tl);
    if (p.links && p.links.length) {
      var lk = el("div", { "class": "pj__links" });
      p.links.forEach(function (l) {
        var ext = /^https?:/.test(l.url);
        var at = { href: l.url, "class": "btn btn--sm" + (l.kind === "primary" ? " btn--solid" : "") };
        if (ext) { at.target = "_blank"; at.rel = "noopener"; }
        lk.appendChild(el("a", at, l.label + (ext ? " ↗" : "")));
      });
      right.appendChild(lk);
    }
    pj.appendChild(right);
    wrap.appendChild(pj);

    if (p.embeds && p.embeds.length) {
      var v = el("section", { "class": "viewer", "aria-label": "Sample viewer" });
      var bar = el("div", { "class": "viewer__bar" });
      var tabs = el("div", { "class": "viewer__tabs", role: "group", "aria-label": "Choose a file" });
      var body = el("div", { "class": "viewer__body" });
      var openA = el("a", { "class": "btn btn--sm", target: "_blank", rel: "noopener" }, "Open in a new tab ↗");
      var tabBtns = [];
      var show = function (k) {
        var e = p.embeds[k];
        tabBtns.forEach(function (b, j) { b.setAttribute("aria-pressed", String(j === k)); });
        openA.href = viewUrl(e.src);
        body.className = "viewer__body";
        body.innerHTML = "";
        body.appendChild(el("p", null, "Preview: " + e.label + ". It loads from " + (e.src.indexOf("assets/") === 0 ? "this site." : "Google when you click, so nothing is requested until you choose.")));
        var load = el("button", { type: "button", "class": "btn btn--solid" }, "Load the preview");
        load.addEventListener("click", function () {
          body.className = "viewer__body viewer__body--loaded";
          body.innerHTML = "";
          body.appendChild(el("iframe", { src: e.src, title: p.title + ": " + e.label, loading: "lazy" }));
        });
        body.appendChild(load);
      };
      p.embeds.forEach(function (e, k) {
        var b = el("button", { type: "button", "class": "chip", "aria-pressed": "false" }, e.label);
        b.addEventListener("click", function () { show(k); });
        tabBtns.push(b); tabs.appendChild(b);
      });
      bar.appendChild(tabs); bar.appendChild(openA);
      v.appendChild(bar); v.appendChild(body);
      wrap.appendChild(v);
      show(0);
    }

    var pager = el("nav", { "class": "pager", "aria-label": "More case files" });
    var prev = projects[idx - 1], nxt = projects[idx + 1];
    var pa = el("a", { href: prev ? "project.html?id=" + prev.id : "works.html" });
    pa.appendChild(el("small", null, prev ? "← Previous" : "← All works"));
    pa.appendChild(document.createTextNode(prev ? prev.title : "Back to Works"));
    var na = el("a", { href: nxt ? "project.html?id=" + nxt.id : "next-issue.html" });
    na.appendChild(el("small", null, nxt ? "Next →" : "Next issue →"));
    na.appendChild(document.createTextNode(nxt ? nxt.title : "Alder & Co. Consulting"));
    pager.appendChild(pa); pager.appendChild(na);
    wrap.appendChild(pager);
    root.appendChild(wrap);
  }

  /* ---------- 4 · simulated intake demo ---------- */
  var form = document.getElementById("demo-form");
  if (form) {
    var out = document.getElementById("demo-out");
    var $ = function (id) { return document.getElementById(id); };
    var existing = ["jordan.ellis@example.com", "riley.james@example.com"];

    var show = function (r) {
      out.className = "out out--" + r.cls;
      $("demo-title").textContent = r.title;
      $("demo-hint").hidden = true;
      var badge = $("demo-badge");
      badge.hidden = false;
      badge.textContent = r.badge;
      $("demo-result").textContent = r.result;
      var ol = $("demo-steps");
      ol.innerHTML = "";
      r.steps.forEach(function (s) {
        var li = document.createElement("li");
        if (s[1]) li.className = s[1];
        li.textContent = s[0];
        ol.appendChild(li);
      });
      $("rec-stage").textContent = r.stage;
      $("rec-new").textContent = r.created;
      $("rec-reason").textContent = r.reason;
      $("rec-note").textContent = r.note;
      $("demo-detail").hidden = false;
      out.scrollIntoView({ behavior: "smooth", block: "nearest" });
    };

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements;
      var email = f.email.value.trim().toLowerCase();
      var emailErr = $("d-email-err");
      emailErr.textContent = "";
      var steps = [];

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        emailErr.textContent = "Enter an email address like sample@example.com.";
        f.email.focus();
        return show({ cls: "bad", badge: "Rejected", title: "Stopped at validation",
          result: "The email address is missing or not valid, so nothing was created.",
          steps: [["Form validation failed: the email address is missing or not valid.", "stop"]],
          stage: "None", created: "No", reason: "Invalid email", note: "None. The form would ask the person to correct the field." });
      }
      steps.push(["Form submitted, contact record created."]);

      if (existing.indexOf(email) > -1) {
        steps.push(["Checked for an existing opportunity: one already exists for this email.", "warn"]);
        steps.push(["Logged as a repeat inquiry on the existing record."]);
        return show({ cls: "dup", badge: "Duplicate", title: "Duplicate prevented",
          result: "No second opportunity was created. The new inquiry is noted on the existing record.",
          steps: steps, stage: "Unchanged (existing opportunity)", created: "No", reason: "Repeat inquiry", note: "Repeat inquiry logged" });
      }
      steps.push(["Checked for an existing opportunity: none found."]);

      if (f.fail.checked) {
        steps.push(["Opportunity lookup failed after the creation step.", "stop"]);
        steps.push(["Exception note added to the contact: manual investigation required before qualification can continue.", "warn"]);
        return show({ cls: "exc", badge: "Exception", title: "Exception handled",
          result: "The workflow stopped and left a note, so the lead is not lost and nobody has to guess what happened.",
          steps: steps, stage: "Not set", created: "Unconfirmed", reason: "Opportunity lookup failed", note: "Automation exception: manual investigation required" });
      }
      steps.push(["Opportunity created in the New Inquiry stage."]);

      var review = function (stepText, why) {
        steps.push([stepText, "warn"]);
        return show({ cls: "review", badge: "Needs review", title: "Routed to Needs Review",
          result: why, steps: steps, stage: "Needs Review", created: "Yes", reason: (function (t) { return t.charAt(0).toUpperCase() + t.slice(1); })(why.replace(/^Reason: /, "").split(".")[0]), note: "None" });
      };
      if (f.area.value === "out") return review("Service area check: outside the area.", "Reason: outside the service area. A person decides whether to decline or make an exception.");
      steps.push(["Service area check: inside the area."]);
      if (f.own.value === "renter") return review("Ownership check: renter.", "Reason: ownership. Work on a rental usually needs the owner's approval.");
      steps.push(["Ownership check: homeowner."]);
      if (f.type.value === "other") return review("Scope check: renovation type is \"Other\".", "Reason: scope. Someone needs to clarify what the project is.");
      steps.push(["Scope check: supported renovation type."]);
      if (f.budget.value === "low") return review("Budget check: below the minimum.", "Reason: budget. A person reviews whether a smaller job fits.");
      steps.push(["Budget check: meets the minimum."]);
      if (f.time.value === "later") return review("Timeline check: too far out.", "Reason: timeline. Follow up closer to the start date.");
      steps.push(["Timeline check: within the window."]);
      return show({ cls: "ok", badge: "Qualified", title: "Moved to Qualified",
        result: "All checks passed. The opportunity moves to the Qualified stage so an estimate can be booked.",
        steps: steps, stage: "Qualified", created: "Yes", reason: "Passed all checks", note: "None" });
    });
  }

  buildHeader();
  buildFooter();
})();
