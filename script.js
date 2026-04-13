(function () {
  const slides = Array.from(document.querySelectorAll(".slide"));
  const dotsContainer = document.querySelector(".slide-dots");
  const progressBar = document.querySelector(".progress-bar");
  const progressEl = document.querySelector(".progress");

  if (!slides.length || !dotsContainer) return;

  slides.forEach((slide, i) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("aria-label", slide.dataset.title || `Sección ${i + 1}`);
    btn.dataset.index = String(i);
    btn.addEventListener("click", () => {
      slide.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    li.appendChild(btn);
    dotsContainer.appendChild(li);
  });

  const buttons = dotsContainer.querySelectorAll("button");

  function updateActive() {
    const mid = window.innerHeight * 0.35;
    let active = 0;
    slides.forEach((slide, i) => {
      const r = slide.getBoundingClientRect();
      if (r.top <= mid && r.bottom > mid) active = i;
    });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
      active = slides.length - 1;
    }
    buttons.forEach((b, i) => {
      b.classList.toggle("is-active", i === active);
    });
    const pct = slides.length > 1 ? (active / (slides.length - 1)) * 100 : 100;
    if (progressBar) progressBar.style.width = `${pct}%`;
    if (progressEl) progressEl.setAttribute("aria-valuenow", String(Math.round(pct)));
  }

  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          updateActive();
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );

  window.addEventListener("resize", updateActive, { passive: true });
  updateActive();

  window.addEventListener("keydown", (e) => {
    const i = slides.findIndex((s) => {
      const r = s.getBoundingClientRect();
      return r.top >= -10 && r.top < window.innerHeight * 0.6;
    });
    const current = i >= 0 ? i : 0;

    if (e.key === "ArrowDown" || e.key === "PageDown") {
      e.preventDefault();
      const next = Math.min(current + 1, slides.length - 1);
      slides[next].scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (e.key === "ArrowUp" || e.key === "PageUp") {
      e.preventDefault();
      const prev = Math.max(current - 1, 0);
      slides[prev].scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (e.key === "Home") {
      e.preventDefault();
      slides[0].scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (e.key === "End") {
      e.preventDefault();
      slides[slides.length - 1].scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll(".reveal-item").forEach((el) => el.classList.add("is-visible"));

  /* Parallax suave en capas marcadas con data-parallax */
  const parallaxLayers = document.querySelectorAll("[data-parallax]");
  if (parallaxLayers.length && !reduceMotion) {
    function updateParallax() {
      parallaxLayers.forEach((layer) => {
        const slide = layer.closest(".slide");
        if (!slide) return;
        const rect = slide.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        const centerOffset = rect.top + rect.height / 2 - vh / 2;
        const norm = Math.max(-1, Math.min(1, centerOffset / vh));
        const strength = parseFloat(layer.getAttribute("data-parallax") || "0.12");
        const y = norm * 48 * strength;
        layer.style.transform = `translate3d(0, ${y}px, 0)`;
      });
    }

    let pt = false;
    window.addEventListener(
      "scroll",
      () => {
        if (!pt) {
          requestAnimationFrame(() => {
            updateParallax();
            pt = false;
          });
          pt = true;
        }
      },
      { passive: true }
    );
    window.addEventListener("resize", updateParallax, { passive: true });
    updateParallax();
  }
})();
