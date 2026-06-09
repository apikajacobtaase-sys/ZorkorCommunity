/**
 * Community Leadership & Development Portal
 * Main JavaScript — rendering, filtering, simple SPA routing
 */

/* ══════════════════════════════════════════════════════
   HELPERS
══════════════════════════════════════════════════════ */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

function escHtml(str) {
  const d = document.createElement('div');
  d.textContent = str || '';
  return d.innerHTML;
}

/* ══════════════════════════════════════════════════════
   STATS (derived from data)
══════════════════════════════════════════════════════ */
function computeStats() {
  const leaders  = DATA.leaders.filter(l => l.status === 'active').length;
  const total    = DATA.projects.length;
  const ongoing  = DATA.projects.filter(p => p.status === 'ongoing').length;
  const complete = DATA.projects.filter(p => p.status === 'completed').length;
  return { leaders, total, ongoing, complete };
}

/* ══════════════════════════════════════════════════════
   LEADER CARD COMPONENT
══════════════════════════════════════════════════════ */
function renderLeaderCard(leader) {
  const catLabel = DATA.leaderCategories.find(c => c.id === leader.category)?.label || leader.category;
  return `
    <article class="leader-card" data-id="${escHtml(leader.id)}" data-category="${escHtml(leader.category)}">
      <div class="leader-card-photo">
        <span>👤</span>
        <span class="leader-status status-${escHtml(leader.status)}">${escHtml(leader.status)}</span>
      </div>
      <div class="leader-card-body">
        <p class="leader-category-badge">${escHtml(catLabel)}</p>
        <h3>${escHtml(leader.name)}</h3>
        <p class="leader-role">${escHtml(leader.title)}</p>
        <div class="leader-area">
          <strong>Area:</strong> ${escHtml(leader.area)}
        </div>
        <div class="leader-card-footer">
          <span class="text-sm text-muted">Term: ${escHtml(leader.term)}</span>
          <a href="pages/leader-profile.html?id=${escHtml(leader.id)}" class="btn btn-ghost btn-sm">View Profile →</a>
        </div>
      </div>
    </article>`;
}

/* ══════════════════════════════════════════════════════
   PROJECT CARD COMPONENT
══════════════════════════════════════════════════════ */
function renderProjectCard(project) {
  const catInfo = DATA.projectCategories.find(c => c.id === project.category) || { label: project.category, icon: '📌' };
  const progressClass = `progress-fill-${project.status}`;
  const badgeClass = `status-badge-${project.status}`;
  return `
    <article class="project-card status-${escHtml(project.status)}" data-id="${escHtml(project.id)}" data-category="${escHtml(project.category)}" data-status="${escHtml(project.status)}">
      <div class="project-card-body">
        <div class="project-meta">
          <span class="project-category-tag">${catInfo.icon} ${escHtml(catInfo.label)}</span>
          <span class="project-status-badge ${badgeClass}">${escHtml(project.status)}</span>
        </div>
        <h3>${escHtml(project.name)}</h3>
        <div class="project-location">📍 ${escHtml(project.location)}</div>
        <p class="project-description">${escHtml(project.description)}</p>
        <div class="progress-section">
          <div class="progress-header">
            <span class="progress-label">Progress</span>
            <span class="progress-pct">${project.progressPercent}%</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill ${progressClass}" style="width: ${project.progressPercent}%"></div>
          </div>
        </div>
        <div class="project-card-footer">
          <span class="project-timeline">📅 ${escHtml(project.timeline.start)} – ${escHtml(project.timeline.end)}</span>
          <a href="pages/project-detail.html?id=${escHtml(project.id)}" class="btn btn-ghost btn-sm">View Details →</a>
        </div>
      </div>
    </article>`;
}

/* ══════════════════════════════════════════════════════
   NEWS CARD COMPONENT
══════════════════════════════════════════════════════ */
function renderNewsCard(item) {
  return `
    <article class="news-card">
      <div class="news-card-meta">
        <span class="news-date">📅 ${formatDate(item.date)}</span>
        <span class="news-category-tag">${escHtml(item.category.replace('-', ' '))}</span>
      </div>
      <h3>${escHtml(item.title)}</h3>
      <p class="news-summary">${escHtml(item.summary)}</p>
      <a href="#" class="news-read-more">Read full announcement →</a>
    </article>`;
}

