# InternLens KH — Page & Code Guide

This guide explains **every page** in the InternLens KH platform, **where its code lives** (exact file, function, and line numbers), and **how the whole app fits together**.

---

## 1. How the App Works (Big Picture)

This project is a **Single-Page Application (SPA)** built with plain HTML, CSS, and JavaScript (no React, no backend server).

1. **`index.html`** is only a 45-line shell containing `<div id="app-root"></div>`, a shared modal container (`#app-modal`), and `<script>` tags loading all 8 JS files.
2. **`js/data.js`** loads the sample data (companies, jobs, students, applications) into `window.AppState` and saves changes to the browser's `localStorage`.
3. **`js/app.js`** runs `renderApp()` (line 334). It checks `AppState.role` (`guest`, `student`, `company`, `admin`, `design-system`) and `AppState.currentRoute`, calls the matching `render...Page()` function, puts the returned HTML inside `#app-root`, and then calls `attachDynamicHandlers()` (line 399) to wire up all buttons, forms, and filters.
4. **`styles.css`** controls all visual styling using centralized CSS variables in `:root` (lines 12–90).

```
index.html (#app-root)
   │
   ▼
js/app.js -> renderApp()
   ├── role = "guest"         -> js/pages-public.js (+ shared job pages in pages-student.js)
   ├── role = "student"       -> renderPortalShell() + js/pages-student.js
   ├── role = "company"       -> renderPortalShell() + js/pages-company.js
   ├── role = "admin"         -> renderPortalShell() + js/pages-admin.js
   └── role = "design-system" -> js/pages-design-system.js
```

---

## 2. All Pages & Where Their Code Lives

### A. Public Pages (`role: 'guest'`)

| Page | Route (`currentRoute`) | File | Function & Line | What It Shows |
|---|---|---|---|---|
| **Landing / Home Page** | `landing` | `js/pages-public.js` | `renderLandingPage()` (line 188) | Hero section, search bar, popular tags, stats, Hiring Student Talent logo strip, Popular Job Categories, Featured Internships, How It Works, Benefits Banner, Footer |
| **Browse Internships (Public)** | `public-jobs` | `js/pages-student.js` | `renderFindJobsPage(true)` (line 252) | Public job board with search, category/location/type/experience/skill filters, grid/list toggle |
| **Job Details (Public)** | `public-job-details` | `js/pages-student.js` | `renderJobDetailsPage(true)` (line 449) | Full job description, responsibilities, qualifications, skill match breakdown, Apply / Save buttons |
| **Partner Companies Directory** | `companies` | `js/pages-public.js` | `renderCompaniesDirectoryPage()` (line 439) | Grid of all 16 Cambodian partner companies with logos, industry, location, verified status, and open role counts |
| **About Page** | `about` | `js/pages-public.js` | `renderAboutPage()` (line 482) | Mission overview for students, employers, and university career centers |

**Shared Public Layout Helpers (`js/pages-public.js`):**
- **Top Navbar (Desktop + Mobile Menu):** `renderPublicNavbar(activeRoute)` (line 5)
- **Dark Charcoal Footer:** `renderFooter()` (line 122)
- **Login / Sign Up Modal:** `openAuthModal(mode)` (line 526)

---

### B. Student Portal (`role: 'student'`)

Wrapped inside `renderPortalShell()` in `js/app.js` (line 190), which adds the left sidebar, top bar, and mobile bottom navigation.

| Page | Route (`currentRoute`) | File | Function & Line | What It Shows |
|---|---|---|---|---|
| **Student Dashboard** | `student-dashboard` | `js/pages-student.js` | `renderStudentDashboard()` (line 31) | Greeting banner, 4 KPI cards (Applications, Under Review, Accepted, Saved), profile completion bar, recent applications, recommended internships |
| **Find Jobs / Internships** | `student-jobs` | `js/pages-student.js` | `renderFindJobsPage(false)` (line 252) | Filterable job list with active filter chips, skill match % pills, Save & Skill Check actions |
| **Job Details** | `student-job-details` | `js/pages-student.js` | `renderJobDetailsPage(false)` (line 449) | Full job breakdown, matched vs. missing skills, one-click Apply & Skill-Gap Checker |
| **My Profile & CV** | `student-profile` | `js/pages-student.js` | `renderStudentProfilePage()` (line 599) | Student bio, university/major/GPA, add/remove skills, CV upload zone, education, experience, portfolio projects |
| **My Applications** | `student-applications` | `js/pages-student.js` | `renderMyApplicationsPage(activeStatus)` (line 750) | Status tabs (`All`, `Pending`, `Under Review`, `Accepted`, `Rejected`), applications table, view timeline / withdraw |
| **Saved Jobs** | `student-saved` | `js/pages-student.js` | `renderSavedJobsPage()` (line 830) | Bookmarked internships with quick Apply or Remove |

**Student Helpers & Modals (`js/pages-student.js`):**
- **Apply to Job Modal:** `openApplyModal(jobId)` (line 857)
- **Job Filter Engine:** `getFilteredJobs()` (line 5)
- **Skill List Helper:** `getAllUniqueSkills()` (line 24)

---

### C. Company / Employer Portal (`role: 'company'`)

Wrapped inside `renderPortalShell()` in `js/app.js` (line 190). Currently logged in as `comp-1` (Wing Bank).

