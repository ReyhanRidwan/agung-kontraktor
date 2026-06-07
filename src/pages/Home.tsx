/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  Building2, 
  Wrench, 
  Palette, 
  Briefcase, 
  Star, 
  ChevronDown, 
  ChevronUp, 
  FileText, 
  Calendar, 
  BookOpen, 
  Quote, 
  TrendingUp, 
  Lightbulb, 
  MapPin, 
  Coins 
} from 'lucide-react';
import { IMAGES } from '../constants/images';
import { SERVICES, TESTIMONIALS, FAQS, ARTICLES } from '../constants/data';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import Calculator from '../components/Calculator';
import InteractiveMap from '../components/InteractiveMap';
import OptimizedImage from '../components/OptimizedImage';
import { Article } from '../types';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  // Hero Carousel Slide index (only 2 images)
  const heroSlides = [IMAGES.homeHero1, IMAGES.homeHero2];
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Home Accordion State (FAQ)
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');

  // Full Article Reader Modal State
  const [activeReadingArticle, setActiveReadingArticle] = useState<Article | null>(null);

  // Icon Resolver
  const renderServiceIcon = (name: string) => {
    switch (name) {
      case 'Building2': return <Building2 className="w-5 h-5 text-red-500" />;
      case 'Wrench': return <Wrench className="w-5 h-5 text-red-500" />;
      case 'Palette': return <Palette className="w-5 h-5 text-red-500" />;
      case 'Briefcase': return <Briefcase className="w-5 h-5 text-red-500" />;
      default: return <Building2 className="w-5 h-5 text-red-500" />;
    }
  };

  return (
    <div id="home-view" className="w-full text-zinc-100 bg-zinc-950 font-sans">
      
      {/* SECTION 1: HERO CONTAINER (Fade background slider) */}
      <section className="relative w-full h-[90vh] md:h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Carousel Background Images (FADE effect, not rough sliding) */}
        <div className="absolute inset-0 z-0">
          {heroSlides.map((slide, idx) => (
            <div
              key={idx}
              className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                idx === currentHeroSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <OptimizedImage
                src={slide}
                alt={`Agung Kontraktor Tangerang Project Hero ${idx + 1}`}
                aspectRatio="h-full w-full"
                objectFit="cover"
                className="w-full h-full brightness-[0.4]"
              />
            </div>
          ))}
          {/* Flat rich dark overlay for stark readable contrast */}
          <div className="absolute inset-0 bg-zinc-950/70 z-10"></div>
        </div>

        {/* Hero Text Layout (Rapi & Centered) */}
        <div className="relative z-20 max-w-4xl mx-auto px-4 text-center flex flex-col items-center justify-center space-y-4 md:space-y-6">
          
          {/* Top Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-md shadow-2xl"
          >
            <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></div>
            <span className="text-[10px] md:text-sm font-sans tracking-widest text-zinc-200 uppercase font-bold">
              KOKOH, PRESISI, DAN DIBANGUN UNTUK GENERASI.
            </span>
          </motion.div>

          {/* Core App Title (Moderate Size text-xl md:text-3xl lg:text-4xl) */}
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-xl md:text-3xl lg:text-4xl font-extrabold uppercase tracking-tight text-white leading-tight max-w-3xl font-sans"
          >
            “Wujudkan Rumah Impian Anda dari Nol Hingga Sempurna.”
          </motion.h2>

          {/* Sub-description (Small & Soft Italic text text-xs md:text-sm) */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-zinc-400 text-xs md:text-sm italic max-w-2xl mx-auto leading-relaxed"
          >
            “Kami percaya struktur yang kuat berawal dari perencanaan yang matang. Dari bangun baru hingga renovasi total, kami hadir memastikan setiap sudut hunian Anda kokoh, fungsional, dan bernilai tinggi.”
          </motion.p>

          {/* CTA Oval Button (Capsule, thin white border, gold-amber hover) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="pt-2"
          >
            <button
              onClick={() => onNavigate('Contact')}
              className="px-6 py-2.5 rounded-full border border-zinc-100 hover:border-red-500 bg-transparent text-white text-xs md:text-sm font-bold tracking-widest uppercase transition-all duration-300 hover:scale-105 active:scale-95 shadow-md flex items-center gap-1.5"
            >
              Mulai Konsultasi Proyek <ArrowRight className="w-4 h-4 text-red-500" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: SERVICE HIGHLIGHTS (Grid 4 Kolom) */}
      <section className="py-16 bg-zinc-950 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-10 max-w-xl mx-auto">
            <span className="text-red-500 font-mono text-[10px] uppercase font-bold tracking-widest block mb-1">
              LAYANAN UNGGULAN KAMI
            </span>
            <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight text-white">
              STRUKTUR DAN INTEGRITAS KERJA
            </h3>
            <div className="w-12 h-1 bg-red-600 mx-auto mt-2.5 rounded"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {SERVICES.map((srv, index) => (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.10 }}
                className="bg-zinc-900 border border-zinc-800 rounded p-4 hover:border-red-600/50 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="p-2.5 bg-zinc-950 border border-zinc-800 rounded text-red-500 w-fit group-hover:bg-red-600 group-hover:text-white transition-colors">
                    {renderServiceIcon(srv.iconName)}
                  </div>
                  <h4 className="text-sm font-black uppercase tracking-wide text-white mt-4 group-hover:text-red-500 transition-colors">
                    {srv.title}
                  </h4>
                  <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                    {srv.description}
                  </p>
                </div>
                <button
                  onClick={() => onNavigate('Services')}
                  className="mt-4 flex items-center gap-1 text-[10px] font-mono font-bold text-red-500 hover:text-white uppercase tracking-wider text-left pt-2 border-t border-zinc-850"
                >
                  Detail Fitur <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 3: PROJECT SHORTCUT (Before-After & Link) */}
      <section className="py-16 bg-zinc-900 border-t border-zinc-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-zinc-800">
            <div>
              <span className="text-red-500 font-mono text-[10px] uppercase font-bold tracking-widest block">
                GALERI TRANSTransformasi
              </span>
              <h3 className="text-xl md:text-2xl font-black uppercase text-white mt-1">
                KOMITMEN HASIL PRESISI
              </h3>
            </div>
            <button
              onClick={() => onNavigate('Projects')}
              className="mt-3 md:mt-0 flex items-center gap-1.5 text-xs font-mono font-bold text-red-500 hover:text-white uppercase tracking-widest group border-b border-red-600/30 pb-0.5"
            >
              Lihat Semua Proyek <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-red-500" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Visual: Before-After Slider */}
            <div className="lg:col-span-7">
              <BeforeAfterSlider 
                beforeSrc={IMAGES.homeBefore} 
                afterSrc={IMAGES.homeAfter} 
                aspectRatio="aspect-[16/10]"
                id="home-showcase"
              />
            </div>

            {/* Content Details */}
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest block">
                Kasus Utama: Restorasi Fasad Klasik Baru
              </span>
              <h4 className="text-lg md:text-xl font-bold uppercase text-white">
                Mansion Modern Bukit Dago
              </h4>
              <p className="text-xs text-zinc-400 leading-relaxed italic">
                “Dinding luar rumah lama yang retak kapiler memicu rembes air ke dalam semen utama. Fasad kuno tidak lagi mencerminkan nilai prestise pemilik mansion.”
              </p>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Melalui renovasi luar menyeluruh, Agung Kontraktor mengaplikasikan plester berkabel fiber struktural, cat pelindung elastomeric premium, kombinasi conwood tahan cuaca, serta pencahayaan dramatis LED hangat guna mempertegas profil modernitas yang kokoh.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-3 border-t border-zinc-805">
                <div>
                  <span className="text-[9px] text-zinc-500 font-mono uppercase">Durasi pengerjaan</span>
                  <span className="text-sm font-bold text-white block mt-0.5">14 Minggu Kalender</span>
                </div>
                <div>
                  <span className="text-[9px] text-zinc-500 font-mono uppercase">Lokasi Proyek</span>
                  <span className="text-sm font-bold text-red-500 block mt-0.5">Tangerang Selatan</span>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-805">
                <button
                  onClick={() => onNavigate('Projects')}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded transition-all text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-red-600/10 cursor-pointer"
                >
                  Lihat Semua Project <ArrowRight className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* SECTION 4: KALKULATOR RAB KASAR */}
      <section className="py-16 bg-zinc-950 border-t border-zinc-900">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-8">
            <span className="text-red-500 font-mono text-[10px] uppercase font-bold tracking-widest block mb-1">
              ESTIMASI ANGGARAN MANDIRI
            </span>
            <h3 className="text-xl md:text-2xl font-black uppercase text-white">
              SIMULASI RAB BANGUTAN RUMAH
            </h3>
            <div className="w-12 h-1 bg-red-600 mx-auto mt-2 rounded"></div>
          </div>

          <Calculator />
        </div>
      </section>

      {/* SECTION 5: homeTestimoni (sampe 3 vertikal di mobile) */}
      <section className="py-16 bg-zinc-900 border-t border-zinc-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-10">
            <span className="text-red-500 font-mono text-[10px] uppercase font-bold tracking-widest block mb-1">
              KATA PEMILIK PROYEK KAMI
            </span>
            <h3 className="text-xl md:text-2xl font-black uppercase text-white">
              KEPERCAYAAN DAN KEJUJURAN
            </h3>
            <div className="w-12 h-1 bg-red-600 mx-auto mt-2 rounded"></div>
          </div>

          {/* Vertical layout stacked on mobile, grid layout on tablet+ */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, idx) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-zinc-950/80 border border-zinc-850 rounded p-5 relative group hover:border-red-600 transition-colors flex flex-col justify-between"
              >
                <div>
                  <Quote className="absolute top-4 right-4 w-10 h-10 text-zinc-900/45 group-hover:text-red-600/10 pointer-events-none transition-colors" />
                  
                  {/* Rating stars */}
                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: t.rating }).map((_, rIdx) => (
                      <Star key={rIdx} className="w-3.5 h-3.5 fill-red-500 text-red-500" />
                    ))}
                  </div>

                  <p className="text-xs text-zinc-400 italic leading-relaxed">
                    “{t.review}”
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-zinc-900 flex items-center justify-between">
                  <div>
                    <h5 className="text-xs font-bold text-white uppercase tracking-wider">{t.name}</h5>
                    <p className="text-[10px] text-zinc-500 font-mono mt-0.5">{t.role}</p>
                  </div>
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded border border-zinc-800 bg-zinc-900 text-red-500 uppercase shrink-0">
                    {t.projectType}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 6: HOME FAQ (Minimalist Accordion red accents) */}
      <section className="py-16 bg-zinc-950 border-t border-zinc-900">
        <div className="max-w-3xl mx-auto px-4">
          
          <div className="text-center mb-8">
            <span className="text-red-500 font-mono text-[10px] uppercase font-bold tracking-widest block mb-1">
              PERTANYAAN UMUM
            </span>
            <h3 className="text-xl md:text-2xl font-black uppercase text-white">
              TANYA JAWAB KONSTRUKSI
            </h3>
            <div className="w-12 h-1 bg-red-600 mx-auto mt-2 rounded"></div>
          </div>

          <div className="space-y-3">
            {FAQS.slice(0, 4).map((f) => {
              const isOpen = openFaqId === f.id;
              return (
                <div 
                  key={f.id} 
                  className="bg-zinc-900 border border-zinc-800 rounded overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => setOpenFaqId(isOpen ? null : f.id)}
                    className="w-full flex items-center justify-between p-4 text-left text-xs md:text-sm font-semibold uppercase tracking-wider text-zinc-200 hover:text-white focus:outline-none"
                  >
                    <span>{f.question}</span>
                    <span className="p-1 bg-zinc-950 border border-zinc-805 rounded text-red-500 shrink-0">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="p-4 pt-0 border-t border-zinc-850/80 text-xs md:text-sm text-zinc-400 leading-relaxed font-sans mt-2">
                          {f.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-5">
            <button
              onClick={() => onNavigate('FAQ')}
              className="text-xs font-mono font-bold uppercase tracking-wider text-red-500 hover:text-white"
            >
              Lihat Semua Tanya Jawab (Faq) →
            </button>
          </div>

        </div>
      </section>

      {/* SECTION 7: HOME ARTIKEL / BLOG POSTS (sampe 3) */}
      <section className="py-16 bg-zinc-900 border-t border-zinc-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-10">
            <span className="text-red-500 font-mono text-[10px] uppercase font-bold tracking-widest block mb-1">
              EDUKASI BAHAN & ANGGARAN
            </span>
            <h3 className="text-xl md:text-2xl font-black uppercase text-white">
              ARTIKEL TERBARU UTAMA
            </h3>
            <div className="w-12 h-1 bg-red-600 mx-auto mt-2 rounded"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ARTICLES.slice(0, 3).map((art) => (
              <div 
                key={art.id}
                className="bg-zinc-950 border border-zinc-805 rounded overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <OptimizedImage src={art.image} alt={art.title} aspectRatio="aspect-[16/10]" objectFit="cover" />
                  
                  <div className="p-4 space-y-2.5">
                    <span className="text-[9px] font-mono font-bold tracking-widest text-red-500 uppercase bg-red-600/10 px-2 py-0.5 rounded border border-red-500/15">
                      {art.category}
                    </span>
                    
                    <h4 className="text-xs md:text-sm font-bold text-white uppercase leading-snug line-clamp-2 hover:text-red-500 transition-colors">
                      {art.title}
                    </h4>
                    
                    <p className="text-[11px] text-zinc-400 line-clamp-3 leading-relaxed">
                      {art.summary}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-4 pt-3 border-t border-zinc-900 flex items-center justify-between text-[10px] text-zinc-500 font-mono">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{art.date}</span>
                  </div>
                  <button
                    onClick={() => setActiveReadingArticle(art)}
                    className="flex items-center gap-1 font-bold text-red-500 hover:text-white uppercase transition-colors"
                  >
                    BACA <BookOpen className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-6">
            <button
              onClick={() => onNavigate('FAQ')} // FAQPage includes Articles section or can represent it
              className="px-5 py-2 border border-zinc-800 rounded bg-zinc-950 text-xs font-mono font-bold uppercase tracking-widest text-red-500 hover:text-white transition-colors"
            >
              Lihat Seluruh 5 Artikel Konstruksi
            </button>
          </div>

        </div>
      </section>

      {/* DYNAMIC READ MODAL FOR BLOG */}
      <AnimatePresence>
        {activeReadingArticle && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-zinc-900 border border-zinc-800 w-full max-w-2xl rounded-lg overflow-hidden flex flex-col text-left text-zinc-100 max-h-[85vh]"
            >
              <div className="p-4 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between">
                <div>
                  <span className="text-[9px] font-mono tracking-wider text-red-500 uppercase">Artlkel Agung Kontraktor</span>
                  <h4 className="text-xs font-bold text-white uppercase line-clamp-1">{activeReadingArticle.title}</h4>
                </div>
                <button
                  onClick={() => setActiveReadingArticle(null)}
                  className="p-1 px-2.5 rounded bg-zinc-900 border border-zinc-800 hover:bg-red-600 hover:text-white text-xs font-mono text-zinc-400"
                >
                  X
                </button>
              </div>

              <div className="overflow-y-auto p-5 space-y-4">
                <OptimizedImage src={activeReadingArticle.image} alt={activeReadingArticle.title} aspectRatio="aspect-[21/9]" />
                
                <div className="flex items-center gap-3 text-[10px] font-mono text-zinc-500 pb-2 border-b border-zinc-805">
                  <span className="text-red-500 uppercase font-bold">{activeReadingArticle.category}</span>
                  <span>•</span>
                  <span>{activeReadingArticle.date}</span>
                  <span>•</span>
                  <span>{activeReadingArticle.readTime}</span>
                </div>

                <div className="space-y-3.5 text-zinc-300 text-xs md:text-sm leading-relaxed font-sans">
                  {activeReadingArticle.content.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>

                <div className="bg-zinc-950 border border-zinc-805 p-3.5 rounded mt-4">
                  <span className="text-[10px] font-mono text-red-500 uppercase tracking-widest block font-bold mb-1">
                    Ingin Konsultasi Topik Ini?
                  </span>
                  <p className="text-xs text-zinc-400">Hubungi langsung Bapak Agung via WhatsApp untuk penanganan masalah fondasi, fasad, renovasi hemat maupun analisis rencana anggaran biaya bangunan.</p>
                  <button 
                    onClick={() => {
                      const text = `Halo Agung Kontraktor, saya baru saja membaca artikel "${activeReadingArticle.title}". Saya tertarik berkonsultasi mengenai hal ini.`;
                      window.open(`https://wa.me/6281223404778?text=${encodeURIComponent(text)}`, '_blank');
                    }}
                    className="mt-3 bg-red-600 hover:bg-red-700 text-white font-bold py-1.5 px-3 rounded text-[10px] font-mono uppercase tracking-wider"
                  >
                    Konsultasi WA Sekarang
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* INTERACTIVE GEOLOCATION MAP AT THE BOTTOM */}
      <InteractiveMap />

    </div>
  );
}
