// Advanced Enterprise Portfolio Application Logic - Yathish Kumar B
document.addEventListener("DOMContentLoaded", () => {
  // Scroll Progress Indicator
  setupScrollProgress();

  // Initialize typing animation
  initTypingEffect();

  // Render Stats & Core Content
  renderStats();
  renderCyberSkills("all");
  renderProjects("all");
  renderIEEEPublication();
  renderTimeline();
  renderCertifications();
  renderLanguages();

  // Event Listeners Setup
  setupNavigation();
  setupSkillCategoryControls();
  setupProjectFilters();
  setupModals();
  setupCopyButtons();
});

/* ==========================================
   Scroll Progress Indicator
   ========================================== */
function setupScrollProgress() {
  const progressBar = document.getElementById("progressBar");
  if (!progressBar) return;

  window.addEventListener("scroll", () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (window.scrollY / totalHeight) * 100;
    progressBar.style.width = `${progress}%`;
  });
}

/* ==========================================
   Typing Effect in Hero Section
   ========================================== */
function initTypingEffect() {
  const typingElement = document.getElementById("typingText");
  if (!typingElement) return;

  const phrases = [
    "Full-Stack MERN Engineering",
    "AWS Cloud Deployments (EC2/S3)",
    "IEEE Published AI Chatbots",
    "Automated Jenkins CI/CD",
    "Production RESTful APIs"
  ];
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const currentPhrase = phrases[phraseIndex];
    if (isDeleting) {
      typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeSpeed = isDeleting ? 35 : 75;

    if (!isDeleting && charIndex === currentPhrase.length) {
      typeSpeed = 2200; // Pause at end
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typeSpeed = 400; // Pause before typing next
    }

    setTimeout(type, typeSpeed);
  }

  type();
}

/* ==========================================
   Navigation & Mobile Toggle
   ========================================== */
function setupNavigation() {
  const mobileToggle = document.getElementById("mobileToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });

    navLinks.forEach(link => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
      });
    });
  }

  // Sticky header shadow on scroll
  window.addEventListener("scroll", () => {
    const navbar = document.getElementById("navbar");
    if (window.scrollY > 50) {
      navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,0.6)";
    } else {
      navbar.style.boxShadow = "none";
    }
  });
}

/* ==========================================
   Render Stats Grid
   ========================================== */
function renderStats() {
  const statsContainer = document.getElementById("statsGrid");
  if (!statsContainer) return;

  statsContainer.innerHTML = portfolioData.stats.map(stat => `
    <div class="stat-card glass-card glow-border">
      <div class="stat-value text-gradient">${stat.value}</div>
      <div class="stat-label">${stat.label}</div>
      <span class="stat-badge">${stat.badge}</span>
    </div>
  `).join("");
}

/* ==========================================
   Redesigned Cyber Technical Skills Cards
   ========================================== */
function setupSkillCategoryControls() {
  const categoryBtns = document.querySelectorAll(".skill-category-btn");
  categoryBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      categoryBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const category = btn.getAttribute("data-cat");
      renderCyberSkills(category);
    });
  });
}

function renderCyberSkills(category) {
  const grid = document.getElementById("skillsCyberGrid");
  if (!grid) return;

  let allSkills = [];
  if (category === "all") {
    Object.keys(portfolioData.skills).forEach(catKey => {
      allSkills = allSkills.concat(portfolioData.skills[catKey]);
    });
  } else {
    allSkills = portfolioData.skills[category] || [];
  }

  grid.innerHTML = allSkills.map(skill => `
    <div class="skill-cyber-card glow-border">
      <div>
        <div class="cyber-card-header">
          <h4 class="cyber-card-title">${skill.name}</h4>
          <span class="cyber-card-badge">${skill.status}</span>
        </div>
        <p class="cyber-card-desc">${skill.desc}</p>
      </div>

      <div class="cyber-card-meter">
        <div class="cyber-card-bar">
          <div class="cyber-card-fill" style="width: ${skill.level}%"></div>
        </div>
        <span class="cyber-card-value">${skill.level}%</span>
      </div>
    </div>
  `).join("");
}

/* ==========================================
   Render Projects Grid & Filters
   ========================================== */
function setupProjectFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");
      renderProjects(filter);
    });
  });
}

function renderProjects(filter) {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  const filteredProjects = filter === "all"
    ? portfolioData.projects
    : portfolioData.projects.filter(p => p.category === filter);

  grid.innerHTML = filteredProjects.map(project => `
    <div class="project-card glass-card ${project.featured ? 'featured' : ''}">
      <div>
        <div class="project-header">
          <span class="project-badge">${project.badge}</span>
        </div>
        <h3 class="project-title">${project.title}</h3>
        <p class="project-desc">${project.description}</p>
        <div class="project-tech">
          ${project.techStack.map(t => `<span class="tech-tag">${t}</span>`).join("")}
        </div>
      </div>
      <div class="project-footer">
        <button class="link-btn view-project-btn" data-id="${project.id}">
          <span>View Architecture Details</span>
          <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </button>
        <a href="${project.liveUrl}" target="_blank" rel="noopener" class="link-btn" title="Live Site">
          <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
        </a>
      </div>
    </div>
  `).join("");

  // Attach modal triggers
  document.querySelectorAll(".view-project-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const projId = btn.getAttribute("data-id");
      openProjectModal(projId);
    });
  });
}