| Page | Route (`currentRoute`) | File | Function & Line | What It Shows |
|---|---|---|---|---|
| **Company Dashboard** | `company-dashboard` | `js/pages-company.js` | `renderCompanyDashboard()` (line 6) | Company KPIs (Active Jobs, Total Applicants, Pending Review, Accepted), recent applicants quick-actions, active job listings table |
| **Post / Edit a Job** | `company-post-job` | `js/pages-company.js` | `renderPostJobPage()` (line 152) | Form to publish a new internship/job (title, category, location, type, salary, deadline, skills, description, responsibilities, qualifications) |
| **Manage Applicants** | `company-applicants` | `js/pages-company.js` | `renderManageApplicantsPage(jobFilter, statusFilter)` (line 238) | Filter applicants by job or status, review applicant skills/GPA, Accept / Reject / Move to Under Review |

**Company Modals (`js/pages-company.js`):**
- **Applicant CV & Profile Preview Modal:** `openApplicantCvPreviewModal(appId)` (line 344)

---

### D. Admin Portal (`role: 'admin'`)

Wrapped inside `renderPortalShell()` in `js/app.js` (line 190). All admin tabs are rendered by `renderAdminDashboard()` in `js/pages-admin.js` (line 5).

| Section / Tab | Tab ID (`UIState.adminTab`) | File | Function & Line | What It Shows |
|---|---|---|---|---|
| **Platform Overview** | `overview` | `js/pages-admin.js` | `renderAdminOverviewSection()` (line 85) | Platform KPIs (Students, Companies, Jobs, Applications), category bar chart, monthly column chart, pending approvals alert |
| **Manage Students** | `students` | `js/pages-admin.js` | `renderAdminStudentsSection(q)` (line 197) | Searchable student table (`Vireak Jame`, `Lam Chikheang`, `Teramoto Ken`, `Phin Sophanea`), toggle Active/Suspended, remove account |
| **Manage Companies** | `companies` | `js/pages-admin.js` | `renderAdminCompaniesSection(q)` (line 267) | Searchable table of all 16 companies, Verify/Approve pending employers, view open jobs count |
| **Manage Jobs** | `jobs` | `js/pages-admin.js` | `renderAdminJobsSection(q)` (line 328) | Searchable table of all job postings, toggle Active/Paused/Closed, delete listing |
| **Manage Categories** | `categories` | `js/pages-admin.js` | `renderAdminCategoriesSection()` (line 386) | Add new job categories or enable/disable existing ones |

---

### E. Design System & Mobile Preview (`role: 'design-system'`)

| Page | Route (`currentRoute`) | File | Function & Line | What It Shows |
|---|---|---|---|---|
| **Design System & Mobile UI** | `design-system` | `js/pages-design-system.js` | `renderDesignSystemPage(mobileTab)` (line 5) | InternLens KH color swatches, typography scale, button/badge/input showcase, and interactive 390×760 mobile phone preview (`Home`, `Jobs`, `Applied`, `Profile`) |

---

## 3. Shared Files You Will Edit Most Often

| File | Purpose | Key Things Inside |
|---|---|---|
| **`styles.css`** | All styling & responsive layouts | `:root` colors/fonts/radii (lines 12–90), buttons/cards/badges, navbar, hero, portal sidebar, tables, modals, mobile breakpoints (`@media`) |
| **`js/data.js`** | All sample data & `localStorage` | `STORAGE_KEY` (line 6), `categories` (line 25), `companies` (line 34), `jobs` (line 261), `students` (line 596), `applications` (line 751) |
| **`js/components.js`** | Reusable UI components | `ICONS` SVG map (line 5), `renderBrandMark()` & `renderBrandLogo()` (lines 116–137), `renderCompanyLogo()` (line 181), `renderJobCard()` (line 203), `openSkillGapModal()` (line 288), `showToast()` (line 422), `openModal()` (line 441) |
| **`js/app.js`** | Routing & click/form handlers | `switchRole()` (line 45), `renderPrototypeBar()` (line 68), `renderPortalShell()` (line 190), `renderApp()` (line 334), `handleApplicantDecision()` (line 377), `attachDynamicHandlers()` (line 399) |
| **`assets/logos/`** | Company logo PNG files | 16 company logos (`wingbank.png`, `ababank.png`, `acleda.png`, `smart.png`, `cellcard.png`, `metfone.png`, `ezecom.png`, `pathmazing.png`, `nham24.png`, `slash.png`, `sabay.png`, `koompi.png`, `techostartup.png`, `bookmebus.png`, `camboticket.png`, `codingate.png`) |

---

## 4. Quick "How Do I Change...?" Cheat Sheet

- **Change colors, fonts, or corner radius:** Edit `:root` at the top of `styles.css` (lines 12–90).
- **Change the logo:** Edit `renderBrandMark()` / `renderBrandLogo()` in `js/components.js` (lines 116–137).
- **Add or edit a student, company, or job:** Edit `DEFAULT_DATA` in `js/data.js`, then bump `STORAGE_KEY` on line 6 (e.g., `v4` → `v5`) so your browser reloads the new default data.
- **Change what happens when a button is clicked:** Look inside `attachDynamicHandlers()` in `js/app.js` (starts at line 399).
- **Add a brand-new page:**
  1. Write a `renderMyNewPage()` function in the matching `js/pages-*.js` file.
  2. Add an `else if (route === 'my-new-page')` branch inside `renderApp()` in `js/app.js` (lines 334–375).
  3. Add a button/link with `data-nav="my-new-page"` in the navbar or sidebar.
