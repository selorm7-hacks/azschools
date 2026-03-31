import { useState } from 'react'
import { X } from 'lucide-react'

const IMAGES = [
  { src: '/img-students-group.jpg', title: 'Student Activities', category: 'Students' },
  { src: '/img-building1.jpg', title: 'Our Campus Building', category: 'Campus' },
  { src: '/img-corridor.jpg', title: 'School Corridors', category: 'Campus' },
  { src: '/img-teacher-students.jpg', title: 'Teachers & Students', category: 'Students' },
  { src: '/img-student-boy.jpg', title: 'Campus Life', category: 'Students' },
  { src: '/img-graduation1.jpg', title: 'Graduation Ceremony', category: 'Events' },
  { src: '/img-building2.jpg', title: 'School Block', category: 'Campus' },
  { src: '/img-classroom.jpg', title: 'ICT Lab', category: 'Campus' },
  { src: '/img-graduation2.jpg', title: 'Graduation Day', category: 'Events' },
]

const CATEGORIES = ['All', 'Campus', 'Students', 'Events']

export default function GalleryPage() {
  const [active, setActive] = useState('All')
  const [lightbox, setLightbox] = useState(null)

  const filtered = active === 'All' ? IMAGES : IMAGES.filter(i => i.category === active)

  return (
    <div>
      {/* Hero */}
      <section className="hero-gradient pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-20 w-80 h-80 bg-[#D4AF37] rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-black mb-4 font-heading animate-fade-in-up">Gallery</h1>
          <div className="gold-line" />
          <p className="text-blue-200 text-lg mt-4">A visual journey through campus life, events, and moments at A-Z School.</p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none">
            <path d="M0 60L1440 60L1440 10C1200 50 840 0 480 30C240 48 120 5 0 10Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          {/* Filter tabs */}
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all ${
                  active === cat
                    ? 'bg-[#0B3D91] text-white shadow-lg scale-105'
                    : 'bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-[#0B3D91]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map(({ src, title, category }) => (
              <div
                key={src}
                className="relative group rounded-2xl overflow-hidden shadow-lg cursor-pointer"
                onClick={() => setLightbox({ src, title, category })}
              >
                <img src={src} alt={title} className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B3D91]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-5">
                  <span className="text-white font-bold font-heading text-lg">{title}</span>
                  <span className="text-[#D4AF37] text-sm font-semibold">{category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* YouTube embed */}
      <section className="py-16 section-bg-light">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="section-title mb-2">Watch School Life</h2>
          <div className="gold-line" />
          <p className="section-subtitle mb-8">Get a feel of the A-Z School experience through our official video.</p>
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <div className="aspect-video">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/_1xViF7TBnw"
                title="A-Z School Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setLightbox(null)}
        >
          <div className="relative max-w-4xl w-full" onClick={e => e.stopPropagation()}>
            <button
              onClick={() => setLightbox(null)}
              className="absolute -top-12 right-0 text-white hover:text-[#D4AF37] transition-colors"
            >
              <X size={32} />
            </button>
            <img src={lightbox.src} alt={lightbox.title} className="w-full rounded-2xl shadow-2xl max-h-[80vh] object-contain" />
            <div className="mt-3 text-center">
              <span className="text-white font-bold font-heading">{lightbox.title}</span>
              <span className="text-[#D4AF37] text-sm ml-3">{lightbox.category}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
