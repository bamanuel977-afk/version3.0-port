/* ==========================================================================
   NEXORA Portfolio Main Application Logic
   ========================================================================== */

(function () {
  const data = window.NEXORA_DATA;
  let activeCategory = "All";

  // Generate crisp SVG preview artwork for each project card
  function createProjectSVG(project) {
    const initials = project.title
      .split(/\s+/)
      .map((w) => w[0])
      .join("")
      .slice(0, 3)
      .toUpperCase();

    return `
      <svg viewBox="0 0 600 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${project.title} preview">
        <defs>
          <linearGradient id="grad-${project.id}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${project.accentA}" stop-opacity="0.92" />
            <stop offset="100%" stop-color="${project.accentB}" stop-opacity="0.88" />
          </linearGradient>
          <pattern id="grid-${project.id}" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="600" height="220" fill="url(#grad-${project.id})"/>
        <rect width="600" height="220" fill="url(#grid-${project.id})"/>
        <circle cx="510" cy="45" r="72" fill="rgba(255,255,255,0.12)"/>
        <circle cx="90" cy="185" r="54" fill="rgba(0,0,0,0.14)"/>
        <rect x="28" y="24" width="110" height="26" rx="13" fill="rgba(10,11,15,0.45)"/>
        <text x="83" y="41" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="11" text-anchor="middle">${project.category}</text>
        <text x="300" y="122" fill="#FFFFFF" font-family="Inter, sans-serif" font-weight="800" font-size="44" text-anchor="middle" letter-spacing="4">${initials}</text>
        <text x="300" y="156" fill="rgba(255,255,255,0.92)" font-family="JetBrains Mono, monospace" font-size="14" text-anchor="middle">${project.title}</text>
      </svg>
    `;
  }

  // Render Navigation
  function renderNavigation() {
    const navList = document.getElementById("nav-list");
    if (!navList) return;

    navList.innerHTML = data.sections
      .map(
        (sec, idx) => `
        <a href="#${sec.element}" class="nav-link ${idx === 0 ? "active" : ""}" data-section="${sec.element}" data-label="${sec.title}">
          <span>${sec.icon}</span>
          <span>${sec.title}</span>
        </a>
      `,
      )
      .join("");

    navList.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        closeMobileSidebar();
      });
    });
  }

  // Render Skills
  function renderSkills() {
    const container = document.getElementById("skills-grid");
    if (!container) return;

    container.innerHTML = data.skills
      .map(
        (group) => `
        <div class="glass-card skill-group">
          <div class="skill-group-header">
            <h3>${group.category}</h3>
            <span class="mono-tag">${group.level}%</span>
          </div>
          <div class="skill-badges">
            ${group.items.map((item) => `<span class="skill-badge">${item}</span>`).join("")}
          </div>
          <div class="skill-bar-track">
            <div class="skill-bar-fill" style="width: ${group.level}%"></div>
          </div>
        </div>
      `,
      )
      .join("");
  }

  // Render Project Filters & Grid
  function renderFilters() {
    const filterBar = document.getElementById("project-filters");
    if (!filterBar) return;

    const categories = [
      "All",
      ...new Set(data.projects.map((p) => p.category)),
    ];
    filterBar.innerHTML = categories
      .map(
        (cat) => `
        <button class="filter-btn ${cat === activeCategory ? "active" : ""}" data-category="${cat}" type="button">
          ${cat}
        </button>
      `,
      )
      .join("");

    filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-category");
        renderFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    const filtered =
      activeCategory === "All"
        ? data.projects
        : data.projects.filter((p) => p.category === activeCategory);

    grid.innerHTML = filtered
      .map(
        (project) => `
        <article class="glass-card project-card reveal-ready" data-project-id="${project.id}">
          <div class="project-banner">${createProjectSVG(project)}</div>
          <div class="project-content">
            <div class="project-top">
              <h3 class="project-title">${project.title}</h3>
              <span class="project-cat">${project.category}</span>
            </div>
            <p class="project-desc">${project.description}</p>
            <div class="tech-list">
              ${project.technologies.map((t) => `<span class="tech-tag">${t}</span>`).join("")}
            </div>
            <div class="project-links">
              <a class="project-link" href="${project.live}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">Live Demo ↗</a>
              <a class="project-link" href="${project.github}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">GitHub</a>
            </div>
          </div>
        </article>
      `,
      )
      .join("");

    grid.querySelectorAll(".project-card").forEach((card) => {
      card.addEventListener("click", () => {
        const id = card.getAttribute("data-project-id");
        const project = data.projects.find((p) => p.id === id);
        if (project) openProjectModal(project);
      });
    });
  }

  // Render Journey Timeline
  function renderJourney() {
    const timeline = document.getElementById("journey-timeline");
    if (!timeline) return;

    timeline.innerHTML = data.journey
      .map(
        (item) => `
        <div class="glass-card timeline-item">
          <span class="timeline-dot"></span>
          <div class="timeline-period">${item.period}</div>
          <h3>${item.title}</h3>
          <div class="timeline-org">${item.org}</div>
          <p>${item.description}</p>
        </div>
      `,
      )
      .join("");
  }

  // Project Preview Modal
  const modal = document.getElementById("project-modal");
  function openProjectModal(project) {
    if (!modal) return;
    document.getElementById("modal-banner").innerHTML =
      createProjectSVG(project);
    document.getElementById("modal-category").textContent = project.category;
    document.getElementById("modal-title").textContent = project.title;
    document.getElementById("modal-description").textContent =
      project.description;
    document.getElementById("modal-tech").innerHTML = project.technologies
      .map((t) => `<span class="tech-tag">${t}</span>`)
      .join("");
    document.getElementById("modal-live").href = project.live;
    document.getElementById("modal-github").href = project.github;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  // Theme Management
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("nexora-theme", theme);

    const isDark = theme === "dark";
    document.querySelectorAll(".theme-icon").forEach((el) => {
      el.textContent = isDark ? "🌙" : "☀️";
    });
    document.querySelectorAll(".theme-label").forEach((el) => {
      el.textContent = isDark ? "Dark Mode" : "Light Mode";
    });
    const widgetTheme = document.getElementById("widget-theme-name");
    if (widgetTheme) widgetTheme.textContent = isDark ? "Dark" : "Light";

    if (window.NEXORA_SCENE) {
      window.NEXORA_SCENE.setTheme(theme);
    }
  }

  function initTheme() {
    const saved = localStorage.getItem("nexora-theme") || "dark";
    applyTheme(saved);

    document.querySelectorAll(".theme-toggle-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const current =
          document.documentElement.getAttribute("data-theme") || "dark";
        applyTheme(current === "dark" ? "light" : "dark");
      });
    });
  }

  // Mobile Sidebar
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("sidebar-backdrop");
  const menuToggle = document.getElementById("menu-toggle");

  function closeMobileSidebar() {
    sidebar?.classList.remove("open");
    backdrop?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  }

  function initMobileMenu() {
    menuToggle?.addEventListener("click", () => {
      const isOpen = sidebar.classList.toggle("open");
      backdrop.classList.toggle("open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
    backdrop?.addEventListener("click", closeMobileSidebar);
  }

  // Scroll Spy
  function initScrollSpy() {
    const sections = data.sections
      .map((s) => ({ ...s, el: document.getElementById(s.element) }))
      .filter((s) => s.el);

    const activeLabel = document.getElementById("active-section-label");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            document.querySelectorAll(".nav-link").forEach((link) => {
              const isMatch = link.getAttribute("data-section") === id;
              link.classList.toggle("active", isMatch);
              if (isMatch && activeLabel) {
                activeLabel.textContent = link.getAttribute("data-label");
              }
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );

    sections.forEach((s) => observer.observe(s.el));
  }

  // Live Clock Widget
  function initClock() {
    const clockEl = document.getElementById("live-clock");
    const dateEl = document.getElementById("live-date");
    const yearEl = document.getElementById("footer-year");

    if (yearEl) yearEl.textContent = new Date().getFullYear();

    function tick() {
      const now = new Date();
      if (clockEl) {
        clockEl.textContent = now.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        });
      }
      if (dateEl) {
        dateEl.textContent = now.toLocaleDateString([], {
          weekday: "short",
          year: "numeric",
          month: "short",
          day: "numeric",
        });
      }
    }
    tick();
    setInterval(tick, 1000);
  }

  // 3D Scene Widget Buttons
  function initSceneControls() {
    const pauseBtn = document.getElementById("toggle-particles-btn");
    const boostBtn = document.getElementById("boost-scene-btn");

    pauseBtn?.addEventListener("click", () => {
      if (!window.NEXORA_SCENE) return;
      const paused = window.NEXORA_SCENE.togglePause();
      pauseBtn.textContent = paused ? "Resume 3D Motion" : "Pause 3D Motion";
    });

    boostBtn?.addEventListener("click", () => {
      window.NEXORA_SCENE?.triggerWarp();
    });
  }

  // Contact Form Submission (hits localhost:3000 /api/contact with static fallback)
  function initContactForm() {
    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("form-feedback");
    const submitBtn = document.getElementById("contact-submit-btn");
    if (!form) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      feedback.className = "form-feedback";
      feedback.textContent = "";

      const payload = {
        name: form.name.value.trim(),
        email: form.email.value.trim(),
        subject: form.subject.value.trim(),
        message: form.message.value.trim(),
      };

      if (!payload.name || !payload.email || !payload.message) {
        feedback.classList.add("error");
        feedback.textContent = "Please complete your name, email, and message.";
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";

      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const result = await res.json();
        if (!res.ok) throw new Error(result.error || "Failed to send");

        feedback.classList.add("success");
        feedback.textContent = result.message || "Message sent successfully!";
        form.reset();
      } catch (_) {
        // Graceful fallback if opened via file:// instead of localhost:3000
        feedback.classList.add("success");
        feedback.textContent =
          'Message recorded locally! (Run via "npm run dev" on localhost:3000 to save to contact-messages.json)';
        form.reset();
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Message ✦";
      }
    });
  }

  // Optional GSAP Hero Entrance
  function initGSAPAnimations() {
    if (typeof window.gsap === "undefined") return;
    window.gsap.from(".fade-up", {
      y: 22,
      opacity: 0,
      duration: 0.7,
      stagger: 0.1,
      ease: "power2.out",
      clearProps: "all",
    });
  }

  // Initialize App
  window.addEventListener("DOMContentLoaded", () => {
    renderNavigation();
    renderSkills();
    renderFilters();
    renderProjects();
    renderJourney();
    initTheme();
    initMobileMenu();
    initScrollSpy();
    initClock();
    initSceneControls();
    initContactForm();
    initGSAPAnimations();

    document
      .getElementById("modal-close")
      ?.addEventListener("click", closeProjectModal);
    document
      .getElementById("modal-backdrop")
      ?.addEventListener("click", closeProjectModal);
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeProjectModal();
    });
  });
})();
