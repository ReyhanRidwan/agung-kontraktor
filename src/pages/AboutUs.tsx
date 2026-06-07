/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Quote, Flag, Scale, CheckCircle, ShieldCheck, Milestone, UserCheck } from 'lucide-react';
import { IMAGES } from '../constants/images';
import InteractiveMap from '../components/InteractiveMap';
import OptimizedImage from '../components/OptimizedImage';

interface AboutUsProps {
  onNavigate: (page: string) => void;
}

export default function AboutUs({ onNavigate }: AboutUsProps) {

  // Visi & Misi list with associated icons
  const coreValues = [
    {
      title: 'VISI UTAMA KAMI',
      description: 'Menjadi penyedia jasa konstruksi paling terpercaya dan presisi di wilayah Tangerang, dikenal atas kejujuran pengadaan material serta komitmen kekuatan struktur bangunan.',
      icon: <Flag className="w-6 h-6 text-red-500" />,
    },
    {
      title: 'MISI STRUKTUR KAMI',
      description: 'Mewujudkan impian kepemilikan hunian berdaya tahan puluhan tahun lewat rekayasa sipil modern, pengawasan mandor ketat tingkat harian, dan transparansi RAB total.',
      icon: <Scale className="w-6 h-6 text-red-500" />,
    },
    {
      title: 'INTEGRITAS TANPA TOLERANSI',
      description: 'Menjamin 100% tidak ada rekayasa besi banci atau semen campuran berkualitas substandard demi mengamankan perlindungan seumur hidup keluarga klien kami.',
      icon: <ShieldCheck className="w-6 h-6 text-red-500" />,
    },
  ];

  // Animation stagger container
  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <div id="about-view" className="w-full text-zinc-105 bg-zinc-950 font-sans">
      
      {/* SECTION 1: HEADER HERO SLATE */}
      <section className="relative w-full py-16 bg-zinc-900 border-b border-zinc-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-red-500 font-mono text-[10px] uppercase font-bold tracking-widest block mb-1">
            KENALI AGUNG KONTRAKTOR
          </span>
          <h2 className="text-2xl md:text-4xl font-extrabold uppercase text-white tracking-tight">
            SEJARAH & REPOTASI KOKOH KAMI
          </h2>
          <div className="w-12 h-1 bg-red-600 mx-auto mt-3.5 rounded"></div>
        </div>
      </section>

      {/* SECTION 2: FOUNDER HIGHLIGHT (Ir. Hendra Wijaya - CEO & Founder) */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Bio & Quote */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest block">
              Pesan Khusus Founder Agung Kontraktor
            </span>
            
            <h3 className="text-xl md:text-3xl font-black uppercase text-white leading-tight">
              KOKOHNYA SEBUAH BANGUNAN BERAWAL DARI KEJUJURAN STRUKTUR.
            </h3>

            {/* Inspirative Quote */}
            <div className="relative border-l-4 border-red-600 pl-4 py-1 italic text-zinc-400">
              <Quote className="absolute -top-3 -left-3.5 w-8 h-8 text-red-600/10 pointer-events-none" />
              <p className="text-sm md:text-base text-zinc-300 font-medium">
                “Membangun rumah itu bukan sekadar menumpuk semen dan bata merah. Membangun rumah adalah merancang benteng perlindungan bagi generasi keluarga Anda. Sekali kami melakukan kebohongan pada fondasi bawah tanah, seumur hidup bangunan itu akan rapuh. Kejujuran adalah tolok ukur besi cor kami.”
              </p>
            </div>

            <div className="text-xs md:text-sm text-zinc-400 leading-relaxed space-y-4">
              <p>
                Didirikan oleh <strong>Ir. Hendra Wijaya</strong> pada tahun 2012, Agung Kontraktor telah mendedikasikan pengerjaan struktural di Tangerang Raya dengan filosofi presisi konstruksi. Berbekal latar belakang Teknik Sipil dan pengalaman lapangan puluhan tahun, beliau membangun sistem mandor ganda yang transparan.
              </p>
              <p>
                Di bawah kepemimpinan beliau, Agung Kontraktor memastikan seluruh kalkulasi pembebanan bangunan dikroscek ganda guna mencegah terjadinya keretakan dinding halus maupun kemiringan struktur tanah akibat pondasi amblas di masa depan.
              </p>
            </div>

            <div className="pt-3 border-t border-zinc-90 w-fit">
              <h4 className="text-base font-black text-white uppercase tracking-wider">Ir. Hendra Wijaya</h4>
              <p className="text-xs font-mono text-red-500 mt-0.5">CEO & Founder, Agung Kontraktor Tangerang</p>
            </div>

          </div>

          {/* Right: Big Founder Portrait */}
          <div className="lg:col-span-5 relative group">
            {/* Visual background framing */}
            <div className="absolute -top-3 -left-3 w-content w-full h-full border border-red-600 rounded pointer-events-none z-0"></div>
            
            <div className="relative z-10 rounded overflow-hidden shadow-2xl bg-zinc-900 aspect-[4/5] border border-zinc-800">
              <OptimizedImage
                src={IMAGES.aboutFounder}
                alt="Ir. Hendra Wijaya - Founder Agung Kontraktor"
                aspectRatio="aspect-[4/5]"
                objectFit="cover"
                className="w-full h-full object-center group-hover:scale-105 duration-700 transition"
              />
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 3: VISI & MISI (Animated Icons appearing one by one with stagger) */}
      <section className="py-16 bg-zinc-900 border-t border-b border-zinc-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-12">
            <span className="text-red-500 font-mono text-[10px] uppercase font-bold tracking-widest block mb-1">
              PRINSIP OPERASIONAL KAMI
            </span>
            <h3 className="text-xl md:text-2xl font-black uppercase text-white">
              FILOSOFI AGUNG KONTRAKTOR
            </h3>
            <div className="w-12 h-1 bg-red-600 mx-auto mt-2 rounded"></div>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {coreValues.map((value, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="bg-zinc-950 border border-zinc-850 p-5 rounded hover:border-red-600 transition-colors flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="p-3 bg-zinc-900 border border-zinc-805 rounded text-red-500 w-fit">
                    {value.icon}
                  </div>
                  
                  <h4 className="text-xs md:text-sm font-black tracking-wider text-white uppercase">
                    {value.title}
                  </h4>
                  
                  <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                    {value.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-1.5 text-[9px] font-mono text-zinc-650 uppercase">
                  <Milestone className="w-3.5 h-3.5" />
                  <span>NILAI DASAR STRUKTUR #{idx + 1}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* SECTION 4: TIM KONSTRUKSI (WORKFORCE PORTRAIT) */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Visual Team */}
          <div className="lg:col-span-6 relative rounded overflow-hidden shadow-2xl border border-zinc-800 bg-zinc-900 aspect-[16/10]">
            <OptimizedImage
              src={IMAGES.aboutTeam}
              alt="Tim Pembangunan Lapangan Agung Kontraktor"
              aspectRatio="aspect-[16/10]"
              objectFit="cover"
              className="w-full h-full hover:scale-105 duration-700 transition"
            />
            {/* Visual Glass Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60 pointer-events-none"></div>
            <div className="absolute bottom-4 left-4 z-20 bg-zinc-950/90 text-white border border-zinc-800 px-3 py-1.5 rounded text-[10px] font-mono tracking-wider flex items-center gap-2">
              <UserCheck className="w-3.5 h-3.5 text-red-500 shrink-0" />
              <span>Tim Tukang Lapangan Agung Kontraktor Tangerang</span>
            </div>
          </div>

          {/* Text Team */}
          <div className="lg:col-span-6 space-y-4">
            <span className="text-red-500 font-mono text-[10px] uppercase font-bold tracking-widest block">
              TETAP PROFESIONAL DANKONSISTEN
            </span>
            <h3 className="text-xl md:text-2xl font-black uppercase text-white leading-tight font-sans">
              TENAGA LAPANGAN TANGGAP DAN BERPENGALAMAN
            </h3>
            <p className="text-xs md:text-sm text-zinc-400 leading-relaxed">
              Kami tidak sembarangan mengambil buruh harian lepas tanpa rekam jejak kerja yang jelas. Semua mandor dan tukang kayu, tukang batu, hingga pelaksana instalasi listrik di bawah Agung Kontraktor adalah tenaga terampil tetap yang terbukti loyal, jujur, cepat bekerja, serta berbudaya menghargai kebersihan rumah klien.
            </p>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Stabilitas tim internal kami menghasilkan kualitas finishing cat dan plaster yang presisi tegak lurus, sistem paving rata, serta tata plumbing paralon tanpa cacat luberan semen kering.
            </p>

            <div className="pt-4 border-t border-zinc-900">
              <button
                onClick={() => onNavigate('Contact')}
                className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-widest rounded transition-colors"
              >
                Mulai Rapat Koordinasi Online
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* FOOTER LIVE STREET MAP */}
      <InteractiveMap />

    </div>
  );
}
