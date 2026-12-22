/* ==========================================================================
   CareerConnect – Main Application Controller & Router
   ========================================================================== */

const UIState = {
  appStatusTab: 'All',
  applicantJobFilter: 'All',
  applicantStatusFilter: 'All',
  adminTab: 'overview',
  adminSearch: '',
  mobilePreviewTab: 'm-dashboard',
  sidebarOpen: false,
  jobViewMode: 'cards',
  mobileFiltersOpen: false,
  openDropdown: null,       // 'portals' | 'tools' | 'nav-explore' | null
  mobileNavOpen: false,
  mobileAccordions: { explore: true, portals: false },
  theme: localStorage.getItem('careerconnect_theme') || 'light',
  showPrototypeBar: localStorage.getItem('careerconnect_show_proto') === 'true' ? true : false
};

function applyDevbarState() {
  if (UIState.showPrototypeBar) {
    document.documentElement.classList.remove('no-devbar');
    document.documentElement.style.setProperty('--devbar-height', '40px');
  } else {
    document.documentElement.classList.add('no-devbar');
    document.documentElement.style.setProperty('--devbar-height', '0px');
  }
  localStorage.setItem('careerconnect_show_proto', UIState.showPrototypeBar ? 'true' : 'false');
}

function applyTheme() {
  document.documentElement.dataset.theme = UIState.theme;
  localStorage.setItem('careerconnect_theme', UIState.theme);
}

function toggleTheme() {
  UIState.theme = UIState.theme === 'dark' ? 'light' : 'dark';
  applyTheme();
  renderApp();
  showToast(`Switched to ${UIState.theme === 'dark' ? 'Dark' : 'Light'} Mode.`, 'info');
}

