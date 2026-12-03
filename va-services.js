
(() => {
  "use strict";

  // =====================================================
  // SERVICES PAGE NAVIGATION
  // =====================================================

  const menuToggle = document.getElementById("menuToggle");
  const primaryNav = document.getElementById("primaryNav");

  const dropdown = document.querySelector(".nav-dropdown");
  const dropdownToggle = document.querySelector(".nav-dropdown-toggle");

  const MOBILE_BREAKPOINT = 700;

  // CLOSE PROJECTS DROPDOWN

  const closeDropdown = () => {
    if (!dropdown || !dropdownToggle) return;

    dropdown.classList.remove("open");
    dropdownToggle.setAttribute("aria-expanded", "false");
  };

  // CLOSE MOBILE NAVIGATION

  const closeMenu = () => {
    if (!menuToggle || !primaryNav) return;

    primaryNav.classList.remove("open");
    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");

    closeDropdown();
  };

  // MOBILE MENU TOGGLE

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", (event) => {
      event.stopPropagation();

      const isOpen = primaryNav.classList.toggle("open");

      menuToggle.classList.toggle("active", isOpen);

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );

      if (!isOpen) {
        closeDropdown();
      }
    });

    // CLOSE MENU AFTER SELECTING A LINK

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth <= MOBILE_BREAKPOINT) {
          closeMenu();
        }
      });
    });

    // CLOSE MENU WHEN CLICKING OUTSIDE

    document.addEventListener("click", (event) => {
      if (
        window.innerWidth <= MOBILE_BREAKPOINT &&
        primaryNav.classList.contains("open") &&
        !event.target.closest(".nav-wrap")
      ) {
        closeMenu();
      }
    });

    // RESET MENU ON DESKTOP

    window.addEventListener("resize", () => {
      if (window.innerWidth > MOBILE_BREAKPOINT) {
        closeMenu();
      }
    });
  }

  // =====================================================
  // PROJECTS DROPDOWN
  // =====================================================

  if (dropdown && dropdownToggle) {
    dropdownToggle.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();

      const isOpen = dropdown.classList.contains("open");

      dropdown.classList.toggle("open", !isOpen);

      dropdownToggle.setAttribute(
        "aria-expanded",
        String(!isOpen)
      );
    });

    // CLOSE DROPDOWN WHEN CLICKING OUTSIDE

    document.addEventListener("click", (event) => {
      if (!dropdown.contains(event.target)) {
        closeDropdown();
      }
    });
  }

  // =====================================================
  // KEYBOARD ACCESSIBILITY
  // =====================================================

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
      closeDropdown();

      if (
        menuToggle &&
        window.innerWidth <= MOBILE_BREAKPOINT
      ) {
        menuToggle.focus();
      }
    }
  });

  // =====================================================
  // SCROLL PROGRESS INDICATOR
  // =====================================================

  const progress = document.getElementById("scrollProgress");

  const updateProgress = () => {
    if (!progress) return;

    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;

    const percentage =
      scrollable > 0
        ? (window.scrollY / scrollable) * 100
        : 0;

    progress.style.width =
      `${Math.min(100, Math.max(0, percentage))}%`;
  };

  window.addEventListener("scroll", updateProgress, {
    passive: true
  });

  updateProgress();

  // =====================================================
  // REVEAL ANIMATIONS
  // =====================================================

  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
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
      item.classList.add("visible");
    });
  }

  // =====================================================
  // CTA TRACKING - GOOGLE ANALYTICS 4
  // =====================================================

  document.querySelectorAll("[data-cta]").forEach((element) => {
    element.addEventListener("click", () => {
      if (typeof window.gtag !== "function") return;

      window.gtag("event", "cta_click", {
        cta_name: element.dataset.cta || "Unnamed CTA",
        cta_location: window.location.pathname,
        destination: element.href || ""
      });
    });
  });

  // =====================================================
  // AUTOMATIC COPYRIGHT YEAR
  // =====================================================

  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

})();
