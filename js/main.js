(function () {
  "use strict";

  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const toastEl = document.getElementById("toast");

  // Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Theme Toggle (persisted)
  const savedTheme = localStorage.getItem("kk-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("kk-theme", next);
    });
  }

  // Mobile Menu
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Active nav highlighting
  const sections = document.querySelectorAll("section[id]");
  const navItems = document.querySelectorAll(".nav-link");
  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navItems.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((s) => navObserver.observe(s));
  }

  // Scroll Reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => revealObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Project Filters
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      projectCards.forEach((card) => {
        const cats = (card.dataset.category || "").split(/\s+/);
        const show = filter === "all" || cats.includes(filter);
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  // Project Details Modal Data
  const PROJECT_DETAILS = {
    "resume-analyzer": {
      cat: "AI · Full-Stack",
      title: "AI Resume Analyzer",
      summary:
        "A full-stack web application that parses uploaded PDF resumes using PyPDF2 and generates structured ATS-style feedback and analysis via the Gemini API, built for fast evaluation and clean presentation.",
      highlights: [
        "FastAPI backend handling PDF extraction, prompt orchestration, and structured response formatting.",
        "Tailwind CSS frontend providing clear feedback breakdowns across skills and resume quality.",
        "Deployed across Render (backend API) and Vercel (frontend interface).",
      ],
      stack: ["FastAPI", "Python", "Gemini API", "PyPDF2", "Tailwind CSS", "Render", "Vercel"],
      link: "https://github.com/kavinraj3032007-debug",
      linkLabel: "View GitHub Profile ↗",
    },
    roadiq: {
      cat: "Computer Vision · SENSORA 2.0",
      title: "RoadIQ (SENSORA RoadIQ)",
      summary:
        "An AI-powered road condition intelligence platform developed for SENSORA 2.0 at VIT Vellore (graVITas'26), combining YOLO object detection and OpenCV image processing with a scalable backend.",
      highlights: [
        "Integrated YOLO and OpenCV computer-vision pipelines to process road surface imagery.",
        "Engineered FastAPI REST endpoints and MongoDB persistence for detection records.",
        "Built collaboratively in a team hackathon environment.",
      ],
      stack: ["YOLO", "OpenCV", "FastAPI", "MongoDB", "Python"],
      link: "https://github.com/kavinraj3032007-debug",
      linkLabel: "View GitHub Profile ↗",
    },
    civicpulse: {
      cat: "Smart City · HACKSPORA 2.0",
      title: "CivicPulse (Citizen Complaint Portal)",
      summary:
        "A smart-city citizen complaint portal prototype developed during HACKSPORA 2.0 at Karpagam Academy of Higher Education, designed to streamline civic issue reporting with AI-assisted workflows.",
      highlights: [
        "FastAPI backend services wired to Supabase for storing and managing complaint data.",
        "AI-assisted layer supporting smarter triage and handling of submitted citizen reports.",
        "Presented as part of a Smart City hackathon concept.",
      ],
      stack: ["FastAPI", "Python", "Supabase", "AI Services"],
      link: "https://github.com/kavinraj3032007-debug",
      linkLabel: "View GitHub Profile ↗",
    },
    "plant-cnn": {
      cat: "Deep Learning · College Mini-Project",
      title: "Plant Disease Classification",
      summary:
        "A Convolutional Neural Network (CNN) image classification project trained on the PlantVillage dataset to detect plant leaf diseases and served through an interactive Streamlit interface.",
      highlights: [
        "Built and trained using TensorFlow/Keras with preprocessing and model evaluation workflows.",
        "Streamlit web app enabling quick leaf-image upload and instant class predictions.",
        "Developed as an applied Deep Learning mini-project at Kathir College of Engineering.",
      ],
      stack: ["CNN", "TensorFlow", "Keras", "Streamlit", "PlantVillage Dataset"],
      link: "https://github.com/kavinraj3032007-debug",
      linkLabel: "View GitHub Profile ↗",
    },
    lanconnect: {
      cat: "Full-Stack · Local Networking",
      title: "LANConnect",
      summary:
        "A local-network social communication application built with Python, Streamlit, and SQLite so multiple laptops on the same Wi-Fi or mobile hotspot can connect, share posts, and collaborate without external cloud servers.",
      highlights: [
        "User authentication, post feeds, likes, comments, online presence tracking, notifications, and admin stats.",
        "Tested across multiple laptops over a mobile hotspot using LAN IP addressing.",
        "Published on GitHub with clean setup documentation.",
      ],
      stack: ["Python", "Streamlit", "SQLite", "LAN Networking"],
      link: "https://github.com/kavinraj3032007-debug/LANConnect",
      linkLabel: "Open Repository ↗",
    },
    "weather-agent": {
      cat: "Automation · Python Agent",
      title: "Daily Weather & News Briefing Agent",
      summary:
        "An automated Python briefing script configured for Coimbatore, Tamil Nadu that fetches Open-Meteo forecasts alongside international and Indian news headlines, then dispatches clean HTML email digests on a schedule.",
      highlights: [
        "Fetches hourly weather forecasts from Open-Meteo and top curated news updates.",
        "Delivers table-formatted email reports using Gmail SMTP with local .env configuration.",
        "Automated using GitHub Actions scheduled YAML workflows.",
      ],
      stack: ["Python", "Open-Meteo API", "News/RSS Feeds", "Gmail SMTP", "GitHub Actions"],
      link: "https://github.com/kavinraj3032007-debug",
      linkLabel: "View GitHub Profile ↗",
    },
  };

  const modal = document.getElementById("project-modal");
  const modalCat = document.getElementById("modal-cat");
  const modalTitle = document.getElementById("modal-title");
  const modalSummary = document.getElementById("modal-summary");
  const modalHighlights = document.getElementById("modal-highlights");
  const modalStack = document.getElementById("modal-stack");
  const modalLink = document.getElementById("modal-link");
  const modalClose = document.getElementById("modal-close");
  const modalDismiss = document.getElementById("modal-dismiss");

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function openModal(key) {
    const data = PROJECT_DETAILS[key];
    if (!data || !modal) return;
    modalCat.textContent = data.cat;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalHighlights.innerHTML = data.highlights.map((h) => `<li>${h}</li>`).join("");
    modalStack.innerHTML = data.stack.map((s) => `<span>${s}</span>`).join("");
    modalLink.href = data.link;
    modalLink.textContent = data.linkLabel;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  document.querySelectorAll(".open-modal").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.project));
  });
  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalDismiss) modalDismiss.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) closeModal();
  });

  // Toast helper
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  // Copy buttons
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy || "";
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = value;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
        showToast(`Copied: ${value}`);
      }
    });
  });

  // Contact form -> pre-filled mailto
  const form = document.getElementById("contact-form");
  const formHint = document.getElementById("form-hint");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const subject = form.subject.value.trim();
      const message = form.message.value.trim();

      if (!name || !email || !subject || !message) {
        if (formHint) formHint.textContent = "Please fill in all fields before sending.";
        return;
      }

      const body = `Hi Kavinraj,\n\n${message}\n\n— ${name} (${email})`;
      const mailto =
        `mailto:kavinraj3032007@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      if (formHint) formHint.textContent = "Draft opened in your email client. You can also copy kavinraj3032007@gmail.com directly.";
      showToast("Opening email draft…");
    });
  }
})();
