import { Link } from 'react-router-dom'
import { CheckCircle, Star, Users, Award, BookOpen, Shield, Monitor, ChevronRight, Quote, Play } from 'lucide-react'

const STATS = [
  { label: 'Students Enrolled', value: '500+', icon: Users },
  { label: 'Years of Excellence', value: '23+', icon: Award },
  { label: 'Qualified Teachers', value: '40+', icon: BookOpen },
  { label: 'Graduation Rate', value: '98%', icon: Star },
]

const WHY = [
  { icon: Award, title: 'Academic Excellence', desc: 'Consistent top performance in national assessments and examinations.' },
  { icon: Shield, title: 'Discipline & Character', desc: 'We build leaders grounded in integrity, respect, and moral values.' },
  { icon: Monitor, title: 'Digital Learning', desc: "Modern ICT lab and digital tools prepare students for tomorrow's world." },
  { icon: Users, title: 'Safe Environment', desc: 'A structured, nurturing space where every child thrives and grows.' },
  { icon: BookOpen, title: 'Holistic Curriculum', desc: 'From Nursery to JHS, our curriculum covers academic and life skills.' },
  { icon: Star, title: 'Result Portal', desc: 'Parents and students access results online anytime, anywhere.' },
]

const TESTIMONIALS = [
  {
    name: 'Mrs. Abena Owusu',
    role: 'Parent – Basic 5',
    text: 'A-Z School has transformed my daughter completely. Her confidence, discipline, and academic performance are beyond what I expected. The teachers are exceptional!',
    rating: 5,
  },
  {
    name: 'Mr. Kofi Boateng',
    role: 'Parent – JHS 1',
    text: 'My son has been at A-Z for 3 years now and every year I see growth. The online result portal is amazing',
    rating: 5,
  },
  {
    name: 'Mrs. Adjoa Mensah',
    role: 'Parent – Nursery 2',
    text: 'From the moment we enrolled our little one, the care and attention she receives is world-class. A-Z School is the best decision we made as parents.',
    rating: 5,
  },
]

const GALLERY = [
  { src: '/img-students-group.jpg', label: 'Student Activities' },
  { src: '/img-building1.jpg', label: 'Our Campus' },
  { src: '/img-classroom.jpg', label: 'ICT Lab' },
  { src: '/img-graduation2.jpg', label: 'Graduation Ceremony' },
]