/* ==========================================
   IEEE Publication Section
   ========================================== */
function renderIEEEPublication() {
  const pub = portfolioData.publication;
  const pubTitle = document.getElementById("pubTitle");
  const pubSummary = document.getElementById("pubSummary");
  const pubHighlights = document.getElementById("pubHighlights");

  if (pubTitle) pubTitle.textContent = `"${pub.title}"`;
  if (pubSummary) pubSummary.textContent = pub.summary;

  if (pubHighlights && pub.keyTakeaways) {
    pubHighlights.innerHTML = pub.keyTakeaways.map(item => `
      <div class="highlight-item">
        <span class="highlight-bullet">&#10003;</span>
        <span>${item}</span>
      </div>
    `).join("");
  }

  const viewPaperBtn = document.getElementById("viewPaperBtn");
  if (viewPaperBtn) {
    viewPaperBtn.addEventListener("click", () => {
      openModal("IEEE Research Paper (MCA Project)", `
        <div style="line-height:1.7;">
          <p><strong>Paper Title:</strong> ${pub.title}</p>
          <p><strong>Context:</strong> MCA Final Year Major Project at Srinivas Institute of Technology (VTU)</p>
          <p><strong>Publisher:</strong> ${pub.publisher}</p>
          <p><strong>Author:</strong> Yathish Kumar B</p>
          <hr style="border:none; border-top:1px solid var(--border-light); margin:1rem 0;">
          <p><strong>Abstract & Scope:</strong></p>
          <p style="color:var(--text-muted); margin-bottom:1rem;">${pub.summary}</p>
          <p><strong>Key Engineering Achievements:</strong></p>
          <ul>
            ${pub.keyTakeaways.map(t => `<li>${t}</li>`).join("")}
          </ul>
          <p style="margin-top:1.5rem; font-size:0.9rem; color:var(--accent-cyan);">
            <em>Published in IEEE conference proceedings as part of MCA Final Year research.</em>
          </p>
        </div>
      `);
    });
  }
}

/* ==========================================
   Timeline Rendering
   ========================================== */
function renderTimeline() {
  const expList = document.getElementById("experienceList");
  const eduList = document.getElementById("educationList");

  if (expList) {
    expList.innerHTML = portfolioData.experience.map(exp => `
      <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-card glass-card glow-border">
          <div class="timeline-period">${exp.period}</div>
          <h4 class="timeline-title">${exp.role}</h4>
          <div class="timeline-org">${exp.company} — ${exp.location}</div>
          <p class="timeline-desc">${exp.description}</p>
          <ul class="timeline-bullets">
            ${exp.points.map(pt => `<li>${pt}</li>`).join("")}
          </ul>
        </div>
      </div>
    `).join("");
  }

  if (eduList) {
    eduList.innerHTML = portfolioData.education.map(edu => `
      <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-card glass-card glow-border">
          <div class="timeline-period">${edu.year}</div>
          <h4 class="timeline-title">${edu.degree}</h4>
          <div class="timeline-org">${edu.institution}</div>
          <div class="score-badge">Score: ${edu.score} (${edu.highlight})</div>
        </div>
      </div>
    `).join("");
  }
}

/* ==========================================
   Certifications & Languages
   ========================================== */
function renderCertifications() {
  const list = document.getElementById("certList");
  if (!list) return;

  list.innerHTML = portfolioData.certifications.map(cert => `
    <div class="cert-item">
      <div>
        <div class="cert-title">${cert.title}</div>
        <div class="cert-issuer">${cert.issuer}</div>
      </div>
      <div class="cert-year">${cert.year}</div>
    </div>
  `).join("");
}

function renderLanguages() {
  const list = document.getElementById("langList");
  if (!list) return;

  list.innerHTML = portfolioData.languages.map(lang => `
    <div class="lang-item">
      <div class="lang-name">${lang.name}</div>
      <div class="lang-level">${lang.level}</div>
    </div>
  `).join("");
}

/* ==========================================
   Modals Management
   ========================================== */
function setupModals() {
  const projectModal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const resumeModal = document.getElementById("resumeModal");
  const resumeModalClose = document.getElementById("resumeModalClose");
  const resumeModalBtn = document.getElementById("resumeModalBtn");

  if (modalClose) {
    modalClose.addEventListener("click", () => {
      projectModal.classList.remove("active");
    });
  }

  if (projectModal) {
    projectModal.addEventListener("click", (e) => {
      if (e.target === projectModal) projectModal.classList.remove("active");
    });
  }

  if (resumeModalClose) {
    resumeModalClose.addEventListener("click", () => {
      resumeModal.classList.remove("active");
    });
  }

  if (resumeModalBtn) {
    resumeModalBtn.addEventListener("click", () => {
      openResumeModal();
    });
  }
}

