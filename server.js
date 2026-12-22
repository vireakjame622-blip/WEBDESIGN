'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { URL } = require('node:url');
const { db, seedDatabase, getFullState } = require('./backend/db');
const { hashPassword, verifyPassword, signToken, verifyToken } = require('./backend/auth');

const PORT = Number(process.env.PORT || 4000);
const HOST = process.env.HOST || '127.0.0.1';
const ROOT_DIR = __dirname;
const UPLOADS_DIR = path.resolve(ROOT_DIR, 'backend', 'uploads');
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

// Initialize & seed SQLite database on startup
seedDatabase(false);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function readJsonBody(req, maxBytes = 8 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (chunks.length === 0) return resolve({});
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

function getAuthUser(req) {
  const auth = req.headers.authorization || '';
  if (!auth.startsWith('Bearer ')) return null;
  return verifyToken(auth.slice(7).trim());
}

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function makeInitials(name) {
  return String(name || 'US')
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) || 'US';
}

function serveStatic(req, res, pathname) {
  // Uploaded CVs served from backend/uploads/
  if (pathname.startsWith('/uploads/')) {
    const rel = path.normalize(pathname.slice('/uploads/'.length)).replace(/^(\.\.[/\\])+/, '');
    const full = path.join(UPLOADS_DIR, rel);
    if (!full.startsWith(UPLOADS_DIR) || !fs.existsSync(full) || fs.statSync(full).isDirectory()) {
      res.writeHead(404);
      return res.end('File not found');
    }
    const ext = path.extname(full).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    return fs.createReadStream(full).pipe(res);
  }

  let cleanPath = pathname === '/' ? '/index.html' : pathname;
  // Block serving backend/ or hidden/private files
  if (cleanPath.startsWith('/backend') || cleanPath.startsWith('/.git') || cleanPath.startsWith('/internlen-motion')) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  const rel = path.normalize(cleanPath).replace(/^([/\\])/, '').replace(/^(\.\.[/\\])+/, '');
  const full = path.join(ROOT_DIR, rel);
  if (!full.startsWith(ROOT_DIR) || !fs.existsSync(full) || fs.statSync(full).isDirectory()) {
    res.writeHead(404);
    return res.end('Not found');
  }

  const ext = path.extname(full).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
  fs.createReadStream(full).pipe(res);
}

