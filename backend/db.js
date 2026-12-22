'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');
const { hashPassword } = require('./auth');
const { loadCanonicalSeed } = require('./seed');

const DB_PATH = path.resolve(__dirname, 'internlens.db');
const SCHEMA_PATH = path.resolve(__dirname, 'schema.sql');

const db = new DatabaseSync(DB_PATH);

function initSchema() {
  const schema = fs.readFileSync(SCHEMA_PATH, 'utf8');
  db.exec(schema);
}

function seedDatabase(force = false) {
  initSchema();
  const count = db.prepare('SELECT COUNT(*) AS cnt FROM companies').get().cnt;
  if (count > 0 && !force) return;

  const data = loadCanonicalSeed();

  db.exec('PRAGMA foreign_keys = OFF;');
  if (force) {
    db.exec('DELETE FROM applications; DELETE FROM saved_jobs; DELETE FROM jobs; DELETE FROM students; DELETE FROM companies; DELETE FROM categories; DELETE FROM users;');
  }

  const insertCat = db.prepare(
    'INSERT OR REPLACE INTO categories (id, name, icon, active, description) VALUES (?, ?, ?, ?, ?)'
  );
  for (const c of data.categories) {
    insertCat.run(c.id, c.name, c.icon, c.active ? 1 : 0, c.description || '');
  }

  const insertComp = db.prepare(
    `INSERT OR REPLACE INTO companies
      (id, name, initials, logo, color, industry, location, size, website, verified, status, description)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );
  for (const c of data.companies) {
    insertComp.run(
      c.id, c.name, c.initials, c.logo || '', c.color || '#BE3F24',
      c.industry || '', c.location || '', c.size || '', c.website || '',
      c.verified ? 1 : 0, c.status || 'Active', c.description || ''
    );
  }

  const insertJob = db.prepare(
    `INSERT OR REPLACE INTO jobs
      (id, company_id, title, category, location, job_type, experience_level, salary, posted_date, deadline, featured, status, skills_json, description, responsibilities_json, qualifications_json)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );
  for (const j of data.jobs) {
    insertJob.run(
      j.id, j.companyId, j.title, j.category, j.location, j.jobType,
      j.experienceLevel, j.salary || '', j.postedDate, j.deadline,
      j.featured ? 1 : 0, j.status || 'Active',
      JSON.stringify(j.skills || []),
      j.description || '',
      JSON.stringify(j.responsibilities || []),
      JSON.stringify(j.qualifications || [])
    );
  }

  const insertStudent = db.prepare(
    `INSERT OR REPLACE INTO students
      (id, full_name, initials, email, phone, location, university, major, year, gpa, headline, bio, skills_json, education_json, experience_json, projects_json, cv_json, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );
  for (const s of data.students) {
    insertStudent.run(
      s.id, s.fullName, s.initials, s.email, s.phone || '', s.location || '',
      s.university || '', s.major || '', s.year || '', s.gpa || '',
      s.headline || '', s.bio || '',
      JSON.stringify(s.skills || []),
      JSON.stringify(s.education || []),
      JSON.stringify(s.experience || []),
      JSON.stringify(s.projects || []),
      s.cv ? JSON.stringify(s.cv) : null,
      s.status || 'Active'
    );
  }

  const insertSaved = db.prepare(
    'INSERT OR IGNORE INTO saved_jobs (student_id, job_id) VALUES (?, ?)'
  );
  for (const jobId of data.savedJobIds || []) {
    insertSaved.run(data.currentStudentId || 'stu-1', jobId);
  }

  const insertApp = db.prepare(
    `INSERT OR REPLACE INTO applications
      (id, job_id, student_id, applied_date, status, cv_used, cover_note, timeline_json)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  );
  for (const a of data.applications) {
    insertApp.run(
      a.id, a.jobId, a.studentId, a.appliedDate, a.status,
      a.cvUsed || '', a.coverNote || '', JSON.stringify(a.timeline || [])
    );
  }

  // Seed default demo user accounts (password: "password123")
  const insertUser = db.prepare(
    'INSERT OR IGNORE INTO users (id, email, password_hash, role, student_id, company_id) VALUES (?, ?, ?, ?, ?, ?)'
  );
  const demoPass = hashPassword('password123');
  for (const s of data.students) {
    insertUser.run(`usr-${s.id}`, s.email.toLowerCase(), demoPass, 'student', s.id, null);
  }
  insertUser.run('usr-comp-1', 'hr@wingbank.com.kh', demoPass, 'company', null, 'comp-1');
  insertUser.run('usr-admin-1', 'admin@internlens.kh', demoPass, 'admin', null, null);

  db.exec('PRAGMA foreign_keys = ON;');
}

function safeParse(str, fallback) {
  try {
    return str ? JSON.parse(str) : fallback;
  } catch {
    return fallback;
  }
}

function getFullState(studentId = 'stu-1') {
  const categories = db.prepare('SELECT * FROM categories ORDER BY id').all().map(r => ({
    id: r.id,
    name: r.name,
    icon: r.icon,
    active: Boolean(r.active),
    description: r.description,
  }));

  const companies = db.prepare('SELECT * FROM companies ORDER BY id').all().map(r => ({
    id: r.id,
    name: r.name,
    initials: r.initials,
    logo: r.logo,
    color: r.color,
    industry: r.industry,
    location: r.location,
    size: r.size,
    website: r.website,
    verified: Boolean(r.verified),
    status: r.status,
    description: r.description,
  }));

  const jobs = db.prepare('SELECT * FROM jobs ORDER BY posted_date DESC, id DESC').all().map(r => ({
    id: r.id,
    companyId: r.company_id,
    title: r.title,
    category: r.category,
    location: r.location,
    jobType: r.job_type,
    experienceLevel: r.experience_level,
    salary: r.salary,
    postedDate: r.posted_date,
    deadline: r.deadline,
    featured: Boolean(r.featured),
    status: r.status,
    skills: safeParse(r.skills_json, []),
    description: r.description,
    responsibilities: safeParse(r.responsibilities_json, []),
    qualifications: safeParse(r.qualifications_json, []),
  }));

  const students = db.prepare('SELECT * FROM students ORDER BY id').all().map(r => ({
    id: r.id,
    fullName: r.full_name,
    initials: r.initials,
    email: r.email,
    phone: r.phone,
    location: r.location,
    university: r.university,
    major: r.major,
    year: r.year,
    gpa: r.gpa,
    headline: r.headline,
    bio: r.bio,
    skills: safeParse(r.skills_json, []),
    education: safeParse(r.education_json, []),
    experience: safeParse(r.experience_json, []),
    projects: safeParse(r.projects_json, []),
    cv: safeParse(r.cv_json, null),
    status: r.status,
  }));

  const savedJobIds = db
    .prepare('SELECT job_id FROM saved_jobs WHERE student_id = ? ORDER BY created_at DESC')
    .all(studentId)
    .map(r => r.job_id);

  const applications = db.prepare('SELECT * FROM applications ORDER BY applied_date DESC, id DESC').all().map(r => ({
    id: r.id,
    jobId: r.job_id,
    studentId: r.student_id,
    appliedDate: r.applied_date,
    status: r.status,
    cvUsed: r.cv_used,
    coverNote: r.cover_note,
    timeline: safeParse(r.timeline_json, []),
  }));

  return { categories, companies, jobs, students, savedJobIds, applications };
}

module.exports = { db, DB_PATH, seedDatabase, getFullState };