function openProjectModal(projectId) {
  const project = portfolioData.projects.find(p => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById("projectModal");
  const modalBadge = document.getElementById("modalBadge");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");

  modalBadge.textContent = project.badge;
  modalTitle.textContent = project.title;

  modalBody.innerHTML = `
    <p style="color:var(--text-muted); font-size:1.05rem; margin-bottom:1.5rem;">${project.description}</p>
    
    <h4 style="font-family:var(--font-heading); font-size:1.1rem; color:var(--accent-cyan); margin-bottom:0.75rem;">Engineering Highlights & Deliverables:</h4>
    <ul>
      ${project.details.map(d => `<li>${d}</li>`).join("")}
    </ul>

    <h4 style="font-family:var(--font-heading); font-size:1.1rem; color:var(--accent-cyan); margin-top:1.5rem; margin-bottom:0.75rem;">Technology Stack:</h4>
    <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-bottom:1.5rem;">
      ${project.techStack.map(t => `<span class="tech-tag">${t}</span>`).join("")}
    </div>

    <div style="display:flex; gap:1rem; margin-top:2rem;">
      <a href="${project.liveUrl}" target="_blank" class="btn btn-primary">
        <span>Visit Project Portal</span>
        <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
      </a>
      <a href="${project.githubUrl}" target="_blank" class="btn btn-secondary">
        <span>GitHub Repository</span>
      </a>
    </div>
  `;

  modal.classList.add("active");
}

function openModal(title, htmlContent) {
  const modal = document.getElementById("projectModal");
  const modalBadge = document.getElementById("modalBadge");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");

  modalBadge.textContent = "Information";
  modalTitle.textContent = title;
  modalBody.innerHTML = htmlContent;

  modal.classList.add("active");
}

function openResumeModal() {
  const modal = document.getElementById("resumeModal");
  const content = document.getElementById("resumeModalContent");
  const info = portfolioData.personalInfo;

  content.innerHTML = `
    <div style="border-bottom:1px solid var(--border-light); padding-bottom:1rem; margin-bottom:1.5rem;">
      <h2 style="font-family:var(--font-heading); font-size:1.8rem; color:var(--accent-cyan);">${info.name}</h2>
      <p style="color:var(--text-muted); font-size:1.05rem;">${info.title}</p>
      <p style="color:var(--text-dim); font-size:0.9rem;">${info.location} | ${info.email} | ${info.phone}</p>
    </div>

    <div style="margin-bottom:1.5rem;">
      <h4 style="font-family:var(--font-heading); color:var(--accent-indigo); margin-bottom:0.5rem;">EXECUTIVE SUMMARY</h4>
      <p style="color:var(--text-muted); font-size:0.95rem; line-height:1.6;">${info.summary}</p>
    </div>

    <div style="margin-bottom:1.5rem;">
      <h4 style="font-family:var(--font-heading); color:var(--accent-indigo); margin-bottom:0.5rem;">ACADEMIC QUALIFICATIONS</h4>
      ${portfolioData.education.map(edu => `
        <div style="margin-bottom:0.5rem;">
          <strong>${edu.degree}</strong> — ${edu.score} (${edu.year})<br>
          <span style="color:var(--text-muted); font-size:0.85rem;">${edu.institution}</span>
        </div>
      `).join("")}
    </div>

    <div style="margin-bottom:1.5rem;">
      <h4 style="font-family:var(--font-heading); color:var(--accent-indigo); margin-bottom:0.5rem;">INTERNSHIP & INITIATIVES</h4>
      ${portfolioData.experience.map(exp => `
        <div style="margin-bottom:0.75rem;">
          <strong>${exp.role}</strong> — ${exp.company} (${exp.period})<br>
          <span style="color:var(--text-muted); font-size:0.85rem;">${exp.description}</span>
        </div>
      `).join("")}
    </div>

    <div style="text-align:center; margin-top:2rem;">
      <button class="btn btn-primary" onclick="window.print()">
        <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>
        <span>Print Executive Resume CV</span>
      </button>
    </div>
  `;

  modal.classList.add("active");
}

/* ==========================================
   Quick Copy to Clipboard
   ========================================== */
function setupCopyButtons() {
  const copyBtns = document.querySelectorAll(".copy-btn");
  copyBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const textToCopy = btn.getAttribute("data-copy");
      navigator.clipboard.writeText(textToCopy).then(() => {
        const originalText = btn.textContent;
        btn.textContent = "Copied!";
        btn.style.background = "var(--accent-emerald)";
        btn.style.color = "#fff";

        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.background = "";
          btn.style.color = "";
        }, 2000);
      });
    });
  });
}
