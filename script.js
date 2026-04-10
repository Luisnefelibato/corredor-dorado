(function () {
  "use strict";

  var deck = document.getElementById("deck");
  if (!deck) return;

  var slides = Array.prototype.slice.call(deck.querySelectorAll(".slide"));
  var total = slides.length;
  var current = 0;

  var dotsContainer = document.querySelector(".nav-dots");
  var prevBtn = document.querySelector(".nav-prev");
  var nextBtn = document.querySelector(".nav-next");
  var progressFill = document.querySelector(".progress-fill");

  function buildDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = "";
    for (var i = 0; i < total; i++) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-dot";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-label", "Ir a la diapositiva " + (i + 1));
      btn.setAttribute("aria-selected", i === 0 ? "true" : "false");
      btn.dataset.index = String(i);
      btn.addEventListener("click", function () {
        goTo(parseInt(this.dataset.index, 10));
      });
      dotsContainer.appendChild(btn);
    }
  }

  function updateProgress() {
    if (progressFill && total > 0) {
      progressFill.style.width = ((current + 1) / total) * 100 + "%";
    }
  }

  function updateDots() {
    if (!dotsContainer) return;
    var dots = dotsContainer.querySelectorAll(".nav-dot");
    for (var i = 0; i < dots.length; i++) {
      dots[i].setAttribute("aria-selected", i === current ? "true" : "false");
    }
  }

  function goTo(index) {
    if (index < 0) index = total - 1;
    if (index >= total) index = 0;
    slides[current].classList.remove("active");
    current = index;
    slides[current].classList.add("active");
    if (slides[current].classList.contains("slide--mkt")) {
      slides[current].scrollTop = 0;
    }
    document.body.dataset.slide = String(current);
    updateDots();
    updateProgress();
  }

  function next() {
    goTo(current + 1);
  }

  function prev() {
    goTo(current - 1);
  }

  function onKeydown(e) {
    if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === " ") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      prev();
    } else if (e.key === "Home") {
      e.preventDefault();
      goTo(0);
    } else if (e.key === "End") {
      e.preventDefault();
      goTo(total - 1);
    }
  }

  var touchStartX = 0;
  var touchEndX = 0;

  function onTouchStart(e) {
    touchStartX = e.changedTouches[0].screenX;
  }

  function onTouchEnd(e) {
    touchEndX = e.changedTouches[0].screenX;
    var diff = touchStartX - touchEndX;
    if (Math.abs(diff) < 50) return;
    if (diff > 0) next();
    else prev();
  }

  function onWheel(e) {
    if (Math.abs(e.deltaY) < 15) return;
    e.preventDefault();
    if (wheelTimeout) return;
    wheelTimeout = setTimeout(function () {
      wheelTimeout = null;
    }, 700);
    if (e.deltaY > 0) next();
    else prev();
  }

  var wheelTimeout = null;

  buildDots();
  document.body.dataset.slide = "0";
  updateProgress();

  if (prevBtn) prevBtn.addEventListener("click", prev);
  if (nextBtn) nextBtn.addEventListener("click", next);

  var clickPrev = document.getElementById("clickPrev");
  var clickNext = document.getElementById("clickNext");
  if (clickPrev) clickPrev.addEventListener("click", prev);
  if (clickNext) clickNext.addEventListener("click", next);

  document.addEventListener("keydown", onKeydown);
  deck.addEventListener("touchstart", onTouchStart, { passive: true });
  deck.addEventListener("touchend", onTouchEnd, { passive: true });

  var wheelListenerOptions = { passive: false };
  deck.addEventListener("wheel", onWheel, wheelListenerOptions);
})();
