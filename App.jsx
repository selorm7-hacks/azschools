import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'
import { initDB } from './db'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import AcademicsPage from './pages/AcademicsPage'
import AdmissionsPage from './pages/AdmissionsPage'
import GalleryPage from './pages/GalleryPage'
import ContactPage from './pages/ContactPage'

import PortalLogin from './pages/portal/PortalLogin'
import StudentDashboard from './pages/portal/StudentDashboard'
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'

function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}

function PortalLayout({ children }) {
  return <div className="min-h-screen">{children}</div>
}

export default function App() {
  useEffect(() => {
    initDB()
  }, [])

  return (
    <Router>
      <Routes>
        {/* Public site */}
        <Route path="/" element={<Layout><HomePage /></Layout>} />
        <Route path="/about" element={<Layout><AboutPage /></Layout>} />
        <Route path="/academics" element={<Layout><AcademicsPage /></Layout>} />
        <Route path="/admissions" element={<Layout><AdmissionsPage /></Layout>} />
        <Route path="/gallery" element={<Layout><GalleryPage /></Layout>} />
        <Route path="/contact" element={<Layout><ContactPage /></Layout>} />

        {/* Student portal */}
        <Route path="/portal" element={<PortalLayout><PortalLogin /></PortalLayout>} />
        <Route path="/portal/dashboard" element={<PortalLayout><StudentDashboard /></PortalLayout>} />

        {/* Admin */}
        <Route path="/admin" element={<PortalLayout><AdminLogin /></PortalLayout>} />
        <Route path="/admin/dashboard" element={<PortalLayout><AdminDashboard /></PortalLayout>} />
      </Routes>
    </Router>
  )
}