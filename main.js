(function () {
  "use strict";
  var BP = 768;
  var root = document.documentElement;
  root.className += " js";
  var burger = document.getElementById("burger");
  var drawer = document.getElementById("mobdrawer");
  var overlay = document.getElementById("moboverlay");
  var closeBtn = document.getElementById("mobclose");
  function setMenu(open) {
    if (!drawer) return;
    drawer.classList.toggle("open", open);
    overlay.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    root.style.overflow = open ? "hidden" : "";
    if (open) { closeBtn.focus(); } else { burger.focus(); }
  }
  if (burger) {
    burger.addEventListener("click", function () { setMenu(true); });
    closeBtn.addEventListener("click", function () { setMenu(false); });
    overlay.addEventListener("click", function () { setMenu(false); });
    drawer.addEventListener("click", function (e) { if (e.target.tagName === "A") { root.style.overflow = ""; } });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && drawer.classList.contains("open")) { setMenu(false); } });
    window.addEventListener("resize", function () { if (window.innerWidth > BP && drawer.classList.contains("open")) { setMenu(false); } });
  }
  var items = document.querySelectorAll(".faq-item");
  Array.prototype.forEach.call(items, function (it) {
    var q = it.querySelector(".faq-q");
    q.addEventListener("click", function () {
      var open = !it.classList.contains("open");
      it.classList.toggle("open", open);
      q.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });
  var fc = document.getElementById("floatcall");
  var ft = document.querySelector(".site-footer");
  if (fc && ft && "IntersectionObserver" in window) {
    new IntersectionObserver(function (en) { fc.classList.toggle("hide", en[0].isIntersecting); }).observe(ft);
  }
})();
