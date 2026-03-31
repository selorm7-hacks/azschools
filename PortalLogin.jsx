import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Eye, EyeOff, GraduationCap, Lock, User, ArrowLeft, Shield } from 'lucide-react'
import { studentLogin } from '../../db'

export default function PortalLogin() {
  const [id, setId] = useState('')
  const [pin, setPin] = useState('')
  const [showPin, setShowPin] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    const result = studentLogin(id.trim().toUpperCase(), pin.trim())
    setLoading(false)
    if (result.success) {
      navigate('/portal/dashboard')
    } else {
      setError(result.message)
    }
  }

  return (
    <div className="min-h-screen hero-gradient relative flex items-center justify-center overflow-hidden">
      {/* Animated background blobs */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-[#D4AF37]/20 rounded-full blur-3xl animate-pulse" style={{animationDelay:'1s'}} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#4DA6FF]/10 rounded-full blur-3xl" />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-5" style={{backgroundImage:'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)', backgroundSize:'40px 40px'}} />

      <div className="relative w-full max-w-md mx-auto px-4 py-10">
        {/* Back to site */}
        <Link to="/" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-8 text-sm font-medium transition-colors">
          <ArrowLeft size={16} /> Back to Website
        </Link>

        {/* Card */}
        <div className="glass-card rounded-3xl p-8 md:p-10 shadow-2xl animate-scale-in">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="relative">
                <img src="/logo.png" alt="A-Z School" className="h-20 w-20 rounded-full ring-4 ring-[#D4AF37] shadow-xl" />
                <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full" />
                </div>
              </div>
            </div>
            <h1 className="text-2xl font-black text-[#0B3D91] font-heading">A-Z School Portal</h1>
            <p className="text-gray-500 text-sm mt-1">Student Result Portal — Secure Access</p>
            <div className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 text-xs font-semibold px-3 py-1 rounded-full mt-3 border border-green-200">
              <Shield size={12} /> Secure & Encrypted
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Student ID</label>
              <div className="relative">
                <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  required
                  value={id}
                  onChange={e => setId(e.target.value)}
                  placeholder="e.g. AZ-2024-001"
                  className="w-full pl-11 pr-4 py-3.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#0B3D91] transition-colors font-mono font-bold tracking-wider uppercase"
                />
              </div>
              <p className="text-xs text-gray-400 mt-1">Your Student ID (provided by the school)</p>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">PIN</label>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  required
                  type={showPin ? 'text' : 'password'}
                  value={pin}
                  onChange={e => setPin(e.target.value)}
                  placeholder="Enter your PIN"
                  className="w-full pl-11 pr-12 py-3.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#0B3D91] transition-colors font-mono tracking-widest"
                />
                <button type="button" onClick={() => setShowPin(!showPin)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPin ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              <p className="text-xs text-gray-400 mt-1">Your PIN was given to you by the school admin</p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-red-600 text-sm font-medium flex items-center gap-2">
                <span>⚠️</span> {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-4 text-base flex items-center justify-center gap-3 disabled:opacity-70"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Verifying...
                </>
              ) : (
                <>
                  <GraduationCap size={20} />
                  Login to Portal
                </>
              )}
            </button>
          </form>

          {/* Demo credentials */}
          <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
            <p className="text-xs font-bold text-[#0B3D91] mb-2">Demo Login (for testing):</p>
            <p className="text-xs text-gray-600 font-mono">ID: <strong>AZ-2024-001</strong> &nbsp;|&nbsp; PIN: <strong>1234</strong></p>
          </div>

          {/* Divider */}
          <div className="mt-6 pt-5 border-t border-gray-100 text-center text-xs text-gray-400">
            Forgot your PIN? Contact the school admin.
            <br />
            <Link to="/contact" className="text-[#0B3D91] font-semibold hover:underline">Contact us</Link>
          </div>
        </div>

        {/* Admin link */}
        <div className="mt-6 text-center">
          <Link to="/admin" className="text-white/60 hover:text-white text-xs transition-colors">
            Admin Login →
          </Link>
        </div>
      </div>
    </div>
  )
}
