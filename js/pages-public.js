/* ==========================================================================
   CareerConnect – Public Pages (Landing, Companies, About, Auth Modals)
   ========================================================================== */

function renderPublicNavbar(activeRoute) {
  const exploreOpen = UIState.openDropdown === 'nav-explore';
  const exploreActive = activeRoute === 'public-jobs' || activeRoute === 'companies' || activeRoute === 'public-job-details';
  const firstJobId = AppState.jobs[0] ? AppState.jobs[0].id : '';
  const mobileOpen = UIState.mobileNavOpen;
  const accExplore = UIState.mobileAccordions.explore;
  const accPortals = UIState.mobileAccordions.portals;

  return `
    <header class="public-nav ${mobileOpen ? 'mobile-open' : ''}" id="public-nav">
      <div class="container public-nav-inner">
        ${renderBrandLogo(true)}

        <!-- Desktop Parent -> Child Navigation -->
        <nav class="public-nav-links" aria-label="Main navigation">
          <button type="button" class="nav-link ${activeRoute === 'landing' ? 'active' : ''}" data-nav="landing">Home</button>

          <div class="top-dropdown nav-dropdown ${exploreOpen ? 'open' : ''}">
            <button type="button" class="nav-link nav-parent-link ${exploreActive ? 'active' : ''}" data-toggle-dropdown="nav-explore" aria-expanded="${exploreOpen}">
              <span>Explore</span>
              <span class="chevron-icon">${icon('chevronDown')}</span>
            </button>
            <div class="top-dropdown-menu top-dropdown-light top-dropdown-left" role="menu">
              <div class="dropdown-group-label">Opportunities &amp; Tools</div>
              <button type="button" class="dropdown-child-item ${activeRoute === 'public-jobs' ? 'active' : ''}" data-nav="public-jobs">
                <span class="child-icon">${icon('search')}</span>
                <span class="child-text"><strong>Find Jobs &amp; Internships</strong><small>Filter student roles across Cambodia</small></span>
              </button>
              <button type="button" class="dropdown-child-item ${activeRoute === 'companies' ? 'active' : ''}" data-nav="companies">
                <span class="child-icon">${icon('building')}</span>
                <span class="child-text"><strong>Companies Directory</strong><small>Verified Cambodian tech employers</small></span>
              </button>
              <button type="button" class="dropdown-child-item" data-skill-check="${firstJobId}">
                <span class="child-icon">${icon('sparkles')}</span>
                <span class="child-text"><strong>Skill-Gap Checker</strong><small>Compare your skills &amp; match score</small></span>
              </button>
            </div>
          </div>

          <button type="button" class="nav-link ${activeRoute === 'about' ? 'active' : ''}" data-nav="about">About</button>
        </nav>

        <div class="public-nav-actions">
          <button type="button" class="btn btn-outline btn-sm" id="open-login-btn" data-auth-modal="login">Login</button>
          <button type="button" class="btn btn-primary btn-sm" id="open-signup-btn" data-auth-modal="signup">Sign Up</button>
        </div>

        <div class="mobile-nav-right">
          <button type="button" class="btn btn-primary btn-sm mobile-quick-login" data-auth-modal="login">Login</button>
          <button type="button" class="mobile-menu-toggle" id="public-mobile-toggle" aria-label="Toggle Menu" aria-expanded="${mobileOpen}">
            ${mobileOpen ? icon('x') : icon('menu')}
          </button>
        </div>
      </div>

      <!-- Phone Parent -> Child Expandable Drawer -->
      <div class="mobile-nav-drawer ${mobileOpen ? 'open' : ''}">
        <div class="container mobile-drawer-inner">
          <button type="button" class="mobile-nav-item ${activeRoute === 'landing' ? 'active' : ''}" data-nav="landing">
            <span class="items-center" style="gap:10px;">${icon('home')} Home</span>
          </button>

          <!-- Parent: Explore -->
          <div class="mobile-accordion ${accExplore ? 'open' : ''}">
            <button type="button" class="mobile-parent-trigger" data-toggle-accordion="explore" aria-expanded="${accExplore}">
              <span class="items-center" style="gap:10px;">${icon('search')} <strong>Explore</strong></span>
              <span class="chevron-icon">${icon('chevronDown')}</span>
            </button>
            <div class="mobile-children-list">
              <button type="button" class="mobile-child-item ${activeRoute === 'public-jobs' ? 'active' : ''}" data-nav="public-jobs">
                ${icon('briefcase')} <span>Find Jobs &amp; Internships</span>
              </button>
              <button type="button" class="mobile-child-item ${activeRoute === 'companies' ? 'active' : ''}" data-nav="companies">
                ${icon('building')} <span>Companies Directory</span>
              </button>
              <button type="button" class="mobile-child-item" data-skill-check="${firstJobId}">
                ${icon('sparkles')} <span>Skill-Gap Checker</span>
              </button>
            </div>
          </div>

          <!-- Parent: Switch Portal -->
          <div class="mobile-accordion ${accPortals ? 'open' : ''}">
            <button type="button" class="mobile-parent-trigger" data-toggle-accordion="portals" aria-expanded="${accPortals}">
              <span class="items-center" style="gap:10px;">${icon('layers')} <strong>Switch Portal</strong></span>
              <span class="chevron-icon">${icon('chevronDown')}</span>
            </button>
            <div class="mobile-children-list">
              <button type="button" class="mobile-child-item" data-switch-role="student" data-nav="student-dashboard">
                ${icon('graduation')} <span>Student Portal</span>
              </button>
              <button type="button" class="mobile-child-item" data-switch-role="company" data-nav="company-dashboard">
                ${icon('building')} <span>Company Portal</span>
              </button>
              <button type="button" class="mobile-child-item" data-switch-role="admin" data-nav="admin-dashboard">
                ${icon('shield')} <span>Admin Dashboard</span>
              </button>
              <button type="button" class="mobile-child-item" data-switch-role="design-system" data-nav="design-system">
                ${icon('palette')} <span>Design System &amp; Mobile</span>
              </button>
            </div>
          </div>

          <button type="button" class="mobile-nav-item ${activeRoute === 'about' ? 'active' : ''}" data-nav="about">
            <span class="items-center" style="gap:10px;">${icon('user')} About InternLens KH</span>
          </button>

          <div class="mobile-drawer-actions">
            <button type="button" class="btn btn-outline btn-block" data-auth-modal="login">Login</button>
            <button type="button" class="btn btn-primary btn-block" data-auth-modal="signup">Create Free Account</button>
          </div>
        </div>
      </div>
    </header>
  `;
}