async function handleApi(req, res, url) {
  const { pathname, searchParams } = url;
  const method = req.method.toUpperCase();

  // 1. Health check
  if (method === 'GET' && pathname === '/api/health') {
    const stats = {
      companies: db.prepare('SELECT COUNT(*) AS c FROM companies').get().c,
      jobs: db.prepare('SELECT COUNT(*) AS c FROM jobs').get().c,
      students: db.prepare('SELECT COUNT(*) AS c FROM students').get().c,
      applications: db.prepare('SELECT COUNT(*) AS c FROM applications').get().c,
    };
    return sendJson(res, 200, { ok: true, database: 'sqlite', stats });
  }

  // 2. Full state hydration
  if (method === 'GET' && pathname === '/api/state') {
    const studentId = searchParams.get('studentId') || 'stu-1';
    return sendJson(res, 200, getFullState(studentId));
  }

  // 3. Auth: Login
  if (method === 'POST' && pathname === '/api/auth/login') {
    const body = await readJsonBody(req);
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');
    const requestedRole = body.role || null;

    let user = email ? db.prepare('SELECT * FROM users WHERE email = ?').get(email) : null;
    if (user && password && password !== '••••••••') {
      if (!verifyPassword(password, user.password_hash)) {
        return sendJson(res, 401, { error: 'Invalid email or password' });
      }
    }
    // Fallback to role demo account when using pre-filled demo login
    if (!user && requestedRole) {
      user = db.prepare('SELECT * FROM users WHERE role = ? ORDER BY id LIMIT 1').get(requestedRole);
    }
    if (!user) {
      return sendJson(res, 401, { error: 'Account not found' });
    }

    const token = signToken({
      userId: user.id,
      email: user.email,
      role: user.role,
      studentId: user.student_id,
      companyId: user.company_id,
    });
    return sendJson(res, 200, {
      token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        studentId: user.student_id,
        companyId: user.company_id,
      },
    });
  }

  // 4. Auth: Register (creates real SQLite user + student/company profile)
  if (method === 'POST' && pathname === '/api/auth/register') {
    const body = await readJsonBody(req);
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || 'password123');
    const name = String(body.name || '').trim();
    const role = body.role === 'company' ? 'company' : 'student';

    if (!email || !name) {
      return sendJson(res, 400, { error: 'Name and email are required' });
    }
    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
    if (existing) {
      return sendJson(res, 409, { error: 'An account with this email already exists' });
    }

    const uid = `usr-${crypto.randomUUID().slice(0, 8)}`;
    const passHash = hashPassword(password);
    let studentId = null;
    let companyId = null;

    if (role === 'student') {
      studentId = `stu-${Date.now()}`;
      db.prepare(
        `INSERT INTO students (id, full_name, initials, email, location, university, major, year, gpa, headline, bio, skills_json, education_json, experience_json, projects_json, status)
         VALUES (?, ?, ?, ?, 'Phnom Penh, Cambodia', 'Cambodia Academy of Digital Technology (CADT)', 'B.Sc. in Computer Science', 'Year 3', '3.60 / 4.00', 'University Student', 'Looking for an internship in Cambodia.', '["HTML/CSS","JavaScript"]', '[]', '[]', '[]', 'Active')`
      ).run(studentId, name, makeInitials(name), email);
    } else {
      companyId = `comp-${Date.now()}`;
      db.prepare(
        `INSERT INTO companies (id, name, initials, logo, color, industry, location, size, website, verified, status, description)
         VALUES (?, ?, ?, '', '#BE3F24', 'Technology', 'Phnom Penh', '50–100 Employees', '', 0, 'Pending', 'Registered employer on InternLens KH.')`
      ).run(companyId, name, makeInitials(name));
    }

    db.prepare(
      'INSERT INTO users (id, email, password_hash, role, student_id, company_id) VALUES (?, ?, ?, ?, ?, ?)'
    ).run(uid, email, passHash, role, studentId, companyId);

    const token = signToken({ userId: uid, email, role, studentId, companyId });
    return sendJson(res, 201, {
      token,
      user: { id: uid, email, role, studentId, companyId },
    });
  }

  // 5. Auth: Current user
  if (method === 'GET' && pathname === '/api/auth/me') {
    const auth = getAuthUser(req);
    if (!auth) return sendJson(res, 401, { error: 'Not authenticated' });
    return sendJson(res, 200, { user: auth });
  }

  // 6. Jobs CRUD
  if (method === 'GET' && pathname === '/api/jobs') {
    return sendJson(res, 200, { jobs: getFullState().jobs });
  }
  if (method === 'POST' && pathname === '/api/jobs') {
    const b = await readJsonBody(req);
    const id = b.id || `job-${Date.now()}`;
    db.prepare(
      `INSERT INTO jobs (id, company_id, title, category, location, job_type, experience_level, salary, posted_date, deadline, featured, status, skills_json, description, responsibilities_json, qualifications_json)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      id,
      b.companyId || 'comp-1',
      String(b.title || '').trim(),
      b.category || 'Software Engineering',
      b.location || 'Phnom Penh',
      b.jobType || 'Internship',
      b.experienceLevel || 'Student / No Experience',
      b.salary || '',
      b.postedDate || todayIso(),
      b.deadline || todayIso(),
      b.featured ? 1 : 0,
      b.status || 'Active',
      JSON.stringify(Array.isArray(b.skills) ? b.skills : []),
      b.description || '',
      JSON.stringify(Array.isArray(b.responsibilities) ? b.responsibilities : []),
      JSON.stringify(Array.isArray(b.qualifications) ? b.qualifications : [])
    );
    return sendJson(res, 201, { id, ok: true });
  }
  const jobMatch = pathname.match(/^\/api\/jobs\/([^/]+)$/);
  if (jobMatch && method === 'PATCH') {
    const id = decodeURIComponent(jobMatch[1]);
    const b = await readJsonBody(req);
    const ex = db.prepare('SELECT * FROM jobs WHERE id = ?').get(id);
    if (!ex) return sendJson(res, 404, { error: 'Job not found' });
    db.prepare(
      `UPDATE jobs
       SET title = ?, category = ?, location = ?, job_type = ?, experience_level = ?,
           salary = ?, deadline = ?, status = ?, skills_json = ?, description = ?, qualifications_json = ?
       WHERE id = ?`
    ).run(
      b.title !== undefined ? String(b.title).trim() : ex.title,
      b.category !== undefined ? b.category : ex.category,
      b.location !== undefined ? b.location : ex.location,
      b.jobType !== undefined ? b.jobType : ex.job_type,
      b.experienceLevel !== undefined ? b.experienceLevel : ex.experience_level,
      b.salary !== undefined ? b.salary : ex.salary,
      b.deadline !== undefined ? b.deadline : ex.deadline,
      b.status !== undefined ? b.status : ex.status,
      b.skills !== undefined ? JSON.stringify(b.skills) : ex.skills_json,
      b.description !== undefined ? b.description : ex.description,
      b.qualifications !== undefined ? JSON.stringify(b.qualifications) : ex.qualifications_json,
      id
    );
    return sendJson(res, 200, { ok: true, id });
  }
  if (jobMatch && method === 'DELETE') {
    const id = decodeURIComponent(jobMatch[1]);
    db.prepare('DELETE FROM jobs WHERE id = ?').run(id);
    return sendJson(res, 200, { ok: true, id });
  }

  // 7. Companies CRUD
  if (method === 'GET' && pathname === '/api/companies') {
    return sendJson(res, 200, { companies: getFullState().companies });
  }
  const compMatch = pathname.match(/^\/api\/companies\/([^/]+)$/);
  if (compMatch && method === 'PATCH') {
    const id = decodeURIComponent(compMatch[1]);
    const b = await readJsonBody(req);
    const existing = db.prepare('SELECT * FROM companies WHERE id = ?').get(id);
    if (!existing) return sendJson(res, 404, { error: 'Company not found' });
    db.prepare(
      `UPDATE companies SET name = ?, industry = ?, location = ?, description = ?, verified = ?, status = ? WHERE id = ?`
    ).run(
      b.name !== undefined ? b.name : existing.name,
      b.industry !== undefined ? b.industry : existing.industry,
      b.location !== undefined ? b.location : existing.location,
      b.description !== undefined ? b.description : existing.description,
      b.verified !== undefined ? (b.verified ? 1 : 0) : existing.verified,
      b.status !== undefined ? b.status : existing.status,
      id
    );
    return sendJson(res, 200, { ok: true, id });
  }

  // 8. Students CRUD + Real CV Upload
  if (method === 'GET' && pathname === '/api/students') {
    return sendJson(res, 200, { students: getFullState().students });
  }
  const stuCvMatch = pathname.match(/^\/api\/students\/([^/]+)\/cv$/);
  if (stuCvMatch && method === 'POST') {
    const id = decodeURIComponent(stuCvMatch[1]);
    const b = await readJsonBody(req);
    const safeFileName = String(b.fileName || 'resume.pdf').replace(/[^a-zA-Z0-9._-]/g, '_');
    let savedUrl = '';
    if (b.contentBase64) {
      const diskName = `${id}_${Date.now()}_${safeFileName}`;
      const buf = Buffer.from(String(b.contentBase64), 'base64');
      fs.writeFileSync(path.join(UPLOADS_DIR, diskName), buf);
      savedUrl = `/uploads/${diskName}`;
    }
    const cvObj = {
      fileName: b.fileName || safeFileName,
      fileSize: b.fileSize || '250 KB',
      uploadedAt: b.uploadedAt || todayIso(),
      url: savedUrl,
    };
    db.prepare('UPDATE students SET cv_json = ? WHERE id = ?').run(JSON.stringify(cvObj), id);
    return sendJson(res, 200, { ok: true, cv: cvObj });
  }
  const stuMatch = pathname.match(/^\/api\/students\/([^/]+)$/);
  if (stuMatch && method === 'PATCH') {
    const id = decodeURIComponent(stuMatch[1]);
    const b = await readJsonBody(req);
    const ex = db.prepare('SELECT * FROM students WHERE id = ?').get(id);
    if (!ex) return sendJson(res, 404, { error: 'Student not found' });
    db.prepare(
      `UPDATE students
       SET full_name = ?, initials = ?, university = ?, major = ?, year = ?, gpa = ?, headline = ?, bio = ?,
           skills_json = ?, education_json = ?, experience_json = ?, projects_json = ?, cv_json = ?, status = ?
       WHERE id = ?`
    ).run(
      b.fullName !== undefined ? b.fullName : ex.full_name,
      b.initials !== undefined ? b.initials : ex.initials,
      b.university !== undefined ? b.university : ex.university,
      b.major !== undefined ? b.major : ex.major,
      b.year !== undefined ? b.year : ex.year,
      b.gpa !== undefined ? b.gpa : ex.gpa,
      b.headline !== undefined ? b.headline : ex.headline,
      b.bio !== undefined ? b.bio : ex.bio,
      b.skills !== undefined ? JSON.stringify(b.skills) : ex.skills_json,
      b.education !== undefined ? JSON.stringify(b.education) : ex.education_json,
      b.experience !== undefined ? JSON.stringify(b.experience) : ex.experience_json,
      b.projects !== undefined ? JSON.stringify(b.projects) : ex.projects_json,
      b.cv !== undefined ? (b.cv ? JSON.stringify(b.cv) : null) : ex.cv_json,
      b.status !== undefined ? b.status : ex.status,
      id
    );
    return sendJson(res, 200, { ok: true, id });
  }
  if (stuMatch && method === 'DELETE') {
    const id = decodeURIComponent(stuMatch[1]);
    db.prepare('DELETE FROM students WHERE id = ?').run(id);
    return sendJson(res, 200, { ok: true, id });
  }

  // 9. Saved Jobs Toggle
  if (method === 'POST' && pathname === '/api/saved-jobs/toggle') {
    const b = await readJsonBody(req);
    const studentId = b.studentId || 'stu-1';
    const jobId = b.jobId;
    if (!jobId) return sendJson(res, 400, { error: 'jobId is required' });
    const exists = db.prepare('SELECT 1 FROM saved_jobs WHERE student_id = ? AND job_id = ?').get(studentId, jobId);
    if (exists) {
      db.prepare('DELETE FROM saved_jobs WHERE student_id = ? AND job_id = ?').run(studentId, jobId);
      return sendJson(res, 200, { saved: false, jobId });
    }
    db.prepare('INSERT INTO saved_jobs (student_id, job_id) VALUES (?, ?)').run(studentId, jobId);
    return sendJson(res, 200, { saved: true, jobId });
  }

  // 10. Applications CRUD
  if (method === 'GET' && pathname === '/api/applications') {
    return sendJson(res, 200, { applications: getFullState().applications });
  }
  if (method === 'POST' && pathname === '/api/applications') {
    const b = await readJsonBody(req);
    const id = b.id || `app-${Date.now()}`;
    db.prepare(
      `INSERT INTO applications (id, job_id, student_id, applied_date, status, cv_used, cover_note, timeline_json)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      id,
      b.jobId,
      b.studentId || 'stu-1',
      b.appliedDate || todayIso(),
      b.status || 'Pending',
      b.cvUsed || '',
      b.coverNote || '',
      JSON.stringify(b.timeline || [{ date: todayIso(), label: 'Application Submitted' }])
    );
    return sendJson(res, 201, { ok: true, id });
  }
  const appStatusMatch = pathname.match(/^\/api\/applications\/([^/]+)\/status$/);
  if (appStatusMatch && method === 'PATCH') {
    const id = decodeURIComponent(appStatusMatch[1]);
    const b = await readJsonBody(req);
    const ex = db.prepare('SELECT * FROM applications WHERE id = ?').get(id);
    if (!ex) return sendJson(res, 404, { error: 'Application not found' });
    const timeline = b.timeline || JSON.parse(ex.timeline_json || '[]');
    db.prepare('UPDATE applications SET status = ?, timeline_json = ? WHERE id = ?').run(
      b.status || ex.status,
      JSON.stringify(timeline),
      id
    );
    return sendJson(res, 200, { ok: true, id, status: b.status });
  }
  const appMatch = pathname.match(/^\/api\/applications\/([^/]+)$/);
  if (appMatch && method === 'DELETE') {
    const id = decodeURIComponent(appMatch[1]);
    db.prepare('DELETE FROM applications WHERE id = ?').run(id);
    return sendJson(res, 200, { ok: true, id });
  }

  // 11. Categories CRUD
  if (method === 'GET' && pathname === '/api/categories') {
    return sendJson(res, 200, { categories: getFullState().categories });
  }
  if (method === 'POST' && pathname === '/api/categories') {
    const b = await readJsonBody(req);
    const id = b.id || `cat-${Date.now()}`;
    db.prepare('INSERT INTO categories (id, name, icon, active, description) VALUES (?, ?, ?, ?, ?)').run(
      id,
      String(b.name || '').trim(),
      b.icon || 'briefcase',
      b.active === false ? 0 : 1,
      b.description || ''
    );
    return sendJson(res, 201, { ok: true, id });
  }
  const catMatch = pathname.match(/^\/api\/categories\/([^/]+)$/);
  if (catMatch && method === 'PATCH') {
    const id = decodeURIComponent(catMatch[1]);
    const b = await readJsonBody(req);
    if (b.active !== undefined) {
      db.prepare('UPDATE categories SET active = ? WHERE id = ?').run(b.active ? 1 : 0, id);
    }
    return sendJson(res, 200, { ok: true, id });
  }
  if (catMatch && method === 'DELETE') {
    const id = decodeURIComponent(catMatch[1]);
    db.prepare('DELETE FROM categories WHERE id = ?').run(id);
    return sendJson(res, 200, { ok: true, id });
  }

  // 12. Reset database to demo seed
  if (method === 'POST' && pathname === '/api/reset') {
    seedDatabase(true);
    return sendJson(res, 200, { ok: true, state: getFullState('stu-1') });
  }

  return sendJson(res, 404, { error: `Unknown API route: ${method} ${pathname}` });
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || `${HOST}:${PORT}`}`);
    if (url.pathname.startsWith('/api/')) {
      return await handleApi(req, res, url);
    }
    serveStatic(req, res, url.pathname);
  } catch (err) {
    console.error('[Server Error]', err);
    if (!res.headersSent) {
      sendJson(res, 500, { error: err.message || 'Internal Server Error' });
    }
  }
});

server.listen(PORT, HOST, () => {
  console.log(`InternLens KH Full-Stack Server running at http://${HOST}:${PORT}`);
  console.log(`SQLite Database: ${path.resolve(__dirname, 'backend', 'internlens.db')}`);
});
