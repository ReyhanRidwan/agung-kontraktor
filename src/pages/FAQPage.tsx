/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  BookOpen, 
  Calendar, 
  User, 
  Coins, 
  Clock, 
  ShieldCheck, 
  MessageSquare,
  Search
} from 'lucide-react';
import { FAQS, ARTICLES } from '../constants/data';
import { Article, FAQItem } from '../types';
import InteractiveMap from '../components/InteractiveMap';
import OptimizedImage from '../components/OptimizedImage';

export default function FAQPage() {
  // Accordion management
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');
  const [activeFaqCategory, setActiveFaqCategory] = useState<'semua' | 'layanan' | 'biaya' | 'timeline' | 'garansi'>('semua');
  const [searchQuery, setSearchQuery] = useState('');

  // Article reading management
  const [activeReadingArticle, setActiveReadingArticle] = useState<Article | null>(null);

  // Filters FAQ based on segment tabs & searches
  const filteredFaqs = FAQS.filter(f => {
    const matchesCategory = activeFaqCategory === 'semua' || f.category === activeFaqCategory;
    const matchesSearch = f.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          f.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div id="faq-view" className="w-full text-zinc-100 bg-zinc-950 font-sans">
      
      {/* SECTION 1: HEADER BANNER */}
      <section className="relative w-full py-16 bg-zinc-900 border-b border-zinc-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="text-red-500 font-mono text-[10px] uppercase font-bold tracking-widest block">
            PUSAT DATA & EDUKASI KONSUMEN
          </span>
          <h2 className="text-2xl md:text-4xl font-extrabold uppercase text-white tracking-tight">
            TANYA JAWAB & ARTIKEL KONSTRUKSI
          </h2>
          <p className="text-xs md:text-sm text-zinc-400 max-w-xl mx-auto leading-relaxed">
            Dapatkan transparansi penuh seputar izin pendaftaran PBG, harga per meter persegi, timeline cor beton, serta 5 artikel pemahaman struktural.
          </p>
          <div className="w-12 h-1 bg-red-600 mx-auto mt-2 rounded"></div>
        </div>
      </section>

      {/* SECTION 2: CATEGORIZED FAQS ACCORDION */}
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="text-center">
          <h3 className="text-lg md:text-xl font-black uppercase text-white tracking-wider">
            PERTANYAAN UMUM YANG SERING DIAJUKAN
          </h3>
          <p className="text-xs text-zinc-500 mt-1">
            Gunakan tombol kategori di bawah untuk menyaring pertanyaan spesifik Anda.
          </p>
        </div>

        {/* Categories Tabs & Search Input */}
        <div className="space-y-4">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              placeholder="Cari pertanyaan atau keyword (misal: garansi, biaya)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-zinc-900 border border-zinc-800 rounded text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-red-500 transition-colors"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1.5 pt-2">
            {([
              { key: 'semua', label: 'SEMUANYA' },
              { key: 'layanan', label: 'PROSEDUR LAYANAN' },
              { key: 'biaya', label: 'ESTIMASI BIAYA' },
              { key: 'timeline', label: 'DURASI WAKTU' },
              { key: 'garansi', label: 'GARANSI STRUKTUR' }
            ] as const).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveFaqCategory(tab.key)}
                className={`px-3 py-1.5 text-[9px] md:text-[10px] font-mono tracking-widest rounded border transition-all ${
                  activeFaqCategory === tab.key
                    ? 'bg-red-600 border-red-600 text-white font-bold'
                    : 'bg-zinc-900 border-zinc-850 text-zinc-400 hover:border-zinc-750'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Accordions List filtered */}
        <div className="space-y-3">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((f) => {
              const isOpen = openFaqId === f.id;
              return (
                <div 
                  key={f.id} 
                  className="bg-zinc-905 border border-zinc-850 rounded overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setOpenFaqId(isOpen ? null : f.id)}
                    className="w-full flex items-center justify-between p-4 text-left text-xs md:text-sm font-semibold uppercase tracking-wider text-zinc-200 hover:text-white focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <span className="pr-4">{f.question}</span>
                    <span className="p-1 bg-zinc-950 border border-zinc-805 rounded text-red-500 shrink-0">
                      {isOpen ? <ChevronUp className="w-4.5 h-4.5" /> : <ChevronDown className="w-4.5 h-4.5" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div className="p-4 pt-1 border-t border-zinc-900 text-xs md:text-sm text-zinc-400 leading-relaxed font-sans">
                          {f.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          ) : (
            <div className="text-center p-8 bg-zinc-900 border border-zinc-850 rounded text-xs text-zinc-500 font-mono uppercase">
              Tidak ditemukan tanya jawab dengan kriteria pencarian tersebut.
            </div>
          )}
        </div>

      </section>

      {/* SECTION 3: CORE EDUCATION BLOG - 5 ARTICLES */}
      <section className="py-16 bg-zinc-900 border-t border-b border-zinc-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="text-center max-w-xl mx-auto">
            <span className="text-red-500 font-mono text-[10px] uppercase font-bold tracking-widest block mb-1">
              EDUKASI PINTAR UNTUK ANDA
            </span>
            <h3 className="text-xl md:text-2xl font-black uppercase text-white">
              5 ARTIKEL KONSTRUKSI PILIHAN
            </h3>
            <p className="text-xs text-zinc-400 mt-2">
              Pelajari mekanisme struktur sipil, estimasi anggaran material cakar ayam, serta desain modern sebelum memulai pembangunan fisik rumah.
            </p>
            <div className="w-12 h-1 bg-red-600 mx-auto mt-2.5 rounded"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ARTICLES.map((art, artIdx) => (
              <div 
                key={art.id}
                className={`bg-zinc-950 border border-zinc-805 rounded overflow-hidden flex flex-col justify-between ${
                  artIdx === 3 || artIdx === 4 ? 'lg:col-span-1 md:col-span-1' : ''
                }`}
              >
                <div>
                  <OptimizedImage src={art.image} alt={art.title} aspectRatio="aspect-[16/10]" objectFit="cover" />
                  
                  <div className="p-4 space-y-2.5">
                    <span className="text-[9px] font-mono font-bold tracking-widest text-red-500 uppercase bg-red-600/10 px-2 py-0.5 rounded border border-red-500/15">
                      {art.category}
                    </span>
                    
                    <h4 className="text-xs md:text-sm font-black text-white uppercase leading-snug line-clamp-2 hover:text-red-500 transition-colors">
                      {art.title}
                    </h4>
                    
                    <p className="text-[11px] text-zinc-400 line-clamp-3 leading-relaxed font-sans">
                      {art.summary}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-4 pt-3 border-t border-zinc-900 flex items-center justify-between text-[10px] text-zinc-500 font-mono">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{art.date}</span>
                  </div>
                  <button
                    onClick={() => setActiveReadingArticle(art)}
                    className="flex items-center gap-1.5 font-bold text-red-500 hover:text-white uppercase transition-colors"
                  >
                    BACA DETIL <BookOpen className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* DETAILED OVERLAY MODAL FOR ARTICLES */}
      <AnimatePresence>
        {activeReadingArticle && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-zinc-900 border border-zinc-800 w-full max-w-2xl rounded-lg overflow-hidden flex flex-col text-left text-zinc-100 max-h-[85vh]"
            >
              {/* Header */}
              <div className="p-4 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between">
                <div>
                  <span className="text-[9px] font-mono tracking-wider text-red-500 uppercase font-medium">Buku Panduan Sipil Agung Kontraktor</span>
                  <h4 className="text-xs font-bold text-white uppercase line-clamp-1">{activeReadingArticle.title}</h4>
                </div>
                <button
                  onClick={() => setActiveReadingArticle(null)}
                  className="p-1 px-2.5 rounded bg-zinc-900 border border-zinc-800 hover:bg-red-600 hover:text-white text-xs font-mono text-zinc-400 transition-colors"
                >
                  X
                </button>
              </div>

              {/* Scrollable contents */}
              <div className="overflow-y-auto p-5 space-y-4">
                <OptimizedImage src={activeReadingArticle.image} alt={activeReadingArticle.title} aspectRatio="aspect-[21/9]" />
                
                <div className="flex items-center gap-3 text-[10px] font-mono text-zinc-500 pb-2 border-b border-zinc-805">
                  <span className="text-red-500 uppercase font-bold">{activeReadingArticle.category}</span>
                  <span>•</span>
                  <span>{activeReadingArticle.date}</span>
                  <span>•</span>
                  <span>{activeReadingArticle.readTime}</span>
                </div>

                <div className="space-y-4 text-zinc-300 text-xs md:text-sm leading-relaxed font-sans">
                  {activeReadingArticle.content.map((pTxt, pIdx) => (
                    <p key={pIdx}>{pTxt}</p>
                  ))}
                </div>

                <div className="bg-zinc-950 border border-zinc-805 p-4 rounded mt-4">
                  <span className="text-[10px] font-mono text-red-500 uppercase tracking-widest block font-bold mb-1">
                    Ingin Memilih Material Bersama Kami?
                  </span>
                  <p className="text-xs text-zinc-400">Hubungi langsung Bapak Agung via WhatsApp untuk peninjauan spesifikasi besi, hitungan bentang baja WF kustom, survei lokasi mampet, atau pemesanan mandor harian.</p>
                  <button 
                    onClick={() => {
                      const text = `Halo Agung Kontraktor, saya baru saja selesai membaca edukasi konstruksi "${activeReadingArticle.title}". Saya tertarik berdiskusi mengenai hal ini untuk rancangan rumah saya.`;
                      window.open(`https://wa.me/6281223404778?text=${encodeURIComponent(text)}`, '_blank');
                    }}
                    className="mt-3 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded text-xs font-mono uppercase tracking-widest"
                  >
                    Konsultasi WA Sekarang
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MAP ELEMENT */}
      <InteractiveMap />

    </div>
  );
}
