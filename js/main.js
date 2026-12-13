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

  // 3) Open any page with ?todo to see the yellow "fill this in" notes
  if (/[?&]todo\b/.test(window.location.search)) {
    document.body.classList.add("show-todo");
  }

  // 4) Footer year
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
