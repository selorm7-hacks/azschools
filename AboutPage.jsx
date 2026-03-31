import { Link } from 'react-router-dom'
import { Target, Eye, Heart, ChevronRight } from 'lucide-react'

const VALUES = [
  { icon: '📖', title: 'Academic Excellence', desc: 'We push every student to achieve their highest academic potential.' },
  { icon: '🤝', title: 'Integrity', desc: 'Honesty and moral uprightness guide everything we do.' },
  { icon: '🌍', title: 'Global Awareness', desc: 'We prepare students to be citizens of the world.' },
  { icon: '💪', title: 'Discipline', desc: 'Structure and self-control are the foundation of success.' },
  { icon: '🎯', title: 'Innovation', desc: 'We embrace new ideas, technology, and creative problem-solving.' },
  { icon: '🙏', title: 'Faith', desc: 'Rooted in the belief that "In God We Trust."' },
]

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="hero-gradient pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#D4AF37] rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-black mb-4 font-heading animate-fade-in-up">About A-Z School</h1>
          <div className="gold-line" />
          <p className="text-blue-200 text-lg mt-4 animate-fade-in-up delay-200">
            A legacy of excellence, discipline, and purpose-driven education since 2001.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none">
            <path d="M0 60L1440 60L1440 10C1200 50 840 0 480 30C240 48 120 5 0 10Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* School History */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-block bg-[#0B3D91]/10 text-[#0B3D91] rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
              Est. 2001
            </div>
            <h2 className="section-title mb-4">Our Story</h2>
            <div className="gold-line mx-0 mb-6" />
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                A-Z School was founded in 2001 with a singular vision: to provide world-class education in the heart of Accra, Ghana. What started as a small nursery school has grown into a full-fledged Nursery through JHS institution, serving hundreds of students annually.
              </p>
              <p>
                Over two decades, we have built a reputation for academic excellence, disciplined character formation, and a nurturing environment that sees every child as uniquely gifted. Our motto, <strong>"In God We Trust,"</strong> guides our values and our commitment to wholesome education.
              </p>
              <p>
                Today, A-Z School stands as one of Accra's most trusted private schools, consistently producing students who go on to excel in secondary school, university, and beyond.
              </p>
            </div>
            <Link to="/admissions" className="btn-primary mt-8 inline-flex items-center gap-2">
              Enroll Today <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="/img-building1.jpg" alt="Campus" className="rounded-2xl object-cover h-64 w-full shadow-lg" />
            <img src="/img-corridor.jpg" alt="Corridor" className="rounded-2xl object-cover h-64 w-full shadow-lg" />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 section-bg-light">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="section-title mb-2">Mission & Vision</h2>
            <div className="gold-line" />
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="card p-8">
              <div className="w-14 h-14 bg-gradient-to-br from-[#0B3D91] to-[#4DA6FF] rounded-xl flex items-center justify-center mb-6 shadow-lg">
                <Target size={26} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#0B3D91] mb-3 font-heading">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To provide a holistic, high-quality education that builds academic excellence, moral character, and leadership in every student — preparing them to succeed in Ghana and beyond.
              </p>
            </div>
            <div className="card p-8">
              <div className="w-14 h-14 bg-gradient-to-br from-[#D4AF37] to-[#f0ca50] rounded-xl flex items-center justify-center mb-6 shadow-lg">
                <Eye size={26} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#0B3D91] mb-3 font-heading">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be the leading private school in Ghana, recognized for producing well-rounded, digitally literate, and globally competitive graduates who make a positive impact on society.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-[#0B3D91]/10 text-[#0B3D91] rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
            <Heart size={14} /> Core Values
          </div>
          <h2 className="section-title mb-2">What We Stand For</h2>
          <div className="gold-line" />
          <p className="section-subtitle mb-12 max-w-xl mx-auto">Our values shape every interaction, every lesson, and every achievement at A-Z School.</p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {VALUES.map(({ icon, title, desc }) => (
              <div key={title} className="card p-6 text-left hover:border-l-4 hover:border-[#D4AF37] transition-all">
                <div className="text-3xl mb-3">{icon}</div>
                <h3 className="font-bold text-[#0B3D91] text-lg mb-2 font-heading">{title}</h3>
                <p className="text-gray-600 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Headmaster's Message */}
      <section className="py-20 hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-72 h-72 bg-white rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4">
          <div className="glass-card rounded-3xl p-10 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-[#0B3D91] to-[#4DA6FF] rounded-full flex items-center justify-center mx-auto mb-5 shadow-xl text-3xl">
              🎓
            </div>
            <h2 className="text-2xl font-bold text-[#0B3D91] mb-1 font-heading">Headmaster's Message</h2>
            <div className="gold-line" />
            <blockquote className="text-gray-700 text-lg leading-relaxed mt-6 italic">
              "At A-Z School, we believe every child is a seed of greatness. Our role is to water that seed with knowledge, discipline, and faith. We are not just building students — we are building the future leaders of Ghana and the world. Welcome to A-Z School, where excellence is not a goal but a standard."
            </blockquote>
            <div className="mt-6">
              <div className="font-bold text-[#0B3D91] font-heading">The Headmaster</div>
              <div className="text-sm text-gray-500">A-Z School, Accra, Ghana</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}