// Small, dependency-free helpers for the portfolio.

(function () {
  // 1) Live San Francisco clock (24h with seconds, like the Framer header)
  var clock = document.getElementById("clock");
  if (clock) {
    var fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit", minute: "2-digit", second: "2-digit",
      hourCycle: "h23", timeZone: "America/Los_Angeles"
    });
    var tick = function () { clock.textContent = fmt.format(new Date()); };
    tick();
    setInterval(tick, 1000);
  }

  // 2) Playground filters
  var buttons = document.querySelectorAll(".filters button");
  var tiles = document.querySelectorAll(".masonry .tile");
  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = btn.getAttribute("data-filter");
      buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
      tiles.forEach(function (t) {
        var cats = (t.getAttribute("data-cat") || "").split(" ");
        t.hidden = !(f === "all" || cats.indexOf(f) !== -1);
      });
    });
  });

  // Playground tiles: hover, focus or tap a card to open its project
  document.querySelectorAll(".pg-group").forEach(function (group) {
    var cards = group.querySelectorAll(".pg-card");
    var timer;
    var show = function (card) {
      clearTimeout(timer);
      cards.forEach(function (c) {
        var on = c === card;
        c.setAttribute("aria-expanded", String(on));
        document.getElementById(c.getAttribute("data-panel")).hidden = !on;
      });
    };
    cards.forEach(function (card) {
      // short delay so passing over a card on the way to the panel doesn't switch it
      card.addEventListener("mouseenter", function () {
        clearTimeout(timer);
        timer = setTimeout(function () { show(card); }, 150);
      });
      card.addEventListener("mouseleave", function () { clearTimeout(timer); });
      card.addEventListener("focus", function () { show(card); });
      card.addEventListener("click", function () { show(card); });
    });
    if (cards.length) show(cards[0]);
  });

  // Image lightbox for playground and more-work images
  var box = document.getElementById("pg-lightbox");
  if (box) {
    var big = box.querySelector("img"), last = null;
    var close = function () { box.hidden = true; big.removeAttribute("src"); if (last) last.focus(); };
    document.addEventListener("click", function (e) {
      var z = e.target.closest && e.target.closest(".pg-zoom");
      if (z) {
        last = z;
        big.src = z.getAttribute("data-full");
        big.alt = z.querySelector("img").alt;
        box.hidden = false;
        box.querySelector(".pg-close").focus();
      } else if (!box.hidden) { close(); }
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !box.hidden) close(); });
  }

  // 3) Open any page with ?todo to see the yellow "fill this in" notes
  if (/[?&]todo\b/.test(window.location.search)) {
    document.body.classList.add("show-todo");
  }

  // 4) Footer year
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();

// Case studies: section menu that follows the scroll and highlights the current section.
(function () {
  var body = document.querySelector(".cs-body");
  if (!body) return;
  var sections = Array.prototype.slice.call(body.querySelectorAll("section"));
  var meta = body.querySelector(".meta-row");
  if (!sections.length) return;

  var content = document.createElement("div");
  content.className = "cs-content";
  while (body.firstChild) content.appendChild(body.firstChild);

  var nav = document.createElement("nav");
  nav.className = "toc";
  nav.setAttribute("aria-label", "Sections");
  var list = document.createElement("ol");
  nav.appendChild(list);

  var targets = [];
  function add(el, label, num) {
    if (!el.id) {
      el.id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    }
    var li = document.createElement("li");
    var a = document.createElement("a");
    var n = document.createElement("span");
    a.href = "#" + el.id;
    n.className = "n";
    n.textContent = num || "··";
    n.setAttribute("aria-hidden", "true");
    a.appendChild(n);
    a.appendChild(document.createTextNode(label));
    li.appendChild(a);
    list.appendChild(li);
    var target = { el: el, link: a };
    a.addEventListener("click", function () {
      picked = true;
      setCurrent(target);
    });
    targets.push(target);
  }

  if (meta) add(meta, "Overview");
  sections.forEach(function (section) {
    var heading = section.querySelector("h2, h3");
    if (!heading) return;
    var clone = heading.cloneNode(true);
    var n = clone.querySelector(".n");
    var num = n ? n.textContent : "";
    if (n) n.remove();
    add(section, clone.textContent.trim(), num);
  });

  body.appendChild(nav);
  body.appendChild(content);
  body.classList.add("has-toc");

  var header = document.querySelector(".site-header");
  var current = null;
  var queued = false;
  var picked = false; // a clicked item stays lit until the visitor scrolls again

  function setCurrent(t) {
    if (t === current) return;
    if (current) current.link.removeAttribute("aria-current");
    t.link.setAttribute("aria-current", "true");
    current = t;
    // keep the highlighted item visible inside the menu, without moving the page
    var box = list.getBoundingClientRect();
    var item = t.link.getBoundingClientRect();
    list.scrollLeft += item.left - box.left - (box.width - item.width) / 2;
    list.scrollTop += item.top - box.top - (box.height - item.height) / 2;
  }

  function update() {
    queued = false;
    var doc = document.documentElement;
    var top = header.offsetHeight;
    doc.style.setProperty("--header-h", top + "px");
    var line = top + (window.innerHeight - top) * 0.3;
    // near the end of the page, slide the line down so short last sections still get their turn
    var left = doc.scrollHeight - window.innerHeight - window.scrollY;
    var room = window.innerHeight - line;
    if (left < room) line += room - Math.max(left, 0);
    if (picked) return;
    var active = targets[0];
    if (window.scrollY > 4) {
      targets.forEach(function (t) {
        if (t.el.getBoundingClientRect().top <= line) active = t;
      });
    }
    setCurrent(active);
  }

  function queue() {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(update);
  }

  function release(e) {
    if (e.type === "pointerdown" && nav.contains(e.target)) return;
    if (e.type === "keydown" && !/^(Arrow|Page|Home|End| )/.test(e.key)) return;
    picked = false;
    queue();
  }
  ["wheel", "touchstart", "pointerdown", "keydown"].forEach(function (type) {
    window.addEventListener(type, release, { passive: true });
  });
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  window.addEventListener("load", queue);
  update();

  // the ids are added here, so honour a shared link such as ocea.html#visual-system
  var start = location.hash && document.getElementById(location.hash.slice(1));
  if (start) {
    start.scrollIntoView();
    targets.forEach(function (t) {
      if (t.el === start) { picked = true; setCurrent(t); }
    });
  }
})();

