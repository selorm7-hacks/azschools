// ============================================================
// A-Z SCHOOL — LOCAL DATABASE (localStorage-backed)
// ============================================================

const KEYS = {
  STUDENTS: 'az_students',
  RESULTS: 'az_results',
  ADMIN: 'az_admin',
  SESSION: 'az_session',
};

// ——— Seed default admin ———
function seedAdmin() {
  const existing = localStorage.getItem(KEYS.ADMIN);
  if (!existing) {
    localStorage.setItem(KEYS.ADMIN, JSON.stringify([
      { id: 1, username: 'admin', password: 'admin@2025', role: 'superadmin' },
    ]));
  }
}

// ——— Seed demo students (for preview) ———
function seedDemoStudents() {
  const existing = getStudents();
  if (existing.length === 0) {
    const demoStudents = [
      { id: 'AZ-2024-001', fullName: 'Ama Mensah', className: 'Basic 6', pin: '1234', dateCreated: new Date().toISOString() },
      { id: 'AZ-2024-002', fullName: 'Kwame Asante', className: 'JHS 2', pin: '5678', dateCreated: new Date().toISOString() },
    ];
    localStorage.setItem(KEYS.STUDENTS, JSON.stringify(demoStudents));

    const demoResults = [
      { studentId: 'AZ-2024-001', subject: 'Mathematics', score: 88, grade: 'A', term: 'Term 1', academicYear: '2024/2025', remarks: 'Excellent performance' },
      { studentId: 'AZ-2024-001', subject: 'English Language', score: 92, grade: 'A', term: 'Term 1', academicYear: '2024/2025', remarks: 'Outstanding work' },
      { studentId: 'AZ-2024-001', subject: 'Science', score: 80, grade: 'B+', term: 'Term 1', academicYear: '2024/2025', remarks: 'Good effort' },
      { studentId: 'AZ-2024-001', subject: 'Social Studies', score: 75, grade: 'B', term: 'Term 1', academicYear: '2024/2025', remarks: 'Keep it up' },
      { studentId: 'AZ-2024-001', subject: 'ICT', score: 95, grade: 'A+', term: 'Term 1', academicYear: '2024/2025', remarks: 'Brilliant' },
      { studentId: 'AZ-2024-002', subject: 'Mathematics', score: 72, grade: 'B', term: 'Term 1', academicYear: '2024/2025', remarks: 'Good progress' },
      { studentId: 'AZ-2024-002', subject: 'English Language', score: 85, grade: 'A', term: 'Term 1', academicYear: '2024/2025', remarks: 'Excellent' },
      { studentId: 'AZ-2024-002', subject: 'Science', score: 68, grade: 'B-', term: 'Term 1', academicYear: '2024/2025', remarks: 'Needs improvement' },
    ];
    localStorage.setItem(KEYS.RESULTS, JSON.stringify(demoResults));
  }
}

// ——— Initialize DB ———
export function initDB() {
  seedAdmin();
  seedDemoStudents();
}

// ============================================================
// STUDENTS
// ============================================================
export function getStudents() {
  return JSON.parse(localStorage.getItem(KEYS.STUDENTS) || '[]');
}

export function saveStudents(students) {
  localStorage.setItem(KEYS.STUDENTS, JSON.stringify(students));
}

export function createStudent({ fullName, className, pin }) {
  const students = getStudents();
  const year = new Date().getFullYear();
  const seq = String(students.length + 1).padStart(3, '0');
  const id = `AZ-${year}-${seq}`;
  const newStudent = {
    id,
    fullName,
    className,
    pin: String(pin),
    dateCreated: new Date().toISOString(),
  };
  students.push(newStudent);
  saveStudents(students);
  return newStudent;
}

export function updateStudent(id, updates) {
  const students = getStudents();
  const idx = students.findIndex(s => s.id === id);
  if (idx === -1) return null;
  students[idx] = { ...students[idx], ...updates };
  saveStudents(students);
  return students[idx];
}

