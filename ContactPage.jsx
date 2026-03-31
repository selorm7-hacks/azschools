import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react'

const INFO = [
  { icon: MapPin, title: 'Location', lines: ['Accra, Ghana'] },
  { icon: Phone, title: 'Phone', lines: ['+233 XX XXX XXXX', '+233 XX XXX XXXX'] },
  { icon: Mail, title: 'Email', lines: ['info@azschool.edu.gh', 'admissions@azschool.edu.gh'] },
  { icon: Clock, title: 'School Hours', lines: ['Mon – Fri: 7:00am – 3:30pm', 'Sat: Closed'] },
]

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div>
      {/* Hero */}
      <section className="hero-gradient pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute bottom-0 left-20 w-80 h-80 bg-[#D4AF37] rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-black mb-4 font-heading animate-fade-in-up">Contact Us</h1>
          <div className="gold-line" />
          <p className="text-blue-200 text-lg mt-4">We'd love to hear from you. Reach out and our team will respond promptly.</p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none">
            <path d="M0 60L1440 60L1440 10C1200 50 840 0 480 30C240 48 120 5 0 10Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-5 gap-12">
          {/* Info cards */}
          <div className="lg:col-span-2 space-y-5">
            <h2 className="section-title text-2xl mb-1">Get In Touch</h2>
            <div className="gold-line mx-0 mb-6" />
            {INFO.map(({ icon: Icon, title, lines }) => (
              <div key={title} className="card p-5 flex items-start gap-4">
                <div className="w-11 h-11 bg-gradient-to-br from-[#0B3D91] to-[#4DA6FF] rounded-xl flex items-center justify-center shrink-0 shadow">
                  <Icon size={20} className="text-white" />
                </div>
                <div>
                  <div className="font-bold text-[#0B3D91] font-heading text-sm mb-1">{title}</div>
                  {lines.map(l => <div key={l} className="text-gray-600 text-sm">{l}</div>)}
                </div>
              </div>
            ))}

            {/* WhatsApp */}
            <a
              href="https://wa.me/233000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-green-500 text-white rounded-2xl px-5 py-4 font-bold hover:bg-green-600 transition-colors shadow-lg"
            >
              <MessageCircle size={22} />
              Chat on WhatsApp
            </a>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {sent ? (
              <div className="card p-12 text-center animate-scale-in">
                <div className="text-6xl mb-4">✉️</div>
                <h3 className="text-2xl font-bold text-[#0B3D91] mb-3 font-heading">Message Sent!</h3>
                <p className="text-gray-600">Thank you for contacting A-Z School. We'll get back to you within 24 hours.</p>
                <button onClick={() => setSent(false)} className="btn-primary mt-6">Send Another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="card p-8 space-y-5">
                <h3 className="text-xl font-bold text-[#0B3D91] font-heading mb-2">Send a Message</h3>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Your Name *</label>
                    <input required className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3D91]" value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Full name" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Phone Number</label>
                    <input type="tel" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3D91]" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="+233 XX XXX XXXX" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address *</label>
                  <input required type="email" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3D91]" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="your@email.com" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Subject *</label>
                  <select required className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3D91] bg-white" value={form.subject} onChange={e => setForm({...form, subject: e.target.value})}>
                    <option value="">Select subject</option>
                    <option>Admissions Enquiry</option>
                    <option>Fees & Payments</option>
                    <option>Student Portal</option>
                    <option>General Enquiry</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Message *</label>
                  <textarea required rows={5} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3D91] resize-none" value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="Type your message here..." />
                </div>
                <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2 text-base py-4">
                  <Send size={18} /> Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="rounded-2xl overflow-hidden shadow-2xl h-80 bg-blue-50 flex items-center justify-center">
            <div className="text-center">
              <MapPin size={48} className="text-[#0B3D91] mx-auto mb-3" />
              <p className="text-[#0B3D91] font-bold font-heading text-xl">A-Z School</p>
              <p className="text-gray-600">Accra, Ghana</p>
              <a
                href="https://maps.google.com/?q=A-Z+School+Accra+Ghana"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-4 inline-block"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