// Flap titles: small split-flap boards in place of the big section headings.
// Same look as the Flap Pix piece on the about page. The real text stays in the
// heading for screen readers, search and no-JS visitors.
(function () {
  var titles = document.querySelectorAll(".flap");
  if (!titles.length || !Element.prototype.animate) return;
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var NOISE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*+=?<>/";

  function flip(glyph, ch) {
    glyph.animate(
      [{ transform: "scaleY(1)" }, { transform: "scaleY(.06)" }, { transform: "scaleY(1)" }],
      { duration: 110, easing: "ease-in-out" }
    );
    setTimeout(function () { glyph.textContent = ch; }, 55);
  }

  function run(row) {
    if (row.busy) return;
    row.busy = true;
    var tiles = row.querySelectorAll(".flap-tile");
    var longest = 0;
    tiles.forEach(function (tile, i) {
      var glyph = tile.firstChild, last = tile.getAttribute("data-ch");
      var spins = 3 + Math.floor(Math.random() * 4), k = 0;
      var begin = i * 70 + Math.random() * 120;
      longest = Math.max(longest, begin + spins * 130 + 160);
      var step = function () {
        k++;
        var done = k > spins;
        flip(glyph, done ? last : NOISE.charAt(Math.floor(Math.random() * NOISE.length)));
        if (!done) setTimeout(step, 90 + Math.random() * 40);
      };
      setTimeout(step, begin);
    });
    setTimeout(function () { row.busy = false; }, longest + 100);
  }

  titles.forEach(function (h) {
    var chars = [];
    h.childNodes.forEach(function (node) {
      var alt = node.nodeType === 1 && node.classList.contains("it");
      node.textContent.toUpperCase().split("").forEach(function (c) { chars.push({ c: c, alt: alt }); });
    });
    var label = h.textContent.replace(/\s+/g, " ").trim();

    var row = document.createElement("span");
    row.className = "flap-row";
    row.setAttribute("aria-hidden", "true");
    var word = null;
    chars.forEach(function (o) {
      if (/\s/.test(o.c)) { word = null; return; }
      if (!word) { word = document.createElement("span"); word.className = "flap-word"; row.appendChild(word); }
      var tile = document.createElement("span");
      tile.className = "flap-tile" + (o.alt ? " alt" : "");
      tile.setAttribute("data-ch", o.c);
      var glyph = document.createElement("span");
      glyph.className = "flap-glyph";
      glyph.textContent = still ? o.c : "";
      tile.appendChild(glyph);
      word.appendChild(tile);
    });

    var sr = document.createElement("span");
    sr.className = "flap-sr";
    sr.textContent = label;
    h.textContent = "";
    h.appendChild(sr);
    h.appendChild(row);
    if (still) return;

    // wait for the title to scroll into view, then flip in; hovering replays it
    var go = function () { run(row); };
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { io.disconnect(); go(); }
      }, { threshold: 0.6 });
      io.observe(row);
    } else {
      go();
    }
    row.addEventListener("pointerenter", go);
  });
})();
