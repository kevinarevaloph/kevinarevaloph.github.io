
(() => {
  "use strict";

  const menuButton = document.getElementById("kbMenuToggle");
  const nav = document.getElementById("kbNavLinks");
  const dropdown = document.querySelector(".kb-dropdown");
  const dropdownButton = document.querySelector(".kb-dropdown-toggle");
  const progress = document.getElementById("kbProgress");
  const year = document.getElementById("kbYear");
  const search = document.getElementById("kbSearch");
  const filters = [...document.querySelectorAll(".kb-filter")];
  const cards = [...document.querySelectorAll(".kb-card")];
  const count = document.getElementById("kbResultCount");
  const empty = document.getElementById("kbEmpty");

  let activeFilter = "all";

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
      const open = nav.classList.toggle("is-open");

      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute(
        "aria-label",
        open ? "Close navigation" : "Open navigation"
      );
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        if (window.matchMedia("(max-width: 760px)").matches) {
          closeMenu();
        }
      });
    });

    document.addEventListener("click", event => {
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
      const open = dropdown.classList.toggle("open");

      dropdownButton.setAttribute("aria-expanded", String(open));
    });

    document.addEventListener("click", event => {
      if (!dropdown.contains(event.target)) {
        closeDropdown();
      }
    });
  }

  // Close menus with Escape
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  // Blog search and category filters
  const applyFilters = () => {
    const term = (search?.value || "").trim().toLowerCase();

    let visible = 0;

    cards.forEach(card => {
      const categoryMatch =
        activeFilter === "all" ||
        card.dataset.category === activeFilter;

      const searchText =
        `${card.dataset.search || ""} ${card.textContent}`.toLowerCase();

      const searchMatch =
        !term || searchText.includes(term);

      const show = categoryMatch && searchMatch;

      card.hidden = !show;

      if (show) visible++;
    });

    if (count) {
      count.textContent =
        `${visible} ${visible === 1 ? "article" : "articles"}`;
    }

    if (empty) {
      empty.hidden = visible !== 0;
    }
  };

  filters.forEach(button => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter || "all";

      filters.forEach(filter => {
        const selected = filter === button;

        filter.classList.toggle("is-active", selected);
        filter.setAttribute("aria-pressed", String(selected));
      });

      applyFilters();
    });
  });

  search?.addEventListener("input", applyFilters);

  // Reset search and category filters
  document.getElementById("kbReset")?.addEventListener("click", () => {
    activeFilter = "all";

    if (search) {
      search.value = "";
    }

    filters.forEach(filter => {
      const selected = filter.dataset.filter === "all";

      filter.classList.toggle("is-active", selected);
      filter.setAttribute("aria-pressed", String(selected));
    });

    applyFilters();
  });

  // Scroll progress indicator
  const updateProgress = () => {
    if (!progress) return;

    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;

    const percent =
      maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;

    progress.style.width =
      `${Math.min(100, Math.max(0, percent))}%`;
  };

  window.addEventListener("scroll", updateProgress, {
    passive: true
  });

  updateProgress();

  // Reveal animations
  const revealItems =
    document.querySelectorAll(".kb-reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("kb-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12
      }
    );

    revealItems.forEach(item => {
      observer.observe(item);
    });
  } else {
    revealItems.forEach(item => {
      item.classList.add("kb-visible");
    });
  }

  // Google Analytics CTA tracking
  document.querySelectorAll("[data-cta]").forEach(element => {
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

  // Initialize filters
  applyFilters();

})();
