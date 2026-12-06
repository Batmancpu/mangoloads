(() => {
  "use strict";
  const year = document.querySelector("[data-studio-year]");
  if (year) year.textContent = String(new Date().getFullYear());
  const appearance = document.querySelector(".studio-appearance");
  if (appearance) {
    const key = "mangoloads.appearance.v1";
    const sync = () => {
      const dark = document.body.classList.contains("studio-dark");
      appearance.setAttribute("aria-label", dark ? "Switch to light appearance" : "Switch to dark appearance");
      appearance.setAttribute("aria-pressed", String(dark));
      appearance.textContent = dark ? "☼" : "◐";
    };
    try {
      document.body.classList.toggle("studio-dark", localStorage.getItem(key) === "dark");
    } catch (_) {}
    appearance.hidden = false;
    sync();
    appearance.addEventListener("click", () => {
      document.body.classList.toggle("studio-dark");
      try {
        localStorage.setItem(key, document.body.classList.contains("studio-dark") ? "dark" : "light");
      } catch (_) {}
      sync();
    });
  }
  const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
  if (motion.matches && !(window.CSS && CSS.supports("animation-timeline", "view()")) && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        if (motion.matches) entry.target.classList.add("studio-fallback-drift");
        observer.unobserve(entry.target);
      }
    }, { threshold: .08 });
    document.querySelectorAll(".studio-drift").forEach(element => observer.observe(element));
  }
  const header = document.querySelector(".studio-head");
  if (!header) return;
  let frame = 0;
  const update = () => {
    frame = 0;
    const height = document.documentElement.scrollHeight - window.innerHeight;
    const progress = height > 0 ? Math.max(0, Math.min(1, window.scrollY / height)) : 0;
    header.style.setProperty("--scroll-progress", progress.toFixed(4));
  };
  const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  window.addEventListener("load", schedule, { once: true });
  update();
})();
