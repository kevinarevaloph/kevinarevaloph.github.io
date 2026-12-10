
(() => {
  "use strict";

  const menuToggle = document.getElementById("menuToggle");
  const primaryNav = document.getElementById("primaryNav");
  const progress = document.getElementById("scrollProgress");
  const year = document.getElementById("year");

  const dropdown = document.querySelector(".nav-dropdown");
  const dropdownToggle = document.querySelector(".nav-dropdown-toggle");

  // =====================================================
  // HOMEPAGE NAVIGATION
  // =====================================================

  const closeDropdown = () => {
    if (!dropdown || !dropdownToggle) return;

    dropdown.classList.remove("open");
    dropdownToggle.setAttribute("aria-expanded", "false");
  };

  const closeMenu = () => {
    if (!menuToggle || !primaryNav) return;

    primaryNav.classList.remove("open");
    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");

    closeDropdown();
  };

  // MOBILE NAVIGATION

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("open");

      menuToggle.classList.toggle("active", isOpen);

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );
    });

    // Close mobile menu when a navigation link is selected.

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.matchMedia("(max-width: 760px)").matches) {
          closeMenu();
        }
      });
    });

    // Close menu when clicking outside the navigation.

    document.addEventListener("click", (event) => {
      if (
        window.matchMedia("(max-width: 760px)").matches &&
        primaryNav.classList.contains("open") &&
        !event.target.closest(".nav-wrap")
      ) {
        closeMenu();
      }
    });

    // Reset mobile navigation when returning to desktop.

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

    // Close dropdown when clicking outside it.

    document.addEventListener("click", (event) => {
      if (!dropdown.contains(event.target)) {
        closeDropdown();
      }
    });
  }

  // KEYBOARD ACCESSIBILITY

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
      closeDropdown();

      if (
        menuToggle &&
        window.matchMedia("(max-width: 760px)").matches
      ) {
        menuToggle.focus();
      }
    }
  });

  // =====================================================
  // SCROLL PROGRESS INDICATOR
  // =====================================================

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
  // PORTFOLIO CATEGORY FILTERS
  // =====================================================

  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      filterButtons.forEach((item) => {
        const active = item === button;

        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });

      projectCards.forEach((card) => {
        const show =
          filter === "all" ||
          card.dataset.category === filter;

        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  // =====================================================
  // CONTACT FORM
  // Opens the visitor's email application with a
  // prepared message.
  // =====================================================

  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!contactForm.reportValidity()) {
        return;
      }

      const formData = new FormData(contactForm);

      const name = String(
        formData.get("name") || ""
      ).trim();

      const email = String(
        formData.get("email") || ""
      ).trim();

      const interest = String(
        formData.get("interest") || ""
      ).trim();

      const message = String(
        formData.get("message") || ""
      ).trim();

      const subject = encodeURIComponent(
        `Portfolio inquiry from ${name}`
      );

      const body = encodeURIComponent(
        `Hi Kevin,

My name is ${name}.
Email: ${email}
Area of interest: ${interest}

Project details:
${message}

`
      );

      if (formStatus) {
        formStatus.textContent =
          "Your email app should open with the message prepared.";
      }

      window.location.href =
        `mailto:kevin.arevaloph@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  // =====================================================
  // GOOGLE ANALYTICS 4 CTA TRACKING
  // =====================================================

  document.querySelectorAll("[data-cta]").forEach((element) => {
    element.addEventListener("click", () => {
      if (typeof window.gtag !== "function") {
        return;
      }

      window.gtag("event", "cta_click", {
        cta_name: element.dataset.cta || "Unnamed CTA",
        cta_location: window.location.pathname,
        destination: element.href || ""
      });
    });
  });



  // =====================================================
  // INTRODUCTION VIDEO - CLICK TO PLAY
  // =====================================================

  const playIntroVideo = document.getElementById("playIntroVideo");
  const introVideoWrapper = document.getElementById("introVideoWrapper");

  if (playIntroVideo && introVideoWrapper) {
    playIntroVideo.addEventListener("click", function () {

      const iframe = document.createElement("iframe");

      iframe.src = "https://www.canva.com/design/DAHdRs57XFU/TN30XXFBzTbZfh6nmgJRQQ/watch?embed&autoplay=1";
      iframe.title = "If You Disappeared for One Week, Would Your Marketing Still Run?";
      iframe.allow = "autoplay; fullscreen";
      iframe.allowFullscreen = true;
      iframe.loading = "eager";

      introVideoWrapper.replaceChildren(iframe);

    });
  }


  // =====================================================
  // AUTOMATIC COPYRIGHT YEAR
  // =====================================================

  if (year) {
    year.textContent = new Date().getFullYear();
  }

})();
