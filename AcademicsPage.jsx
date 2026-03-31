import { BookOpen, Users, Monitor, Globe } from 'lucide-react'

const LEVELS = [
  {
    level: 'Nursery',
    range: 'Ages 3 – 5',
    icon: '🌱',
    color: 'from-green-400 to-emerald-500',
    desc: 'Our Nursery programme lays the foundation for lifelong learning through play-based and structured activities.',
    subjects: ['Basic Literacy', 'Numeracy', 'Creative Arts', 'Social Skills', 'Physical Education', 'Rhymes & Songs'],
  },
  {
    level: 'Primary School',
    range: 'Basic 1 – 6',
    icon: '📚',
    color: 'from-[#4DA6FF] to-[#0B3D91]',
    desc: 'Primary education at A-Z builds strong academic foundations across core subjects with a focus on comprehension and critical thinking.',
    subjects: ['English Language', 'Mathematics', 'Science', 'Social Studies', 'ICT', 'Creative Arts', 'French', 'Physical Education'],
  },
  {
    level: 'Junior High (JHS)',
    range: 'JHS 1 – 3',
    icon: '🎓',
    color: 'from-[#D4AF37] to-yellow-500',
    desc: 'Our JHS programme prepares students for the BECE with rigorous academics, digital skills, and character development.',
    subjects: ['English Language', 'Mathematics', 'Integrated Science', 'Social Studies', 'ICT', 'French', 'RME', 'Career Technology', 'BDT'],
  },
]

const FEATURES = [
  { icon: Monitor, title: 'ICT-Integrated Learning', desc: 'Fully equipped computer lab with internet access for digital literacy.' },
  { icon: BookOpen, title: 'Structured Curriculum', desc: 'GES-aligned curriculum with additional enrichment programmes.' },
  { icon: Users, title: 'Small Class Sizes', desc: 'Personalized attention with optimal teacher-to-student ratios.' },
  { icon: Globe, title: 'French Language', desc: 'French taught from Primary level to build international competence.' },
]

export default function AcademicsPage() {
  return (
    <div>
      {/* Hero */}
      <section className="hero-gradient pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-80 h-80 bg-[#D4AF37] rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-black mb-4 font-heading animate-fade-in-up">Academics</h1>
          <div className="gold-line" />
          <p className="text-blue-200 text-lg mt-4">
            A comprehensive curriculum from Nursery to JHS, designed for academic excellence and holistic development.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none">
            <path d="M0 60L1440 60L1440 10C1200 50 840 0 480 30C240 48 120 5 0 10Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Academic Levels */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="section-title mb-2">Academic Programmes</h2>
            <div className="gold-line" />
            <p className="section-subtitle">We offer structured education from Nursery through JHS 3.</p>
          </div>
          <div className="space-y-10">
            {LEVELS.map(({ level, range, icon, color, desc, subjects }, i) => (
              <div key={level} className={`card p-8 lg:p-10 ${i % 2 === 0 ? '' : 'lg:flex-row-reverse'} flex flex-col lg:flex-row gap-8 items-start`}>
                <div className="shrink-0">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center text-4xl shadow-lg`}>
                    {icon}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-2xl font-bold text-[#0B3D91] font-heading">{level}</h3>
                    <span className="bg-blue-100 text-[#0B3D91] text-xs font-bold px-3 py-1 rounded-full">{range}</span>
                  </div>
                  <p className="text-gray-600 mb-5 leading-relaxed">{desc}</p>
                  <div>
                    <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">Subjects Offered</h4>
                    <div className="flex flex-wrap gap-2">
                      {subjects.map(s => (
                        <span key={s} className="bg-gradient-to-r from-[#0B3D91]/10 to-[#4DA6FF]/10 text-[#0B3D91] text-sm px-3 py-1 rounded-full font-medium border border-[#0B3D91]/10">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 section-bg-light">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="section-title mb-2">What Sets Us Apart</h2>
          <div className="gold-line" />
          <p className="section-subtitle mb-12">We go beyond textbooks to prepare students for real-world success.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card p-6 text-center">
                <div className="w-14 h-14 bg-gradient-to-br from-[#0B3D91] to-[#4DA6FF] rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="font-bold text-[#0B3D91] mb-2 font-heading">{title}</h3>
                <p className="text-gray-600 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Classroom image */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img src="/img-classroom.jpg" alt="ICT Classroom" className="rounded-2xl shadow-2xl object-cover w-full h-80" />
          </div>
          <div>
            <h2 className="section-title mb-3">State-of-the-Art ICT Lab</h2>
            <div className="gold-line mx-0 mb-5" />
            <p className="text-gray-600 leading-relaxed mb-4">
              Our fully equipped computer laboratory ensures students gain practical digital skills from an early age. ICT is integrated throughout our curriculum, from Basic through JHS.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Students learn typing, internet research, word processing, and basic programming concepts — preparing them for the digital economy of tomorrow.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}