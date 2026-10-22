// Wait for DOM and external libraries to load
document.addEventListener("DOMContentLoaded", () => {
  // ==========================================================================
  // Mobile Navigation Toggle
  // ==========================================================================
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("nav");

  if (navToggle && nav) {
    navToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      nav.classList.toggle("active");

      navToggle.innerHTML = nav.classList.contains("active")
        ? '<i class="fa fa-times"></i>'
        : '<i class="fa fa-bars"></i>';
    });

    // Close mobile nav when clicking any nav link
    const navLinks = nav.querySelectorAll("a");
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (nav.classList.contains("active")) {
          nav.classList.remove("active");
          navToggle.innerHTML = '<i class="fa fa-bars"></i>';
        }
      });
    });

    // Close mobile nav when clicking outside
    document.addEventListener("click", (e) => {
      if (nav.classList.contains("active") && !nav.contains(e.target)) {
        nav.classList.remove("active");
        navToggle.innerHTML = '<i class="fa fa-bars"></i>';
      }
    });
  }

  // ==========================================================================
  // Tech Dock Interaction (tap-to-inspect support on touch devices)
  // ==========================================================================
  const techDock = document.querySelector(".tech-dock");
  const dockItems = document.querySelectorAll(".dock-item");

  if (techDock && dockItems.length > 0) {
    dockItems.forEach((item) => {
      item.addEventListener("click", () => {
        const isAlreadyActive = item.classList.contains("active");
        dockItems.forEach((el) => el.classList.remove("active"));
        if (!isAlreadyActive) {
          item.classList.add("active");
        }
      });
    });

    document.addEventListener("click", (e) => {
      if (!techDock.contains(e.target)) {
        dockItems.forEach((el) => el.classList.remove("active"));
      }
    });
  }

  // ==========================================================================
  // FAQ Accordion Toggle (with ScrollTrigger layout refresh)
  // ==========================================================================
  const faqItems = document.querySelectorAll(".faq-item");
  if (faqItems.length > 0) {
    faqItems.forEach((item) => {
      const questionBtn = item.querySelector(".faq-question");
      if (!questionBtn) return;

      questionBtn.addEventListener("click", () => {
        const isOpen = item.classList.contains("open");

        // Close other accordion items
        faqItems.forEach((other) => {
          if (other !== item) {
            other.classList.remove("open");
            const otherBtn = other.querySelector(".faq-question");
            if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
          }
        });

        // Toggle clicked item
        if (isOpen) {
          item.classList.remove("open");
          questionBtn.setAttribute("aria-expanded", "false");
        } else {
          item.classList.add("open");
          questionBtn.setAttribute("aria-expanded", "true");
        }

        // Recalculate ScrollTrigger positions after accordion animation
        setTimeout(() => {
          if (typeof ScrollTrigger !== "undefined") {
            ScrollTrigger.refresh();
          }
        }, 360);
      });
    });
  }

  // ==========================================================================
  // GSAP Animations & ScrollTrigger
  // ==========================================================================
  if (typeof gsap !== "undefined") {
    if (typeof ScrollTrigger !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
    }

    // 1. Hero Entrance Timeline (clears inline styles upon completion for hover states)
    const heroTL = gsap.timeline({ defaults: { ease: "power3.out" } });

    heroTL
      .from("header.header-nav", {
        y: -40,
        opacity: 0,
        duration: 0.8,
        clearProps: "all",
      })
      .from(
        ".hero-meta",
        {
          y: 20,
          opacity: 0,
          duration: 0.6,
          clearProps: "all",
        },
        "-=0.4"
      )
      .from(
        ".hero-concise-title",
        {
          y: 35,
          opacity: 0,
          duration: 0.8,
          clearProps: "all",
        },
        "-=0.4"
      )
      .from(
        ".hero-concise-desc",
        {
          y: 25,
          opacity: 0,
          duration: 0.7,
          clearProps: "all",
        },
        "-=0.5"
      )
      .from(
        ".hero-concise-actions a",
        {
          y: 20,
          opacity: 0,
          stagger: 0.15,
          duration: 0.6,
          ease: "back.out(1.6)",
          clearProps: "all",
        },
        "-=0.4"
      )
      .from(
        ".hero-avatar-card",
        {
          scale: 0.88,
          rotation: 10,
          opacity: 0,
          duration: 1,
          ease: "back.out(1.4)",
          clearProps: "scale,opacity",
        },
        "-=0.7"
      );

    // 2. Hero Rotating Dynamic Text (Fluid responsive GSAP transitions)
    const rotatingWords = [
      "enhance usability.",
      "maximize conversions.",
      "engage users.",
      "scale seamlessly.",
      "just work.",
    ];

    let wordIndex = 0;
    const rotatingTextEl = document.getElementById("rotatingText");

    if (rotatingTextEl) {
      setInterval(() => {
        gsap.to(rotatingTextEl, {
          yPercent: -100,
          opacity: 0,
          duration: 0.35,
          ease: "power2.in",
          onComplete: () => {
            wordIndex = (wordIndex + 1) % rotatingWords.length;
            rotatingTextEl.textContent = rotatingWords[wordIndex];
            gsap.fromTo(
              rotatingTextEl,
              { yPercent: 100, opacity: 0 },
              { yPercent: 0, opacity: 1, duration: 0.45, ease: "power2.out" }
            );
          },
        });
      }, 3200);
    }

    // 3. Section Titles & Tags Reveal
    const sectionHeaders = document.querySelectorAll(
      ".section-title, .skills-header"
    );
    sectionHeaders.forEach((header) => {
      gsap.from(header.children, {
        scrollTrigger: {
          trigger: header,
          start: "top 85%",
          toggleActions: "play none none none",
        },
        y: 30,
        opacity: 0,
        stagger: 0.14,
        duration: 0.8,
        ease: "power3.out",
        clearProps: "all",
      });
    });

    // 4. Featured Project Cards Rich Scroll Entrance & Micro-Interactions
    const projectCards = document.querySelectorAll(".project-card");
    projectCards.forEach((card, index) => {
      const meta = card.querySelector(".project-meta");
      const title = card.querySelector(".project-title");
      const lead = card.querySelector(".project-lead");
      const desc = card.querySelector(".project-description");
      const tags = card.querySelectorAll(".project-tags .tech-pill");
      const buttons = card.querySelectorAll(".project-btn a");
      const mockup = card.querySelector(".browser-mockup");
      const mockupImg = card.querySelector(".browser-body img");

      // First project triggers immediately as it enters the viewport (top 92%); others at top 85%
      const startTrigger = index === 0 ? "top 92%" : "top 85%";

      // Coordinated rich entrance timeline per project card
      const cardTl = gsap.timeline({
        scrollTrigger: {
          trigger: card,
          start: startTrigger,
          toggleActions: "play none none reverse",
        },
        defaults: { ease: "power3.out" },
      });

      // Browser Mockup: rich upward elevation glide (y: 65px, scale: 0.92 -> 1, opacity: 0 -> 1)
      if (mockup) {
        cardTl.from(
          mockup,
          {
            y: 65,
            scale: 0.92,
            opacity: 0,
            duration: 0.9,
            clearProps: "transform,opacity",
          },
          0
        );
      }

      // Project Content: cascading typography reveal
      const textElements = [meta, title, lead, desc].filter(Boolean);
      if (textElements.length > 0) {
        cardTl.from(
          textElements,
          {
            y: 35,
            opacity: 0,
            duration: 0.7,
            stagger: 0.08,
            clearProps: "all",
          },
          0.08
        );
      }

      // Tech Pills: spring pop-in cascade
      if (tags.length > 0) {
        cardTl.from(
          tags,
          {
            scale: 0.8,
            y: 16,
            opacity: 0,
            duration: 0.5,
            stagger: 0.04,
            ease: "back.out(1.8)",
            clearProps: "all",
          },
          "-=0.4"
        );
      }

      // Action Buttons: smooth elevation into position
      if (buttons.length > 0) {
        cardTl.from(
          buttons,
          {
            y: 18,
            scale: 0.95,
            opacity: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "all",
          },
          "-=0.3"
        );
      }

      // Continuous smooth image parallax inside browser window on scroll
      if (mockupImg) {
        gsap.fromTo(
          mockupImg,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          }
        );
      }

      // Desktop Interactive 3D Subtle Tilt on Mockup
      if (mockup && window.matchMedia("(hover: hover) and (min-width: 1024px)").matches) {
        const xTo = gsap.quickTo(mockup, "rotateY", { duration: 0.45, ease: "power2.out" });
        const yTo = gsap.quickTo(mockup, "rotateX", { duration: 0.45, ease: "power2.out" });

        mockup.addEventListener("mousemove", (e) => {
          const rect = mockup.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          xTo(x * 7);
          yTo(-y * 7);
        });

        mockup.addEventListener("mouseleave", () => {
          gsap.to(mockup, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.65,
            ease: "power2.out",
          });
        });
      }
    });

    // 5. About Section: "SOFTWARE" from Right to Center & "ENGINEER" from Left to Center on Scroll
    const aboutBanner = document.querySelector(".about-hero-banner");
    if (aboutBanner) {
      const wordSoftware = aboutBanner.querySelector(".word-software");
      const wordEngineer = aboutBanner.querySelector(".word-engineer");
      const cutoutImg = aboutBanner.querySelector(".about-portrait-cutout");

      // "SOFTWARE" moves from RIGHT to the CENTER on scroll
      if (wordSoftware) {
        gsap.fromTo(
          wordSoftware,
          { x: "45vw", opacity: 0.5 },
          {
            x: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: aboutBanner,
              start: "top 95%",
              end: "center 50%",
              scrub: 1.2,
            },
          }
        );
      }

      // "ENGINEER" moves from LEFT to the CENTER on scroll
      if (wordEngineer) {
        gsap.fromTo(
          wordEngineer,
          { x: "-45vw", opacity: 0.5 },
          {
            x: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: aboutBanner,
              start: "top 95%",
              end: "center 50%",
              scrub: 1.2,
            },
          }
        );
      }

      // Portrait Cutout subtle scale & rise into position
      if (cutoutImg) {
        gsap.fromTo(
          cutoutImg,
          { scale: 0.92, y: 30, opacity: 0.8 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: aboutBanner,
              start: "top 90%",
              end: "center 50%",
              scrub: 1,
            },
          }
        );
      }
    }

    // 6. About Narrative & Highlights Grid
    const aboutGrid = document.querySelector(".about-details-grid");
    if (aboutGrid) {
      const storyCard = aboutGrid.querySelector(".about-story-card");
      const highlightItems = aboutGrid.querySelectorAll(".highlight-item");

      if (storyCard) {
        gsap.from(storyCard, {
          scrollTrigger: {
            trigger: aboutGrid,
            start: "top 82%",
            toggleActions: "play none none none",
          },
          y: 35,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          clearProps: "all",
        });
      }

      if (highlightItems.length > 0) {
        gsap.from(highlightItems, {
          scrollTrigger: {
            trigger: aboutGrid,
            start: "top 82%",
            toggleActions: "play none none none",
          },
          x: 30,
          opacity: 0,
          stagger: 0.16,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "all",
        });
      }
    }

    // 7. Tech Dock Icons Stagger Entrance
    const techDockWrapper = document.querySelector(".dock-wrapper");
    if (techDockWrapper) {
      const dockIcons = techDockWrapper.querySelectorAll(".dock-item");
      gsap.from(dockIcons, {
        scrollTrigger: {
          trigger: techDockWrapper,
          start: "top 85%",
          toggleActions: "play none none none",
        },
        y: 30,
        scale: 0.5,
        opacity: 0,
        stagger: 0.05,
        duration: 0.65,
        ease: "back.out(2)",
        clearProps: "all",
      });
    }

    // 8. Testimonials Cards Stagger
    const testimonialCards = document.querySelectorAll(
      ".testimonial-card .card"
    );
    if (testimonialCards.length > 0) {
      gsap.from(testimonialCards, {
        scrollTrigger: {
          trigger: ".testimonial-cards",
          start: "top 82%",
          toggleActions: "play none none none",
        },
        y: 35,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
        clearProps: "all",
      });
    }

    // 9. FAQ Items Stagger
    const faqList = document.querySelectorAll(".faq-item");
    if (faqList.length > 0) {
      gsap.from(faqList, {
        scrollTrigger: {
          trigger: ".faq-container",
          start: "top 85%",
          toggleActions: "play none none none",
        },
        y: 28,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: "power2.out",
        clearProps: "all",
      });
    }

    // 10. Contact Section Reveal
    const contactContainer = document.querySelector(".contact-container");
    if (contactContainer) {
      const socials = contactContainer.querySelector(".socials");
      const message = contactContainer.querySelector(".message");

      if (socials) {
        gsap.from(socials, {
          scrollTrigger: {
            trigger: contactContainer,
            start: "top 82%",
            toggleActions: "play none none none",
          },
          x: -35,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          clearProps: "all",
        });
      }

      if (message) {
        gsap.from(message, {
          scrollTrigger: {
            trigger: contactContainer,
            start: "top 82%",
            toggleActions: "play none none none",
          },
          x: 35,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          clearProps: "all",
        });
      }
    }

    // 11. Subtle Interactive Mouse-Follow Parallax on Hero Profile Card (Desktop)
    const heroSection = document.getElementById("hero");
    const avatarCard = document.querySelector(".hero-avatar-card");
    if (
      heroSection &&
      avatarCard &&
      window.matchMedia("(min-width: 1024px)").matches
    ) {
      heroSection.addEventListener("mousemove", (e) => {
        const { clientX, clientY } = e;
        const rect = heroSection.getBoundingClientRect();
        const xPos = (clientX - (rect.left + rect.width / 2)) / 35;
        const yPos = (clientY - (rect.top + rect.height / 2)) / 35;

        gsap.to(avatarCard, {
          x: xPos,
          y: yPos,
          rotation: 3.5 + xPos * 0.1,
          duration: 0.6,
          ease: "power1.out",
        });
      });

      heroSection.addEventListener("mouseleave", () => {
        gsap.to(avatarCard, {
          x: 0,
          y: 0,
          rotation: 3.5,
          duration: 0.8,
          ease: "power2.out",
        });
      });
    }

    // 12. Refresh ScrollTrigger when all images and assets finish loading
    window.addEventListener("load", () => {
      ScrollTrigger.refresh();
    });
  }
});
