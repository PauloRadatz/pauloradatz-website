/* Design System 3.0 — Poli-USP Edition runtime enhancements */
(() => {
  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Header dropdown UX: single-open, click-outside, and Escape to close
  const navDropdowns = [...document.querySelectorAll("details.nav-tools")];
  if (navDropdowns.length > 0) {
    navDropdowns.forEach((dropdown) => {
      dropdown.addEventListener("toggle", () => {
        if (!dropdown.open) return;
        navDropdowns.forEach((other) => {
          if (other !== dropdown && other.open) other.open = false;
        });
      });
    });

    document.addEventListener("click", (event) => {
      navDropdowns.forEach((dropdown) => {
        if (dropdown.open && !dropdown.contains(event.target)) {
          dropdown.open = false;
        }
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      navDropdowns.forEach((dropdown) => {
        if (!dropdown.open) return;
        dropdown.open = false;
        const summary = dropdown.querySelector("summary");
        if (summary) summary.focus();
      });
    });
  }

  // 2. Flashlight radial glow pointer tracking on cards & hero portrait
  if (!prefersReducedMotion) {
    const glowTargets = document.querySelectorAll(
      ".cards > article, .gallery-card, .home-banner .portrait"
    );
    glowTargets.forEach((el) => {
      el.addEventListener("pointermove", (event) => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
        el.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
      });
    });
  }

  // 3. Progressive-enhancement scroll reveal (only below-the-fold items)
  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const candidates = [
      ...document.querySelectorAll(
        ".cards > article, .gallery-card, .content-band:not(.leading-band) > .shell"
      ),
    ];
    const fold = window.innerHeight * 0.92;
    const belowFold = candidates.filter(
      (el) => el.getBoundingClientRect().top > fold
    );

    if (belowFold.length > 0) {
      document.documentElement.classList.add("poli-js");
      belowFold.forEach((el, index) => {
        el.classList.add("poli-reveal");
        if (el.matches(".cards > article, .gallery-card")) {
          el.style.transitionDelay = `${(index % 3) * 75}ms`;
        }
      });

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
            if (entry.target.style.transitionDelay) {
              setTimeout(() => {
                entry.target.style.removeProperty("transition-delay");
              }, 900);
            }
          });
        },
        { rootMargin: "0px 0px -40px 0px", threshold: 0.08 }
      );

      belowFold.forEach((el) => observer.observe(el));
    }
  }

  // 4. Active jump-link indicator on course pages
  const jumpLinks = [...document.querySelectorAll(".page-jumps a[href^='#']")];
  if (jumpLinks.length > 0 && "IntersectionObserver" in window) {
    const map = new Map();
    jumpLinks.forEach((link) => {
      const id = link.getAttribute("href").slice(1);
      const section = document.getElementById(id);
      if (section) map.set(section, link);
    });

    if (map.size > 0) {
      const jumpObserver = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort(
              (a, b) =>
                a.boundingClientRect.top - b.boundingClientRect.top
            )[0];
          if (!visible) return;
          jumpLinks.forEach((l) => l.classList.remove("is-active"));
          const active = map.get(visible.target);
          if (active) active.classList.add("is-active");
        },
        { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
      );

      map.forEach((_, section) => jumpObserver.observe(section));
    }
  }
})();
