import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Eye, EyeOff, Lock, User, ArrowLeft, Shield } from 'lucide-react'
import { adminLogin } from '../../db'

export default function AdminLogin() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    await new Promise(r => setTimeout(r, 700))
    const res = adminLogin(username.trim(), password)
    setLoading(false)
    if (res.success) navigate('/admin/dashboard')
    else setError(res.message)
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #0B3D91 50%, #0d0d1a 100%)' }}
    >
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#4DA6FF]/10 rounded-full blur-3xl" />
      </div>
      <div className="absolute inset-0 opacity-5" style={{backgroundImage:'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)', backgroundSize:'60px 60px'}} />

      <div className="relative w-full max-w-md mx-auto px-4 py-10">
        <Link to="/" className="inline-flex items-center gap-2 text-white/60 hover:text-white mb-8 text-sm font-medium transition-colors">
          <ArrowLeft size={16} /> Back to Website
        </Link>

        <div className="glass-card rounded-3xl p-8 md:p-10 shadow-2xl animate-scale-in">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-[#D4AF37] to-yellow-400 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl">
              <Shield size={28} className="text-white" />
            </div>
            <h1 className="text-2xl font-black text-[#0B3D91] font-heading">Admin Portal</h1>
            <p className="text-gray-500 text-sm mt-1">A-Z School — Restricted Access</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Username</label>
              <div className="relative">
                <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  required
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  placeholder="admin"
                  className="w-full pl-11 pr-4 py-3.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#0B3D91] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  required
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Your password"
                  className="w-full pl-11 pr-12 py-3.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#0B3D91] transition-colors"
                />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-red-600 text-sm font-medium">
                ⚠️ {error}
              </div>
            )}

            <button type="submit" disabled={loading} className="btn-primary w-full py-4 text-base flex items-center justify-center gap-3 disabled:opacity-70">
              {loading ? (
                <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Authenticating...</>
              ) : (
                <><Shield size={18} /> Login to Admin</>
              )}
            </button>
          </form>

          <div className="mt-4 p-3 bg-amber-50 rounded-xl border border-amber-100 text-xs text-amber-700">
            <strong>Default credentials:</strong> admin / admin@2025
          </div>

          <div className="mt-5 pt-4 border-t border-gray-100 text-center">
            <Link to="/portal" className="text-[#0B3D91] font-semibold text-sm hover:underline">
              Student Portal Login →
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
