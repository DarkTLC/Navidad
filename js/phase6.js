/* Advent Love 2026 · Fase 6
 * Microinteracciones visuales accesibles. No modifica el progreso ni el contenido.
 */
(() => {
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  // Revelar secciones y tarjetas al entrar en pantalla.
  const revealTargets = document.querySelectorAll(
    "main > section, .mission-group, .mission-card, .collectible-card, .event-card, .badge-card, .reward-card, .memory-entry"
  );

  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in-view");
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -35px 0px" });

    revealTargets.forEach(element => {
      element.classList.add("phase6-reveal");
      observer.observe(element);
    });
  }

  // Aplicar revelado también a elementos que se dibujan dinámicamente.
  const dynamicObserver = !reduceMotion && "IntersectionObserver" in window
    ? new IntersectionObserver((entries, currentObserver) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in-view");
          currentObserver.unobserve(entry.target);
        });
      }, { threshold: 0.08 })
    : null;

  const watchDynamicCards = () => {
    document.querySelectorAll(
      ".mission-group, .mission-card, .collectible-card, .event-card, .badge-card, .reward-card, .memory-entry"
    ).forEach(element => {
      if (element.dataset.phase6Observed) return;
      element.dataset.phase6Observed = "true";
      if (dynamicObserver) {
        element.classList.add("phase6-reveal");
        dynamicObserver.observe(element);
      } else {
        element.classList.add("is-in-view");
      }
    });
  };

  watchDynamicCards();
  const contentObserver = new MutationObserver(watchDynamicCards);
  ["daily-missions", "special-missions", "secret-missions", "collectible-gallery", "event-gallery", "badge-collection", "surprise-rewards", "memory-album"]
    .map(id => document.getElementById(id))
    .filter(Boolean)
    .forEach(node => contentObserver.observe(node, { childList: true, subtree: true }));

  // Destellos efímeros al abrir una carta; no se ejecutan en modo de movimiento reducido.
  const modal = document.getElementById("surprise-modal");
  if (modal && !reduceMotion) {
    let wasVisible = false;
    const modalObserver = new MutationObserver(() => {
      const isVisible = modal.classList.contains("is-visible");
      if (isVisible && !wasVisible) createSparkles();
      wasVisible = isVisible;
    });
    modalObserver.observe(modal, { attributes: true, attributeFilter: ["class"] });
  }

  function createSparkles() {
    const symbols = ["✦", "✧", "♡", "✧", "✦", "·", "✧", "♡"];
    const count = 8;
    for (let i = 0; i < count; i += 1) {
      const sparkle = document.createElement("span");
      sparkle.className = "phase6-sparkle-burst";
      sparkle.setAttribute("aria-hidden", "true");
      sparkle.textContent = symbols[i];
      sparkle.style.setProperty("--sparkle-x", `${12 + Math.random() * 76}vw`);
      sparkle.style.setProperty("--sparkle-y", `${12 + Math.random() * 76}vh`);
      sparkle.style.setProperty("--sparkle-dx", `${Math.round(Math.random() * 90 - 45)}px`);
      sparkle.style.setProperty("--sparkle-dy", `${Math.round(Math.random() * 90 - 45)}px`);
      sparkle.style.setProperty("--sparkle-size", `${12 + Math.round(Math.random() * 12)}px`);
      document.body.appendChild(sparkle);
      sparkle.addEventListener("animationend", () => sparkle.remove(), { once: true });
    }
  }
})();