/* ══════════════════════════════════════════════════════
   FILTER LOGIC
══════════════════════════════════════════════════════ */
function setupFilters(containerSelector, itemSelector, filterBarSelector, dataKey) {
  const container = $(containerSelector);
  const filterBar = $(filterBarSelector);
  if (!container || !filterBar) return;

  filterBar.addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;

    // Update active state
    $$('.filter-btn', filterBar).forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    const items  = $$(itemSelector, container);

    items.forEach(item => {
      if (filter === 'all') {
        item.classList.remove('hidden');
      } else {
        const matches = item.dataset.category === filter || item.dataset.status === filter;
        item.classList.toggle('hidden', !matches);
      }
    });
  });
}

/* ══════════════════════════════════════════════════════
   HOME PAGE — INIT
══════════════════════════════════════════════════════ */
function initHomePage() {
  // Hero stats
  const statsPanel = $('#hero-stats');
  if (statsPanel) {
    const { leaders, total, ongoing, complete } = computeStats();
    statsPanel.innerHTML = `
      <p class="hero-stats-title">Community At a Glance</p>
      <div class="stat-row">
        <span class="stat-label">Active Leaders</span>
        <span class="stat-value gold">${leaders}</span>
      </div>
      <div class="stat-row">
        <span class="stat-label">Total Projects</span>
        <span class="stat-value">${total}</span>
      </div>
      <div class="stat-row">
        <span class="stat-label">In Progress</span>
        <span class="stat-value gold">${ongoing}</span>
      </div>
      <div class="stat-row">
        <span class="stat-label">Completed</span>
        <span class="stat-value green">${complete}</span>
      </div>`;
  }

  // Featured leaders (first 4)
  const leadersGrid = $('#featured-leaders');
  if (leadersGrid) {
    leadersGrid.innerHTML = DATA.leaders.slice(0, 4).map(renderLeaderCard).join('');
  }

  // Featured projects (first 3)
  const projectsGrid = $('#featured-projects');
  if (projectsGrid) {
    projectsGrid.innerHTML = DATA.projects.slice(0, 3).map(renderProjectCard).join('');
    // Animate progress bars
    setTimeout(() => {
      $$('.progress-fill').forEach(el => {
        el.style.width = el.style.width; // trigger repaint
      });
    }, 100);
  }

  // Latest news
  const newsGrid = $('#latest-news');
  if (newsGrid) {
    newsGrid.innerHTML = DATA.news.slice(0, 2).map(renderNewsCard).join('');
  }
}

/* ══════════════════════════════════════════════════════
   LEADERS DIRECTORY PAGE — INIT
══════════════════════════════════════════════════════ */
function initLeadersPage() {
  const grid = $('#leaders-grid');
  if (!grid) return;

  grid.innerHTML = DATA.leaders.map(renderLeaderCard).join('');

  // Build filter buttons from category data
  const filterBar = $('#leaders-filter');
  if (filterBar) {
    const allBtn = `<button class="filter-btn active" data-filter="all">All Leaders</button>`;
    const catBtns = DATA.leaderCategories.map(c =>
      `<button class="filter-btn" data-filter="${escHtml(c.id)}">${escHtml(c.label)}</button>`
    ).join('');
    filterBar.insertAdjacentHTML('beforeend', allBtn + catBtns);
    setupFilters('#leaders-grid', '.leader-card', '#leaders-filter');
  }
}

