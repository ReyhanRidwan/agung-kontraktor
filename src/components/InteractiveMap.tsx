/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MapPin, Phone, Mail, Clock, ShieldCheck, Compass } from 'lucide-react';

export default function InteractiveMap() {
  const addressQuery = encodeURIComponent('Batu Ceper jln.Daan Mogot km. 21 Tangerang');
  const mapUrl = `https://maps.google.com/maps?q=${addressQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <section className="w-full bg-zinc-950 border-t border-zinc-900 pt-12 pb-16 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/5 blur-3xl rounded-full pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Title Content */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1 bg-zinc-900 border border-zinc-800 px-3 py-1 rounded-full mb-3">
            <Compass className="w-3.5 h-3.5 text-red-500 animate-spin" style={{ animationDuration: '6s' }} />
            <span className="text-[10px] font-mono tracking-widest text-zinc-300 uppercase">Head Office Location</span>
          </div>
          <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white uppercase font-sans">
            KANTOR PUSAT KAMI
          </h3>
          <p className="text-xs text-zinc-400 mt-2">
            Kunjungi kantor kami untuk konsultasi cetak biru arsitektur, RAB detail, atau negosiasi langsung dengan tim teknis kami.
          </p>
        </div>

        {/* Combined Map Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-zinc-900/60 border border-zinc-850 rounded-xl overflow-hidden p-2">
          
          {/* Details Column */}
          <div className="lg:col-span-4 p-5 md:p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="p-2.5 bg-zinc-950 border border-zinc-800 text-red-500 rounded shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono tracking-widest text-zinc-400 uppercase">ALAMAT KANTOR</h4>
                  <p className="text-sm font-semibold text-zinc-200 mt-1 font-sans">
                    Agung Kontraktor (HEAD OFFICE)
                  </p>
                  <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                    Batu Ceper jln.Daan Mogot km. 21, Tangerang 15310
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 bg-zinc-950 border border-zinc-800 text-red-500 rounded shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono tracking-widest text-zinc-400 uppercase">TELEPON / WA</h4>
                  <p className="text-sm font-semibold text-zinc-200 mt-1 font-sans">
                    0812 2340 4778 (Bapak Agung)
                  </p>
                  <p className="text-xs text-zinc-500">Menerima layanan konsultasi teknis 24 Jam.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 bg-zinc-950 border border-zinc-800 text-red-500 rounded shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono tracking-widest text-zinc-400 uppercase">SUREL RESMI</h4>
                  <a 
                    href="mailto:info@agung-kontraktor.co.id" 
                    className="text-sm font-semibold text-red-400 hover:text-red-500 transition-colors mt-1 block font-sans"
                  >
                    info@agung-kontraktor.co.id
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 bg-zinc-950 border border-zinc-800 text-red-500 rounded shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono tracking-widest text-zinc-400 uppercase">JAM OPERASIONAL KANTOR</h4>
                  <p className="text-xs text-zinc-300 mt-1">Senin - Sabtu: 08.00 - 17.00 WIB</p>
                  <p className="text-[10px] text-zinc-500 italic mt-0.5">Hari Minggu / Tanggal Merah Libur kunjungan fisik (layanan online aktif).</p>
                </div>
              </div>
            </div>

            <div className="bg-zinc-950/80 p-3.5 border border-zinc-800/80 rounded flex items-center gap-3">
              <ShieldCheck className="w-8 h-8 text-red-500 shrink-0" />
              <div className="text-[11px] text-zinc-400 leading-relaxed font-mono">
                <span className="text-white font-bold block mb-0.5">GARANSI STRUKTUR</span>
                Terdaftar resmi, amanah, presisi & bersertifikat untuk wilayah JABODETABEK.
              </div>
            </div>

          </div>

          {/* Map Frame Column */}
          <div className="lg:col-span-8 relative min-h-[300px] lg:min-h-[400px] h-full w-full bg-zinc-950 rounded overflow-hidden">
            <iframe
              src={mapUrl}
              className="absolute top-0 left-0 w-full h-full border-0 grayscale invert brightness-[0.8] contrast-[1.25] opacity-80 hover:opacity-100 transition-all focus:outline-none"
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Peta Lokasi Agung Kontraktor Tangerang"
            />
            {/* Small glass badge floating on top of map */}
            <div className="absolute bottom-3 left-3 z-20 bg-zinc-950/90 backdrop-blur-xs p-2 text-[10px] font-mono tracking-wider text-zinc-300 border border-zinc-800 flex items-center gap-2 rounded">
              <div className="w-2 h-2 rounded-full bg-red-600 animate-ping"></div>
              <span>Agung Kontraktor Head Office Tangerang Km. 21</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
