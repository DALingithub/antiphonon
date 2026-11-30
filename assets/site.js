(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") !== "true";
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      nav.classList.toggle("is-open", open);
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
        nav.classList.remove("is-open");
      });
    });
  }

  const traceButton = document.getElementById("trace-toggle");
  const patchboard = document.querySelector(".patchboard");
  if (traceButton && patchboard) {
    traceButton.addEventListener("click", () => {
      const active = traceButton.getAttribute("aria-pressed") !== "true";
      traceButton.setAttribute("aria-pressed", String(active));
      patchboard.classList.toggle("is-tracing", active);
      traceButton.innerHTML = active
        ? '<span class="trace-icon">◎</span> SIGNAL ACTIVE'
        : '<span class="trace-icon">◎</span> TRACE SIGNAL';
      if (active) {
        window.setTimeout(() => {
          patchboard.classList.remove("is-tracing");
          traceButton.setAttribute("aria-pressed", "false");
          traceButton.innerHTML = '<span class="trace-icon">◎</span> TRACE SIGNAL';
        }, 2700);
      }
    });
  }

  const lightbox = document.querySelector(".lightbox");
  const lightboxImage = lightbox?.querySelector("img");
  const closeButton = lightbox?.querySelector(".lightbox-close");

  document.querySelectorAll("[data-lightbox]").forEach(link => {
    link.addEventListener("click", event => {
      if (!lightbox || !lightboxImage) return;
      event.preventDefault();
      lightboxImage.src = link.href;
      lightboxImage.alt = link.querySelector("img")?.alt || "Antiphōnon installation image";
      lightbox.showModal();
    });
  });

  const closeLightbox = () => {
    if (lightbox?.open) lightbox.close();
    if (lightboxImage) lightboxImage.src = "";
  };

  closeButton?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", event => {
    if (event.target === lightbox) closeLightbox();
  });
  lightbox?.addEventListener("close", () => {
    if (lightboxImage) lightboxImage.src = "";
  });

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();