/* ══════════════════════════════════════════════════════
   PROJECTS PAGE — INIT
══════════════════════════════════════════════════════ */
function initProjectsPage() {
  const grid = $('#projects-grid');
  if (!grid) return;

  grid.innerHTML = DATA.projects.map(renderProjectCard).join('');

  // Animate progress bars
  setTimeout(() => {
    $$('.progress-fill').forEach(el => el.style.width = el.style.width);
  }, 100);

  // Filter: status + category
  const filterBar = $('#projects-filter');
  if (filterBar) {
    const buttons = [
      `<button class="filter-btn active" data-filter="all">All</button>`,
      `<button class="filter-btn" data-filter="planned">Planned</button>`,
      `<button class="filter-btn" data-filter="ongoing">Ongoing</button>`,
      `<button class="filter-btn" data-filter="completed">Completed</button>`,
      ...DATA.projectCategories.map(c =>
        `<button class="filter-btn" data-filter="${escHtml(c.id)}">${c.icon} ${escHtml(c.label)}</button>`)
    ].join('');
    filterBar.insertAdjacentHTML('beforeend', buttons);
    setupFilters('#projects-grid', '.project-card', '#projects-filter');
  }
}

/* ══════════════════════════════════════════════════════
   LEADER PROFILE PAGE — INIT
══════════════════════════════════════════════════════ */
function initLeaderProfilePage() {
  const params  = new URLSearchParams(window.location.search);
  const id      = params.get('id');
  const leader  = DATA.leaders.find(l => l.id === id);
  const content = $('#profile-content');
  if (!content) return;

  if (!leader) {
    content.innerHTML = `<div class="container section"><p class="text-muted">Leader not found.</p></div>`;
    return;
  }

  const catLabel = DATA.leaderCategories.find(c => c.id === leader.category)?.label || leader.category;
  const projects = DATA.projects.filter(p => leader.projects.includes(p.id));

  content.innerHTML = `
    <!-- Profile Header -->
    <div class="profile-header">
      <div class="container">
        <div class="breadcrumb">
          <a href="../index.html">Home</a>
          <span class="breadcrumb-sep">›</span>
          <a href="leaders.html">Leaders Directory</a>
          <span class="breadcrumb-sep">›</span>
          <span>${escHtml(leader.name)}</span>
        </div>
        <div class="profile-header-inner">
          <div class="profile-photo-frame">👤</div>
          <div>
            <p class="section-label">${escHtml(catLabel)}</p>
            <h1 class="profile-name">${escHtml(leader.name)}</h1>
            <p class="profile-title">${escHtml(leader.title)}</p>
            <p class="profile-area">📍 ${escHtml(leader.area)}</p>
            <div class="profile-badges">
              <span class="profile-badge">📅 ${escHtml(leader.term)}</span>
              <span class="profile-badge status-${escHtml(leader.status)} leader-status">
                ${escHtml(leader.status)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Profile Body -->
    <div class="section">
      <div class="container grid-2" style="align-items:start; gap:2.5rem;">

        <!-- Bio & Contact -->
        <div>
          <h2 style="font-size:1.5rem; margin-bottom:1rem;">About</h2>
          <p style="color: var(--grey-700); line-height:1.8; margin-bottom:1.5rem;">${escHtml(leader.bio)}</p>

          ${leader.contact ? `
          <h3 style="font-size:1rem; margin-bottom:0.75rem; margin-top:1.5rem;">Official Contact</h3>
          <div style="display:flex; flex-direction:column; gap:0.5rem;">
            ${leader.contact.office ? `<div class="text-sm">🏢 ${escHtml(leader.contact.office)}</div>` : ''}
            ${leader.contact.phone  ? `<div class="text-sm">📞 ${escHtml(leader.contact.phone)}</div>` : ''}
            ${leader.contact.email  ? `<div class="text-sm">✉️ <a href="mailto:${escHtml(leader.contact.email)}" style="color:var(--green);">${escHtml(leader.contact.email)}</a></div>` : ''}
          </div>` : ''}
        </div>

        <!-- Projects -->
        <div>
          <h2 style="font-size:1.5rem; margin-bottom:1rem;">Projects Overseen</h2>
          ${projects.length
            ? projects.map(p => `
              <div style="background:var(--white); border:var(--border); border-radius:var(--radius-lg); padding:1rem 1.25rem; margin-bottom:0.75rem; border-left:4px solid ${p.status === 'completed' ? 'var(--green)' : p.status === 'ongoing' ? 'var(--gold)' : 'var(--grey-300)'};">
                <p style="font-weight:600; font-size:0.9rem;">${escHtml(p.name)}</p>
                <p style="font-size:0.8rem; color:var(--grey-500); margin-top:0.25rem;">${escHtml(p.location)} · <span style="text-transform:capitalize;">${escHtml(p.status)}</span></p>
              </div>`).join('')
            : '<p class="text-sm text-muted">No projects on record.</p>'}
        </div>

      </div>
    </div>`;
}

