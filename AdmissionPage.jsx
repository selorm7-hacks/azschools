import { useState } from 'react'
import { CheckCircle, FileText, ClipboardList, DollarSign, Send } from 'lucide-react'

const STEPS = [
  { step: '01', icon: FileText, title: 'Download Application Form', desc: 'Collect the admission form from our school office or fill the online form below.' },
  { step: '02', icon: ClipboardList, title: 'Submit Documents', desc: 'Submit birth certificate, passport photos, last school report, and completed form.' },
  { step: '03', icon: CheckCircle, title: 'Entrance Assessment', desc: 'Students sit a brief entry assessment appropriate to their applying class.' },
  { step: '04', icon: DollarSign, title: 'Pay Fees & Enroll', desc: 'Upon acceptance, complete fee payment and your child is officially enrolled.' },
]

const REQUIREMENTS = [
  'Original birth certificate (+ photocopy)',
  'Two passport-sized photographs',
  'Last school report card / testimonial',
  'Immunization / vaccination card',
  'Completed admission application form',
  'Parent/Guardian national ID (photocopy)',
]

export default function AdmissionsPage() {
  const [form, setForm] = useState({ parentName: '', childName: '', phone: '', email: '', applyingClass: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div>
      {/* Hero */}
      <section className="hero-gradient pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute bottom-0 right-20 w-80 h-80 bg-[#D4AF37] rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-black mb-4 font-heading animate-fade-in-up">Admissions</h1>
          <div className="gold-line" />
          <p className="text-blue-200 text-lg mt-4">Begin your child's journey to excellence. Admissions are open now.</p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none">
            <path d="M0 60L1440 60L1440 10C1200 50 840 0 480 30C240 48 120 5 0 10Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Admission Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="section-title mb-2">Admission Process</h2>
          <div className="gold-line" />
          <p className="section-subtitle mb-12">Simple, transparent, and straightforward.</p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map(({ step, icon: Icon, title, desc }) => (
              <div key={step} className="card p-6 text-center group relative">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-[#D4AF37] rounded-full flex items-center justify-center text-xs font-black text-white shadow-lg">
                  {step}
                </div>
                <div className="w-14 h-14 bg-gradient-to-br from-[#0B3D91] to-[#4DA6FF] rounded-xl flex items-center justify-center mx-auto mt-4 mb-4 shadow group-hover:scale-110 transition-transform">
                  <Icon size={22} className="text-white" />
                </div>
                <h3 className="font-bold text-[#0B3D91] mb-2 font-heading">{title}</h3>
                <p className="text-gray-600 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements + Fees */}
      <section className="py-20 section-bg-light">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12">
          {/* Requirements */}
          <div className="card p-8">
            <h2 className="text-2xl font-bold text-[#0B3D91] mb-5 font-heading">Required Documents</h2>
            <ul className="space-y-3">
              {REQUIREMENTS.map(r => (
                <li key={r} className="flex items-center gap-3 text-gray-700">
                  <CheckCircle size={18} className="text-green-500 shrink-0" />
                  {r}
                </li>
              ))}
            </ul>
          </div>

          {/* Fees */}
          <div className="card p-8">
            <h2 className="text-2xl font-bold text-[#0B3D91] mb-5 font-heading">Fees Overview</h2>
            <p className="text-gray-600 mb-5 text-sm leading-relaxed">
              Our fees are competitive and represent excellent value for the quality of education provided. Contact our admissions office for the current fee schedule.
            </p>
            <div className="space-y-3">
              {[
                ['Nursery', 'Contact school'],
                ['Primary (Basic 1–6)', 'Contact school'],
                ['JHS (1–3)', 'Contact school'],
              ].map(([level, fee]) => (
                <div key={level} className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="font-medium text-gray-700">{level}</span>
                  <span className="text-[#0B3D91] font-bold">{fee}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-4">* Fees subject to change. Includes tuition. Additional levies may apply.</p>
            <a href="tel:+233000000000" className="btn-primary mt-6 block text-center">
              Call for Fee Details
            </a>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="section-title mb-2">Apply Online</h2>
            <div className="gold-line" />
            <p className="section-subtitle">Fill out the form and our admissions team will contact you within 24 hours.</p>
          </div>

          {submitted ? (
            <div className="card p-12 text-center animate-scale-in">
              <div className="text-6xl mb-4">🎉</div>
              <h3 className="text-2xl font-bold text-[#0B3D91] mb-3 font-heading">Application Received!</h3>
              <p className="text-gray-600">Thank you for your interest in A-Z School. Our admissions team will contact you within 24 hours to discuss the next steps.</p>
              <button onClick={() => setSubmitted(false)} className="btn-primary mt-6">Submit Another</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="card p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Parent/Guardian Name *</label>
                  <input required className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0B3D91] text-sm" value={form.parentName} onChange={e => setForm({...form, parentName: e.target.value})} placeholder="Full name" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Child's Name *</label>
                  <input required className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0B3D91] text-sm" value={form.childName} onChange={e => setForm({...form, childName: e.target.value})} placeholder="Child's full name" />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Phone Number *</label>
                  <input required type="tel" className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0B3D91] text-sm" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="+233 XX XXX XXXX" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
                  <input type="email" className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0B3D91] text-sm" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="your@email.com" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Applying Class *</label>
                <select required className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0B3D91] text-sm bg-white" value={form.applyingClass} onChange={e => setForm({...form, applyingClass: e.target.value})}>
                  <option value="">Select class</option>
                  <option>Nursery 1</option><option>Nursery 2</option><option>Kindergarten</option>
                  <option>Basic 1</option><option>Basic 2</option><option>Basic 3</option>
                  <option>Basic 4</option><option>Basic 5</option><option>Basic 6</option>
                  <option>JHS 1</option><option>JHS 2</option><option>JHS 3</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Additional Message</label>
                <textarea rows={4} className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0B3D91] text-sm resize-none" value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="Any questions or special notes..." />
              </div>
              <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2 text-base py-4">
                <Send size={18} /> Submit Application
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}
