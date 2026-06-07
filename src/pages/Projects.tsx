/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { HardHat, Compass, PhoneCall, HelpCircle, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../constants/data';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import ProjectCarousel from '../components/ProjectCarousel';
import InteractiveMap from '../components/InteractiveMap';

interface ProjectsProps {
  onNavigate: (page: string) => void;
}

export default function Projects({ onNavigate }: ProjectsProps) {

  return (
    <div id="projects-view" className="w-full text-zinc-100 bg-zinc-950 font-sans">
      
      {/* SECTION 1: HEADER SECTION - Full red with decorative blur effect */}
      <section className="relative w-full py-16 md:py-20 bg-red-600 overflow-hidden">
        {/* Blur decorations */}
        <div className="absolute top-1/2 left-0 w-72 h-72 bg-red-500 rounded-full blur-[100px] -translate-y-1/2 pointer-events-none"></div>
        <div className="absolute top-0 right-10 w-96 h-96 bg-yellow-500/30 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-1 bg-black/10 px-3 py-1 rounded-full mb-3 border border-white/10">
                <HardHat className="w-4 h-4 text-white animate-bounce" />
                <span className="text-[10px] font-mono tracking-widest text-white uppercase font-bold">
                  PORTOFOLIO STRUKTUR NYATA
                </span>
              </div>
              <h2 className="text-2xl md:text-4xl lg:text-5xl font-black uppercase text-zinc-950 tracking-tight leading-none">
                PROYEK SELESAI KAMI
              </h2>
              <p className="text-xs md:text-sm text-zinc-900 mt-2 max-w-xl font-medium">
                Kajian nyata penanganan masalah struktur tanah, remodeling modern, serta pembangunan hunian mewah baru di Kota Tangerang & Tangerang Selatan.
              </p>
            </div>
            
            {/* Minimalist Stat card */}
            <div className="bg-zinc-950/20 backdrop-blur-xs p-4 rounded-lg border border-white/10 flex gap-4 text-left shrink-0">
              <div>
                <span className="text-[10px] font-mono text-zinc-900 uppercase block">Total Proyek</span>
                <span className="text-3xl font-black text-zinc-950 font-mono block">120+</span>
              </div>
              <div className="w-[1px] bg-white/10"></div>
              <div>
                <span className="text-[10px] font-mono text-zinc-900 uppercase block">Tingkat Kepuasan</span>
                <span className="text-3xl font-black text-zinc-950 font-mono block">100%</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: PROJECTS COLLOBORATION GRID LIST */}
      <section className="py-16 bg-zinc-950 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {PROJECTS.map((proj, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <motion.div
              key={proj.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
            >
              {/* LEFT COLUMN: Project Info (Desktop) or stacked order layout overrides */}
              <div className={`lg:col-span-5 space-y-5 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                
                {/* Meta details */}
                <div className="space-y-1">
                  <span className="text-[10px] text-red-500 font-mono tracking-widest uppercase font-bold block">
                    {proj.category}
                  </span>
                  <h3 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight font-sans">
                    {proj.name}
                  </h3>
                  <div className="flex items-center gap-1 text-[11px] text-zinc-500 font-mono mt-0.5">
                    <Compass className="w-3.5 h-3.5 text-zinc-600" />
                    <span>{proj.location}</span>
                  </div>
                </div>

                <hr className="border-zinc-900" />

                {/* Challenge description (Italicized and italic) */}
                <div className="bg-zinc-900/60 p-4 border border-zinc-850 rounded relative">
                  <HelpCircle className="absolute top-3 right-3 text-red-500 animate-pulse w-4 h-4 shrink-0" />
                  <span className="text-[9px] font-mono text-zinc-500 tracking-wider uppercase block mb-1">
                    Tantangan Lapangan:
                  </span>
                  <p className="text-xs md:text-sm text-zinc-400 italic leading-relaxed">
                    “{proj.challenge}”
                  </p>
                </div>

                {/* Solution */}
                <div className="bg-zinc-900/40 p-4 border border-zinc-850 rounded">
                  <span className="text-[9px] font-mono text-red-500 tracking-wider uppercase block mb-1">
                    Solusi Agung Kontraktor:
                  </span>
                  <p className="text-xs md:text-sm text-zinc-300 leading-relaxed">
                    {proj.solution}
                  </p>
                </div>

                {/* Stat indicators */}
                <div className="grid grid-cols-3 gap-3 pt-3 border-t border-zinc-900">
                  <div className="bg-zinc-900 p-2.5 rounded text-center border border-zinc-850">
                    <span className="text-[8px] text-zinc-500 font-mono uppercase block">Sertifikasi Beton</span>
                    <span className="text-xs font-bold text-white block mt-0.5 font-mono">SNI / K-300</span>
                  </div>
                  <div className="bg-zinc-900 p-2.5 rounded text-center border border-zinc-850">
                    <span className="text-[8px] text-zinc-500 font-mono uppercase block">Pengawasan</span>
                    <span className="text-xs font-bold text-white block mt-0.5 font-mono">Mandor Ahli</span>
                  </div>
                  <div className="bg-zinc-900 p-2.5 rounded text-center border border-zinc-850">
                    <span className="text-[8px] text-zinc-500 font-mono uppercase block">Garansi</span>
                    <span className="text-xs font-bold text-red-500 block mt-0.5 font-mono">120 Hari</span>
                  </div>
                </div>

              </div>

              {/* RIGHT COLUMN: Visuals (Desktop) Before After + Galeri */}
              <div className={`lg:col-span-7 space-y-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                
                {/* 1. Before After Slider */}
                <div className="rounded overflow-hidden shadow-2xl">
                  <BeforeAfterSlider
                    beforeSrc={proj.beforeImg}
                    afterSrc={proj.afterImg}
                    aspectRatio="aspect-[16/10]"
                    id={`page-slider-${proj.id}`}
                  />
                </div>

                {/* 2. Gallery Carousel beneath slider */}
                <div className="space-y-2">
                  <span className="text-[9px] text-zinc-500 font-mono uppercase tracking-widest block pl-1">
                    Hasil Visual Foto Pembangunan Realtime:
                  </span>
                  <ProjectCarousel 
                    images={proj.gallery} 
                    altPrefix={proj.name}
                    id={`page-carousel-${proj.id}`} 
                  />
                </div>

              </div>

            </motion.div>
          );
        })}

      </section>

      {/* SECTION 3: CTA BLOCK */}
      <section className="py-12 bg-zinc-900 border-t border-zinc-850 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <span className="text-red-500 font-mono text-[10px] uppercase font-bold tracking-widest block">
            SUDAH MEMILIKI PILIHAN DESAIN?
          </span>
          <h3 className="text-xl md:text-2xl font-black uppercase text-white font-sans">
            WAKTU NYATA SURVEI TANAH GRATIS UNTUK LUAS APAPUN
          </h3>
          <p className="text-xs text-zinc-400 max-w-xl mx-auto leading-relaxed">
            Pekerja handal kami siap meluncur ke lokasi Anda untuk mengukur batasan kavling lapang, memberi rekomendasi struktur fondasi secara jujur tanpa rekayasa data.
          </p>
          <div className="pt-2">
            <button 
              onClick={() => onNavigate('Contact')}
              className="px-6 py-3 rounded-full bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-widest transition-all duration-300"
            >
              Minta Kunjungan Survei Sekarang 
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER INTERACTIVE GOOGLE MAP */}
      <InteractiveMap />

    </div>
  );
}