/* ══════════════════════════════════════════════════════
   FEEDBACK FORM — INIT
══════════════════════════════════════════════════════ */
function initFeedbackForm() {
  const form = $('#feedback-form');
  if (!form) return;

  // Populate category select
  const select = form.querySelector('#feedback-category');
  if (select) {
    DATA.feedbackCategories.forEach(cat => {
      const opt = document.createElement('option');
      opt.value = cat.id;
      opt.textContent = cat.label;
      select.appendChild(opt);
    });
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('[type="submit"]');
    btn.textContent = 'Submitting…';
    btn.disabled = true;

    // In production: POST to backend API
    setTimeout(() => {
      form.innerHTML = `
        <div style="text-align:center; padding:2rem;">
          <div style="font-size:3rem; margin-bottom:1rem;">✅</div>
          <h3 style="margin-bottom:0.5rem;">Submission Received</h3>
          <p class="text-muted text-sm">Your report has been recorded and will be reviewed by our team. Thank you for contributing to community accountability.</p>
        </div>`;
    }, 800);
  });
}

/* ══════════════════════════════════════════════════════
   REPORTS PAGE — INIT
══════════════════════════════════════════════════════ */
function initReportsPage() {
  const tbody = $('#reports-tbody');
  if (!tbody) return;

  tbody.innerHTML = DATA.reports.map(r => `
    <div class="report-row">
      <div>
        <p class="report-title">${escHtml(r.title)}</p>
        <p class="report-desc">${escHtml(r.description)}</p>
      </div>
      <span class="report-date">${formatDate(r.date)}</span>
      <span class="report-size">${escHtml(r.fileSize)}</span>
      <a href="${escHtml(r.fileUrl)}" class="btn btn-ghost btn-sm" download>⬇ Download</a>
    </div>`).join('');
}

/* ══════════════════════════════════════════════════════
   MOBILE NAVIGATION
══════════════════════════════════════════════════════ */
function initMobileNav() {
  const btn = $('.mobile-menu-btn');
  const nav = $('.main-nav');
  if (!btn || !nav) return;

  // Style nav for mobile overlay
  btn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', isOpen);
    if (isOpen) {
      nav.style.cssText = `
        display: flex; flex-direction: column; position: absolute;
        top: 68px; left: 0; right: 0; background: var(--navy);
        padding: 1rem; gap: 0.25rem; border-top: 1px solid rgba(255,255,255,0.1);
        z-index: 99;`;
    } else {
      nav.style.cssText = '';
    }
  });
}

/* ══════════════════════════════════════════════════════
   ACTIVE NAV LINK
══════════════════════════════════════════════════════ */
function highlightActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  $$('.nav-link').forEach(a => {
    const href = a.getAttribute('href') || '';
    if (href.includes(page) || (page === 'index.html' && href === '#')) {
      a.classList.add('active');
    }
  });
}

/* ══════════════════════════════════════════════════════
   ROUTER — dispatch by page
══════════════════════════════════════════════════════ */
function init() {
  const page = window.location.pathname.split('/').pop() || 'index.html';

  highlightActiveNav();
  initMobileNav();

  if (page === 'index.html' || page === '')   initHomePage();
  if (page === 'leaders.html')                initLeadersPage();
  if (page === 'leader-profile.html')         initLeaderProfilePage();
  if (page === 'projects.html')               initProjectsPage();
  if (page === 'contact.html')                initFeedbackForm();
  if (page === 'reports.html')                initReportsPage();
}

document.addEventListener('DOMContentLoaded', init);
