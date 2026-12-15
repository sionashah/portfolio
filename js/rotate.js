// Lets a gallery thumbnail carry data-rotate="180" so the enlarged view is turned the same way.
(function () {
  var box = document.getElementById("pg-lightbox");
  if (!box) return;
  var big = box.querySelector("img");
  document.addEventListener("click", function (e) {
    var z = e.target.closest && e.target.closest(".pg-zoom");
    var deg = z && z.getAttribute("data-rotate");
    big.style.transform = deg ? "rotate(" + deg + "deg)" : "";
  });
})();
