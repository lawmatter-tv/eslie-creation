/* =========================================================
   ESLIE CRÉATION — Interactions
   ========================================================= */
(function () {
  "use strict";

  const WHATSAPP_NUMBER = "2250140539398";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* -------------------------------------------------------
     Header : état au défilement
     ------------------------------------------------------- */
  const header = document.getElementById("header");
  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* -------------------------------------------------------
     Navigation mobile
     ------------------------------------------------------- */
  const navToggle = document.getElementById("navToggle");
  const nav = document.getElementById("nav");
  const navBackdrop = document.getElementById("navBackdrop");

  const setNav = (open) => {
    document.body.classList.toggle("nav-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    if (open) {
      const firstLink = nav.querySelector("a");
      if (firstLink) window.setTimeout(() => firstLink.focus({ preventScroll: true }), 280);
    }
  };

  navToggle.addEventListener("click", () => {
    setNav(!document.body.classList.contains("nav-open"));
  });

  navBackdrop.addEventListener("click", () => setNav(false));

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setNav(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && document.body.classList.contains("nav-open")) {
      setNav(false);
      navToggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900 && document.body.classList.contains("nav-open")) {
      setNav(false);
    }
  });

  /* -------------------------------------------------------
     Révélations au défilement
     ------------------------------------------------------- */
  const revealItems = Array.from(document.querySelectorAll("[data-reveal]"));

  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const siblings = Array.from(el.parentElement.querySelectorAll(":scope > [data-reveal]"));
          const index = Math.max(0, siblings.indexOf(el));
          el.style.transitionDelay = Math.min(index * 70, 280) + "ms";
          el.classList.add("is-visible");
          obs.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  /* -------------------------------------------------------
     Lightbox de la galerie
     ------------------------------------------------------- */
  const galleryButtons = Array.from(document.querySelectorAll("[data-lightbox]"));
  const lightbox = document.getElementById("lightbox");
  const lbImage = document.getElementById("lbImage");
  const lbCaption = document.getElementById("lbCaption");
  const lbClose = document.getElementById("lbClose");
  const lbPrev = document.getElementById("lbPrev");
  const lbNext = document.getElementById("lbNext");

  let currentIndex = 0;
  let lastFocused = null;

  const renderSlide = (index) => {
    const button = galleryButtons[index];
    const img = button.querySelector("img");
    lbImage.src = img.src;
    lbImage.alt = img.alt;
    lbCaption.textContent = button.dataset.caption || img.alt;

    // Précharge les visuels voisins
    [index - 1, index + 1].forEach((i) => {
      const next = galleryButtons[(i + galleryButtons.length) % galleryButtons.length];
      if (next) {
        const preload = new Image();
        preload.src = next.querySelector("img").src;
      }
    });
  };

  const openLightbox = (index) => {
    currentIndex = index;
    lastFocused = document.activeElement;
    renderSlide(currentIndex);
    lightbox.hidden = false;
    document.body.classList.add("lb-open");
    window.requestAnimationFrame(() => lightbox.classList.add("is-open"));
    lbClose.focus({ preventScroll: true });
  };

  const closeLightbox = () => {
    lightbox.classList.remove("is-open");
    document.body.classList.remove("lb-open");
    const finish = () => {
      lightbox.hidden = true;
      lbImage.src = "";
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus({ preventScroll: true });
      }
    };
    if (reduceMotion) finish();
    else window.setTimeout(finish, 380);
  };

  const step = (direction) => {
    currentIndex = (currentIndex + direction + galleryButtons.length) % galleryButtons.length;
    renderSlide(currentIndex);
  };

  galleryButtons.forEach((button, index) => {
    button.addEventListener("click", () => openLightbox(index));
  });

  lbClose.addEventListener("click", closeLightbox);
  lbPrev.addEventListener("click", () => step(-1));
  lbNext.addEventListener("click", () => step(1));

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;

    if (event.key === "Escape") {
      closeLightbox();
      return;
    }
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);

    if (event.key === "Tab") {
      const focusable = [lbClose, lbPrev, lbNext];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  /* -------------------------------------------------------
     Formulaire de devis → WhatsApp
     ------------------------------------------------------- */
  const form = document.getElementById("devisForm");
  const feedback = document.getElementById("formFeedback");
  const dateInput = document.getElementById("date");

  if (dateInput) {
    const today = new Date();
    const iso = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 10);
    dateInput.min = iso;
  }

  const setError = (name, message) => {
    const field = form.elements[name];
    if (!field) return;
    const wrapper = field.closest(".field");
    const output = form.querySelector('[data-error-for="' + name + '"]');
    wrapper.classList.toggle("has-error", Boolean(message));
    if (output) output.textContent = message || "";
    field.setAttribute("aria-invalid", message ? "true" : "false");
  };

  const validate = () => {
    let valid = true;
    const nom = form.elements.nom.value.trim();
    const occasion = form.elements.occasion.value;
    const message = form.elements.message.value.trim();

    if (nom.length < 2) {
      setError("nom", "Merci d'indiquer votre nom.");
      valid = false;
    } else {
      setError("nom", "");
    }

    if (!occasion) {
      setError("occasion", "Choisissez une occasion.");
      valid = false;
    } else {
      setError("occasion", "");
    }

    if (message.length < 10) {
      setError("message", "Décrivez votre projet en quelques mots (10 caractères minimum).");
      valid = false;
    } else {
      setError("message", "");
    }

    return valid;
  };

  ["nom", "occasion", "message"].forEach((name) => {
    const field = form.elements[name];
    if (!field) return;
    const clear = () => {
      if (field.closest(".field").classList.contains("has-error")) setError(name, "");
    };
    field.addEventListener("input", clear);
    field.addEventListener("change", clear);
  });

  let highlightTimer = null;

  document.querySelectorAll("[data-occasion]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();

      const value = link.dataset.occasion;
      const select = form.elements.occasion;

      if (select && value) {
        const option = Array.from(select.options).find(
          (opt) => opt.value === value || opt.textContent.trim() === value
        );
        if (option) select.value = option.value;
        setError("occasion", "");
      }

      const card = document.getElementById("devis");
      if (!card) return;

      card.classList.remove("is-highlighted");
      void card.offsetWidth;
      card.classList.add("is-highlighted");
      window.clearTimeout(highlightTimer);
      highlightTimer = window.setTimeout(() => card.classList.remove("is-highlighted"), 2600);

      card.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
      card.focus({ preventScroll: true });

      if (window.history && typeof window.history.replaceState === "function") {
        window.history.replaceState(null, "", "#devis");
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    feedback.classList.remove("is-error");
    feedback.textContent = "";

    if (!validate()) {
      const firstError = form.querySelector(".field.has-error input, .field.has-error select, .field.has-error textarea");
      if (firstError) firstError.focus();
      feedback.classList.add("is-error");
      feedback.textContent = "Merci de compléter les champs signalés.";
      return;
    }

    const nom = form.elements.nom.value.trim();
    const occasion = form.elements.occasion.value;
    const message = form.elements.message.value.trim();
    const dateValue = form.elements.date.value;

    let dateLabel = "";
    if (dateValue) {
      const parsed = new Date(dateValue + "T12:00:00");
      dateLabel = parsed.toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    }

    const lines = [
      "Bonjour Eslie Création,",
      "",
      "Je m'appelle " + nom + ".",
      "Je souhaite organiser : " + occasion + ".",
    ];
    if (dateLabel) lines.push("Date souhaitée : " + dateLabel + ".");
    lines.push("", "Mon projet :", message, "", "Merci de me recontacter pour en discuter.");

    const url =
      "https://wa.me/" +
      WHATSAPP_NUMBER +
      "?text=" +
      encodeURIComponent(lines.join("\n"));

    const popup = window.open(url, "_blank", "noopener");
    if (popup) {
      feedback.textContent = "WhatsApp s'ouvre dans un nouvel onglet, votre message est prêt à être envoyé.";
      form.reset();
      ["nom", "occasion", "message"].forEach((name) => {
        const output = form.querySelector('[data-error-for="' + name + '"]');
        if (output) output.textContent = "";
        const field = form.elements[name];
        if (field) field.removeAttribute("aria-invalid");
      });
      if (dateInput) dateInput.min = new Date().toISOString().slice(0, 10);
    } else {
      feedback.classList.add("is-error");
      feedback.innerHTML =
        'Votre navigateur a bloqué l\'ouverture. <a href="' +
        url +
        '" target="_blank" rel="noopener">Ouvrir WhatsApp manuellement</a>.';
    }
  });

  /* -------------------------------------------------------
     Année du pied de page
     ------------------------------------------------------- */
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