function switchRole(role, defaultRoute) {
  AppState.role = role;
  if (defaultRoute) {
    AppState.currentRoute = defaultRoute;
  } else if (role === 'guest') {
    AppState.currentRoute = 'landing';
  } else if (role === 'student') {
    AppState.currentRoute = 'student-dashboard';
  } else if (role === 'company') {
    AppState.currentRoute = 'company-dashboard';
  } else if (role === 'admin') {
    AppState.currentRoute = 'admin-dashboard';
  } else if (role === 'design-system') {
    AppState.currentRoute = 'design-system';
  }
  UIState.sidebarOpen = false;
  UIState.openDropdown = null;
  UIState.mobileNavOpen = false;
  saveAppState();
  renderApp();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderPrototypeBar() {
  if (!UIState.showPrototypeBar) {
    return '';
  }
  const r = AppState.role;
  const roleNames = {
    guest: 'Landing / Public',
    student: 'Student Portal',
    company: 'Company Portal',
    admin: 'Admin Dashboard',
    'design-system': 'Design System'
  };
  const activeLabel = roleNames[r] || 'Landing / Public';
  const portalsOpen = UIState.openDropdown === 'portals';
  const toolsOpen = UIState.openDropdown === 'tools';
  const firstJobId = AppState.jobs[0] ? AppState.jobs[0].id : '';

  return `
    <div class="prototype-bar" id="prototype-bar">
      <div class="prototype-bar-left">
        <span class="prototype-badge">INTERNLENS KH</span>

        <!-- Desktop Direct Portal Switcher -->
        <div class="prototype-roles prototype-roles-desktop" role="navigation" aria-label="Portals">
          <button type="button" class="role-switch-btn ${r === 'guest' ? 'active' : ''}" data-switch-role="guest" data-nav="landing">Landing / Public</button>
          <button type="button" class="role-switch-btn ${r === 'student' ? 'active' : ''}" data-switch-role="student" data-nav="student-dashboard">Student Portal</button>
          <button type="button" class="role-switch-btn ${r === 'company' ? 'active' : ''}" data-switch-role="company" data-nav="company-dashboard">Company Portal</button>
          <button type="button" class="role-switch-btn ${r === 'admin' ? 'active' : ''}" data-switch-role="admin" data-nav="admin-dashboard">Admin Dashboard</button>
        </div>

        <!-- Phone / Tablet Parent -> Child Portal Switcher -->
        <div class="top-dropdown proto-mobile-parent ${portalsOpen ? 'open' : ''}">
          <button type="button" class="proto-parent-btn" data-toggle-dropdown="portals" aria-expanded="${portalsOpen}">
            <span class="proto-parent-kicker">${icon('layers')} Portal:</span>
            <strong>${activeLabel.replace(' Portal', '').replace(' Dashboard', '')}</strong>
            <span class="chevron-icon">${icon('chevronDown')}</span>
          </button>
          <div class="top-dropdown-menu top-dropdown-left" role="menu">
            <div class="dropdown-group-label">Select Active Portal (Parent &rarr; Child)</div>
            <button type="button" class="dropdown-child-item ${r === 'guest' ? 'active' : ''}" data-switch-role="guest" data-nav="landing">
              <span class="child-icon">${icon('home')}</span>
              <span class="child-text"><strong>Landing / Public</strong><small>Hero, internships &amp; partner companies</small></span>
              ${r === 'guest' ? `<span class="child-check">${icon('check')}</span>` : ''}
            </button>
            <button type="button" class="dropdown-child-item ${r === 'student' ? 'active' : ''}" data-switch-role="student" data-nav="student-dashboard">
              <span class="child-icon">${icon('graduation')}</span>
              <span class="child-text"><strong>Student Portal</strong><small>Dashboard, profile &amp; applications</small></span>
              ${r === 'student' ? `<span class="child-check">${icon('check')}</span>` : ''}
            </button>
            <button type="button" class="dropdown-child-item ${r === 'company' ? 'active' : ''}" data-switch-role="company" data-nav="company-dashboard">
              <span class="child-icon">${icon('building')}</span>
              <span class="child-text"><strong>Company Portal</strong><small>Post roles &amp; review applicants</small></span>
              ${r === 'company' ? `<span class="child-check">${icon('check')}</span>` : ''}
            </button>
            <button type="button" class="dropdown-child-item ${r === 'admin' ? 'active' : ''}" data-switch-role="admin" data-nav="admin-dashboard">
              <span class="child-icon">${icon('shield')}</span>
              <span class="child-text"><strong>Admin Dashboard</strong><small>Analytics &amp; moderation</small></span>
              ${r === 'admin' ? `<span class="child-check">${icon('check')}</span>` : ''}
            </button>
            <div class="dropdown-divider"></div>
            <button type="button" class="dropdown-child-item ${r === 'design-system' ? 'active' : ''}" data-switch-role="design-system" data-nav="design-system">
              <span class="child-icon">${icon('palette')}</span>
              <span class="child-text"><strong>Design System &amp; Mobile Simulator</strong><small>Interactive 390px iPhone preview</small></span>
              ${r === 'design-system' ? `<span class="child-check">${icon('check')}</span>` : ''}
            </button>
          </div>
        </div>
      </div>

      <div class="prototype-bar-right">
        <button type="button" class="proto-action-btn" data-toggle-theme title="Toggle Light / Dark Theme" aria-label="Toggle Light / Dark Theme">
          ${UIState.theme === 'dark' ? icon('sun') : icon('moon')}
          <span class="hide-xs">${UIState.theme === 'dark' ? 'Light' : 'Dark'}</span>
        </button>

        <button type="button" class="proto-action-btn hide-xs" data-switch-role="design-system" data-nav="design-system">
          ${icon('palette')}
          <span>Design System &amp; Mobile</span>
        </button>

        <button type="button" class="proto-action-btn hide-xs" id="reset-demo-btn">
          Reset Demo
        </button>

        <button type="button" class="proto-action-btn" id="hide-proto-bar-btn" title="Hide top review bar">
          ${icon('x')}
          <span class="hide-xs">Hide Bar</span>
        </button>

        <!-- Tools dropdown for Mobile / Compact views -->
        <div class="top-dropdown ${toolsOpen ? 'open' : ''} hide-desktop">
          <button type="button" class="proto-action-btn proto-parent-tools" data-toggle-dropdown="tools" aria-expanded="${toolsOpen}">
            ${icon('sliders')}
            <span>Tools</span>
            <span class="chevron-icon">${icon('chevronDown')}</span>
          </button>
          <div class="top-dropdown-menu top-dropdown-right" role="menu">
            <div class="dropdown-group-label">Prototype &amp; UI Tools</div>
            <button type="button" class="dropdown-child-item ${r === 'design-system' ? 'active' : ''}" data-switch-role="design-system" data-nav="design-system">
              <span class="child-icon">${icon('palette')}</span>
              <span class="child-text"><strong>Design System &amp; Mobile</strong><small>Tokens, components &amp; phone frame</small></span>
            </button>
            <button type="button" class="dropdown-child-item" data-skill-check="${firstJobId}">
              <span class="child-icon">${icon('sparkles')}</span>
              <span class="child-text"><strong>Skill-Gap Checker</strong><small>Interactive skill readiness score</small></span>
            </button>
            <button type="button" class="dropdown-child-item" data-toggle-theme>
              <span class="child-icon">${UIState.theme === 'dark' ? icon('sun') : icon('moon')}</span>
              <span class="child-text"><strong>Switch to ${UIState.theme === 'dark' ? 'Light' : 'Dark'} Mode</strong><small>Toggle interface theme</small></span>
            </button>
            <div class="dropdown-divider"></div>
            <button type="button" class="dropdown-child-item dropdown-child-danger" id="reset-demo-btn-mobile">
              <span class="child-icon">${icon('trash')}</span>
              <span class="child-text"><strong>Reset Demo Data</strong><small>Restore initial sample data</small></span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderPortalShell(contentHtml) {
  const role = AppState.role;
  const route = AppState.currentRoute;
  const student = getStudent(AppState.currentStudentId);
  const company = getCompany(AppState.currentCompanyId);

  let navItems = [];
  let roleLabel = '';
  let profileBadgeHtml = '';

  if (role === 'student') {
    roleLabel = 'Student Account';
    const appCount = AppState.applications.filter(a => a.studentId === student.id).length;
    const savedCount = AppState.savedJobIds.length;
    navItems = [
      { id: 'student-dashboard', label: 'Dashboard', icon: 'home' },
      { id: 'student-jobs', label: 'Find Jobs', icon: 'search' },
      { id: 'student-applications', label: 'My Applications', icon: 'fileText', count: appCount },
      { id: 'student-saved', label: 'Saved Jobs', icon: 'bookmark', count: savedCount },
      { id: 'student-profile', label: 'My Profile', icon: 'user' }
    ];
    profileBadgeHtml = `
      <div class="items-center" style="gap:10px;">
        <div class="user-avatar" style="width:36px;height:36px;font-size:0.8rem;">${escapeHtml(student.initials)}</div>
        <div class="text-xs">
          <div class="font-semibold" style="color:var(--color-secondary);">${escapeHtml(student.fullName)}</div>
          <div class="text-muted">University Student</div>
        </div>
      </div>
    `;
  } else if (role === 'company') {
    roleLabel = 'Employer Portal';
    const myJobIds = new Set(AppState.jobs.filter(j => j.companyId === company.id).map(j => j.id));
    const appCount = AppState.applications.filter(a => myJobIds.has(a.jobId)).length;
    navItems = [
      { id: 'company-dashboard', label: 'Company Dashboard', icon: 'home' },
      { id: 'company-post-job', label: 'Post a Job', icon: 'plus' },
      { id: 'company-applicants', label: 'Manage Applicants', icon: 'users', count: appCount }
    ];
    profileBadgeHtml = `
      <div class="items-center" style="gap:10px;">
        ${renderCompanyLogo(company, 'sm')}
        <div class="text-xs">
          <div class="font-semibold" style="color:var(--color-secondary);">${escapeHtml(company.name)}</div>
          <div class="text-muted">Verified Employer</div>
        </div>
      </div>
    `;
  } else if (role === 'admin') {
    roleLabel = 'Administrator';
    navItems = [
      { id: 'admin-dashboard', label: 'Overview & Stats', icon: 'barChart', adminTab: 'overview' },
      { id: 'admin-students', label: 'Manage Students', icon: 'graduation', adminTab: 'students' },
      { id: 'admin-companies', label: 'Manage Companies', icon: 'building', adminTab: 'companies' },
      { id: 'admin-jobs', label: 'Manage Job Postings', icon: 'briefcase', adminTab: 'jobs' },
      { id: 'admin-categories', label: 'Manage Categories', icon: 'layers', adminTab: 'categories' }
    ];
    profileBadgeHtml = `
      <div class="items-center" style="gap:10px;">
        <div class="user-avatar" style="width:36px;height:36px;font-size:0.8rem;background:var(--color-secondary);">AD</div>
        <div class="text-xs">
          <div class="font-semibold" style="color:var(--color-secondary);">Admin Console</div>
          <div class="text-muted">University Career Center</div>
        </div>
      </div>
    `;
  }

  return `
    <div class="portal-shell">
      <div class="sidebar-backdrop ${UIState.sidebarOpen ? 'open' : ''}" id="sidebar-backdrop"></div>
      <aside class="portal-sidebar ${UIState.sidebarOpen ? 'open' : ''}">
        <div class="sidebar-brand">
          ${renderBrandLogo(true)}
          <div><span class="sidebar-role-pill">${roleLabel}</span></div>
        </div>

        <nav class="sidebar-nav" aria-label="Portal Navigation">
          ${navItems.map(item => {
            const isActive = role === 'admin'
              ? UIState.adminTab === item.adminTab
              : route === item.id || (route === 'student-job-details' && item.id === 'student-jobs');
            return `
              <button type="button"
                class="sidebar-item ${isActive ? 'active' : ''}"
                ${item.adminTab ? `data-admin-tab="${item.adminTab}"` : `data-nav="${item.id}"`}>
                <span class="sidebar-item-left">${icon(item.icon)} ${escapeHtml(item.label)}</span>
                ${typeof item.count === 'number' ? `<span class="sidebar-count">${item.count}</span>` : ''}
              </button>
            `;
          }).join('')}
        </nav>

        <div class="sidebar-footer">
          <button type="button" class="sidebar-item" data-logout-btn data-switch-role="guest" data-nav="landing">
            <span class="sidebar-item-left">${icon('logout')} Sign Out / Public Site</span>
          </button>
        </div>
      </aside>

      <div class="portal-main">
        <header class="portal-topbar">
          <div class="items-center" style="gap:12px;">
            <button type="button" class="mobile-menu-toggle" id="portal-mobile-toggle" aria-label="Open Navigation">
              ${icon('menu')}
            </button>
            <span class="text-sm font-medium text-muted">${roleLabel}</span>
            <span class="badge ${window.ApiClient && window.ApiClient.isOnline ? 'badge-green' : 'badge-navy'} hide-xs" style="font-size:0.68rem;">
              ${window.ApiClient && window.ApiClient.isOnline ? 'API Live • SQLite' : 'Offline Mode'}
            </span>
          </div>
          <div class="items-center" style="gap:12px;">
            <button type="button" class="btn btn-ghost btn-icon theme-toggle-btn" data-toggle-theme aria-label="Toggle dark mode" title="Toggle Theme">
              ${UIState.theme === 'dark' ? icon('sun') : icon('moon')}
            </button>
            ${profileBadgeHtml}
          </div>
        </header>

        <main class="portal-content ${role === 'student' ? 'has-mobile-bottom-nav' : ''}">
          ${contentHtml}
        </main>

        ${role === 'student' ? `
          <nav class="portal-mobile-bottom-nav" aria-label="Student Mobile Navigation">
            <button type="button" class="${route === 'student-dashboard' ? 'active' : ''}" data-nav="student-dashboard">
              ${icon('home')}<span>Home</span>
            </button>
            <button type="button" class="${route === 'student-jobs' || route === 'student-job-details' ? 'active' : ''}" data-nav="student-jobs">
              ${icon('search')}<span>Jobs</span>
            </button>
            <button type="button" class="${route === 'student-applications' ? 'active' : ''}" data-nav="student-applications">
              ${icon('fileText')}<span>Applied</span>
            </button>
            <button type="button" class="${route === 'student-saved' ? 'active' : ''}" data-nav="student-saved">
              ${icon('bookmark')}<span>Saved</span>
            </button>
            <button type="button" class="${route === 'student-profile' ? 'active' : ''}" data-nav="student-profile">
              ${icon('user')}<span>Profile</span>
            </button>
          </nav>
        ` : ''}
      </div>
    </div>
  `;
}

function renderApp() {
  applyTheme();
  applyDevbarState();
  const root = document.getElementById('app-root');
  const route = AppState.currentRoute;
  const role = AppState.role;
  let bodyHtml = '';

  if (role === 'design-system' || route === 'design-system') {
    bodyHtml = renderDesignSystemPage(UIState.mobilePreviewTab);
  } else if (role === 'guest') {
    if (route === 'public-jobs') bodyHtml = renderFindJobsPage(true);
    else if (route === 'public-job-details') bodyHtml = renderJobDetailsPage(true);
    else if (route === 'companies') bodyHtml = renderCompaniesDirectoryPage();
    else if (route === 'about') bodyHtml = renderAboutPage();
    else bodyHtml = renderLandingPage();
  } else if (role === 'student') {
    let page = '';
    if (route === 'student-jobs') page = renderFindJobsPage(false);
    else if (route === 'student-job-details') page = renderJobDetailsPage(false);
    else if (route === 'student-profile') page = renderStudentProfilePage();
    else if (route === 'student-applications') page = renderMyApplicationsPage(UIState.appStatusTab);
    else if (route === 'student-saved') page = renderSavedJobsPage();
    else page = renderStudentDashboard();
    bodyHtml = renderPortalShell(page);
  } else if (role === 'company') {
    let page = '';
    if (route === 'company-post-job') page = renderPostJobPage();
    else if (route === 'company-applicants') page = renderManageApplicantsPage(UIState.applicantJobFilter, UIState.applicantStatusFilter);
    else page = renderCompanyDashboard();
    bodyHtml = renderPortalShell(page);
  } else if (role === 'admin') {
    bodyHtml = renderPortalShell(renderAdminDashboard(UIState.adminTab, UIState.adminSearch));
  }

  root.innerHTML = renderPrototypeBar() + bodyHtml + `
    <button type="button" class="scroll-top-btn" id="scroll-top-btn" aria-label="Scroll to top" title="Back to top">
      ${icon('arrowUp')}
    </button>
  `;
  attachDynamicHandlers();
}

function handleApplicantDecision(appId, decision) {
  const app = AppState.applications.find(a => a.id === appId);
  if (!app) return;
  const stu = getStudent(app.studentId);
  const defaultNote = decision === 'Accepted'
    ? 'Accepted by Hiring Team — Interview details will follow via email'
    : 'Application Not Selected';

  openModal({
    title: `${decision === 'Accepted' ? 'Accept' : 'Reject'} Candidate — ${stu.fullName}`,
    bodyHtml: `
      <form id="applicant-decision-form">
        <p class="text-sm text-muted mb-md">Mark <strong>${escapeHtml(stu.fullName)}</strong>'s application as <strong>${decision}</strong>. This update is saved to the database and visible in the student's timeline.</p>
        <div class="form-group">
          <label class="form-label">Feedback / Interview Note (Optional)</label>
          <textarea class="form-control" id="decision-note-input" placeholder="e.g. Interview scheduled for Monday at 2:00 PM...">${escapeHtml(defaultNote)}</textarea>
        </div>
        <div class="flex" style="justify-content:flex-end;gap:8px;">
          <button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button>
          <button type="submit" class="btn ${decision === 'Accepted' ? 'btn-success' : 'btn-danger'}">
            ${decision === 'Accepted' ? 'Confirm Accept' : 'Confirm Reject'}
          </button>
        </div>
      </form>
    `
  });

  document.getElementById('applicant-decision-form').onsubmit = (e) => {
    e.preventDefault();
    const note = document.getElementById('decision-note-input').value.trim() || defaultNote;
    app.status = decision;
    app.timeline.push({
      date: new Date().toISOString().slice(0, 10),
      label: note
    });
    saveAppState();
    if (window.ApiClient) window.ApiClient.updateApplicationStatus(app.id, app.status, app.timeline);
    closeModal();
    showToast(`${stu.fullName} marked as ${decision}.`, decision === 'Accepted' ? 'success' : 'info');
    renderApp();
  };
}

function attachDynamicHandlers() {
  // Public mobile menu toggle
  const pubToggle = document.getElementById('public-mobile-toggle');
  if (pubToggle) {
    pubToggle.onclick = () => {
      UIState.mobileNavOpen = !UIState.mobileNavOpen;
      UIState.openDropdown = null;
      renderApp();
    };
  }

  // Portal mobile sidebar toggle
  const portalToggle = document.getElementById('portal-mobile-toggle');
  if (portalToggle) {
    portalToggle.onclick = () => {
      UIState.sidebarOpen = !UIState.sidebarOpen;
      renderApp();
    };
  }
  const backdrop = document.getElementById('sidebar-backdrop');
  if (backdrop) {
    backdrop.onclick = () => {
      UIState.sidebarOpen = false;
      renderApp();
    };
  }

  // Auth triggers
  const loginBtn = document.getElementById('open-login-btn');
  if (loginBtn) loginBtn.onclick = () => openAuthModal('login');
  const signupBtn = document.getElementById('open-signup-btn');
  if (signupBtn) signupBtn.onclick = () => openAuthModal('signup');

  // Reset demo data
  const handleResetDemo = () => {
    showConfirmDialog({
      title: 'Reset Demo Data',
      message: 'Restore all sample jobs, applications, saved jobs, and university student profiles to their defaults?',
      confirmLabel: 'Reset Data',
      onConfirm: async () => {
        if (window.ApiClient && window.ApiClient.isOnline) {
          await window.ApiClient.resetDatabase();
        } else {
          resetAppState();
        }
        UIState.appStatusTab = 'All';
        UIState.applicantJobFilter = 'All';
        UIState.applicantStatusFilter = 'All';
        UIState.adminTab = 'overview';
        UIState.adminSearch = '';
        showToast('Demo data restored to defaults.', 'info');
        renderApp();
      }
    });
  };
  const resetBtn = document.getElementById('reset-demo-btn');
  if (resetBtn) resetBtn.onclick = handleResetDemo;
  const resetBtnMobile = document.getElementById('reset-demo-btn-mobile');
  if (resetBtnMobile) resetBtnMobile.onclick = handleResetDemo;

  // Toggle/Hide prototype review bar
  const hideProtoBtn = document.getElementById('hide-proto-bar-btn');
  if (hideProtoBtn) {
    hideProtoBtn.onclick = () => {
      UIState.showPrototypeBar = false;
      applyDevbarState();
      renderApp();
      showToast('Top review bar hidden.', 'info');
    };
  }
  const footerToggleBtn = document.getElementById('footer-toggle-proto-btn');
  if (footerToggleBtn) {
    footerToggleBtn.onclick = () => {
      UIState.showPrototypeBar = !UIState.showPrototypeBar;
      applyDevbarState();
      renderApp();
      showToast(UIState.showPrototypeBar ? 'Top review bar shown.' : 'Top review bar hidden.', 'info');
    };
  }

  // Hero search form
  const heroForm = document.getElementById('hero-search-form');
  if (heroForm) {
    heroForm.onsubmit = (e) => {
      e.preventDefault();
      AppState.jobFilters.search = document.getElementById('hero-search-input').value;
      AppState.jobFilters.location = document.getElementById('hero-location-select').value;
      AppState.currentRoute = 'public-jobs';
      saveAppState();
      renderApp();
    };
  }

  // Find Jobs search & filters
  const jobSearchInput = document.getElementById('job-search-input');
  if (jobSearchInput) {
    jobSearchInput.oninput = (e) => {
      AppState.jobFilters.search = e.target.value;
      saveAppState();
      const pos = e.target.selectionStart;
      renderApp();
      const refreshed = document.getElementById('job-search-input');
      if (refreshed) {
        refreshed.focus();
        refreshed.setSelectionRange(pos, pos);
      }
    };
  }
  const bindFilter = (id, key) => {
    const el = document.getElementById(id);
    if (el) {
      el.onchange = (e) => {
        AppState.jobFilters[key] = e.target.value;
        saveAppState();
        renderApp();
      };
    }
  };
  bindFilter('filter-category', 'category');
  bindFilter('filter-location', 'location');
  bindFilter('filter-jobtype', 'jobType');
  bindFilter('filter-experience', 'experience');
  bindFilter('filter-skill', 'skill');

  ['reset-job-filters-btn', 'clear-filters-link', 'empty-reset-filters-btn'].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.onclick = () => {
        AppState.jobFilters = { search: '', category: 'All', location: 'All', jobType: 'All', experience: 'All', skill: '' };
        saveAppState();
        renderApp();
      };
    }
  });

  // Student Profile actions
  const addSkillForm = document.getElementById('add-skill-form');
  if (addSkillForm) {
    addSkillForm.onsubmit = (e) => {
      e.preventDefault();
      const val = document.getElementById('new-skill-input').value.trim();
      const stu = getStudent(AppState.currentStudentId);
      if (val && !stu.skills.includes(val)) {
        stu.skills.push(val);
        saveAppState();
        if (window.ApiClient) window.ApiClient.updateStudent(stu.id, { skills: stu.skills });
        showToast(`Added skill "${val}" to your profile.`);
        renderApp();
      }
    };
  }

  const cvInput = document.getElementById('cv-file-input');
  if (cvInput) {
    cvInput.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const stu = getStudent(AppState.currentStudentId);
      const fileSize = Math.max(1, Math.round(file.size / 1024)) + ' KB';
      const uploadedAt = new Date().toISOString().slice(0, 10);
      stu.cv = { fileName: file.name, fileSize, uploadedAt };
      saveAppState();
      if (window.ApiClient && window.ApiClient.isOnline) {
        const reader = new FileReader();
        reader.onload = () => {
          const base64 = String(reader.result || '').split(',')[1] || '';
          window.ApiClient.uploadCv(stu.id, { fileName: file.name, fileSize, uploadedAt, contentBase64: base64 })
            .then((res) => {
              if (res && res.cv) {
                stu.cv = res.cv;
                saveAppState();
              }
            })
            .catch(() => {});
        };
        reader.readAsDataURL(file);
      }
      showToast(`Uploaded CV: ${file.name}`);
      renderApp();
    };
  }

  const previewMyCv = document.getElementById('preview-my-cv-btn');
  if (previewMyCv) {
    previewMyCv.onclick = () => {
      const stu = getStudent(AppState.currentStudentId);
      openModal({
        title: `Resume Preview — ${stu.cv.fileName}`,
        bodyHtml: `
          <div class="card card-compact" style="background:var(--color-bg);box-shadow:none;">
            <h3>${escapeHtml(stu.fullName)}</h3>
            <p class="text-xs text-muted">${escapeHtml(stu.university)} • ${escapeHtml(stu.major)}</p>
            <p class="text-sm mt-md">${escapeHtml(stu.bio)}</p>
            <div class="mt-md"><strong>Skills:</strong> ${stu.skills.map(escapeHtml).join(', ')}</div>
          </div>
        `,
        footerHtml: `<button type="button" class="btn btn-primary" onclick="closeModal()">Done</button>`
      });
    };
  }

  const removeMyCv = document.getElementById('remove-my-cv-btn');
  if (removeMyCv) {
    removeMyCv.onclick = () => {
      showConfirmDialog({
        title: 'Remove Uploaded CV',
        message: 'Are you sure you want to remove your current CV file? You can upload a replacement anytime.',
        confirmLabel: 'Remove CV',
        danger: true,
        onConfirm: () => {
          const stu = getStudent(AppState.currentStudentId);
          stu.cv = null;
          saveAppState();
          if (window.ApiClient) window.ApiClient.updateStudent(stu.id, { cv: null });
          showToast('CV removed from profile.', 'info');
          renderApp();
        }
      });
    };
  }

  const editProfileBtn = document.getElementById('edit-student-profile-btn');
  if (editProfileBtn) {
    editProfileBtn.onclick = () => {
      const stu = getStudent(AppState.currentStudentId);
      openModal({
        title: 'Edit Student Profile',
        bodyHtml: `
          <form id="edit-profile-form">
            <div class="form-group">
              <label class="form-label">Full Name</label>
              <input type="text" class="form-control" id="ep-name" value="${escapeHtml(stu.fullName)}" required />
            </div>
            <div class="grid grid-2">
              <div class="form-group">
                <label class="form-label">University</label>
                <input type="text" class="form-control" id="ep-uni" value="${escapeHtml(stu.university)}" required />
              </div>
              <div class="form-group">
                <label class="form-label">Major</label>
                <input type="text" class="form-control" id="ep-major" value="${escapeHtml(stu.major)}" required />
              </div>
            </div>
            <div class="grid grid-2">
              <div class="form-group">
                <label class="form-label">Year / Class</label>
                <input type="text" class="form-control" id="ep-year" value="${escapeHtml(stu.year)}" />
              </div>
              <div class="form-group">
                <label class="form-label">GPA</label>
                <input type="text" class="form-control" id="ep-gpa" value="${escapeHtml(stu.gpa)}" />
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Headline</label>
              <input type="text" class="form-control" id="ep-headline" value="${escapeHtml(stu.headline)}" />
            </div>
            <div class="form-group">
              <label class="form-label">About / Bio</label>
              <textarea class="form-control" id="ep-bio">${escapeHtml(stu.bio)}</textarea>
            </div>
            <button type="submit" class="btn btn-primary btn-block">Save Profile Changes</button>
          </form>
        `
      });
      document.getElementById('edit-profile-form').onsubmit = (e) => {
        e.preventDefault();
        stu.fullName = document.getElementById('ep-name').value.trim();
        stu.initials = stu.fullName.split(' ').map(x => x[0]).join('').slice(0, 2).toUpperCase();
        stu.university = document.getElementById('ep-uni').value.trim();
        stu.major = document.getElementById('ep-major').value.trim();
        stu.year = document.getElementById('ep-year').value.trim();
        stu.gpa = document.getElementById('ep-gpa').value.trim();
        stu.headline = document.getElementById('ep-headline').value.trim();
        stu.bio = document.getElementById('ep-bio').value.trim();
        saveAppState();
        if (window.ApiClient) window.ApiClient.updateStudent(stu.id, stu);
        closeModal();
        showToast('Student profile updated successfully!');
        renderApp();
      };
    };
  }

  const addExpBtn = document.getElementById('add-exp-btn');
  if (addExpBtn) {
    addExpBtn.onclick = () => {
      openModal({
        title: 'Add Work Experience',
        bodyHtml: `
          <form id="add-exp-form">
            <div class="form-group">
              <label class="form-label">Role / Title</label>
              <input type="text" class="form-control" id="ex-role" placeholder="e.g. Web Development Intern" required />
            </div>
            <div class="form-group">
              <label class="form-label">Organization / Company</label>
              <input type="text" class="form-control" id="ex-org" placeholder="e.g. University Tech Lab / Startup" required />
            </div>
            <div class="form-group">
              <label class="form-label">Period</label>
              <input type="text" class="form-control" id="ex-period" placeholder="e.g. Jun 2026 – Sep 2026" required />
            </div>
            <div class="form-group">
              <label class="form-label">Summary</label>
              <textarea class="form-control" id="ex-details" placeholder="What did you build or achieve?"></textarea>
            </div>
            <button type="submit" class="btn btn-primary btn-block">Add Experience</button>
          </form>
        `
      });
      document.getElementById('add-exp-form').onsubmit = (e) => {
        e.preventDefault();
        const stu = getStudent(AppState.currentStudentId);
        stu.experience.unshift({
          role: document.getElementById('ex-role').value.trim(),
          org: document.getElementById('ex-org').value.trim(),
          period: document.getElementById('ex-period').value.trim(),
          details: document.getElementById('ex-details').value.trim()
        });
        saveAppState();
        if (window.ApiClient) window.ApiClient.updateStudent(stu.id, { experience: stu.experience });
        closeModal();
        showToast('Work experience added.');
        renderApp();
      };
    };
  }

  const addProjBtn = document.getElementById('add-project-btn');
  if (addProjBtn) {
    addProjBtn.onclick = () => {
      openModal({
        title: 'Add Portfolio Project',
        bodyHtml: `
          <form id="add-proj-form">
            <div class="form-group">
              <label class="form-label">Project Name</label>
              <input type="text" class="form-control" id="pr-name" placeholder="e.g. Smart Attendance System" required />
            </div>
            <div class="form-group">
              <label class="form-label">Tech Stack</label>
              <input type="text" class="form-control" id="pr-tech" placeholder="e.g. Node.js, MySQL, React" required />
            </div>
            <div class="form-group">
              <label class="form-label">Repository / Live URL</label>
              <input type="text" class="form-control" id="pr-link" placeholder="github.com/username/repo" />
            </div>
            <div class="form-group">
              <label class="form-label">Description</label>
              <textarea class="form-control" id="pr-summary" required></textarea>
            </div>
            <button type="submit" class="btn btn-primary btn-block">Add Project</button>
          </form>
        `
      });
      document.getElementById('add-proj-form').onsubmit = (e) => {
        e.preventDefault();
        const stu = getStudent(AppState.currentStudentId);
        stu.projects.unshift({
          name: document.getElementById('pr-name').value.trim(),
          tech: document.getElementById('pr-tech').value.trim(),
          link: document.getElementById('pr-link').value.trim() || 'github.com/student-dev',
          summary: document.getElementById('pr-summary').value.trim()
        });
        saveAppState();
        if (window.ApiClient) window.ApiClient.updateStudent(stu.id, { projects: stu.projects });
        closeModal();
        showToast('Project added to your portfolio!');
        renderApp();
      };
    };
  }

  // Company: Post a Job Form
  const postJobForm = document.getElementById('post-job-form');
  if (postJobForm) {
    postJobForm.onsubmit = (e) => {
      e.preventDefault();
      const newJob = {
        id: 'job-' + Date.now(),
        companyId: AppState.currentCompanyId,
        title: document.getElementById('pj-title').value.trim(),
        category: document.getElementById('pj-category').value,
        location: document.getElementById('pj-location').value.trim(),
        jobType: document.getElementById('pj-type').value,
        experienceLevel: document.getElementById('pj-exp').value,
        salary: document.getElementById('pj-salary').value.trim(),
        postedDate: new Date().toISOString().slice(0, 10),
        deadline: document.getElementById('pj-deadline').value,
        featured: true,
        status: 'Active',
        skills: document.getElementById('pj-skills').value.split(',').map(s => s.trim()).filter(Boolean),
        description: document.getElementById('pj-description').value.trim(),
        responsibilities: ['Collaborate with cross-functional engineering and product teams.', 'Deliver clean, well-documented code and weekly progress demos.'],
        qualifications: document.getElementById('pj-qualifications').value.split('\n').map(s => s.trim()).filter(Boolean)
      };
      AppState.jobs.unshift(newJob);
      saveAppState();
      if (window.ApiClient) window.ApiClient.createJob(newJob);
      showToast(`Job "${newJob.title}" published live!`);
      AppState.currentRoute = 'company-dashboard';
      renderApp();
    };
  }

  // Company: Edit Company Modal
  const editCompBtn = document.getElementById('edit-company-profile-btn');
  if (editCompBtn) {
    editCompBtn.onclick = () => {
      const comp = getCompany(AppState.currentCompanyId);
      openModal({
        title: 'Edit Company Profile',
        bodyHtml: `
          <form id="edit-company-form">
            <div class="form-group">
              <label class="form-label">Company Name</label>
              <input type="text" class="form-control" id="ec-name" value="${escapeHtml(comp.name)}" required />
            </div>
            <div class="grid grid-2">
              <div class="form-group">
                <label class="form-label">Industry</label>
                <input type="text" class="form-control" id="ec-ind" value="${escapeHtml(comp.industry)}" required />
              </div>
              <div class="form-group">
                <label class="form-label">Location</label>
                <input type="text" class="form-control" id="ec-loc" value="${escapeHtml(comp.location)}" required />
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Description</label>
              <textarea class="form-control" id="ec-desc">${escapeHtml(comp.description)}</textarea>
            </div>
            <button type="submit" class="btn btn-primary btn-block">Save Company Info</button>
          </form>
        `
      });
      document.getElementById('edit-company-form').onsubmit = (e) => {
        e.preventDefault();
        comp.name = document.getElementById('ec-name').value.trim();
        comp.industry = document.getElementById('ec-ind').value.trim();
        comp.location = document.getElementById('ec-loc').value.trim();
        comp.description = document.getElementById('ec-desc').value.trim();
        saveAppState();
        if (window.ApiClient) window.ApiClient.updateCompany(comp.id, comp);
        closeModal();
        showToast('Company profile updated.');
        renderApp();
      };
    };
  }

  // Company: Applicant Filters
  const appJobFilter = document.getElementById('applicant-job-filter');
  if (appJobFilter) {
    appJobFilter.onchange = (e) => {
      UIState.applicantJobFilter = e.target.value;
      renderApp();
    };
  }
  const appStatusFilter = document.getElementById('applicant-status-filter');
  if (appStatusFilter) {
    appStatusFilter.onchange = (e) => {
      UIState.applicantStatusFilter = e.target.value;
      renderApp();
    };
  }
  const resetAppFiltersBtn = document.getElementById('reset-applicant-filters-btn');
  if (resetAppFiltersBtn) {
    resetAppFiltersBtn.onclick = () => {
      UIState.applicantJobFilter = 'All';
      UIState.applicantStatusFilter = 'All';
      renderApp();
    };
  }

  // Admin: Search & Add Category
  const adminSearch = document.getElementById('admin-search-input');
  if (adminSearch) {
    adminSearch.oninput = (e) => {
      UIState.adminSearch = e.target.value;
      const pos = e.target.selectionStart;
      renderApp();
      const refreshed = document.getElementById('admin-search-input');
      if (refreshed) {
        refreshed.focus();
        refreshed.setSelectionRange(pos, pos);
      }
    };
  }
  const addCatForm = document.getElementById('add-category-form');
  if (addCatForm) {
    addCatForm.onsubmit = (e) => {
      e.preventDefault();
      const name = document.getElementById('new-cat-name').value.trim();
      const desc = document.getElementById('new-cat-desc').value.trim();
      const iconName = document.getElementById('new-cat-icon').value;
      const newCat = {
        id: 'cat-' + Date.now(),
        name,
        description: desc,
        icon: iconName,
        active: true
      };
      AppState.categories.push(newCat);
      saveAppState();
      if (window.ApiClient) window.ApiClient.createCategory(newCat);
      showToast(`Category "${name}" created.`);
      renderApp();
    };
  }
}

/* Global Delegated Click Listener */
document.addEventListener('click', (e) => {
  const authBtn = e.target.closest('[data-auth-modal]');
  if (authBtn) {
    UIState.openDropdown = null;
    UIState.mobileNavOpen = false;
    renderApp();
    openAuthModal(authBtn.dataset.authModal);
    return;
  }

  const dropToggle = e.target.closest('[data-toggle-dropdown]');
  if (dropToggle) {
    const id = dropToggle.dataset.toggleDropdown;
    UIState.openDropdown = UIState.openDropdown === id ? null : id;
    renderApp();
    return;
  }

  const accToggle = e.target.closest('[data-toggle-accordion]');
  if (accToggle) {
    const key = accToggle.dataset.toggleAccordion;
    UIState.mobileAccordions[key] = !UIState.mobileAccordions[key];
    renderApp();
    return;
  }

  const logoutBtn = e.target.closest('[data-logout-btn]');
  if (logoutBtn && window.ApiClient) {
    window.ApiClient.logout();
  }

  const roleSwitch = e.target.closest('[data-switch-role]');
  const navBtn = e.target.closest('[data-nav]');
  if (roleSwitch) {
    switchRole(roleSwitch.dataset.switchRole, roleSwitch.dataset.nav || null);
    return;
  }
  if (navBtn) {
    AppState.currentRoute = navBtn.dataset.nav;
    UIState.sidebarOpen = false;
    UIState.openDropdown = null;
    UIState.mobileNavOpen = false;
    saveAppState();
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const openJobBtn = e.target.closest('[data-open-job]');
  if (openJobBtn) {
    AppState.selectedJobId = openJobBtn.dataset.openJob;
    AppState.currentRoute = AppState.role === 'guest' ? 'public-job-details' : 'student-job-details';
    saveAppState();
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const quickSearch = e.target.closest('[data-quick-search]');
  if (quickSearch) {
    AppState.jobFilters.search = quickSearch.dataset.quickSearch;
    AppState.currentRoute = AppState.role === 'guest' ? 'public-jobs' : 'student-jobs';
    saveAppState();
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const filterCat = e.target.closest('[data-filter-cat]');
  if (filterCat) {
    AppState.jobFilters.category = filterCat.dataset.filterCat;
    AppState.currentRoute = AppState.role === 'guest' ? 'public-jobs' : 'student-jobs';
    saveAppState();
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const toggleSave = e.target.closest('[data-toggle-save]');
  if (toggleSave) {
    const jobId = toggleSave.dataset.toggleSave;
    const idx = AppState.savedJobIds.indexOf(jobId);
    if (idx >= 0) {
      AppState.savedJobIds.splice(idx, 1);
      showToast('Removed from Saved Jobs.', 'info');
    } else {
      AppState.savedJobIds.push(jobId);
      showToast('Job saved to your bookmarks!');
    }
    saveAppState();
    if (window.ApiClient) window.ApiClient.toggleSavedJob(AppState.currentStudentId, jobId);
    renderApp();
    return;
  }

  const applyBtn = e.target.closest('[data-apply-job]');
  if (applyBtn) {
    openApplyModal(applyBtn.dataset.applyJob);
    return;
  }

  const removeSkill = e.target.closest('[data-remove-skill]');
  if (removeSkill) {
    const sk = removeSkill.dataset.removeSkill;
    const stu = getStudent(AppState.currentStudentId);
    stu.skills = stu.skills.filter(s => s !== sk);
    saveAppState();
    if (window.ApiClient) window.ApiClient.updateStudent(stu.id, { skills: stu.skills });
    showToast(`Removed skill "${sk}".`, 'info');
    renderApp();
    return;
  }

  const appTab = e.target.closest('[data-app-tab]');
  if (appTab) {
    UIState.appStatusTab = appTab.dataset.appTab;
    renderApp();
    return;
  }

  const viewAppDetail = e.target.closest('[data-view-app-detail]');
  if (viewAppDetail) {
    const app = AppState.applications.find(a => a.id === viewAppDetail.dataset.viewAppDetail);
    if (!app) return;
    const job = getJob(app.jobId);
    const company = job ? getCompany(job.companyId) : { name: 'Company' };
    openModal({
      title: 'Application Details',
      bodyHtml: `
        <div class="flex-between mb-md">
          <div>
            <h3 style="font-size:1.1rem;">${escapeHtml(job ? job.title : 'Position')}</h3>
            <div class="text-xs text-muted">${escapeHtml(company.name)} • Applied ${formatDate(app.appliedDate)}</div>
          </div>
          ${statusBadge(app.status)}
        </div>
        <div class="mb-md">
          <div class="text-xs font-semibold text-muted">Submitted CV</div>
          <div class="text-sm font-medium mt-sm">${escapeHtml(app.cvUsed)}</div>
        </div>
        <div class="mb-md">
          <div class="text-xs font-semibold text-muted">Cover Note</div>
          <p class="text-sm mt-sm" style="background:var(--color-bg);padding:12px;border-radius:var(--radius-sm);">${escapeHtml(app.coverNote)}</p>
        </div>
        <div>
          <div class="text-xs font-semibold text-muted mb-sm" style="margin-bottom:8px;">Status Timeline</div>
          <div class="flex" style="flex-direction:column;gap:8px;">
            ${app.timeline.map(t => `
              <div class="items-center text-sm" style="gap:8px;">
                <span style="color:var(--color-primary);">${icon('checkCircle')}</span>
                <span><strong>${formatDate(t.date)}:</strong> ${escapeHtml(t.label)}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `,
      footerHtml: `
        <button type="button" class="btn btn-danger-outline" id="withdraw-app-btn">Withdraw Application</button>
        <button type="button" class="btn btn-primary" onclick="closeModal()">Close</button>
      `
    });
    document.getElementById('withdraw-app-btn').onclick = () => {
      closeModal();
      showConfirmDialog({
        title: 'Withdraw Application',
        message: 'Are you sure you want to withdraw this application? This action cannot be undone.',
        confirmLabel: 'Withdraw',
        danger: true,
        onConfirm: () => {
          AppState.applications = AppState.applications.filter(a => a.id !== app.id);
          saveAppState();
          if (window.ApiClient) window.ApiClient.deleteApplication(app.id);
          showToast('Application withdrawn.', 'info');
          renderApp();
        }
      });
    };
    return;
  }

  const previewCv = e.target.closest('[data-preview-cv]');
  if (previewCv) {
    openApplicantCvPreviewModal(previewCv.dataset.previewCv);
    return;
  }

  const decideApp = e.target.closest('[data-decide-app]');
  if (decideApp) {
    handleApplicantDecision(decideApp.dataset.decideApp, decideApp.dataset.decision);
    return;
  }

  const editCompanyJob = e.target.closest('[data-edit-company-job]');
  if (editCompanyJob) {
    const job = getJob(editCompanyJob.dataset.editCompanyJob);
    if (!job) return;
    openModal({
      title: `Edit Job — ${job.title}`,
      large: true,
      bodyHtml: `
        <form id="edit-job-form">
          <div class="form-group">
            <label class="form-label">Job Title <span class="req">*</span></label>
            <input type="text" class="form-control" id="ej-title" value="${escapeHtml(job.title)}" required />
          </div>
          <div class="grid grid-2">
            <div class="form-group">
              <label class="form-label">Category</label>
              <select class="form-control" id="ej-category">
                ${AppState.categories.filter(c => c.active).map(c => `<option value="${escapeHtml(c.name)}" ${c.name === job.category ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Location</label>
              <input type="text" class="form-control" id="ej-location" value="${escapeHtml(job.location)}" required />
            </div>
          </div>
          <div class="grid grid-3">
            <div class="form-group">
              <label class="form-label">Job Type</label>
              <select class="form-control" id="ej-type">
                ${['Internship', 'Full-time', 'Part-time'].map(t => `<option value="${t}" ${t === job.jobType ? 'selected' : ''}>${t}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Monthly Salary / Stipend</label>
              <input type="text" class="form-control" id="ej-salary" value="${escapeHtml(job.salary || '')}" />
            </div>
            <div class="form-group">
              <label class="form-label">Deadline</label>
              <input type="date" class="form-control" id="ej-deadline" value="${escapeHtml(job.deadline)}" required />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Required Skills (comma-separated)</label>
            <input type="text" class="form-control" id="ej-skills" value="${escapeHtml((job.skills || []).join(', '))}" />
          </div>
          <div class="form-group">
            <label class="form-label">Description</label>
            <textarea class="form-control" id="ej-description" required>${escapeHtml(job.description)}</textarea>
          </div>
          <button type="submit" class="btn btn-primary btn-block">Save Job Changes</button>
        </form>
      `
    });
    document.getElementById('edit-job-form').onsubmit = (ev) => {
      ev.preventDefault();
      job.title = document.getElementById('ej-title').value.trim();
      job.category = document.getElementById('ej-category').value;
      job.location = document.getElementById('ej-location').value.trim();
      job.jobType = document.getElementById('ej-type').value;
      job.salary = document.getElementById('ej-salary').value.trim();
      job.deadline = document.getElementById('ej-deadline').value;
      job.skills = document.getElementById('ej-skills').value.split(',').map(s => s.trim()).filter(Boolean);
      job.description = document.getElementById('ej-description').value.trim();
      saveAppState();
      if (window.ApiClient) window.ApiClient.updateJob(job.id, job);
      closeModal();
      showToast(`Updated "${job.title}".`);
      renderApp();
    };
    return;
  }

  const toggleJobStatus = e.target.closest('[data-toggle-job-status]');
  if (toggleJobStatus) {
    const job = getJob(toggleJobStatus.dataset.toggleJobStatus);
    if (job) {
      job.status = job.status === 'Active' ? 'Paused' : 'Active';
      saveAppState();
      if (window.ApiClient) window.ApiClient.updateJob(job.id, { status: job.status });
      showToast(`Job "${job.title}" is now ${job.status}.`, 'info');
      renderApp();
    }
    return;
  }

  const delCompanyJob = e.target.closest('[data-delete-company-job], [data-delete-admin-job]');
  if (delCompanyJob) {
    const id = delCompanyJob.dataset.deleteCompanyJob || delCompanyJob.dataset.deleteAdminJob;
    const job = getJob(id);
    showConfirmDialog({
      title: 'Delete Job Posting',
      message: `Are you sure you want to permanently delete "${job ? job.title : 'this job'}"?`,
      confirmLabel: 'Delete Job',
      danger: true,
      onConfirm: () => {
        AppState.jobs = AppState.jobs.filter(j => j.id !== id);
        saveAppState();
        if (window.ApiClient) window.ApiClient.deleteJob(id);
        showToast('Job posting deleted.', 'info');
        renderApp();
      }
    });
    return;
  }

  // Admin handlers
  const adminTabBtn = e.target.closest('[data-admin-tab]');
  if (adminTabBtn) {
    UIState.adminTab = adminTabBtn.dataset.adminTab;
    UIState.sidebarOpen = false;
    renderApp();
    return;
  }

  const toggleStu = e.target.closest('[data-toggle-student-status]');
  if (toggleStu) {
    const stu = getStudent(toggleStu.dataset.toggleStudentStatus);
    stu.status = stu.status === 'Active' ? 'Suspended' : 'Active';
    saveAppState();
    if (window.ApiClient) window.ApiClient.updateStudent(stu.id, { status: stu.status });
    showToast(`${stu.fullName} is now ${stu.status}.`, 'info');
    renderApp();
    return;
  }

  const delStu = e.target.closest('[data-delete-student]');
  if (delStu) {
    const id = delStu.dataset.deleteStudent;
    const stu = getStudent(id);
    showConfirmDialog({
      title: 'Remove Student Account',
      message: `Remove ${stu.fullName} from InternLens KH?`,
      confirmLabel: 'Remove',
      danger: true,
      onConfirm: () => {
        AppState.students = AppState.students.filter(s => s.id !== id);
        saveAppState();
        if (window.ApiClient) window.ApiClient.deleteStudent(id);
        showToast('Student account removed.', 'info');
        renderApp();
      }
    });
    return;
  }

  const verifyComp = e.target.closest('[data-verify-company]');
  if (verifyComp) {
    const comp = getCompany(verifyComp.dataset.verifyCompany);
    comp.verified = true;
    comp.status = 'Active';
    saveAppState();
    if (window.ApiClient) window.ApiClient.updateCompany(comp.id, { verified: true, status: 'Active' });
    showToast(`${comp.name} is now verified!`);
    renderApp();
    return;
  }

  const toggleComp = e.target.closest('[data-toggle-company-status]');
  if (toggleComp) {
    const comp = getCompany(toggleComp.dataset.toggleCompanyStatus);
    comp.status = comp.status === 'Active' ? 'Suspended' : 'Active';
    saveAppState();
    if (window.ApiClient) window.ApiClient.updateCompany(comp.id, { status: comp.status });
    showToast(`${comp.name} status set to ${comp.status}.`, 'info');
    renderApp();
    return;
  }

  const toggleCat = e.target.closest('[data-toggle-cat]');
  if (toggleCat) {
    const cat = AppState.categories.find(c => c.id === toggleCat.dataset.toggleCat);
    if (cat) {
      cat.active = !cat.active;
      saveAppState();
      if (window.ApiClient) window.ApiClient.updateCategory(cat.id, { active: cat.active });
      showToast(`Category "${cat.name}" ${cat.active ? 'enabled' : 'disabled'}.`, 'info');
      renderApp();
    }
    return;
  }

  const delCat = e.target.closest('[data-delete-cat]');
  if (delCat) {
    const id = delCat.dataset.deleteCat;
    showConfirmDialog({
      title: 'Delete Category',
      message: 'Remove this job category from the platform?',
      confirmLabel: 'Delete',
      danger: true,
      onConfirm: () => {
        AppState.categories = AppState.categories.filter(c => c.id !== id);
        saveAppState();
        if (window.ApiClient) window.ApiClient.deleteCategory(id);
        showToast('Category deleted.', 'info');
        renderApp();
      }
    });
    return;
  }

  const mobileTab = e.target.closest('[data-mobile-tab]');
  if (mobileTab) {
    UIState.mobilePreviewTab = mobileTab.dataset.mobileTab;
    renderApp();
    return;
  }

  if (e.target.closest('[data-toggle-theme]')) {
    UIState.openDropdown = null;
    toggleTheme();
    return;
  }

  if (e.target.closest('[data-toggle-mobile-filters]')) {
    UIState.mobileFiltersOpen = !UIState.mobileFiltersOpen;
    renderApp();
    return;
  }

  const jobViewBtn = e.target.closest('[data-job-view]');
  if (jobViewBtn) {
    UIState.jobViewMode = jobViewBtn.dataset.jobView;
    renderApp();
    return;
  }

  const skillCheckBtn = e.target.closest('[data-skill-check]');
  if (skillCheckBtn) {
    UIState.openDropdown = null;
    UIState.mobileNavOpen = false;
    renderApp();
    openSkillGapModal(skillCheckBtn.dataset.skillCheck);
    return;
  }

  const clearFilterBtn = e.target.closest('[data-clear-filter]');
  if (clearFilterBtn) {
    const key = clearFilterBtn.dataset.clearFilter;
    if (key === 'search' || key === 'skill') AppState.jobFilters[key] = '';
    else AppState.jobFilters[key] = 'All';
    saveAppState();
    if (window.ApiClient) window.ApiClient.toggleSavedJob(AppState.currentStudentId, jobId);
    renderApp();
    return;
  }

  if (e.target.closest('#scroll-top-btn')) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  // Close open dropdown if clicking outside of it
  if (UIState.openDropdown && !e.target.closest('.top-dropdown')) {
    UIState.openDropdown = null;
    renderApp();
  }
});

window.addEventListener('scroll', () => {
  const btn = document.getElementById('scroll-top-btn');
  if (btn) btn.classList.toggle('visible', window.scrollY > 360);
}, { passive: true });

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    if (UIState.openDropdown || UIState.mobileNavOpen) {
      UIState.openDropdown = null;
      UIState.mobileNavOpen = false;
      renderApp();
    }
  }
});

document.addEventListener('DOMContentLoaded', () => {
  applyTheme();
  const modalCloseBtn = document.getElementById('modal-close-btn');
  if (modalCloseBtn) modalCloseBtn.onclick = closeModal;
  const backdrop = document.getElementById('app-modal');
  if (backdrop) {
    backdrop.onclick = (e) => {
      if (e.target === backdrop) closeModal();
    };
  }
  renderApp();
  if (window.ApiClient) {
    window.ApiClient.hydrate().then(() => window.ApiClient.restoreSession());
  }
});