function renderFooter() {
  return `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="brand-logo brand-logo-inverted" style="margin-bottom:12px;">
              ${renderBrandMark(28)}
              <span class="brand-wordmark">InternLens</span>
              <span class="brand-kh-badge">KH</span>
            </div>
            <p class="text-sm" style="color:var(--color-on-dark-muted);max-width:300px;">
              Connecting university students across Cambodia with verified tech internships, graduate roles, and career-launching employers.
            </p>
            <div class="social-pills">
              <a href="#linkedin" class="social-pill" onclick="event.preventDefault();showToast('LinkedIn profile: InternLens KH','info')" aria-label="LinkedIn">in</a>
              <a href="#facebook" class="social-pill" onclick="event.preventDefault();showToast('Facebook page: @InternLensKH','info')" aria-label="Facebook">f</a>
              <a href="#telegram" class="social-pill" onclick="event.preventDefault();showToast('Telegram Channel: t.me/internlens_kh','info')" aria-label="Telegram">tg</a>
              <a href="#github" class="social-pill" onclick="event.preventDefault();showToast('GitHub: github.com/internlens-kh','info')" aria-label="GitHub">gh</a>
            </div>
          </div>

          <div>
            <h4 class="footer-heading">For Students</h4>
            <ul class="footer-links">
              <li><button type="button" data-nav="public-jobs">Browse Internships</button></li>
              <li><button type="button" data-switch-role="student" data-nav="student-dashboard">Student Dashboard</button></li>
              <li><button type="button" data-switch-role="student" data-nav="student-profile">Build Your Profile</button></li>
              <li><button type="button" data-switch-role="student" data-nav="student-applications">Track Applications</button></li>
            </ul>
          </div>

          <div>
            <h4 class="footer-heading">For Employers</h4>
            <ul class="footer-links">
              <li><button type="button" data-switch-role="company" data-nav="company-post-job">Post a Job</button></li>
              <li><button type="button" data-switch-role="company" data-nav="company-dashboard">Company Portal</button></li>
              <li><button type="button" data-switch-role="company" data-nav="company-applicants">Review Applicants</button></li>
              <li><button type="button" data-nav="companies">Partner Directory</button></li>
            </ul>
          </div>

          <div>
            <h4 class="footer-heading">Contact Us</h4>
            <ul class="footer-links">
              <li style="color:var(--color-on-dark-muted);font-size:0.86rem;">Bridge 2, National Road 6A, Prek Leap, Chroy Changvar, Phnom Penh</li>
              <li><a href="mailto:contact@internlens.kh">contact@internlens.kh</a></li>
              <li style="color:var(--color-on-dark-muted);font-size:0.86rem;">+855 23 990 123</li>
            </ul>
          </div>
        </div>

        <div class="flex-between mt-lg" style="flex-wrap:wrap;font-size:0.8rem;color:var(--color-on-dark-muted);">
          <span>© 2026 InternLens KH. Designed for All Cambodian University Students.</span>
          <div class="items-center" style="gap:16px;">
            <button type="button" class="text-xs" style="color:var(--color-on-dark-muted);background:none;border:none;cursor:pointer;text-decoration:underline;" id="footer-toggle-proto-btn">Portals Review Bar</button>
            <button type="button" class="text-xs" style="color:var(--color-on-dark-muted);" data-switch-role="design-system" data-nav="design-system">Design System & Mobile Preview</button>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  `;
}

