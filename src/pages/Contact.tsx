/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  ChevronRight, 
  Send, 
  CheckCircle,
  HelpCircle,
  MessageSquare,
  Building,
  User,
  Activity
} from 'lucide-react';
import InteractiveMap from '../components/InteractiveMap';

export default function Contact() {
  // Form coordinates
  const [formData, setFormData] = useState({
    nama: '',
    phone: '',
    luasTanah: '',
    serviceType: 'bangun-baru',
    lokasiKavling: '',
    pesan: '',
  });

  const [isSubmitSuccessful, setIsSubmitSuccessful] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nama || !formData.phone) {
      alert('Mohon lengkapi Nama Anda dan Nomor Telepon/WhatsApp.');
      return;
    }

    // Directing details to WhatsApp
    const serviceLabels: Record<string, string> = {
      'bangun-baru': 'Bangun Rumah Baru',
      'renovasi-total': 'Renovasi Rumah Total',
      'arsitektur-interior': 'Arsitektur & Desain Interior',
      'konstruksi-komersial': 'Konstruksi Umum & Komersial',
    };

    const textPayload = `Halo Agung Kontraktor, saya ingin mengajukan konsultasi proyek:\n` +
      `- Nama Pengirim: ${formData.nama}\n` +
      `- No. WhatsApp: ${formData.phone}\n` +
      `- Kebutuhan Jasa: ${serviceLabels[formData.serviceType]}\n` +
      `- Luas Rencana Bangunan/Tanah: ${formData.luasTanah || '-'} m²\n` +
      `- Lokasi Kavling: ${formData.lokasiKavling || 'Tangerang'}\n` +
      `- Deskripsi Pekerjaan: ${formData.pesan || 'Survei lokasi gratis'}`;

    const encoded = encodeURIComponent(textPayload);
    window.open(`https://wa.me/6281223404778?text=${encoded}`, '_blank');
    setIsSubmitSuccessful(true);
  };

  return (
    <div id="contact-view" className="w-full text-zinc-100 bg-zinc-950 font-sans">
      
      {/* HEADER HERO */}
      <section className="relative w-full py-16 bg-zinc-900 border-b border-zinc-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-2">
          <span className="text-red-500 font-mono text-[10px] uppercase font-bold tracking-widest block">
            MULAI KEMITRAAN KONSTRUKSI
          </span>
          <h2 className="text-2xl md:text-4xl font-extrabold uppercase text-white tracking-tight">
            HUBUNGI AGUNG KONTRAKTOR
          </h2>
          <div className="w-12 h-1 bg-red-600 mx-auto mt-3 rounded"></div>
        </div>
      </section>

      {/* CORE 2-COLUMN VIEWPORT */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* COLUMN 1: ELEGANT ZINC-900 DETAILS BOX (KIRI) */}
          <div className="lg:col-span-5 bg-zinc-900 border border-zinc-850 p-6 md:p-8 rounded-lg flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 blur-2xl rounded-full pointer-events-none"></div>
            
            <div className="space-y-6">
              <div>
                <span className="text-[10px] text-red-500 font-mono tracking-widest uppercase block font-bold">
                  INFORMASI SEPUTAR KANTOR RESMI
                </span>
                <h3 className="text-lg md:text-xl font-black uppercase text-white mt-1">
                  AGUNG KONTRAKTOR HQ
                </h3>
                <p className="text-xs text-zinc-400 mt-2">
                  Dokumentasi kontrak resmi dan contoh ubin marmer, granit ataupun atap sirkulasi baja ringan siap didemonstrasikan di kantor pusat kami.
                </p>
              </div>

              <hr className="border-zinc-800" />

              {/* Items */}
              <div className="space-y-5">
                
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 bg-zinc-950 border border-zinc-800 text-red-500 rounded shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono tracking-widest text-zinc-550 uppercase">Kantor Pusat</h4>
                    <p className="text-xs md:text-sm text-zinc-350 font-bold mt-0.5">Batu Ceper jln.Daan Mogot km. 21, Tangerang 15310</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 bg-zinc-950 border border-zinc-800 text-red-500 rounded shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono tracking-widest text-zinc-550 uppercase">WhatsApp (Bapak Agung)</h4>
                    <a 
                      href="https://wa.me/6281223404778" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-xs md:text-sm text-red-400 hover:text-red-500 font-bold transition-colors mt-0.5 block"
                    >
                      0812 2340 4778
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 bg-zinc-950 border border-zinc-800 text-red-500 rounded shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono tracking-widest text-zinc-550 uppercase">Email Kantor</h4>
                    <a 
                      href="mailto:info@agung-kontraktor.co.id" 
                      className="text-xs md:text-sm text-zinc-300 hover:text-red-500 font-semibold transition-colors mt-0.5 block"
                    >
                      info@agung-kontraktor.co.id
                    </a>
                  </div>
                </div>

              </div>
            </div>

            {/* Certifications assurances */}
            <div className="mt-8 pt-5 border-t border-zinc-800/80 space-y-2">
              <span className="text-[10px] font-mono text-zinc-500 tracking-wider uppercase block">Jadwal Janji Kunjungan:</span>
              <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                Mohon konfirmasikan janji kunjungan survei fisik minimal 1 hari sebelumnya via WhatsApp kepada Bapak Agung guna mengamankan jadwal mobilisasi arsitek pendamping.
              </p>
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 border border-zinc-800 rounded bg-zinc-950 text-[10px] font-mono text-red-500">
                <Activity className="w-3.1 h-3.1 animate-pulse" />
                <span>STATUS AGENDA: AKTIF SURVEI</span>
              </div>
            </div>

          </div>

          {/* COLUMN 2: CLEAN INPUT FORM (KANAN) */}
          <div className="lg:col-span-7 bg-zinc-905 border border-zinc-850 p-6 md:p-8 rounded-lg">
            
            {isSubmitSuccessful ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-red-600/10 text-red-500 rounded-full flex items-center justify-center mx-auto border-2 border-red-500/20">
                  <CheckCircle className="w-8 h-8 text-red-500" />
                </div>
                <h3 className="text-lg font-bold text-white uppercase tracking-wider">Permintaan Konsultasi Dikirim!</h3>
                <p className="text-xs text-zinc-400 max-w-sm mx-auto leading-relaxed">
                  Kami telah membukakan gerbang WhatsApp chat khusus Bapak Agung Kontraktor. Formulir survei Anda terekam secara manual untuk tindak lanjut cepat pengerjaan di lapangan Tangerang.
                </p>
                <button
                  type="button"
                  onClick={() => setIsSubmitSuccessful(false)}
                  className="px-4 py-2 border border-zinc-800 rounded text-xs font-mono font-bold uppercase tracking-widest text-zinc-400 hover:text-white transition-colors"
                >
                  Kirim Pesan Baru
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
                
                <div className="flex items-center gap-2 mb-2">
                  <MessageSquare className="w-4.5 h-4.5 text-red-500 shrink-0" />
                  <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">FORMULIR KONSULTASI ELEKTIF</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Nama */}
                  <div className="space-y-1.5">
                    <label htmlFor="nama" className="text-[10px] font-mono text-zinc-450 uppercase flex items-center gap-1">
                      <User className="w-3.5 h-3.5" /> Nama Lengkap <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="nama"
                      type="text"
                      name="nama"
                      required
                      placeholder="Contoh: Andi Wijaya"
                      value={formData.nama}
                      onChange={handleChange}
                      className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 text-zinc-200 placeholder-zinc-650 rounded px-3 py-2 text-xs focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Telepon */}
                  <div className="space-y-1.5">
                    <label htmlFor="phone" className="text-[10px] font-mono text-zinc-455 uppercase flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5" /> No. WhatsApp / HP <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      required
                      placeholder="Contoh: 0812xxxxxxxx"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 text-zinc-200 placeholder-zinc-650 rounded px-3 py-2 text-xs focus:outline-none transition-colors"
                    />
                  </div>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Luas Rencana */}
                  <div className="space-y-1.5">
                    <label htmlFor="luasTanah" className="text-[10px] font-mono text-zinc-450 uppercase flex items-center gap-1">
                      <Building className="w-3.5 h-3.5" /> Luas Bangunan Rencana (m²)
                    </label>
                    <input
                      id="luasTanah"
                      type="number"
                      name="luasTanah"
                      placeholder="Contoh: 120"
                      value={formData.luasTanah}
                      onChange={handleChange}
                      className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 text-zinc-200 placeholder-zinc-650 rounded px-3 py-2 text-xs focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Kebutuhan Jasa */}
                  <div className="space-y-1.5">
                    <label htmlFor="serviceType" className="text-[10px] font-mono text-zinc-450 uppercase">
                      Jenis Kebutuhan Jasa
                    </label>
                    <select
                      id="serviceType"
                      name="serviceType"
                      value={formData.serviceType}
                      onChange={handleChange}
                      className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 text-zinc-200 rounded px-3 py-2 text-xs focus:outline-none transition-colors cursor-pointer"
                    >
                      <option value="bangun-baru">Bangun Rumah baru</option>
                      <option value="renovasi-total">Renovasi Rumah Total</option>
                      <option value="arsitektur-interior">Arsitektur & Interior</option>
                      <option value="konstruksi-komersial">Konstruksi Umum & Komersial</option>
                    </select>
                  </div>

                </div>

                {/* Lokasi Kavling */}
                <div className="space-y-1.5">
                  <label htmlFor="lokasiKavling" className="text-[10px] font-mono text-zinc-450 uppercase">
                    Rencana Lokasi Kavling (alamat / kelurahan)
                  </label>
                  <input
                    id="lokasiKavling"
                    type="text"
                    name="lokasiKavling"
                    placeholder="Contoh: Cluster Fortune Graha Raya, Tangerang Selatan"
                    value={formData.lokasiKavling}
                    onChange={handleChange}
                    className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 text-zinc-200 placeholder-zinc-650 rounded px-3 py-2 text-xs focus:outline-none transition-colors"
                  />
                </div>

                {/* Deskripsi Pekerjaan */}
                <div className="space-y-1.5">
                  <label htmlFor="pesan" className="text-[10px] font-mono text-zinc-450 uppercase">
                    Detail Pesan / Deskripsi Kerusakan & Kebutuhan Ruangan
                  </label>
                  <textarea
                    id="pesan"
                    name="pesan"
                    rows={4}
                    placeholder="Tuliskan detail ruangan yang ingin dibangun (contoh: 3 Kamar Tidur, void tengah tinggi, dak jemuran di atas)..."
                    value={formData.pesan}
                    onChange={handleChange}
                    className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 text-zinc-200 placeholder-zinc-650 rounded px-3 py-2 text-xs focus:outline-none transition-colors resize-none"
                  ></textarea>
                </div>

                {/* Button Submit */}
                <button
                  type="submit"
                  className="w-full mt-2 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded transition-all text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-red-600/10"
                >
                  <Send className="w-4 h-4" /> Kirim Data via WhatsApp Agung
                </button>

                <p className="text-[9px] text-zinc-500 font-mono text-center">
                  *Dengan menekan tombol, Anda langsung terhubung ke Chat WA Bapak Agung Kontraktor Tangerang guna pencocokan rujukan survei primer.
                </p>

              </form>
            )}

          </div>

        </div>
      </section>

      {/* FOOTER LIVE STREET MAP */}
      <InteractiveMap />

    </div>
  );
}
