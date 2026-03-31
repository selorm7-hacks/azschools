import { useState, useEffect, useRef } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { LogOut, Printer, User, BookOpen, ChevronDown, Award, TrendingUp, Home } from 'lucide-react'
import {
  getSession, logout, getStudentById,
  getResultsForStudent, getAvailableTerms, calculatePosition,
  getGrade, getGradeColor
} from '../../db'

function GradeBadge({ grade }) {
  const color = getGradeColor(grade)
  return (
    <span
      className="inline-block px-3 py-1 rounded-full text-xs font-black"
      style={{ background: color + '20', color }}
    >
      {grade}
    </span>
  )
}

export default function StudentDashboard() {
  const navigate = useNavigate()
  const printRef = useRef()
  const [student, setStudent] = useState(null)
  const [terms, setTerms] = useState([])
  const [selected, setSelected] = useState(null)
  const [results, setResults] = useState([])
  const [position, setPosition] = useState('-')
  const [showTermMenu, setShowTermMenu] = useState(false)

  useEffect(() => {
    const session = getSession()
    if (!session || session.type !== 'student') {
      navigate('/portal')
      return
    }
    const s = getStudentById(session.studentId)
    if (!s) { navigate('/portal'); return }
    setStudent(s)
    const t = getAvailableTerms(session.studentId)
    setTerms(t)
    if (t.length > 0) {
      setSelected(t[0])
    }
  }, [navigate])

  useEffect(() => {
    if (!student || !selected) return
    const r = getResultsForStudent(student.id, selected.term, selected.academicYear)
    setResults(r)
    setPosition(calculatePosition(student.id, selected.term, selected.academicYear))
  }, [student, selected])

  const handleLogout = () => {
    logout()
    navigate('/portal')
  }

  const handlePrint = () => window.print()

  if (!student) return (
    <div className="min-h-screen hero-gradient flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin" />
    </div>
  )

  const totalScore = results.reduce((a, b) => a + b.score, 0)
  const avgScore = results.length ? (totalScore / results.length).toFixed(1) : 0
  const overallGrade = results.length ? getGrade(parseFloat(avgScore)) : '-'
  const passCount = results.filter(r => r.score >= 50).length

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top bar */}
      <header className="hero-gradient shadow-lg no-print">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="A-Z School" className="h-10 w-10 rounded-full ring-2 ring-[#D4AF37]" />
            <div className="text-white">
              <div className="font-black font-heading leading-none">A-Z SCHOOL</div>
              <div className="text-xs text-blue-200">Student Portal</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/" className="text-white/70 hover:text-white transition-colors">
              <Home size={18} />
            </Link>
            <button onClick={handlePrint} className="btn-gold py-2 px-4 text-sm flex items-center gap-2 no-print">
              <Printer size={16} /> Print Result
            </button>
            <button onClick={handleLogout} className="btn-outline py-2 px-4 text-sm flex items-center gap-2 no-print">
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8" ref={printRef}>
        {/* Print Header (only visible when printing) */}
        <div className="hidden print:block text-center mb-8 border-b-2 border-[#0B3D91] pb-6">
          <div className="flex items-center justify-center gap-4 mb-3">
            <img src="/logo.png" alt="A-Z School" className="h-20 w-20 rounded-full" />
            <div>
              <h1 className="text-3xl font-black text-[#0B3D91] font-heading">A-Z SCHOOL</h1>
              <p className="text-gray-600">Accra, Ghana | "In God We Trust"</p>
              <p className="text-gray-500 text-sm">Tel: +233 XX XXX XXXX | info@azschool.edu.gh</p>
            </div>
          </div>
          <h2 className="text-xl font-bold text-[#0B3D91] font-heading">STUDENT RESULT SLIP</h2>
          <p className="text-gray-500 text-sm">{selected?.term} — {selected?.academicYear}</p>
        </div>

        {/* Student Profile Card */}
        <div className="card p-6 mb-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <div className="w-16 h-16 bg-gradient-to-br from-[#0B3D91] to-[#4DA6FF] rounded-2xl flex items-center justify-center shadow-lg shrink-0">
            <User size={28} className="text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-black text-[#0B3D91] font-heading">{student.fullName}</h2>
            <div className="flex flex-wrap gap-3 mt-2">
              <span className="bg-blue-100 text-[#0B3D91] px-3 py-1 rounded-full text-sm font-semibold">
                {student.className}
              </span>
              <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm font-mono">
                ID: {student.id}
              </span>
            </div>
          </div>

          {/* Term selector */}
          <div className="relative no-print">
            <button
              onClick={() => setShowTermMenu(!showTermMenu)}
              className="flex items-center gap-2 bg-[#0B3D91]/10 text-[#0B3D91] px-4 py-2.5 rounded-xl font-semibold text-sm hover:bg-[#0B3D91]/20 transition-colors"
            >
              <BookOpen size={16} />
              {selected ? `${selected.term} · ${selected.academicYear}` : 'Select Term'}
              <ChevronDown size={14} />
            </button>
            {showTermMenu && (
              <div className="absolute right-0 mt-2 bg-white shadow-xl rounded-xl border border-gray-100 z-20 min-w-52 animate-fade-in">
                {terms.length === 0 ? (
                  <div className="px-4 py-3 text-sm text-gray-500">No results yet</div>
                ) : terms.map((t, i) => (
                  <button
                    key={i}
                    onClick={() => { setSelected(t); setShowTermMenu(false) }}
                    className={`w-full text-left px-4 py-3 text-sm font-medium hover:bg-blue-50 transition-colors ${selected?.term === t.term && selected?.academicYear === t.academicYear ? 'text-[#0B3D91] bg-blue-50 font-bold' : 'text-gray-700'}`}
                  >
                    {t.term} — {t.academicYear}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Total Score', value: totalScore, icon: TrendingUp, color: 'from-[#0B3D91] to-[#4DA6FF]' },
            { label: 'Average Score', value: `${avgScore}%`, icon: BookOpen, color: 'from-emerald-500 to-green-400' },
            { label: 'Overall Grade', value: overallGrade, icon: Award, color: 'from-[#D4AF37] to-yellow-400' },
            { label: 'Class Position', value: position, icon: User, color: 'from-purple-500 to-purple-400' },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="card p-5">
              <div className={`w-10 h-10 bg-gradient-to-br ${color} rounded-xl flex items-center justify-center mb-3 shadow`}>
                <Icon size={18} className="text-white" />
              </div>
              <div className="text-2xl font-black text-[#0B3D91] font-heading">{value}</div>
              <div className="text-xs text-gray-500 mt-1">{label}</div>
            </div>
          ))}
        </div>

        {/* Results Table */}
        <div className="card overflow-hidden mb-6">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-bold text-[#0B3D91] font-heading text-lg">
              {selected ? `${selected.term} Results — ${selected.academicYear}` : 'Results'}
            </h3>
            <span className="text-sm text-gray-500">{results.length} subjects</span>
          </div>
          {results.length === 0 ? (
            <div className="px-6 py-12 text-center text-gray-400">
              <BookOpen size={40} className="mx-auto mb-3 opacity-30" />
              <p className="font-semibold">No results available for this term.</p>
              <p className="text-sm mt-1">Please contact your class teacher or admin.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#0B3D91]/5 text-[#0B3D91]">
                    <th className="text-left px-6 py-3 font-bold">#</th>
                    <th className="text-left px-6 py-3 font-bold">Subject</th>
                    <th className="text-center px-6 py-3 font-bold">Score (/100)</th>
                    <th className="text-center px-6 py-3 font-bold">Grade</th>
                    <th className="text-left px-6 py-3 font-bold">Remarks</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((r, i) => (
                    <tr key={r.subject} className={`border-t border-gray-50 hover:bg-blue-50/40 transition-colors ${r.score < 50 ? 'bg-red-50/30' : ''}`}>
                      <td className="px-6 py-4 text-gray-400 font-mono">{i + 1}</td>
                      <td className="px-6 py-4 font-semibold text-gray-800">{r.subject}</td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center">
                          <div className="relative w-20 bg-gray-100 rounded-full h-2 mr-2">
                            <div
                              className="h-2 rounded-full"
                              style={{
                                width: `${r.score}%`,
                                background: r.score >= 70 ? '#16a34a' : r.score >= 50 ? '#2563eb' : '#dc2626'
                              }}
                            />
                          </div>
                          <span className="font-bold text-gray-800">{r.score}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center"><GradeBadge grade={r.grade} /></td>
                      <td className="px-6 py-4 text-gray-500 text-xs">{r.remarks || '—'}</td>
                    </tr>
                  ))}
                  {/* Total row */}
                  <tr className="border-t-2 border-[#0B3D91]/20 bg-[#0B3D91]/5 font-bold">
                    <td className="px-6 py-4" colSpan={2}>TOTAL / AVERAGE</td>
                    <td className="px-6 py-4 text-center text-[#0B3D91]">{totalScore} / {avgScore}%</td>
                    <td className="px-6 py-4 text-center"><GradeBadge grade={overallGrade} /></td>
                    <td className="px-6 py-4 text-[#0B3D91] text-xs">Position: {position}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Print-only signature section */}
        <div className="hidden print:grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-gray-200">
          <div className="text-center">
            <div className="border-b border-gray-400 mb-2 pb-6" />
            <p className="text-sm text-gray-600 font-semibold">Class Teacher's Signature</p>
          </div>
          <div className="text-center">
            <div className="border-b border-gray-400 mb-2 pb-6" />
            <p className="text-sm text-gray-600 font-semibold">Headmaster's Signature</p>
          </div>
          <div className="text-center">
            <div className="border-b border-gray-400 mb-2 pb-6" />
            <p className="text-sm text-gray-600 font-semibold">Date</p>
          </div>
        </div>

        <div className="hidden print:block mt-6 text-center text-xs text-gray-400">
          This result slip was generated from the A-Z School Student Portal. Official copy — azschool.site
        </div>
      </div>
    </div>
  )
}