export function deleteStudent(id) {
  const students = getStudents().filter(s => s.id !== id);
  saveStudents(students);
  const results = getResults().filter(r => r.studentId !== id);
  localStorage.setItem(KEYS.RESULTS, JSON.stringify(results));
}

export function getStudentById(id) {
  return getStudents().find(s => s.id === id) || null;
}

// ============================================================
// RESULTS
// ============================================================
export function getResults() {
  return JSON.parse(localStorage.getItem(KEYS.RESULTS) || '[]');
}

export function getResultsForStudent(studentId, term, academicYear) {
  let results = getResults().filter(r => r.studentId === studentId);
  if (term) results = results.filter(r => r.term === term);
  if (academicYear) results = results.filter(r => r.academicYear === academicYear);
  return results;
}

export function getAvailableTerms(studentId) {
  const results = getResults().filter(r => r.studentId === studentId);
  const combos = [...new Set(results.map(r => `${r.term}||${r.academicYear}`))];
  return combos.map(c => {
    const [term, academicYear] = c.split('||');
    return { term, academicYear };
  });
}

export function saveResult({ studentId, subject, score, grade, term, academicYear, remarks }) {
  const results = getResults();
  const idx = results.findIndex(
    r => r.studentId === studentId && r.subject === subject && r.term === term && r.academicYear === academicYear
  );
  const entry = { studentId, subject, score: Number(score), grade, term, academicYear, remarks: remarks || '' };
  if (idx >= 0) results[idx] = entry;
  else results.push(entry);
  localStorage.setItem(KEYS.RESULTS, JSON.stringify(results));
}

export function deleteResultsForStudent(studentId, term, academicYear) {
  const results = getResults().filter(
    r => !(r.studentId === studentId && r.term === term && r.academicYear === academicYear)
  );
  localStorage.setItem(KEYS.RESULTS, JSON.stringify(results));
}

export function calculatePosition(studentId, term, academicYear) {
  const allStudents = getStudents();
  const averages = allStudents
    .map(s => {
      const res = getResultsForStudent(s.id, term, academicYear);
      const avg = res.length ? res.reduce((a, b) => a + b.score, 0) / res.length : 0;
      return { studentId: s.id, avg };
    })
    .filter(s => s.avg > 0);

  averages.sort((a, b) => b.avg - a.avg);
  const pos = averages.findIndex(s => s.studentId === studentId);
  return pos === -1 ? '-' : `${pos + 1} / ${averages.length}`;
}

// ============================================================
// AUTH
// ============================================================
export function studentLogin(id, pin) {
  const student = getStudentById(id);
  if (!student) return { success: false, message: 'Student ID not found.' };
  if (String(student.pin) !== String(pin)) return { success: false, message: 'Invalid PIN. Please try again.' };
  sessionStorage.setItem(KEYS.SESSION, JSON.stringify({ type: 'student', studentId: id }));
  return { success: true, student };
}

export function adminLogin(username, password) {
  const admins = JSON.parse(localStorage.getItem(KEYS.ADMIN) || '[]');
  const admin = admins.find(a => a.username === username && a.password === password);
  if (!admin) return { success: false, message: 'Invalid credentials.' };
  sessionStorage.setItem(KEYS.SESSION, JSON.stringify({ type: 'admin', username: admin.username }));
  return { success: true, admin };
}

export function getSession() {
  return JSON.parse(sessionStorage.getItem(KEYS.SESSION) || 'null');
}

export function logout() {
  sessionStorage.removeItem(KEYS.SESSION);
}

// ============================================================
// GRADES HELPER
// ============================================================
export function getGrade(score) {
  if (score >= 90) return 'A+';
  if (score >= 80) return 'A';
  if (score >= 75) return 'B+';
  if (score >= 70) return 'B';
  if (score >= 65) return 'B-';
  if (score >= 60) return 'C+';
  if (score >= 55) return 'C';
  if (score >= 50) return 'D';
  return 'F';
}

export function getGradeColor(grade) {
  if (grade.startsWith('A')) return '#16a34a';
  if (grade.startsWith('B')) return '#2563eb';
  if (grade.startsWith('C')) return '#d97706';
  return '#dc2626';
}