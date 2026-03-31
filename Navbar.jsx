import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, GraduationCap } from 'lucide-react'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/academics', label: 'Academics' },
  { to: '/admissions', label: 'Admissions' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => setOpen(false), [location])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <img
            src="/logo.png"
            alt="A-Z School"
            className="h-12 w-12 rounded-full object-cover ring-2 ring-[#D4AF37]"
          />
          <div>
            <div
              className={`font-black text-lg leading-none font-heading transition-colors ${
                scrolled ? 'text-[#0B3D91]' : 'text-white'
              }`}
            >
              A-Z SCHOOL
            </div>
            <div
              className={`text-xs font-medium transition-colors ${
                scrolled ? 'text-[#D4AF37]' : 'text-white/90'
              }`}
            >
              In God We Trust
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {links.map(l => (
            <Link
              key={l.to}
              to={l.to}
              className={`px-4 py-2 rounded-full font-semibold text-sm transition-all duration-200 ${
                location.pathname === l.to
                  ? 'bg-[#0B3D91] text-white shadow'
                  : scrolled
                  ? 'text-gray-700 hover:text-[#0B3D91] hover:bg-blue-50'
                  : 'text-white/90 hover:text-white hover:bg-white/20'
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/portal"
            className="btn-gold text-sm py-2 px-5 flex items-center gap-2"
          >
            <GraduationCap size={16} />
            Student Portal
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className={`lg:hidden p-2 rounded-lg transition-colors ${
            scrolled ? 'text-[#0B3D91]' : 'text-white'
          }`}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-blue-100 shadow-xl animate-fade-in">
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {links.map(l => (
              <Link
                key={l.to}
                to={l.to}
                className={`px-4 py-3 rounded-xl font-semibold text-sm transition-all ${
                  location.pathname === l.to
                    ? 'bg-[#0B3D91] text-white'
                    : 'text-gray-700 hover:bg-blue-50 hover:text-[#0B3D91]'
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link to="/portal" className="btn-primary text-center mt-2">
              Student Portal Login
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}