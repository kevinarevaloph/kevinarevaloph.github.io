
(() => {
  "use strict";

  const menuButton = document.getElementById("ddMenuToggle");
  const nav = document.getElementById("ddNavLinks");
  const dropdown = document.querySelector(".dd-dropdown");
  const dropdownButton = document.querySelector(".dd-dropdown-toggle");
  const progress = document.getElementById("ddProgress");
  const year = document.getElementById("ddYear");

  const closeDropdown = () => {
    if (!dropdown || !dropdownButton) return;
    dropdown.classList.remove("open");
    dropdownButton.setAttribute("aria-expanded", "false");
  };

  const closeMenu = () => {
    if (!nav || !menuButton) return;
    nav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    closeDropdown();
  };

  // Mobile navigation
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");

      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.matchMedia("(max-width: 760px)").matches) {
          closeMenu();
        }
      });
    });

    document.addEventListener("click", (event) => {
      if (
        window.matchMedia("(max-width: 760px)").matches &&
        nav.classList.contains("is-open") &&
        !nav.contains(event.target) &&
        !menuButton.contains(event.target)
      ) {
        closeMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) {
        closeMenu();
      }
    });
  }

  // Projects dropdown
  if (dropdown && dropdownButton) {
    dropdownButton.addEventListener("click", () => {
      const isOpen = dropdown.classList.toggle("open");

      dropdownButton.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (event) => {
      if (!dropdown.contains(event.target)) {
        closeDropdown();
      }
    });
  }

  // Close menus with Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  // Scroll progress indicator
  const updateProgress = () => {
    if (!progress) return;

    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;

    const percentage =
      maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;

    progress.style.width =
      `${Math.min(100, Math.max(0, percentage))}%`;
  };

  window.addEventListener("scroll", updateProgress, {
    passive: true
  });

  updateProgress();

  // Reveal elements when they enter the viewport
  const revealItems = document.querySelectorAll(".dd-reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("dd-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12
      }
    );

    revealItems.forEach((item) => {
      observer.observe(item);
    });
  } else {
    revealItems.forEach((item) => {
      item.classList.add("dd-visible");
    });
  }

  // Google Analytics CTA tracking
  document.querySelectorAll("[data-cta]").forEach((element) => {
    element.addEventListener("click", () => {
      if (typeof window.gtag === "function") {
        window.gtag("event", "cta_click", {
          cta_name: element.dataset.cta || "Unnamed CTA",
          cta_location: window.location.pathname,
          destination: element.href || ""
        });
      }
    });
  });

  // Automatically update copyright year
  if (year) {
    year.textContent = new Date().getFullYear();
  }
})();
