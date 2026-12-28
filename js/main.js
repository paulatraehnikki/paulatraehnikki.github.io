/* Renders the case files from js/projects.js, handles filters, the image viewer
   and the simulated intake demo. No external libraries. */
(function () {
  "use strict";

  var projects = window.PROJECTS || [];
  var grid = document.getElementById("files-grid");
  var countEl = document.getElementById("count");
  var chips = document.querySelectorAll(".chip");

  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function buildCard(p, i) {
    var art = el("article", { "class": "file" + (p.featured ? " file--lead" : ""), "data-cats": p.cats.join(" "), id: "file-" + p.id });

    if (p.stamp) art.appendChild(el("p", { "class": "file__stamp", "aria-hidden": "true" }, p.stamp));
    if (p.margin) art.appendChild(el("p", { "class": "file__margin" }, p.margin));

    var strip = el("dl", { "class": "chart" });
    [["Chart", "No. " + pad(i + 1)], ["Type", p.type], ["Area", p.kicker.split(" · ")[0]], ["Platform", p.tools[0]]].forEach(function (c) {
      var cell = el("div");
      cell.appendChild(el("dt", null, c[0]));
      cell.appendChild(el("dd", null, c[1]));
      strip.appendChild(cell);
    });
    art.appendChild(strip);

    var body = el("div", { "class": "file__body" });
    var head = el("div", { "class": "file__head" });
    if (p.featured) head.appendChild(el("p", { "class": "file__lead" }, "Cover story"));
    head.appendChild(el("h3", null, p.title));
    head.appendChild(el("p", { "class": "file__kicker" }, p.kicker));
    head.appendChild(el("p", { "class": "file__hook" }, p.hook));
    body.appendChild(head);

    if (p.featured && p.images && p.images[1]) {
      var im0 = p.images[1];
      var big = el("button", { type: "button", "class": "file__preview", "aria-label": "View larger: " + im0.caption });
      big.appendChild(el("img", { src: im0.src, alt: im0.alt, loading: "lazy" }));
      big.addEventListener("click", function () { openLightbox(im0); });
      body.appendChild(big);
    }
    art.appendChild(body);

    var tools = el("ul", { "class": "file__tools", "aria-label": "Tools" });
    p.tools.forEach(function (t) { tools.appendChild(el("li", null, t)); });
    art.appendChild(tools);

    if (p.note) art.appendChild(el("p", { "class": "file__note" }, p.note));

    var d = el("details");
    d.appendChild(el("summary", null, "Open the file"));
    var dl = el("dl", { "class": "sbar" });
    [["S", "Situation", p.sbar.s], ["B", "Background", p.sbar.b], ["A", "Assessment", p.sbar.a], ["R", "Recommendation", p.sbar.r]]
      .forEach(function (row) {
        var wrap = el("div");
        var dt = el("dt", { "aria-hidden": "true" }, row[0]);
        var dd = el("dd");
        dd.appendChild(el("b", null, row[1]));
        dd.appendChild(document.createTextNode(row[2]));
        wrap.appendChild(dt);
        wrap.appendChild(dd);
        dl.appendChild(wrap);
      });
    d.appendChild(dl);

    if (p.images && p.images.length) {
      var shots = el("div", { "class": "shots" });
      p.images.forEach(function (im) {
        var b = el("button", { type: "button", "class": "shot", "aria-label": "View larger: " + im.caption });
        var img = el("img", { src: im.src, alt: im.alt, loading: "lazy" });
        b.appendChild(img);
        b.appendChild(el("span", null, im.caption));
        b.addEventListener("click", function () { openLightbox(im); });
        shots.appendChild(b);
      });
      d.appendChild(shots);
    }

    if (p.links && p.links.length) {
      var links = el("div", { "class": "file__links" });
      p.links.forEach(function (l) {
        var a = el("a", { href: l.url, "class": "btn" + (l.kind === "primary" ? " btn--solid" : ""), target: "_blank", rel: "noopener" }, l.label);
        links.appendChild(a);
      });
      d.appendChild(links);
    }
    art.appendChild(d);
    return art;
  }

  function render() {
    var cards = projects.map(buildCard);
    cards.forEach(function (c) { grid.appendChild(c); });
    updateCount(projects.length);
  }

  function updateCount(n) {
    countEl.textContent = "Showing " + n + " of " + projects.length + " case files";
  }

  function applyFilter(key) {
    var shown = 0;
    grid.querySelectorAll(".file").forEach(function (c) {
      var ok = key === "all" || c.getAttribute("data-cats").split(" ").indexOf(key) > -1;
      c.hidden = !ok;
      if (ok) shown++;
    });
    chips.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-filter") === key)); });
    updateCount(shown);
  }

  chips.forEach(function (b) {
    b.addEventListener("click", function () { applyFilter(b.getAttribute("data-filter")); });
  });

  /* image viewer */
  var box = document.getElementById("lightbox");
  var boxImg = document.getElementById("lightbox-img");
  var boxCap = document.getElementById("lightbox-cap");
  function openLightbox(im) {
    boxImg.src = im.src;
    boxImg.alt = im.alt;
    boxCap.textContent = im.caption;
    if (box.showModal) box.showModal(); else window.open(im.src, "_blank");
  }
  box.addEventListener("click", function (e) { if (e.target === box) box.close(); });

  /* open a card when the page is loaded with #file-xxx */
  function openFromHash() {
    var h = location.hash;
    if (h.indexOf("#file-") === 0) {
      var c = document.querySelector(h);
      if (c) { c.hidden = false; var d = c.querySelector("details"); if (d) d.open = true; }
    }
  }

  /* simulated intake demo */
  var form = document.getElementById("demo-form");
  var title = document.getElementById("demo-title");
  var steps = document.getElementById("demo-steps");
  var result = document.getElementById("demo-result");
  var emailErr = document.getElementById("d-email-err");
  var existing = ["jordan.ellis@example.com", "riley.james@example.com"];

  function addStep(text, cls) {
    var li = document.createElement("li");
    if (cls) li.className = cls;
    li.textContent = text;
    steps.appendChild(li);
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = form.elements;
    var email = f.email.value.trim().toLowerCase();
    steps.innerHTML = "";
    result.textContent = "";
    emailErr.textContent = "";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      emailErr.textContent = "Enter an email address like sample@example.com.";
      title.textContent = "Inquiry rejected at validation";
      addStep("Form validation failed: the email address is missing or not valid.", "stop");
      result.textContent = "Nothing was created. In a real system the form would ask the person to correct the field.";
      f.email.focus();
      return;
    }

    title.textContent = "Processing inquiry";
    addStep("Form submitted, contact record created.");

    if (existing.indexOf(email) > -1) {
      addStep("Checked for an existing opportunity: one already exists for this email.", "warn");
      addStep("Logged as a repeat inquiry on the existing record.");
      title.textContent = "Duplicate prevented";
      result.textContent = "No second opportunity was created. The new inquiry is noted on the existing record.";
      return;
    }
    addStep("Checked for an existing opportunity: none found.");

    if (f.fail.checked) {
      addStep("Opportunity lookup failed after the creation step.", "stop");
      addStep("Exception note added to the contact: manual investigation required before qualification can continue.", "warn");
      title.textContent = "Exception handled";
      result.textContent = "The workflow stopped and left a note, so the lead is not lost and nobody has to guess what happened.";
      return;
    }
    addStep("Opportunity created in the New Inquiry stage.");

    if (f.area.value === "out") {
      addStep("Service area check: outside the area.", "warn");
      title.textContent = "Routed to Needs Review";
      result.textContent = "Reason: outside the service area. A person decides whether to decline or make an exception.";
      return;
    }
    addStep("Service area check: inside the area.");

    if (f.own.value === "renter") {
      addStep("Ownership check: renter.", "warn");
      title.textContent = "Routed to Needs Review";
      result.textContent = "Reason: ownership. Work on a rental usually needs the owner's approval.";
      return;
    }
    addStep("Ownership check: homeowner.");

    if (f.type.value === "other") {
      addStep("Scope check: renovation type is \"Other\".", "warn");
      title.textContent = "Routed to Needs Review";
      result.textContent = "Reason: scope. Someone needs to clarify what the project is.";
      return;
    }
    addStep("Scope check: supported renovation type.");

    if (f.budget.value === "low") {
      addStep("Budget check: below the minimum.", "warn");
      title.textContent = "Routed to Needs Review";
      result.textContent = "Reason: budget. A person reviews whether a smaller job fits.";
      return;
    }
    addStep("Budget check: meets the minimum.");

    if (f.time.value === "later") {
      addStep("Timeline check: too far out.", "warn");
      title.textContent = "Routed to Needs Review";
      result.textContent = "Reason: timeline. Follow up closer to the start date.";
      return;
    }
    addStep("Timeline check: within the window.");
    title.textContent = "Moved to Qualified";
    result.textContent = "All checks passed. The opportunity moves to the Qualified stage for an estimate to be booked.";
  });

  render();
  applyFilter("all");
  openFromHash();
  window.addEventListener("hashchange", openFromHash);
})();
