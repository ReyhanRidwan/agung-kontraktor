/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Building2, Wrench, Palette, Briefcase, CheckCircle2, ShieldAlert, Award } from 'lucide-react';
import { SERVICES } from '../constants/data';
import InteractiveMap from '../components/InteractiveMap';
import OptimizedImage from '../components/OptimizedImage';

interface ServicesProps {
  onNavigate: (page: string) => void;
}

export default function Services({ onNavigate }: ServicesProps) {

  // Map icon names to lucide components
  const resolveServiceIcon = (name: string) => {
    switch (name) {
      case 'Building2': return <Building2 className="w-8 h-8 text-red-500" />;
      case 'Wrench': return <Wrench className="w-8 h-8 text-red-500" />;
      case 'Palette': return <Palette className="w-8 h-8 text-red-500" />;
      case 'Briefcase': return <Briefcase className="w-8 h-8 text-red-500" />;
      default: return <Building2 className="w-8 h-8 text-red-500" />;
    }
  };

  return (
    <div id="services-view" className="w-full text-zinc-100 bg-zinc-950 font-sans">
      
      {/* HEADER HERO */}
      <section className="relative w-full py-16 bg-neutral-900 border-b border-zinc-850">
        <div className="absolute inset-0 bg-gradient-to-r from-red-600/5 to-transparent pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left space-y-4 md:space-y-0 md:flex md:items-center md:justify-between">
          <div>
            <span className="text-red-500 font-mono text-[10px] uppercase font-bold tracking-widest block">
              LAYANAN DIVISIONAL UTAMA
            </span>
            <h2 className="text-2xl md:text-4xl font-extrabold uppercase text-white mt-1 tracking-tight font-sans">
              SPESIALISASI KONSTRUKSI KAMI
            </h2>
            <p className="text-xs md:text-sm text-zinc-400 mt-2 max-w-xl">
              Kami menyajikan tenaga kerja terlatih bersertifikasi, manajemen bahan terbuka secara jujur, dan metode rekayasa sipil modern di Tangerang.
            </p>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-lg flex items-center gap-3 shrink-0 uppercase tracking-wider font-mono text-xs max-w-xs mx-auto md:mx-0">
            <Award className="w-6 h-6 text-red-500 shrink-0" />
            <div className="text-[10px] text-zinc-400">
              <span className="text-white font-bold block">100% GARANSI RESMI</span>
              Tingkat Ketahanan Konstruksi Lulus Uji Kelayakan PBG.
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES DISPLAY: Layout Grid 2 Kolom dengan shadow besar luar biasa saat di-hover */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {SERVICES.map((srv, idx) => (
            <motion.div
              key={srv.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden flex flex-col md:flex-row shadow-lg hover:shadow-2xl hover:shadow-red-600/5 hover:border-red-600/40 transition-all duration-300"
            >
              
              {/* Left inside card: Supporting Image */}
              <div className="w-full md:w-[42%] shrink-0 md:relative overflow-hidden">
                <OptimizedImage
                  src={srv.image}
                  alt={srv.title}
                  aspectRatio="aspect-[16/10] md:aspect-auto md:absolute md:inset-0 md:h-full"
                  objectFit="cover"
                  className="w-full h-full brightness-90 md:group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Right inside card: Content and features bullet points */}
              <div className="p-5 md:p-6 flex flex-col justify-between flex-grow space-y-4">
                
                <div className="space-y-2.5">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-zinc-950 border border-zinc-805 rounded shrink-0">
                      {resolveServiceIcon(srv.iconName)}
                    </div>
                    <h3 className="text-base md:text-lg font-extrabold text-white uppercase tracking-tight">
                      {srv.title}
                    </h3>
                  </div>

                  <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                    {srv.description}
                  </p>
                </div>

                {/* Features bullet list */}
                <div className="space-y-2 pt-3 border-t border-zinc-850">
                  <span className="text-[9px] font-mono text-red-500 tracking-wider uppercase block">
                    Cakupan Pekerjaan Teknologial:
                  </span>
                  
                  <ul className="space-y-1.5" aria-label={`Daftar fitur ${srv.title}`}>
                    {srv.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2 text-[11px] text-zinc-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-red-500 mt-0.5 shrink-0" />
                        <span className="leading-tight">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Booking trigger action */}
                <button
                  type="button"
                  onClick={() => {
                    const text = `Halo Agung Kontraktor, saya tertarik bertanya mengenai Pelayanan Jasa : "${srv.title}". Mohon info prosedurnya.`;
                    window.open(`https://wa.me/6281223404778?text=${encodeURIComponent(text)}`, '_blank');
                  }}
                  className="w-full mt-4 bg-zinc-950 border border-zinc-800 hover:border-red-600 py-2.5 rounded text-[10px] font-mono uppercase tracking-widest text-zinc-300 hover:text-white transition-colors"
                >
                  Ajukan Penawaran {srv.title}
                </button>

              </div>

            </motion.div>
          ))}
        </div>

      </section>

      {/* CORE SPECIFICATIONS METAPHOR BOX */}
      <section className="py-12 bg-zinc-900 border-t border-zinc-850">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
          <ShieldAlert className="w-10 h-10 text-red-500 mx-auto animate-pulse" />
          <h3 className="text-lg md:text-xl font-bold uppercase text-white tracking-widest">
            INFORMASI BAHAN YANG KAMI GUNAKAN:
          </h3>
          <p className="text-xs text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Agung Kontraktor tidak berkompromi dengan kualitas besi banci atau semen kualitas rendah. Semua material di lapangan dikirim lengkap beserta surat jalan resmi dan bersegala SNI guna menjamin ketahanan hunian hingga puluhan tahun mendatang.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 pt-2 font-mono text-[10px] tracking-widest text-zinc-500">
            <span>● SEMEN TIGA RODA SNI</span>
            <span>● BESI BETON UTAMA DEFORMED</span>
            <span>● KABEL SUPREME SNI</span>
            <span>● CAT DULUX WEATHER SHIELD</span>
          </div>
        </div>
      </section>

      {/* MAP AND GEOLOCATION AREA */}
      <InteractiveMap />

    </div>
  );
}
