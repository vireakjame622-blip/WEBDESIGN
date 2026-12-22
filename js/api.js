/* ==========================================================================
   InternLens KH – Frontend REST API Client (Connects SPA to Node.js + SQLite)
   ========================================================================== */

(function () {
  const TOKEN_KEY = 'internlens_auth_token';

  function getToken() {
    try {
      return localStorage.getItem(TOKEN_KEY) || '';
    } catch {
      return '';
    }
  }

  function setToken(token) {
    try {
      if (token) localStorage.setItem(TOKEN_KEY, token);
      else localStorage.removeItem(TOKEN_KEY);
    } catch {
      // ignore storage errors
    }
  }

  async function request(method, endpoint, body) {
    const headers = { 'Content-Type': 'application/json' };
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;

    const res = await fetch(endpoint, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || `Request failed (${res.status})`);
    }
    return data;
  }

  function fireAndSync(promise) {
    if (!window.ApiClient.isOnline) return;
    promise.catch((err) => {
      console.warn('[ApiClient sync warning]', err.message);
    });
  }

  window.ApiClient = {
    isOnline: false,
    getToken,
    setToken,

    async hydrate() {
      if (window.location.protocol === 'file:') return false;
      try {
        const studentId = window.AppState?.currentStudentId || 'stu-1';
        const remote = await request('GET', `/api/state?studentId=${encodeURIComponent(studentId)}`);
        if (remote && Array.isArray(remote.companies)) {
          window.ApiClient.isOnline = true;
          Object.assign(window.AppState, remote);
          window.saveAppState();
          if (typeof window.renderApp === 'function') window.renderApp();
          return true;
        }
      } catch (err) {
        console.info('[ApiClient] Running in offline/localStorage mode:', err.message);
      }
      return false;
    },

    async login({ email, password, role }) {
      const data = await request('POST', '/api/auth/login', { email, password, role });
      if (data.token) setToken(data.token);
      return data;
    },

    async register({ name, email, password, role }) {
      const data = await request('POST', '/api/auth/register', { name, email, password, role });
      if (data.token) setToken(data.token);
      await this.hydrate();
      return data;
    },

    async restoreSession() {
      if (!this.isOnline || !getToken()) return null;
      try {
        const res = await request('GET', '/api/auth/me');
        if (res && res.user) {
          if (res.user.studentId) window.AppState.currentStudentId = res.user.studentId;
          if (res.user.companyId) window.AppState.currentCompanyId = res.user.companyId;
          return res.user;
        }
      } catch {
        setToken('');
      }
      return null;
    },

    logout() {
      setToken('');
    },

    createJob(job) {
      fireAndSync(request('POST', '/api/jobs', job));
    },
    updateJob(id, patch) {
      fireAndSync(request('PATCH', `/api/jobs/${encodeURIComponent(id)}`, patch));
    },
    deleteJob(id) {
      fireAndSync(request('DELETE', `/api/jobs/${encodeURIComponent(id)}`));
    },

    updateCompany(id, patch) {
      fireAndSync(request('PATCH', `/api/companies/${encodeURIComponent(id)}`, patch));
    },

    updateStudent(id, patch) {
      fireAndSync(request('PATCH', `/api/students/${encodeURIComponent(id)}`, patch));
    },
    async uploadCv(id, { fileName, fileSize, uploadedAt, contentBase64 }) {
      if (!this.isOnline) return null;
      return request('POST', `/api/students/${encodeURIComponent(id)}/cv`, {
        fileName,
        fileSize,
        uploadedAt,
        contentBase64,
      });
    },
    deleteStudent(id) {
      fireAndSync(request('DELETE', `/api/students/${encodeURIComponent(id)}`));
    },

    toggleSavedJob(studentId, jobId) {
      fireAndSync(request('POST', '/api/saved-jobs/toggle', { studentId, jobId }));
    },

    createApplication(app) {
      fireAndSync(request('POST', '/api/applications', app));
    },
    updateApplicationStatus(id, status, timeline) {
      fireAndSync(request('PATCH', `/api/applications/${encodeURIComponent(id)}/status`, { status, timeline }));
    },
    deleteApplication(id) {
      fireAndSync(request('DELETE', `/api/applications/${encodeURIComponent(id)}`));
    },

    createCategory(cat) {
      fireAndSync(request('POST', '/api/categories', cat));
    },
    updateCategory(id, patch) {
      fireAndSync(request('PATCH', `/api/categories/${encodeURIComponent(id)}`, patch));
    },
    deleteCategory(id) {
      fireAndSync(request('DELETE', `/api/categories/${encodeURIComponent(id)}`));
    },

    async resetDatabase() {
      if (!this.isOnline) return false;
      const res = await request('POST', '/api/reset', {});
      if (res && res.state) {
        Object.assign(window.AppState, res.state);
        window.saveAppState();
      }
      return true;
    },
  };
})();
