(() => {
  "use strict";

  /* ---------- Sticky header state ---------- */
  const nav = document.getElementById("nav");
  const updateNav = () => nav.classList.toggle("is-scrolled", window.scrollY > 24);
  updateNav();
  window.addEventListener("scroll", updateNav, { passive: true });

  /* ---------- Mobile menu ---------- */
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("mobileMenu");

  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("menu-open", open);
  };

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    setMenu(open);
    if (open) {
      window.setTimeout(() => {
        const firstLink = menu.querySelector("a[href]");
        if (firstLink) firstLink.focus();
      }, 80);
    }
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  window.addEventListener("keydown", (event) => {
    if (toggle.getAttribute("aria-expanded") !== "true") return;

    if (event.key === "Escape") {
      setMenu(false);
      toggle.focus();
      return;
    }

    if (event.key !== "Tab") return;

    const focusables = [toggle, ...menu.querySelectorAll("a[href]")];
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;

    if (event.shiftKey) {
      if (active === first || !focusables.includes(active)) {
        event.preventDefault();
        last.focus();
      }
    } else if (active === last) {
      event.preventDefault();
      first.focus();
    }
  });

  const desktopQuery = window.matchMedia("(min-width: 981px)");
  const handleDesktop = (event) => {
    if (event.matches) setMenu(false);
  };
  if (typeof desktopQuery.addEventListener === "function") {
    desktopQuery.addEventListener("change", handleDesktop);
  } else if (typeof desktopQuery.addListener === "function") {
    desktopQuery.addListener(handleDesktop);
  }

  /* ---------- Scroll reveal ---------- */
  const revealItems = document.querySelectorAll("[data-reveal]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -7% 0px" }
    );
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  /* ---------- Gallery lightbox ---------- */
  const dialog = document.getElementById("lightbox");
  const triggers = Array.from(document.querySelectorAll("[data-lightbox]"));

  if (dialog && triggers.length && typeof dialog.showModal === "function") {
    const image = document.getElementById("lightboxImg");
    const caption = document.getElementById("lightboxCaption");
    const counter = document.getElementById("lightboxCount");
    const closeBtn = document.getElementById("lightboxClose");
    const prevBtn = document.getElementById("lightboxPrev");
    const nextBtn = document.getElementById("lightboxNext");

    const items = triggers.map((button) => {
      const thumb = button.querySelector("img");
      return {
        src: thumb.currentSrc || thumb.src,
        alt: button.dataset.alt || thumb.alt || "",
        caption: button.dataset.caption || ""
      };
    });

    let index = 0;

    const render = () => {
      const item = items[index];
      image.src = item.src;
      image.alt = item.alt;
      caption.textContent = item.caption;
      counter.textContent = `${index + 1} / ${items.length}`;
    };

    const step = (direction) => {
      index = (index + direction + items.length) % items.length;
      render();
    };

    triggers.forEach((button, buttonIndex) => {
      button.addEventListener("click", () => {
        index = buttonIndex;
        render();
        dialog.showModal();
        document.body.classList.add("modal-open");
      });
    });

    closeBtn.addEventListener("click", () => dialog.close());
    prevBtn.addEventListener("click", () => step(-1));
    nextBtn.addEventListener("click", () => step(1));

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") step(-1);
      if (event.key === "ArrowRight") step(1);
    });

    dialog.addEventListener("close", () => {
      document.body.classList.remove("modal-open");
    });
  }

  /* ---------- Footer year ---------- */
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
