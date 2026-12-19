/* Kundenstimmen-Slider: Pfeile blättern, Wischen und Pfeiltasten funktionieren ebenfalls */
(function () {
  var wrap = document.querySelector(".quotes-wrap");
  if (!wrap) return;

  var track = wrap.querySelector(".quotes");
  var nav = wrap.querySelector(".quotes-nav");
  var prev = wrap.querySelector(".q-prev");
  var next = wrap.querySelector(".q-next");
  if (!track || !nav || !prev || !next) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  function stepWidth() {
    var card = track.querySelector(".quote");
    if (!card) return track.clientWidth;
    var gap = parseFloat(getComputedStyle(track).columnGap) || 22;
    return card.getBoundingClientRect().width + gap;
  }

  function update() {
    var max = track.scrollWidth - track.clientWidth - 2;
    nav.hidden = max <= 0;                 // Pfeile nur zeigen, wenn es mehr Bewertungen gibt
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max;
  }

  function go(direction) {
    track.scrollBy({ left: direction * stepWidth(), behavior: reduce.matches ? "auto" : "smooth" });
  }

  prev.addEventListener("click", function () { go(-1); });
  next.addEventListener("click", function () { go(1); });

  track.addEventListener("scroll", function () { window.requestAnimationFrame(update); }, { passive: true });
  track.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
  });
  window.addEventListener("resize", update);
  update();
})();