export default function HomePage() {
  return (
    <div>
      {/* ——— HERO ——— */}
      <section className="hero-gradient relative min-h-screen flex items-center overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#D4AF37] rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 py-32 grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div className="text-white">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-sm font-semibold mb-6 animate-fade-in">
              <Star size={14} className="text-[#D4AF37] fill-[#D4AF37]" />
              Top-Rated Private School in Ghana
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-6 font-heading animate-fade-in-up">
              Raising Ghana's<br />
              <span className="text-[#D4AF37]">Next Generation</span><br />
              of Excellence
            </h1>
            <p className="text-lg text-blue-100 mb-8 max-w-xl leading-relaxed animate-fade-in-up delay-200">
              Academic brilliance. Discipline. Leadership. Innovation. — We shape futures at A-Z School, Accra.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-in-up delay-300">
              <Link to="/admissions" className="btn-gold text-base px-8 py-3.5">
                Apply Now
              </Link>
              <Link to="/portal" className="btn-outline text-base px-8 py-3.5">
                Student Portal Login
              </Link>
            </div>

            {/* Stats row */}
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 animate-fade-in-up delay-400">
              {STATS.map(({ label, value, icon: Icon }) => (
                <div key={label} className="glass-card rounded-xl p-4 text-center">
                  <div className="text-2xl font-black text-[#0B3D91] font-heading">{value}</div>
                  <div className="text-xs text-gray-600 mt-1">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Image collage */}
          <div className="hidden lg:grid grid-cols-2 gap-4 animate-scale-in delay-300">
            <div className="space-y-4">
              <img src="/img-students-group.jpg" alt="Students" className="rounded-2xl h-56 w-full object-cover shadow-2xl" />
              <img src="/img-student-boy.jpg" alt="Student" className="rounded-2xl h-44 w-full object-cover shadow-2xl" />
            </div>
            <div className="space-y-4 mt-8">
              <img src="/img-teacher-students.jpg" alt="Teacher and Students" className="rounded-2xl h-44 w-full object-cover shadow-2xl" />
              <img src="/img-building1.jpg" alt="Campus" className="rounded-2xl h-56 w-full object-cover shadow-2xl" />
            </div>
          </div>
        </div>

        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0 80L1440 80L1440 20C1200 70 840 0 480 40C240 65 120 10 0 20L0 80Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* ——— YOUTUBE VIDEO ——— */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-[#0B3D91] rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
            <Play size={14} /> Watch Our Story
          </div>
          <h2 className="section-title mb-2">Experience A-Z School</h2>
          <div className="gold-line" />
          <p className="section-subtitle mb-8 max-w-xl mx-auto">See our vibrant campus life, dedicated teachers, and thriving students in action.</p>
          <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-[#0B3D91]/10">
            <div className="aspect-video">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/_1xViF7TBnw"
                title="A-Z School"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* ——— WHY A-Z ——— */}
      <section className="py-20 section-bg-light">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-[#0B3D91]/10 text-[#0B3D91] rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
            <CheckCircle size={14} /> Why Choose Us
          </div>
          <h2 className="section-title mb-2">Why A-Z School?</h2>
          <div className="gold-line" />
          <p className="section-subtitle mb-12 max-w-xl mx-auto">Everything your child needs to excel academically and grow as a person.</p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card p-7 text-left group">
                <div className="w-14 h-14 bg-gradient-to-br from-[#0B3D91] to-[#4DA6FF] rounded-xl flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform">
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="font-bold text-lg text-[#0B3D91] mb-2 font-heading">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ——— CAMPUS GALLERY ——— */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="section-title mb-2">Our Campus</h2>
          <div className="gold-line" />
          <p className="section-subtitle mb-10">A world-class learning environment right in the heart of Accra.</p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {GALLERY.map(({ src, label }) => (
              <div key={src} className="relative group rounded-2xl overflow-hidden shadow-lg h-64">
                <img src={src} alt={label} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B3D91]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="text-white font-bold font-heading">{label}</span>
                </div>
              </div>
            ))}
          </div>

          <Link to="/gallery" className="btn-primary mt-8 inline-flex items-center gap-2">
            View Full Gallery <ChevronRight size={16} />
          </Link>
        </div>
      </section>

      {/* ——— TESTIMONIALS ——— */}
      <section className="py-20 hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#D4AF37] rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 text-white rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
            <Quote size={14} /> Parent Reviews
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-2 font-heading">What Parents Say</h2>
          <div className="gold-line" />
          <p className="text-blue-200 mb-12">Real feedback from our A-Z School family</p>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map(({ name, role, text, rating }) => (
              <div key={name} className="glass-card rounded-2xl p-7 text-left">
                <div className="flex gap-1 mb-4">
                  {[...Array(rating)].map((_, i) => (
                    <Star key={i} size={16} className="text-[#D4AF37] fill-[#D4AF37]" />
                  ))}
                </div>
                <Quote size={28} className="text-[#0B3D91]/20 mb-2" />
                <p className="text-gray-700 text-sm leading-relaxed mb-5">{text}</p>
                <div>
                  <div className="font-bold text-[#0B3D91] font-heading">{name}</div>
                  <div className="text-xs text-gray-500">{role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ——— CTA ——— */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="section-title text-4xl md:text-5xl mb-4">
            Give Your Child the<br /><span className="text-[#D4AF37]">A-Z Advantage.</span>
          </h2>
          <div className="gold-line" />
          <p className="section-subtitle mb-10 max-w-lg mx-auto text-base">
            Join hundreds of families who trust A-Z School to shape their children's futures. Applications are open now.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/admissions" className="btn-primary text-base px-10 py-4">
              Apply Now
            </Link>
            <Link to="/contact" className="btn-gold text-base px-10 py-4">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
