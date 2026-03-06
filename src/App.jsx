import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { AnimatePresence } from 'framer-motion'
import { useLanguage } from './hooks/useLanguage'
import PageTransition from './components/layout/PageTransition'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Mission from './pages/Mission'
import Education from './pages/Education'
import Events from './pages/Events'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import Management from './pages/Management'
import Facilities from './pages/Facilities'
import SpecialPrograms from './pages/SpecialPrograms'
import Gallery from './pages/Gallery'
import Donate from './pages/Donate'
import Contact from './pages/Contact'
import Admin from './pages/Admin'

function AnimatedRoutes({ t, lang, setLang }) {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Home t={t} lang={lang} /></PageTransition>} />
        <Route path="/about" element={<PageTransition><About t={t} lang={lang} /></PageTransition>} />
        <Route path="/mission" element={<PageTransition><Mission t={t} lang={lang} /></PageTransition>} />
        <Route path="/education" element={<PageTransition><Education t={t} lang={lang} /></PageTransition>} />
        <Route path="/events" element={<PageTransition><Events t={t} lang={lang} /></PageTransition>} />
        <Route path="/blog" element={<PageTransition><Blog t={t} lang={lang} /></PageTransition>} />
        <Route path="/blog/:id" element={<PageTransition><BlogPost t={t} lang={lang} /></PageTransition>} />
        <Route path="/management" element={<PageTransition><Management t={t} lang={lang} /></PageTransition>} />
        <Route path="/facilities" element={<PageTransition><Facilities t={t} lang={lang} /></PageTransition>} />
        <Route path="/special-programs" element={<PageTransition><SpecialPrograms t={t} lang={lang} /></PageTransition>} />
        <Route path="/gallery" element={<PageTransition><Gallery t={t} lang={lang} /></PageTransition>} />
        <Route path="/donate" element={<PageTransition><Donate t={t} lang={lang} /></PageTransition>} />
        <Route path="/contact" element={<PageTransition><Contact t={t} lang={lang} /></PageTransition>} />
        <Route path="/admin" element={<PageTransition><Admin t={t} lang={lang} /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  )
}

function AppContent() {
  const { lang, setLang, t, isRTL } = useLanguage()

  return (
    <div
      className={`min-h-screen flex flex-col bg-base ${isRTL ? 'font-arabic' : 'font-body'}`}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <Navbar t={t} lang={lang} setLang={setLang} />
      <main className="flex-1">
        <AnimatedRoutes t={t} lang={lang} setLang={setLang} />
      </main>
      <Footer t={t} lang={lang} setLang={setLang} />
    </div>
  )
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </HelmetProvider>
  )
}
