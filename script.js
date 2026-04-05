document.addEventListener("DOMContentLoaded", () => {
  // ── 1. GSAP REGISTER ────────────────────────────────────
  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  } else {
    console.error("❌ GSAP is NOT loaded!");
    return;
  }

  // ── 2. PAGE LOADER ──────────────────────────────────────
  const loader = document.getElementById("page-loader");
  const loaderBar = document.getElementById("loader-bar");
  const heroEls = document.querySelectorAll(".logo-anim, .hero-slogan");

  function hideLoader() {
    if (loaderBar) loaderBar.style.width = "100%";
    setTimeout(() => {
      if (loader) {
        loader.style.opacity = "0";
        setTimeout(() => {
          loader.style.display = "none";
          heroEls.forEach((el) => el.classList.add("loaded"));
          initHeroGSAP();
        }, 800);
      }
    }, 400);
  }

  setTimeout(() => {
    if (loaderBar) loaderBar.style.width = "60%";
  }, 100);

  if (document.readyState === "complete") {
    hideLoader();
  } else {
    window.addEventListener("load", hideLoader);
    setTimeout(hideLoader, 3500); // Fallback
  }

  // ── 3. HERO GSAP ────────────────────────────────────────
  function initHeroGSAP() {
    const letters = document.querySelectorAll(".letters span");
    gsap.fromTo(
      letters,
      { opacity: 0, y: 60, rotateX: 90 },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 0.7,
        ease: "back.out(1.7)",
        stagger: 0.1,
        delay: 0.2,
      },
    );

    const dot = document.querySelector(".moving-dot");
    if (dot) {
      gsap.fromTo(
        dot,
        { opacity: 0, x: -400, scale: 0 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1.2,
          ease: "expo.out",
          delay: 0.85,
        },
      );
    }

    const words = document.querySelectorAll(".animated-word");
    gsap.fromTo(
      words,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.1,
        delay: 1.5,
      },
    );

    const floatingActions = document.querySelector(".floating-actions");
    if (floatingActions) {
      gsap.fromTo(
        floatingActions,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, ease: "power2.out", delay: 2 },
      );
    }
  }

  // ── 4. EXPERTISE TEXT ZOOM ANIMATION (OPTIMIZED) ────────────────────
  function initTextZoomAnimation() {
    let mm = gsap.matchMedia();

    mm.add("(min-width: 993px)", () => {
      const zoomSection = document.querySelector(".zoom-container");
      const massiveText = zoomSection?.querySelector(".zoom-massive-text");

      if (zoomSection && massiveText) {
        gsap.fromTo(
          massiveText,
          { scale: 20, opacity: 0 }, // قللنا السكيل شوية عشان يخفف الرندر
          {
            scale: 1,
            opacity: 1,
            ease: "none", // الأفضل للأداء مفيش Curve تقيل
            scrollTrigger: {
              trigger: zoomSection,
              start: "top top",
              end: "bottom top",
              scrub: 1, // خلينا استجابته أسرع شوية عشان ميقطعش
              pin: true,
              anticipatePin: 1,
            },
          },
        );
      }
    });

    mm.add("(max-width: 992px)", () => {
      const expertiseItems = document.querySelectorAll(".expertise-item");
      if (expertiseItems.length > 0) {
        gsap.fromTo(
          expertiseItems,
          { opacity: 0, y: 50, scale: 0.8 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: "back.out(1.5)",
            stagger: 0.15,
            scrollTrigger: {
              trigger: "#expertise-mobile",
              start: "top 80%",
              toggleActions: "play none none none",
            },
          },
        );
      }
    });
  }

  // ── 5. PROJECTS HEADER ENTRANCE ─────────────────────────
  function initProjectsEntrance() {
    const projHeader = document.querySelector(".projects-header-anim");
    if (!projHeader) return;

    const projTitle = projHeader.querySelector(".section-title");
    const projDesc = projHeader.querySelector(".section-subtitle");

    if (projTitle) {
      gsap.fromTo(
        projTitle,
        { opacity: 0, y: 30, letterSpacing: "8px" },
        {
          opacity: 1,
          y: 0,
          letterSpacing: "normal",
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: projHeader,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        },
      );
    }
    if (projDesc) {
      gsap.fromTo(
        projDesc,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          delay: 0.4,
          scrollTrigger: {
            trigger: projHeader,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        },
      );
    }
  }

  // ── 6. PROJECT CARDS STAGGER ────────────────────────────
  function initProjectCards() {
    document.querySelectorAll(".scope-project-card").forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          delay: 0.6 + (i % 2) * 0.15,
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        },
      );
    });
  }

  // ── 7. BENTO CARDS STAGGER ──────────────────────────────
  function initBentoCards() {
    const bentoCards = document.querySelectorAll(".bento-card");
    if (bentoCards.length > 0) {
      gsap.fromTo(
        bentoCards,
        { opacity: 0, y: 40, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          ease: "power2.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: "#bento-grid",
            start: "top 80%",
            toggleActions: "play none none none",
          },
        },
      );
    }
  }

  // ── 8. PROOF CARDS STAGGER (TRUST SECTION) ──────────────
  function initProofCards() {
    document.querySelectorAll(".proof-card").forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          delay: i * 0.12,
          scrollTrigger: {
            trigger: ".proof-grid",
            start: "top 85%",
            toggleActions: "play none none none",
          },
        },
      );
    });
  }

  // ── 8.5 TESTIMONIAL SLIDER (BOOK FLIP) ──────────────────
  function initTestimonialSlider() {
    const slides = document.querySelectorAll(".testi-slide");
    if (slides.length <= 1) return;

    let currentIndex = 0;
    setInterval(() => {
      slides[currentIndex].classList.remove("active");
      currentIndex = (currentIndex + 1) % slides.length;
      slides[currentIndex].classList.add("active");
    }, 5000);
  }

  // ── EXECUTION FLOW ──────────────────────────────────────
  initTextZoomAnimation();
  initProjectsEntrance();
  initProjectCards();
  initBentoCards();
  initProofCards();
  initTestimonialSlider();

  window.addEventListener("load", () => {
    if (typeof ScrollTrigger !== "undefined") ScrollTrigger.refresh();
  });

  // ── 9. SCROLL EFFECTS ───────────────────────────────────
  const header = document.querySelector(".header");
  const navLinks = document.querySelectorAll(".navbar a");
  const sections = document.querySelectorAll("section[id]");
  const indicator = document.querySelector(".scroll-indicator");
  const backToTop = document.getElementById("back-to-top");

  window.addEventListener(
    "scroll",
    () => {
      const scrollY = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;

      if (header) header.classList.toggle("scrolled", scrollY > 50);
      if (indicator)
        indicator.style.transform = `scaleX(${scrollY / maxScroll})`;
      if (backToTop) backToTop.classList.toggle("visible", scrollY > 400);

      let current = "";
      sections.forEach((sec) => {
        if (scrollY >= sec.offsetTop - 200) current = sec.getAttribute("id");
      });
      navLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${current}`,
        );
      });
    },
    { passive: true },
  );

  if (backToTop) {
    backToTop.addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: "smooth" }),
    );
  }

  // ── 10. MOBILE MENU ─────────────────────────────────────
  const hamburger = document.getElementById("hamburger");
  const navbar = document.getElementById("main-nav");
  const overlay = document.getElementById("nav-overlay");

  function closeMenu() {
    if (navbar) navbar.classList.remove("active");
    if (overlay) overlay.classList.remove("active");
    if (hamburger) hamburger.setAttribute("aria-expanded", "false");
  }

  if (hamburger && navbar && overlay) {
    hamburger.addEventListener("click", () => {
      const isOpen = navbar.classList.toggle("active");
      overlay.classList.toggle("active", isOpen);
      hamburger.setAttribute("aria-expanded", String(isOpen));
    });
    overlay.addEventListener("click", closeMenu);
    navbar
      .querySelectorAll("a")
      .forEach((a) => a.addEventListener("click", closeMenu));
  }

  // ── 11. SCROLL REVEAL ───────────────────────────────────
  const revealElements = document.querySelectorAll(".reveal-item");
  if (revealElements.length > 0) {
    const revealObs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("revealed");
        }),
      { threshold: 0.1 },
    );
    revealElements.forEach((el) => revealObs.observe(el));
  }

  // ── 12. DISCOVER BUTTON ─────────────────────────────────
  const discoverBtn = document.getElementById("scroll-discover");
  if (discoverBtn) {
    discoverBtn.addEventListener("click", () => {
      document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
    });
  }

  // ── 13. NUMBER COUNTER ──────────────────────────────────
  const numberElements = document.querySelectorAll(".giant-number, .stat-n");
  if (numberElements.length > 0) {
    const counterObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = +el.getAttribute("data-target");
        let current = 0;
        const inc = target / 50;
        const timer = setInterval(() => {
          current += inc;
          if (current >= target) {
            el.textContent = target;
            clearInterval(timer);
          } else {
            el.textContent = Math.ceil(current);
          }
        }, 30);
        counterObs.unobserve(el);
      });
    });
    numberElements.forEach((n) => counterObs.observe(n));
  }

  // ── 15. CONTACT FORM ────────────────────────────────────
  const FORMSPREE_ID = "YOUR_FORM_ID"; // ← Replace this with actual Formspree ID

  const form = document.getElementById("contact-form");
  const successMsg = document.getElementById("form-success");
  const errorMsg = document.getElementById("form-error-msg");
  const submitBtn = document.getElementById("submit-btn");

  const fieldName = document.getElementById("name");
  const fieldEmail = document.getElementById("email");
  const fieldMessage = document.getElementById("message");
  const errName = document.getElementById("err-name");
  const errEmail = document.getElementById("err-email");
  const errMessage = document.getElementById("err-message");

  const validateEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  function setError(field, errEl, show) {
    if (!field) return !show;
    field.classList.toggle("error", show);
    field.setAttribute("aria-invalid", String(show));
    if (errEl) errEl.classList.toggle("show", show);
    return !show;
  }

  function validateForm() {
    const n = setError(fieldName, errName, !fieldName?.value.trim());
    const e = setError(
      fieldEmail,
      errEmail,
      !validateEmail(fieldEmail?.value.trim()),
    );
    const m = setError(fieldMessage, errMessage, !fieldMessage?.value.trim());
    return n && e && m;
  }

  [fieldName, fieldEmail, fieldMessage].forEach((f) => {
    if (!f) return;
    f.addEventListener("input", () => {
      if (f === fieldEmail) {
        setError(fieldEmail, errEmail, !validateEmail(fieldEmail.value.trim()));
      } else {
        setError(f, document.getElementById(`err-${f.id}`), !f.value.trim());
      }
    });
  });

  function setLoading(loading) {
    if (!submitBtn) return;
    submitBtn.disabled = loading;
    const btnText = submitBtn.querySelector(".btn-text");
    const btnIcon = submitBtn.querySelector(".btn-icon");
    const btnLoader = submitBtn.querySelector(".btn-loader");
    if (btnText) btnText.style.display = loading ? "none" : "inline";
    if (btnIcon) btnIcon.style.display = loading ? "none" : "inline";
    if (btnLoader) btnLoader.style.display = loading ? "inline" : "none";
  }

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      successMsg.classList.remove("show");
      errorMsg.classList.remove("show");

      if (!validateForm()) return;

      if (FORMSPREE_ID === "YOUR_FORM_ID") {
        console.warn(
          "⚠️ Delta Systems: Formspree ID not set. Go to script.js and replace YOUR_FORM_ID.",
        );
        errorMsg.querySelector("p").textContent =
          "Form not configured yet. Please email us directly at contact@deltaeg.co";
        errorMsg.classList.add("show");
        return;
      }

      setLoading(true);
      const formData = new FormData();
      formData.append("name", fieldName.value.trim());
      formData.append("email", fieldEmail.value.trim());
      formData.append(
        "company",
        document.getElementById("company")?.value.trim() || "",
      );
      formData.append("message", fieldMessage.value.trim());
      formData.append("_replyto", fieldEmail.value.trim());
      formData.append(
        "_subject",
        `New inquiry from ${fieldName.value.trim()} — Delta Systems`,
      );

      try {
        const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" },
        });
        if (res.ok) {
          successMsg.classList.add("show");
          form.reset();
          successMsg.scrollIntoView({ behavior: "smooth", block: "center" });
        } else {
          errorMsg.classList.add("show");
        }
      } catch {
        errorMsg.classList.add("show");
      } finally {
        setLoading(false);
      }
    });
  }
});
