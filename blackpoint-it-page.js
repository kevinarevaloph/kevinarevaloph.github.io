
(() => {
  "use strict";

  // =====================================================
  // SHARED DIGITAL DEALER HEADER
  // BLACKPOINT IT PAGE
  // =====================================================

  const menuToggle = document.getElementById("ddMenuToggle");
  const navLinks = document.getElementById("ddNavLinks");
  const dropdown = document.querySelector(".dd-dropdown");
  const dropdownToggle = document.querySelector(".dd-dropdown-toggle");

  const closeDropdown = () => {
    if (!dropdown || !dropdownToggle) return;

    dropdown.classList.remove("open");
    dropdownToggle.setAttribute("aria-expanded", "false");
  };

  const closeMenu = () => {
    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("is-open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");

    closeDropdown();
  };

  // MOBILE NAVIGATION

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen =
        menuToggle.getAttribute("aria-expanded") === "true";

      menuToggle.setAttribute("aria-expanded", String(!isOpen));

      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Open navigation" : "Close navigation"
      );

      navLinks.classList.toggle("is-open", !isOpen);
    });

    // CLOSE MENU AFTER SELECTING A NAVIGATION LINK

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.matchMedia("(max-width: 760px)").matches) {
          closeMenu();
        }
      });
    });

    // CLOSE MENU WHEN CLICKING OUTSIDE NAVIGATION

    document.addEventListener("click", (event) => {
      if (
        window.matchMedia("(max-width: 760px)").matches &&
        navLinks.classList.contains("is-open") &&
        !event.target.closest(".dd-nav")
      ) {
        closeMenu();
      }
    });

    // RESET MENU WHEN RETURNING TO DESKTOP

    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) {
        closeMenu();
      }
    });
  }

  // PROJECTS DROPDOWN

  if (dropdown && dropdownToggle) {
    dropdownToggle.addEventListener("click", (event) => {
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

  // CLOSE NAVIGATION WITH ESCAPE KEY

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();

      if (
        menuToggle &&
        window.matchMedia("(max-width: 760px)").matches
      ) {
        menuToggle.focus();
      }
    }
  });


  // =====================================================
  // READING PROGRESS INDICATOR
  // =====================================================

  const progress = document.getElementById("bpProgress");

  const updateProgress = () => {
    if (!progress) return;

    const total =
      document.documentElement.scrollHeight - window.innerHeight;

    const amount =
      total > 0 ? (window.scrollY / total) * 100 : 0;

    progress.style.width =
      `${Math.min(100, Math.max(0, amount))}%`;
  };

  window.addEventListener("scroll", updateProgress, {
    passive: true
  });

  updateProgress();


  // =====================================================
  // SCROLL REVEAL ANIMATIONS
  // =====================================================

  const revealItems = document.querySelectorAll(".bp-reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("bp-visible");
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
      item.classList.add("bp-visible");
    });
  }


  // =====================================================
  // GOOGLE ANALYTICS CTA TRACKING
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

  const year = document.getElementById("bpYear");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

})();
