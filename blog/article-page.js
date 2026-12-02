
(() => {
  "use strict";

  const body = document.body;

  if (!body.classList.contains("ka-article-page")) return;


  // =====================================================
  // READING PROGRESS INDICATOR
  // =====================================================

  const progress = document.createElement("div");

  progress.className = "ka-reading-progress";
  progress.setAttribute("aria-hidden", "true");

  body.prepend(progress);

  const updateProgress = () => {
    const total =
      document.documentElement.scrollHeight - window.innerHeight;

    const percent =
      total > 0 ? (window.scrollY / total) * 100 : 0;

    progress.style.width =
      `${Math.min(100, Math.max(0, percent))}%`;
  };

  window.addEventListener("scroll", updateProgress, {
    passive: true
  });

  window.addEventListener("resize", updateProgress);

  updateProgress();


  // =====================================================
  // AUTOMATIC ARTICLE TABLE OF CONTENTS
  // =====================================================

  // Find the actual article content.
  // Ignore any article-content elements inside the introduction.

  const articleContent = [
    ...document.querySelectorAll(
      ".article-page .article-content"
    )
  ].find(section => !section.closest(".article-intro"));

  if (articleContent) {

    const headings = [
      ...articleContent.querySelectorAll("h2, h3")
    ];

    const topHeadings = headings.filter(
      heading => heading.tagName === "H2"
    );

    if (topHeadings.length >= 3) {

      // Create article layout

      const layout = document.createElement("div");

      layout.className = "article-layout";


      // Create TOC container

      const toc = document.createElement("aside");

      toc.className = "article-toc";

      toc.setAttribute(
        "aria-label",
        "Table of contents"
      );


      // TOC heading

      const title = document.createElement("h2");

      title.textContent = "In this article";

      toc.appendChild(title);


      // Create TOC list

      const list = document.createElement("ol");

      headings.forEach((heading, index) => {

        if (!heading.id) {
          heading.id = `article-section-${index + 1}`;
        }

        const item = document.createElement("li");

        if (heading.tagName === "H3") {
          item.className = "toc-sub";
        }

        const link = document.createElement("a");

        link.href = `#${heading.id}`;

        link.textContent =
          heading.textContent.trim();

        item.appendChild(link);

        list.appendChild(item);

      });

      toc.appendChild(list);


      // Insert TOC and article layout

      const contentParent = articleContent.parentNode;

      contentParent.insertBefore(
        layout,
        articleContent
      );

      layout.appendChild(articleContent);

      layout.appendChild(toc);


      // =================================================
      // HIGHLIGHT CURRENT ARTICLE SECTION
      // =================================================

      const tocLinks = [
        ...toc.querySelectorAll("a")
      ];

      if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
          entries => {

            entries.forEach(entry => {

              if (!entry.isIntersecting) return;

              tocLinks.forEach(link => {

                link.classList.toggle(
                  "is-active",
                  link.getAttribute("href") ===
                    `#${entry.target.id}`
                );

              });

            });

          },
          {
            rootMargin: "-18% 0px -70% 0px"
          }
        );

        headings.forEach(heading => {
          observer.observe(heading);
        });

      }

    }

  }


  // =====================================================
  // SHARED DIGITAL DEALER NAVIGATION
  // =====================================================

  const navLinks = document.querySelector(
    ".ka-article-page .dd-nav-links"
  );

  const mobileToggle = document.querySelector(
    ".ka-article-page .dd-menu-toggle"
  );

  const dropdown = document.querySelector(
    ".ka-article-page .dd-dropdown"
  );

  const dropdownToggle = document.querySelector(
    ".ka-article-page .dd-dropdown-toggle"
  );


  // Close mobile navigation

  function closeMobileMenu() {

    if (!navLinks || !mobileToggle) return;

    navLinks.classList.remove("is-open");

    mobileToggle.setAttribute(
      "aria-expanded",
      "false"
    );

    mobileToggle.setAttribute(
      "aria-label",
      "Open navigation"
    );

  }


  // Mobile hamburger menu

  if (navLinks && mobileToggle) {

    mobileToggle.addEventListener("click", () => {

      const isOpen =
        navLinks.classList.toggle("is-open");

      mobileToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

      mobileToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );

    });


    // Close menu after selecting a navigation link

    navLinks.querySelectorAll("a").forEach(link => {

      link.addEventListener(
        "click",
        closeMobileMenu
      );

    });


    // Close menu when clicking outside

    document.addEventListener("click", event => {

      if (
        !navLinks.contains(event.target) &&
        !mobileToggle.contains(event.target)
      ) {
        closeMobileMenu();
      }

    });


    // Close menu with Escape

    document.addEventListener("keydown", event => {

      if (event.key === "Escape") {

        closeMobileMenu();

        if (dropdown) {

          dropdown.classList.remove("open");

          dropdownToggle?.setAttribute(
            "aria-expanded",
            "false"
          );

        }

      }

    });


    // Close menu when returning to desktop width

    window.addEventListener("resize", () => {

      if (window.innerWidth > 760) {
        closeMobileMenu();
      }

    });

  }


  // =====================================================
  // PROJECTS DROPDOWN
  // =====================================================

  if (dropdown && dropdownToggle) {

    dropdownToggle.addEventListener("click", event => {

      event.stopPropagation();

      const isOpen =
        dropdown.classList.toggle("open");

      dropdownToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

    });


    // Close dropdown when clicking outside

    document.addEventListener("click", event => {

      if (!dropdown.contains(event.target)) {

        dropdown.classList.remove("open");

        dropdownToggle.setAttribute(
          "aria-expanded",
          "false"
        );

      }

    });

  }

})();