function renderLandingPage() {
  const activeJobs = AppState.jobs.filter(j => j.status === 'Active');
  const featuredJobs = activeJobs.filter(j => j.featured).slice(0, 4);
  const categories = AppState.categories.filter(c => c.active);

  return `
    ${renderPublicNavbar('landing')}
    <main>
      <!-- Modern Hero Section -->
      <section class="hero hero-modern">
        <div class="container hero-grid">
          <div class="hero-content">
            <div class="hero-eyebrow">
              <span class="eyebrow-dot"></span>
              <span>${icon('graduation')} Cambodian University Student Tech Hub</span>
            </div>
            <h1 class="hero-title">
              Launch Your Future in <span class="gradient-text">Cambodia's Tech Ecosystem</span>
            </h1>
            <p class="hero-desc">
              Connect directly with Cambodia's leading tech employers, fintech pioneers, and innovative startups. Tailored for all university students across Cambodia to discover verified internships, graduate roles, and fast-track career opportunities.
            </p>

            <form class="hero-search-box" id="hero-search-form">
              <div class="input-icon-wrap">
                <span class="input-icon">${icon('search')}</span>
                <input type="text" class="form-control" id="hero-search-input" placeholder="Search roles (e.g. Frontend, Data Science, Flutter, React)..." />
              </div>
              <div class="hero-search-divider"></div>
              <div class="hero-location-wrap">
                <span class="input-icon">${icon('mapPin')}</span>
                <select class="form-control" id="hero-location-select" aria-label="Select location">
                  <option value="All">All Locations</option>
                  <option value="Phnom Penh">Phnom Penh</option>
                  <option value="Hybrid">Hybrid (Phnom Penh)</option>
                  <option value="Remote">Remote</option>
                </select>
              </div>
              <button type="submit" class="btn btn-primary hero-submit-btn">
                <span>Find Jobs</span>
                ${icon('arrowRight')}
              </button>
            </form>

            <div class="hero-popular-searches">
              <span class="popular-label">Popular for Students:</span>
              <button type="button" class="quick-chip" data-quick-search="Frontend">Frontend Intern</button>
              <button type="button" class="quick-chip" data-quick-search="UI/UX">UI/UX Design</button>
              <button type="button" class="quick-chip" data-quick-search="Python">Data Science</button>
              <button type="button" class="quick-chip" data-quick-search="Mobile">Mobile Dev</button>
              <button type="button" class="quick-chip" data-quick-search="Cybersecurity">Cybersecurity</button>
            </div>

            <div class="hero-trust-badges">
              <div class="trust-badge-item">
                <span class="trust-badge-num">450+</span>
                <span class="trust-badge-lbl">University Students Placed</span>
              </div>
              <div class="trust-badge-divider"></div>
              <div class="trust-badge-item">
                <span class="trust-badge-num">98%</span>
                <span class="trust-badge-lbl">Placement Success</span>
              </div>
              <div class="trust-badge-divider"></div>
              <div class="trust-badge-item">
                <span class="trust-badge-num">${AppState.companies.filter(c => c.verified).length}+</span>
                <span class="trust-badge-lbl">Verified Employers</span>
              </div>
            </div>
          </div>

          <!-- Live Matched Opportunities Visual Card -->
          <div class="hero-visual-card">
            <div class="flex-between mb-md">
              <div>
                <span class="badge badge-blue">Live Campus Hiring</span>
                <h3 style="margin-top:8px;font-size:1.1rem;">Matched for University Majors</h3>
              </div>
              <span class="badge badge-green">Updated Today</span>
            </div>

            <div class="flex" style="flex-direction:column;gap:12px;">
              ${activeJobs.slice(0, 3).map(j => {
                const c = getCompany(j.companyId);
                return `
                  <div class="card card-compact card-interactive" style="cursor:pointer;" data-open-job="${j.id}">
                    <div class="flex-between">
                      <div class="items-center" style="gap:12px;">
                        ${renderCompanyLogo(c, 'md')}
                        <div>
                          <div class="font-semibold text-sm" style="color:var(--color-secondary);">${escapeHtml(j.title)}</div>
                          <div class="text-xs text-muted">${escapeHtml(c.name)} • ${escapeHtml(j.location)}</div>
                        </div>
                      </div>
                      ${jobTypeBadge(j.jobType)}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>

            <div class="hero-stat-row">
              <div>
                <div class="hero-stat-val">${activeJobs.length}+</div>
                <div class="hero-stat-label">Active Openings</div>
              </div>
              <div>
                <div class="hero-stat-val">${AppState.companies.filter(c => c.verified).length}+</div>
                <div class="hero-stat-label">Verified Employers</div>
              </div>
              <div>
                <div class="hero-stat-val">94%</div>
                <div class="hero-stat-label">Skill Match Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Interactive Partner Employers Strip -->
      <section class="partner-strip">
        <div class="container">
          <div class="partner-strip-inner">
            <span class="partner-strip-label">Hiring Student Talent:</span>
            <div class="partner-pills">
              ${AppState.companies.filter(c => c.verified).map(c => `
                <button type="button" class="partner-pill" data-quick-search="${escapeHtml(c.name.split(' ')[0])}" title="Browse openings at ${escapeHtml(c.name)}">
                  ${renderCompanyLogo(c, 'xs')}
                  <span>${escapeHtml(c.name)}</span>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- Popular Job Categories -->
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <h2 class="section-title">Popular Job Categories</h2>
              <p class="section-subtitle">Explore roles aligned with university faculties and Cambodia’s fast-growing digital economy.</p>
            </div>
            <button type="button" class="btn btn-outline" data-nav="public-jobs">View All Jobs ${icon('arrowRight')}</button>
          </div>

          <div class="grid grid-3">
            ${categories.map(cat => {
              const count = activeJobs.filter(j => j.category === cat.name).length;
              return `
                <div class="card card-interactive category-card" data-filter-cat="${escapeHtml(cat.name)}">
                  <div class="category-icon">${icon(cat.icon)}</div>
                  <div>
                    <h3 style="font-size:1rem;">${escapeHtml(cat.name)}</h3>
                    <p class="text-xs text-muted" style="margin-top:2px;">${count} open position${count === 1 ? '' : 's'}</p>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </section>

      <!-- Featured Internship & Job Opportunities -->
      <section class="section" style="padding-top:12px;">
        <div class="container">
          <div class="section-header">
            <div>
              <h2 class="section-title">Featured Internships & Jobs</h2>
              <p class="section-subtitle">Hand-picked opportunities from trusted employers welcoming university talent.</p>
            </div>
            <button type="button" class="btn btn-primary" data-nav="public-jobs">Explore All Opportunities</button>
          </div>

          <div class="grid grid-2">
            ${featuredJobs.map(job => renderJobCard(job)).join('')}
          </div>
        </div>
      </section>

      <!-- How It Works -->
      <section class="section" style="background:var(--color-surface);border-top:1px solid var(--color-border);border-bottom:1px solid var(--color-border);">
        <div class="container">
          <div style="text-align:center;max-width:620px;margin:0 auto 40px;">
            <h2 class="section-title">How InternLens KH Works</h2>
            <p class="section-subtitle">Go from student profile to your first tech internship in three simple steps.</p>
          </div>

          <div class="grid grid-3">
            <div class="card">
              <div class="step-number">1</div>
              <h3 style="font-size:1.1rem;margin-bottom:8px;">Create Your Student Profile</h3>
              <p class="text-sm text-muted">Add your university major, technical skills, academic projects, and upload your CV in under 3 minutes.</p>
            </div>
            <div class="card">
              <div class="step-number">2</div>
              <h3 style="font-size:1.1rem;margin-bottom:8px;">Discover & Filter Matched Roles</h3>
              <p class="text-sm text-muted">Filter opportunities by internship or full-time, Phnom Penh or remote, and skills that match your coursework.</p>
            </div>
            <div class="card">
              <div class="step-number">3</div>
              <h3 style="font-size:1.1rem;margin-bottom:8px;">Apply & Track Real-Time Status</h3>
              <p class="text-sm text-muted">Submit one-click applications and monitor every update from Pending to Under Review and Accepted.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Benefits for Students -->
      <section class="section">
        <div class="container">
          <div class="benefits-banner">
            <div>
              <span class="badge badge-blue" style="margin-bottom:14px;">Why Students Love InternLens KH</span>
              <h2 style="font-size:1.85rem;margin-bottom:12px;">Built Specifically for Emerging Tech Talent in Cambodia</h2>
              <p style="color:var(--color-on-dark-soft);font-size:0.96rem;margin-bottom:24px;">
                No clutter, no fake listings. Every company on InternLens KH is verified by our university career center team.
              </p>
              <div class="items-center" style="gap:12px;flex-wrap:wrap;">
                <button type="button" class="btn btn-primary" data-switch-role="student" data-nav="student-dashboard">Open Student Portal</button>
                <button type="button" class="btn btn-outline" style="background:transparent;color:#FFFFFF;border-color:rgba(255,255,255,0.3);" data-switch-role="company" data-nav="company-dashboard">I’m a Company</button>
              </div>
            </div>

            <div class="grid grid-2">
              <div class="benefit-item">
                <h4 style="color:#FFFFFF;font-size:0.98rem;margin-bottom:6px;">Verified Employers Only</h4>
                <p class="text-xs" style="color:var(--color-on-dark-soft);">Admin-reviewed companies like Wing Bank, Smart Axiata, and Pathmazing.</p>
              </div>
              <div class="benefit-item">
                <h4 style="color:#FFFFFF;font-size:0.98rem;margin-bottom:6px;">Zero-Experience Friendly</h4>
                <p class="text-xs" style="color:var(--color-on-dark-soft);">Dedicated filters for Year 2–4 internships and student part-time schedules.</p>
              </div>
              <div class="benefit-item">
                <h4 style="color:#FFFFFF;font-size:0.98rem;margin-bottom:6px;">Transparent Salaries</h4>
                <p class="text-xs" style="color:var(--color-on-dark-soft);">Clear monthly internship stipends and junior salary ranges upfront.</p>
              </div>
              <div class="benefit-item">
                <h4 style="color:#FFFFFF;font-size:0.98rem;margin-bottom:6px;">Skill & Project Highlighting</h4>
                <p class="text-xs" style="color:var(--color-on-dark-soft);">Showcase GitHub repos and academic capstone projects directly to recruiters.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
    ${renderFooter()}
  `;
}

function renderCompaniesDirectoryPage() {
  return `
    ${renderPublicNavbar('companies')}
    <main class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h1 class="section-title">Partner Companies & Employers</h1>
            <p class="section-subtitle">Explore verified tech firms, banks, and digital startups hiring Cambodian university students.</p>
          </div>
          <button type="button" class="btn btn-primary" data-switch-role="company" data-nav="company-post-job">
            ${icon('plus')} Post a Job as Company
          </button>
        </div>

        <div class="grid grid-3">
          ${AppState.companies.map(c => {
            const openCount = AppState.jobs.filter(j => j.companyId === c.id && j.status === 'Active').length;
            return `
              <div class="card card-interactive flex" style="flex-direction:column;justify-content:space-between;gap:16px;">
                <div>
                  <div class="flex-between mb-md">
                    ${renderCompanyLogo(c, 'lg')}
                    ${c.verified ? `<span class="badge badge-green">${icon('check')} Verified</span>` : `<span class="badge badge-amber">Pending Verification</span>`}
                  </div>
                  <h3 style="font-size:1.1rem;">${escapeHtml(c.name)}</h3>
                  <p class="text-xs text-muted" style="margin-top:3px;">${escapeHtml(c.industry)} • ${escapeHtml(c.location)}</p>
                  <p class="text-sm text-muted mt-md">${escapeHtml(c.description)}</p>
                </div>
                <div class="flex-between" style="padding-top:14px;border-top:1px solid var(--color-border);">
                  <span class="text-sm font-semibold" style="color:var(--color-primary);">${openCount} Open Role${openCount === 1 ? '' : 's'}</span>
                  <button type="button" class="btn btn-outline btn-sm" data-quick-search="${escapeHtml(c.name.split(' ')[0])}">View Jobs</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </main>
    ${renderFooter()}
  `;
}

function renderAboutPage() {
  return `
    ${renderPublicNavbar('about')}
    <main class="section">
      <div class="container" style="max-width:960px;">
        <div class="card" style="padding:36px;">
          <span class="badge badge-blue">About InternLens KH</span>
          <h1 style="font-size:2rem;margin-top:12px;">Empowering All University Students in Cambodia</h1>
          <p class="text-muted mt-md" style="font-size:1rem;">
            InternLens KH is a modern student job and internship platform designed to bridge the gap between university classrooms and Cambodia’s digital industry.
          </p>

          <div class="grid grid-3 mt-lg">
            <div class="card card-compact" style="background:var(--color-bg);">
              <h3 style="font-size:1rem;">For Students</h3>
              <p class="text-sm text-muted mt-sm">Build a structured tech profile, upload your CV, save favorite internships, and track application decisions transparently.</p>
            </div>
            <div class="card card-compact" style="background:var(--color-bg);">
              <h3 style="font-size:1rem;">For Companies</h3>
              <p class="text-sm text-muted mt-sm">Publish tailored internship and junior listings, preview student CVs, and shortlist top student talent in one clean dashboard.</p>
            </div>
            <div class="card card-compact" style="background:var(--color-bg);">
              <h3 style="font-size:1rem;">For University Admins</h3>
              <p class="text-sm text-muted mt-sm">Verify employer authenticity, moderate job postings, manage categories, and monitor campus placement metrics.</p>
            </div>
          </div>

          <div class="mt-lg" style="padding-top:24px;border-top:1px solid var(--color-border);">
            <h3 style="font-size:1.1rem;margin-bottom:8px;">Implementation-Ready Architecture</h3>
            <p class="text-sm text-muted">
              Every screen and workflow in this UI prototype is architected for seamless implementation with <strong>HTML5, CSS3, Vanilla JavaScript, Node.js (Express), and MySQL</strong>.
            </p>
            <div class="items-center mt-md" style="gap:12px;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary" data-nav="public-jobs">Browse Jobs Now</button>
              <button type="button" class="btn btn-outline" data-switch-role="design-system" data-nav="design-system">View Design System & UI Kit</button>
            </div>
          </div>
        </div>
      </div>
    </main>
    ${renderFooter()}
  `;
}

function openAuthModal(mode = 'login') {
  const isLogin = mode === 'login';
  openModal({
    title: isLogin ? 'Welcome Back to InternLens KH' : 'Create Your InternLens KH Account',
    bodyHtml: `
      <div class="tabs" style="margin-bottom:16px;">
        <button type="button" class="tab-btn ${isLogin ? 'active' : ''}" id="auth-tab-login">Login</button>
        <button type="button" class="tab-btn ${!isLogin ? 'active' : ''}" id="auth-tab-signup">Sign Up</button>
      </div>
      <form id="auth-form">
        <div class="form-group">
          <label class="form-label">Select Account Role</label>
          <select class="form-control" id="auth-role">
            <option value="student">Student (University / College)</option>
            <option value="company">Company / Employer</option>
            ${isLogin ? '<option value="admin">Platform Admin</option>' : ''}
          </select>
        </div>
        ${!isLogin ? `
          <div class="form-group">
            <label class="form-label">Full Name / Company Name <span class="req">*</span></label>
            <input type="text" class="form-control" id="auth-name" placeholder="e.g. Vireak Jame or Wing Bank" required />
          </div>
        ` : ''}
        <div class="form-group">
          <label class="form-label">Email Address <span class="req">*</span></label>
          <input type="email" class="form-control" id="auth-email" value="${isLogin ? 'vireak.jame@student.edu.kh' : ''}" placeholder="name@university.edu.kh" required />
        </div>
        <div class="form-group">
          <label class="form-label">Password <span class="req">*</span></label>
          <input type="password" class="form-control" id="auth-password" value="${isLogin ? '••••••••' : ''}" placeholder="Enter password" required />
        </div>
        <button type="submit" class="btn btn-primary btn-block">${isLogin ? 'Login to Dashboard' : 'Create Account'}</button>
      </form>
    `
  });

  document.getElementById('auth-tab-login').onclick = () => openAuthModal('login');
  document.getElementById('auth-tab-signup').onclick = () => openAuthModal('signup');
  document.getElementById('auth-form').onsubmit = async (e) => {
    e.preventDefault();
    const role = document.getElementById('auth-role').value;
    const email = document.getElementById('auth-email').value.trim();
    const password = document.getElementById('auth-password').value;
    const nameEl = document.getElementById('auth-name');
    const name = nameEl ? nameEl.value.trim() : '';

    if (window.ApiClient && window.ApiClient.isOnline) {
      try {
        const res = isLogin
          ? await window.ApiClient.login({ email, password, role })
          : await window.ApiClient.register({ name, email, password, role });
        if (res && res.user) {
          if (res.user.studentId) AppState.currentStudentId = res.user.studentId;
          if (res.user.companyId) AppState.currentCompanyId = res.user.companyId;
          await window.ApiClient.hydrate();
        }
      } catch (err) {
        showToast(err.message || 'Authentication failed', 'danger');
        return;
      }
    }

    closeModal();
    if (role === 'student') {
      const stu = getStudent(AppState.currentStudentId);
      switchRole('student', 'student-dashboard');
      showToast(isLogin ? `Signed in as ${stu ? stu.fullName : 'Student'} (University Student)` : 'Student account created! Welcome to InternLens KH.');
    } else if (role === 'company') {
      const comp = getCompany(AppState.currentCompanyId);
      switchRole('company', 'company-dashboard');
      showToast(isLogin ? `Signed in as ${comp ? comp.name : 'Employer'} (Company Portal)` : 'Company account registered!');
    } else {
      switchRole('admin', 'admin-dashboard');
      showToast('Signed in as Platform Administrator');
    }
  };
}
