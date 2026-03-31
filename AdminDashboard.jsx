import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import {
  Users, BookOpen, PlusCircle, Edit2, Trash2, LogOut,
  Search, RefreshCw, ChevronDown, CheckCircle, X, Home,
  BarChart2, Key, Upload, AlertCircle
} from 'lucide-react'
import {
  getSession, logout, getStudents, createStudent,
  updateStudent, deleteStudent, getResults, saveResult,
  deleteResultsForStudent, getResultsForStudent,
  getAvailableTerms, getGrade
} from '../../db'

const SUBJECTS = [
  'Mathematics', 'English Language', 'Science', 'Social Studies',
  'ICT', 'French', 'Creative Arts', 'RME', 'Physical Education',
  'Career Technology', 'BDT', 'History'
]

const CLASSES = [
  'Nursery 1', 'Nursery 2', 'Kindergarten',
  'Basic 1', 'Basic 2', 'Basic 3', 'Basic 4', 'Basic 5', 'Basic 6',
  'JHS 1', 'JHS 2', 'JHS 3'
]

const TERMS = ['Term 1', 'Term 2', 'Term 3']
const YEARS = ['2024/2025', '2025/2026', '2026/2027']

// ——— Stat Card ———
function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3 ${color}`}>
        <Icon size={20} className="text-white" />
      </div>
      <div className="text-2xl font-black text-[#0B3D91] font-heading">{value}</div>
      <div className="text-xs text-gray-500 mt-1">{label}</div>
    </div>
  )
}

// ——— Modal wrapper ———
function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-scale-in" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="font-bold text-[#0B3D91] font-heading text-lg">{title}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors"><X size={22} /></button>
        </div>
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  )
}

export default function AdminDashboard() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('students')
  const [students, setStudents] = useState([])
  const [search, setSearch] = useState('')
  const [toast, setToast] = useState(null)

  // Modals
  const [showCreateStudent, setShowCreateStudent] = useState(false)
  const [showEditStudent, setShowEditStudent] = useState(null)
  const [showUploadResults, setShowUploadResults] = useState(null)
  const [showResetPin, setShowResetPin] = useState(null)
  const [deleteConfirm, setDeleteConfirm] = useState(null)

  // Create student form
  const [newStudent, setNewStudent] = useState({ fullName: '', className: 'Basic 1', pin: '' })

  // Results upload
  const [resultsForm, setResultsForm] = useState({
    term: 'Term 1', academicYear: '2024/2025',
    entries: SUBJECTS.slice(0, 5).map(s => ({ subject: s, score: '', remarks: '' }))
  })

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  const refreshStudents = () => setStudents(getStudents())

  useEffect(() => {
    const session = getSession()
    if (!session || session.type !== 'admin') { navigate('/admin'); return }
    refreshStudents()
  }, [navigate])

  const handleLogout = () => { logout(); navigate('/admin') }

  const filtered = students.filter(s =>
    s.fullName.toLowerCase().includes(search.toLowerCase()) ||
    s.id.toLowerCase().includes(search.toLowerCase()) ||
    s.className.toLowerCase().includes(search.toLowerCase())
  )

  // Create student
  const handleCreateStudent = (e) => {
    e.preventDefault()
    if (!newStudent.fullName || !newStudent.pin) return
    createStudent(newStudent)
    refreshStudents()
    setShowCreateStudent(false)
    setNewStudent({ fullName: '', className: 'Basic 1', pin: '' })
    showToast('Student created successfully!')
  }

  // Edit student
  const handleEditStudent = (e) => {
    e.preventDefault()
    updateStudent(showEditStudent.id, { fullName: showEditStudent.fullName, className: showEditStudent.className })
    refreshStudents()
    setShowEditStudent(null)
    showToast('Student updated!')
  }

  // Delete
  const handleDelete = () => {
    deleteStudent(deleteConfirm)
    refreshStudents()
    setDeleteConfirm(null)
    showToast('Student deleted.', 'info')
  }

  // Upload results
  const handleUploadResults = (e) => {
    e.preventDefault()
    const validEntries = resultsForm.entries.filter(e => e.subject && e.score !== '')
    validEntries.forEach(entry => {
      saveResult({
        studentId: showUploadResults.id,
        subject: entry.subject,
        score: Number(entry.score),
        grade: getGrade(Number(entry.score)),
        term: resultsForm.term,
        academicYear: resultsForm.academicYear,
        remarks: entry.remarks,
      })
    })
    setShowUploadResults(null)
    showToast(`${validEntries.length} results uploaded!`)
  }

  const allResults = getResults()
  const totalResultEntries = allResults.length

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar + Header */}
      <div className="flex h-screen overflow-hidden">
        {/* Sidebar */}
        <aside className="hidden lg:flex flex-col w-64 bg-[#0B3D91] text-white shrink-0">
          <div className="p-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="A-Z" className="h-12 w-12 rounded-full ring-2 ring-[#D4AF37]" />
              <div>
                <div className="font-black font-heading text-sm">A-Z SCHOOL</div>
                <div className="text-xs text-blue-200">Admin Dashboard</div>
              </div>
            </div>
          </div>
          <nav className="flex-1 p-4 space-y-1">
            {[
              { id: 'students', icon: Users, label: 'Students' },
              { id: 'results', icon: BookOpen, label: 'Results' },
              { id: 'analytics', icon: BarChart2, label: 'Analytics' },
            ].map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all ${
                  tab === id ? 'bg-white text-[#0B3D91] shadow' : 'text-blue-200 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon size={18} /> {label}
              </button>
            ))}
          </nav>
          <div className="p-4 border-t border-white/10 space-y-2">
            <Link to="/" className="flex items-center gap-3 px-4 py-2.5 text-blue-200 hover:text-white text-sm font-medium transition-colors">
              <Home size={16} /> View Website
            </Link>
            <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2.5 text-blue-200 hover:text-white text-sm font-medium transition-colors">
              <LogOut size={16} /> Logout
            </button>
          </div>
        </aside>

        {/* Main */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Mobile top bar */}
          <header className="lg:hidden hero-gradient px-4 py-3 flex items-center justify-between shadow">
            <div className="flex items-center gap-2">
              <img src="/logo.png" alt="" className="h-8 w-8 rounded-full ring-2 ring-[#D4AF37]" />
              <span className="font-black text-white font-heading text-sm">Admin</span>
            </div>
            <div className="flex gap-2">
              {['students','results','analytics'].map(t => (
                <button key={t} onClick={() => setTab(t)} className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${tab===t?'bg-white text-[#0B3D91]':'text-white/70'}`}>
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
              <button onClick={handleLogout} className="text-white/70 hover:text-white ml-1"><LogOut size={18} /></button>
            </div>
          </header>

          {/* Content area */}
          <main className="flex-1 overflow-y-auto p-6">
            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <StatCard icon={Users} label="Total Students" value={students.length} color="bg-gradient-to-br from-[#0B3D91] to-[#4DA6FF]" />
              <StatCard icon={BookOpen} label="Result Entries" value={totalResultEntries} color="bg-gradient-to-br from-emerald-500 to-green-400" />
              <StatCard icon={BarChart2} label="Active Classes" value={[...new Set(students.map(s => s.className))].length} color="bg-gradient-to-br from-[#D4AF37] to-yellow-400" />
              <StatCard icon={CheckCircle} label="Portal Status" value="Live" color="bg-gradient-to-br from-purple-500 to-purple-400" />
            </div>

            {/* ——— STUDENTS TAB ——— */}
            {tab === 'students' && (
              <div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-5">
                  <h2 className="text-xl font-bold text-[#0B3D91] font-heading">Student Management</h2>
                  <div className="flex gap-3">
                    <button onClick={refreshStudents} className="p-2 text-gray-500 hover:text-[#0B3D91] transition-colors"><RefreshCw size={18} /></button>
                    <button onClick={() => setShowCreateStudent(true)} className="btn-primary py-2.5 px-5 text-sm flex items-center gap-2">
                      <PlusCircle size={16} /> Add Student
                    </button>
                  </div>
                </div>

                {/* Search */}
                <div className="relative mb-5">
                  <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Search by name, ID or class..."
                    className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3D91] bg-white"
                  />
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                  {filtered.length === 0 ? (
                    <div className="py-16 text-center text-gray-400">
                      <Users size={40} className="mx-auto mb-3 opacity-30" />
                      <p className="font-semibold">No students found</p>
                      <button onClick={() => setShowCreateStudent(true)} className="btn-primary mt-4 text-sm">Add First Student</button>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="bg-[#0B3D91]/5 text-[#0B3D91]">
                            <th className="text-left px-5 py-3 font-bold">Student ID</th>
                            <th className="text-left px-5 py-3 font-bold">Full Name</th>
                            <th className="text-left px-5 py-3 font-bold">Class</th>
                            <th className="text-center px-5 py-3 font-bold">PIN</th>
                            <th className="text-right px-5 py-3 font-bold">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filtered.map(s => (
                            <tr key={s.id} className="border-t border-gray-50 hover:bg-blue-50/30 transition-colors">
                              <td className="px-5 py-3.5 font-mono text-xs font-bold text-[#0B3D91]">{s.id}</td>
                              <td className="px-5 py-3.5 font-semibold text-gray-800">{s.fullName}</td>
                              <td className="px-5 py-3.5">
                                <span className="bg-blue-100 text-[#0B3D91] px-2.5 py-1 rounded-full text-xs font-semibold">{s.className}</span>
                              </td>
                              <td className="px-5 py-3.5 text-center font-mono text-gray-400">{'•'.repeat(s.pin.length)}</td>
                              <td className="px-5 py-3.5">
                                <div className="flex items-center justify-end gap-2">
                                  <button
                                    onClick={() => {
                                      setResultsForm({ term: 'Term 1', academicYear: '2024/2025', entries: SUBJECTS.slice(0, 8).map(s => ({ subject: s, score: '', remarks: '' })) })
                                      setShowUploadResults(s)
                                    }}
                                    className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg transition-colors" title="Upload Results"
                                  >
                                    <Upload size={16} />
                                  </button>
                                  <button
                                    onClick={() => setShowResetPin({ ...s, newPin: '' })}
                                    className="p-1.5 text-amber-500 hover:bg-amber-50 rounded-lg transition-colors" title="Reset PIN"
                                  >
                                    <Key size={16} />
                                  </button>
                                  <button
                                    onClick={() => setShowEditStudent({ ...s })}
                                    className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Edit"
                                  >
                                    <Edit2 size={16} />
                                  </button>
                                  <button
                                    onClick={() => setDeleteConfirm(s.id)}
                                    className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Delete"
                                  >
                                    <Trash2 size={16} />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ——— RESULTS TAB ——— */}
            {tab === 'results' && (
              <div>
                <h2 className="text-xl font-bold text-[#0B3D91] font-heading mb-5">Results Overview</h2>
                {students.length === 0 ? (
                  <div className="bg-white rounded-2xl p-12 text-center text-gray-400 shadow-sm border border-gray-100">
                    <BookOpen size={40} className="mx-auto mb-3 opacity-30" />
                    <p>No students yet. Add students first.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {students.map(s => {
                      const terms = getAvailableTerms(s.id)
                      return (
                        <div key={s.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                          <div className="flex items-center justify-between flex-wrap gap-3">
                            <div>
                              <div className="font-bold text-gray-800">{s.fullName}</div>
                              <div className="text-xs text-gray-500 font-mono">{s.id} · {s.className}</div>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="bg-blue-100 text-[#0B3D91] px-3 py-1 rounded-full text-xs font-bold">
                                {terms.length} term{terms.length !== 1 ? 's' : ''} of results
                              </span>
                              <button
                                onClick={() => {
                                  setResultsForm({ term: 'Term 1', academicYear: '2024/2025', entries: SUBJECTS.slice(0, 8).map(sub => ({ subject: sub, score: '', remarks: '' })) })
                                  setShowUploadResults(s)
                                }}
                                className="btn-primary text-xs py-2 px-4 flex items-center gap-1.5"
                              >
                                <Upload size={13} /> Upload Results
                              </button>
                            </div>
                          </div>
                          {terms.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-2">
                              {terms.map((t, i) => {
                                const r = getResultsForStudent(s.id, t.term, t.academicYear)
                                const avg = r.length ? (r.reduce((a, b) => a + b.score, 0) / r.length).toFixed(1) : 0
                                return (
                                  <div key={i} className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-1.5 text-xs">
                                    <span className="font-semibold text-gray-700">{t.term} · {t.academicYear}</span>
                                    <span className="text-emerald-600 font-bold">{avg}% avg</span>
                                    <span className="text-gray-400">({r.length} subj)</span>
                                    <button
                                      onClick={() => { if(window.confirm('Delete these results?')) { deleteResultsForStudent(s.id, t.term, t.academicYear); showToast('Results deleted.', 'info') } }}
                                      className="text-red-400 hover:text-red-600 ml-1"
                                    ><X size={12} /></button>
                                  </div>
                                )
                              })}
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )}

            {/* ——— ANALYTICS TAB ——— */}
            {tab === 'analytics' && (
              <div>
                <h2 className="text-xl font-bold text-[#0B3D91] font-heading mb-5">School Analytics</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Class distribution */}
                  <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="font-bold text-gray-800 mb-4 font-heading">Students by Class</h3>
                    {CLASSES.map(cls => {
                      const count = students.filter(s => s.className === cls).length
                      if (count === 0) return null
                      return (
                        <div key={cls} className="mb-3">
                          <div className="flex justify-between text-sm mb-1">
                            <span className="font-medium text-gray-700">{cls}</span>
                            <span className="font-bold text-[#0B3D91]">{count}</span>
                          </div>
                          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-[#0B3D91] to-[#4DA6FF] rounded-full transition-all"
                              style={{ width: `${(count / students.length) * 100}%` }}
                            />
                          </div>
                        </div>
                      )
                    })}
                    {students.length === 0 && <p className="text-gray-400 text-sm">No students yet.</p>}
                  </div>

                  {/* Top performers */}
                  <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="font-bold text-gray-800 mb-4 font-heading">Top Performers (All Terms)</h3>
                    {students.length === 0 ? (
                      <p className="text-gray-400 text-sm">No data yet.</p>
                    ) : (
                      <div className="space-y-3">
                        {students.map(s => {
                          const res = getResults().filter(r => r.studentId === s.id)
                          const avg = res.length ? (res.reduce((a, b) => a + b.score, 0) / res.length).toFixed(1) : null
                          return avg ? { ...s, avg: parseFloat(avg) } : null
                        }).filter(Boolean).sort((a, b) => b.avg - a.avg).slice(0, 5).map((s, i) => (
                          <div key={s.id} className="flex items-center gap-3">
                            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black ${i===0?'bg-[#D4AF37] text-white':i===1?'bg-gray-300 text-white':i===2?'bg-amber-600 text-white':'bg-gray-100 text-gray-600'}`}>
                              {i+1}
                            </div>
                            <div className="flex-1">
                              <div className="text-sm font-semibold text-gray-800">{s.fullName}</div>
                              <div className="text-xs text-gray-500">{s.className}</div>
                            </div>
                            <span className="font-black text-[#0B3D91]">{s.avg}%</span>
                          </div>
                        ))}
                        {!students.some(s => getResults().some(r => r.studentId === s.id)) && (
                          <p className="text-gray-400 text-sm">No results uploaded yet.</p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* ——— MODALS ——— */}

      {/* Create Student */}
      {showCreateStudent && (
        <Modal title="Add New Student" onClose={() => setShowCreateStudent(false)}>
          <form onSubmit={handleCreateStudent} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name *</label>
              <input required value={newStudent.fullName} onChange={e => setNewStudent({...newStudent, fullName: e.target.value})} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3D91]" placeholder="Student's full name" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Class *</label>
              <select required value={newStudent.className} onChange={e => setNewStudent({...newStudent, className: e.target.value})} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0B3D91]">
                {CLASSES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">PIN *</label>
              <input required value={newStudent.pin} onChange={e => setNewStudent({...newStudent, pin: e.target.value})} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#0B3D91]" placeholder="e.g. 1234" maxLength={6} />
              <p className="text-xs text-gray-400 mt-1">This PIN will be given to the student for portal login.</p>
            </div>
            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => setShowCreateStudent(false)} className="flex-1 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors">Cancel</button>
              <button type="submit" className="flex-1 btn-primary py-3">Create Student</button>
            </div>
          </form>
        </Modal>
      )}

      {/* Edit Student */}
      {showEditStudent && (
        <Modal title="Edit Student" onClose={() => setShowEditStudent(null)}>
          <form onSubmit={handleEditStudent} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
              <input required value={showEditStudent.fullName} onChange={e => setShowEditStudent({...showEditStudent, fullName: e.target.value})} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3D91]" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Class</label>
              <select value={showEditStudent.className} onChange={e => setShowEditStudent({...showEditStudent, className: e.target.value})} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0B3D91]">
                {CLASSES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="bg-gray-50 rounded-xl p-3 text-xs text-gray-500">
              <strong>Student ID:</strong> {showEditStudent.id} (cannot be changed)
            </div>
            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => setShowEditStudent(null)} className="flex-1 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50">Cancel</button>
              <button type="submit" className="flex-1 btn-primary py-3">Save Changes</button>
            </div>
          </form>
        </Modal>
      )}

      {/* Reset PIN */}
      {showResetPin && (
        <Modal title="Reset Student PIN" onClose={() => setShowResetPin(null)}>
          <div className="space-y-4">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-sm text-amber-700">
              Resetting PIN for: <strong>{showResetPin.fullName}</strong>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">New PIN</label>
              <input
                value={showResetPin.newPin}
                onChange={e => setShowResetPin({...showResetPin, newPin: e.target.value})}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
                placeholder="New PIN (e.g. 5678)"
                maxLength={6}
              />
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowResetPin(null)} className="flex-1 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50">Cancel</button>
              <button
                onClick={() => {
                  if (!showResetPin.newPin) return
                  updateStudent(showResetPin.id, { pin: showResetPin.newPin })
                  refreshStudents()
                  setShowResetPin(null)
                  showToast('PIN reset successfully!')
                }}
                className="flex-1 btn-primary py-3"
              >
                Reset PIN
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Upload Results */}
      {showUploadResults && (
        <Modal title={`Upload Results — ${showUploadResults.fullName}`} onClose={() => setShowUploadResults(null)}>
          <form onSubmit={handleUploadResults} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Term</label>
                <select value={resultsForm.term} onChange={e => setResultsForm({...resultsForm, term: e.target.value})} className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0B3D91]">
                  {TERMS.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Academic Year</label>
                <select value={resultsForm.academicYear} onChange={e => setResultsForm({...resultsForm, academicYear: e.target.value})} className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0B3D91]">
                  {YEARS.map(y => <option key={y}>{y}</option>)}
                </select>
              </div>
            </div>

            <div className="border border-gray-100 rounded-xl overflow-hidden">
              <div className="bg-[#0B3D91]/5 px-4 py-2 grid grid-cols-12 gap-2 text-xs font-bold text-[#0B3D91]">
                <div className="col-span-5">Subject</div>
                <div className="col-span-3 text-center">Score (/100)</div>
                <div className="col-span-4">Remarks</div>
              </div>
              <div className="max-h-72 overflow-y-auto">
                {resultsForm.entries.map((entry, i) => (
                  <div key={i} className="px-4 py-2 grid grid-cols-12 gap-2 border-t border-gray-50 items-center">
                    <div className="col-span-5">
                      <select
                        value={entry.subject}
                        onChange={e => {
                          const updated = [...resultsForm.entries]
                          updated[i] = { ...updated[i], subject: e.target.value }
                          setResultsForm({...resultsForm, entries: updated})
                        }}
                        className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-xs bg-white focus:outline-none focus:ring-1 focus:ring-[#0B3D91]"
                      >
                        {SUBJECTS.map(s => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                    <div className="col-span-3">
                      <input
                        type="number" min="0" max="100"
                        value={entry.score}
                        onChange={e => {
                          const updated = [...resultsForm.entries]
                          updated[i] = { ...updated[i], score: e.target.value }
                          setResultsForm({...resultsForm, entries: updated})
                        }}
                        className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-xs text-center font-mono focus:outline-none focus:ring-1 focus:ring-[#0B3D91]"
                        placeholder="—"
                      />
                    </div>
                    <div className="col-span-4">
                      <input
                        value={entry.remarks}
                        onChange={e => {
                          const updated = [...resultsForm.entries]
                          updated[i] = { ...updated[i], remarks: e.target.value }
                          setResultsForm({...resultsForm, entries: updated})
                        }}
                        className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-[#0B3D91]"
                        placeholder="Optional"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setResultsForm({...resultsForm, entries: [...resultsForm.entries, { subject: SUBJECTS[0], score: '', remarks: '' }]})}
              className="text-[#0B3D91] text-sm font-semibold hover:underline flex items-center gap-1"
            >
              <PlusCircle size={15} /> Add Subject
            </button>

            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => setShowUploadResults(null)} className="flex-1 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50">Cancel</button>
              <button type="submit" className="flex-1 btn-primary py-3 flex items-center justify-center gap-2">
                <Upload size={16} /> Save Results
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Delete confirm */}
      {deleteConfirm && (
        <Modal title="Confirm Delete" onClose={() => setDeleteConfirm(null)}>
          <div className="text-center space-y-4">
            <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto">
              <AlertCircle size={28} className="text-red-500" />
            </div>
            <p className="text-gray-700">Are you sure you want to delete this student? All their results will also be permanently deleted.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="flex-1 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50">Cancel</button>
              <button onClick={handleDelete} className="flex-1 py-3 bg-red-500 text-white rounded-xl text-sm font-bold hover:bg-red-600 transition-colors">Delete</button>
            </div>
          </div>
        </Modal>
      )}

      {/* Toast */}
      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 px-5 py-3.5 rounded-2xl shadow-xl font-semibold text-sm flex items-center gap-2 animate-fade-in-up ${toast.type === 'success' ? 'bg-emerald-500 text-white' : toast.type === 'info' ? 'bg-[#0B3D91] text-white' : 'bg-red-500 text-white'}`}>
          <CheckCircle size={16} /> {toast.msg}
        </div>
      )}
    </div>
  )
}
