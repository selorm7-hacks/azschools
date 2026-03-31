import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Youtube } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#0B3D91] text-white">
      <div className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-3 mb-4">
            <img
              src="/logo.png"
              alt="A-Z School"
              className="h-14 w-14 rounded-full ring-2 ring-[#D4AF37]"
            />
            <div>
              <div className="font-black text-xl font-heading">A-Z SCHOOL</div>
              <div className="text-[#D4AF37] text-xs font-semibold">In God We Trust</div>
            </div>
          </div>
          <p className="text-blue-200 text-sm leading-relaxed">
            Raising Ghana's next generation of excellence since 2001. Academic brilliance, discipline, and leadership.
          </p>
          <a
            href="https://youtu.be/_1xViF7TBnw?si=pJmqMeFbgfKGGx2z"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-[#D4AF37] hover:text-yellow-300 font-semibold text-sm transition-colors"
          >
            <Youtube size={18} /> Watch Our Story
          </a>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold text-[#D4AF37] mb-4 font-heading text-sm uppercase tracking-wider">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm text-blue-200">
            {[
              ['/', 'Home'],
              ['/about', 'About Us'],
              ['/academics', 'Academics'],
              ['/admissions', 'Admissions'],
              ['/gallery', 'Gallery'],
              ['/contact', 'Contact'],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="hover:text-white transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Portal */}
        <div>
          <h4 className="font-bold text-[#D4AF37] mb-4 font-heading text-sm uppercase tracking-wider">
            Portal
          </h4>
          <ul className="space-y-2 text-sm text-blue-200">
            <li>
              <Link to="/portal" className="hover:text-white transition-colors">
                Student Portal Login
              </Link>
            </li>
            <li>
              <Link to="/admin" className="hover:text-white transition-colors">
                Admin Login
              </Link>
            </li>
            <li>
              <Link to="/admissions" className="hover:text-white transition-colors">
                Apply Now
              </Link>
            </li>
          </ul>
          <div className="mt-6 p-4 bg-white/10 rounded-xl">
            <p className="text-xs text-blue-200 mb-2">Access your results anytime</p>
            <Link to="/portal" className="btn-gold text-sm py-2 px-4 w-full text-center block">
              Login to Portal
            </Link>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-bold text-[#D4AF37] mb-4 font-heading text-sm uppercase tracking-wider">
            Contact Us
          </h4>
          <ul className="space-y-3 text-sm text-blue-200">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 text-[#D4AF37] shrink-0" />
              <span>Accra, Ghana</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-[#D4AF37] shrink-0" />
              <a href="tel:+233000000000" className="hover:text-white transition-colors">
                +233 XX XXX XXXX
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-[#D4AF37] shrink-0" />
              <a
                href="mailto:info@azschool.edu.gh"
                className="hover:text-white transition-colors"
              >
                info@azschool.edu.gh
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-5">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-blue-300">
          <span>© {new Date().getFullYear()} A-Z School, Accra, Ghana. All rights reserved.</span>
          <span className="text-xs">Est. 2001 · "In God We Trust"</span>
        </div>
      </div>
    </footer>
  )
}