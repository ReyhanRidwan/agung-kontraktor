/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  Menu, 
  X, 
  HardHat, 
  ChevronRight, 
  Clock, 
  MapPin, 
  Mail, 
  ShieldCheck, 
  Calculator,
  Compass
} from 'lucide-react';
import ScrollToTop from './components/ScrollToTop';

// Page components
import Home from './pages/Home';
import Projects from './pages/Projects';
import Services from './pages/Services';
import AboutUs from './pages/AboutUs';
import FAQPage from './pages/FAQPage';
import Contact from './pages/Contact';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('Home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // List of navigations
  const navItems = ['Home', 'Projects', 'Services', 'About Us', 'FAQ', 'Contact'];

  const handleNavigation = (page: string) => {
    setCurrentPage(page);
    setIsMobileMenuOpen(false);
  };

  // Render active page component
  const renderPage = () => {
    switch (currentPage) {
      case 'Home':
        return <Home onNavigate={handleNavigation} />;
      case 'Projects':
        return <Projects onNavigate={handleNavigation} />;
      case 'Services':
        return <Services onNavigate={handleNavigation} />;
      case 'About Us':
        return <AboutUs onNavigate={handleNavigation} />;
      case 'FAQ':
        return <FAQPage />;
      case 'Contact':
        return <Contact />;
      default:
        return <Home onNavigate={handleNavigation} />;
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col justify-between selection:bg-red-600 selection:text-white antialiased">
      {/* Dynamic route viewport scroller to top */}
      <ScrollToTop page={currentPage} />

      {/* TOP ANNOUNCEMENT LINE */}
      <div className="w-full bg-zinc-900 border-b border-zinc-800/80 text-[9px] md:text-[10px] font-mono py-2 px-4 sm:px-6 lg:px-8 text-zinc-400 flex flex-col sm:flex-row items-center justify-between gap-1.5 z-40 relative">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <MapPin className="w-3 h-3 text-red-500" /> Batu Ceper Daan Mogot, Tangerang
          </span>
          <span className="hidden md:inline text-zinc-700">|</span>
          <span className="hidden md:inline flex items-center gap-1">
            <Clock className="w-3 h-3 text-red-500" /> Jam Kerja: 08.00 - 17.00
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-red-400">
            <Phone className="w-3 h-3 text-red-500" /> Hubungi WA: 0812 2340 4778
          </span>
        </div>
      </div>

      {/* STICKY HEADER NAVIGATION */}
      <header className="sticky top-0 z-40 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-900 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo Brand Title */}
            <button
              onClick={() => handleNavigation('Home')}
              className="flex items-center gap-2 group text-left cursor-pointer focus:outline-none"
              aria-label="Kembali ke Beranda"
            >
              <img
                src="https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1780839429/New-Logo-Agung-Kontraktor_z1oyr6.png"
                alt="Agung Kontraktor Logo"
                className="h-8 md:h-10 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-1" aria-label="Desktop Navigation">
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => handleNavigation(item)}
                  className={`px-3 py-1.5 text-xs font-bold uppercase tracking-widest rounded transition-all focus:outline-none ${
                    currentPage === item
                      ? 'bg-red-600 text-white shadow shadow-red-600/10'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-900/40'
                  }`}
                >
                  {item}
                </button>
              ))}
            </nav>

            {/* Desktop Quick Survey Action */}
            <div className="hidden lg:block">
              <button
                onClick={() => handleNavigation('Contact')}
                className="px-4 py-2 bg-transparent hover:bg-red-600 hover:text-white border border-red-600 text-red-500 rounded text-xs font-mono font-bold uppercase tracking-widest transition-all shadow shadow-red-600/5 hover:-translate-y-0.5"
              >
                MASUKKAN RAB SURVEI
              </button>
            </div>

            {/* Mobile Hamburger Trigger */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-1.5 bg-zinc-900 border border-zinc-800 rounded text-zinc-400 hover:text-white"
                aria-label="Toggle Menu Utama"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>

        {/* MOBILE DRAWER COLLAPSE */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden absolute top-[100%] left-0 w-full bg-zinc-950 border-b border-zinc-850 px-4 py-4 space-y-2 z-50 shadow-2xl"
            >
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => handleNavigation(item)}
                  className={`w-full text-left px-4 py-3 text-xs font-bold uppercase tracking-widest rounded transition-colors ${
                    currentPage === item
                      ? 'bg-red-600 text-white'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                  }`}
                >
                  {item}
                </button>
              ))}
              
              <div className="pt-2 border-t border-zinc-900">
                <button
                  onClick={() => handleNavigation('Contact')}
                  className="w-full text-center py-2.5 bg-transparent border border-red-600 text-red-500 font-bold uppercase text-[10px] tracking-widest rounded"
                >
                  WhatsApp Konsultasi Cepat
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* CORE VIEWPORT BODY AREA */}
      <main className="flex-grow w-full relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="w-full h-full"
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* GENERAL STICKY FLOATING WHATSAPP CALL BUTTON */}
      <div className="fixed bottom-6 right-6 z-40">
        <a
          href="https://wa.me/6281223404778"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold p-3 rounded-full md:rounded-full md:px-5 md:py-3 transition-transform shadow-2xl shadow-red-600/40 hover:scale-105 group"
          title="Hubungi Pak Agung via WA"
        >
          {/* Animated ripple circle */}
          <span className="absolute inset-0 rounded-full border-2 border-red-500 animate-ping opacity-75 pointer-events-none group-hover:hidden"></span>
          <span className="relative flex items-center justify-center shrink-0">
            <Phone className="w-5 h-5 shrink-0" />
          </span>
          <span className="hidden md:inline text-xs font-mono tracking-widest uppercase font-black">
            KONSULTASI AGUNG WA
          </span>
        </a>
      </div>

      {/* STANDARDIZED CORE FOOTER */}
      <footer className="bg-zinc-950 border-t border-zinc-900 pt-12 pb-6 z-10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-zinc-900">
            
            {/* Column 1: Company Profile Info */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-2">
                <img
                  src="https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1780839429/New-Logo-Agung-Kontraktor_z1oyr6.png"
                  alt="Agung Kontraktor Logo"
                  className="h-8 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed font-sans max-w-sm">
                Perusahaan penyedia jasa pelaksana konstruksi sipil, bangun baru mandiri, pembetonan struktural serta renovasi total terpercaya bergaransi di area Tangerang & sekitarnya.
              </p>
              <div className="bg-zinc-900/60 p-3.5 border border-zinc-850 rounded text-[11px] leading-relaxed text-zinc-500 max-w-xs font-mono">
                <span className="text-zinc-300 font-bold block mb-0.5 uppercase flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-red-500 shrink-0" /> INTEGRITAS BETON K-300
                </span>
                Campuran ready mix dihitung menggunakan standard ketahanan bangunan modern.
              </div>
            </div>

            {/* Column 2: Quick Links Navigation Mapping */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="text-xs font-black uppercase tracking-wider text-white">Navigasi Link</h4>
              <ul className="space-y-2 text-xs" aria-label="Footer Navigasi">
                {navItems.map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => handleNavigation(item)}
                      className="text-zinc-500 hover:text-red-500 font-semibold transition-colors flex items-center gap-1 cursor-pointer text-left focus:outline-none"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                      <span>{item === 'FAQ' ? 'FAQ & Artikel' : item === 'About Us' ? 'Tentang Kami' : item}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Contacts Details Summary */}
            <div className="md:col-span-4 space-y-4">
              <h4 className="text-xs font-black uppercase tracking-wider text-white">Hubungi Kami</h4>
              <ul className="space-y-3.5 text-xs text-zinc-400">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                  <span>Batu Ceper jln.Daan Mogot km. 21, Tangerang 15310</span>
                </li>
                <li className="flex items-start gap-2">
                  <Phone className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                  <span>0812 2340 4778 (Bapak Agung)</span>
                </li>
                <li className="flex items-start gap-2">
                  <Mail className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                  <a href="mailto:info@agung-kontraktor.co.id" className="hover:text-red-500 transition-colors">
                    info@agung-kontraktor.co.id
                  </a>
                </li>
              </ul>
            </div>

          </div>

          {/* Core copyright text block, omitting low-quality telemetry labels */}
          <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] text-zinc-600 font-mono">
            <p>© 2026 Agung Kontraktor Tangerang. Hak Cipta Dilindungi Undang-Undang.</p>
            <div className="flex items-center gap-4">
              <span>Kejujuran Konstruksi</span>
              <span>•</span>
              <span>100% Presisi Struktur Raya</span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
