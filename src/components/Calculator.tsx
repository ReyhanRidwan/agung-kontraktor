/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Calculator as CalcIcon, Send, Sparkles, Building, Layers, CheckCircle } from 'lucide-react';

export default function Calculator() {
  const [luas, setLuas] = useState<number>(100);
  const [lantai, setLantai] = useState<number>(2);
  const [kualitas, setKualitas] = useState<'standar' | 'medium' | 'premium'>('medium');

  // Pricing constants in IDR
  const PRICE_PER_M2 = {
    standar: 3500000, // Rp 3.5jt / m2
    medium: 5000000,  // Rp 5.0jt / m2
    premium: 7000000, // Rp 7.0jt / m2
  };

  // Floor difficulty modifiers to reflect structural demands (reinforced concrete, cakar ayam foundations)
  const FLOOR_MODIFIERS: Record<number, number> = {
    1: 1.0,
    2: 1.05,
    3: 1.12,
    4: 1.20,
  };

  const getMultiplier = (f: number) => FLOOR_MODIFIERS[f] || (1.0 + f * 0.05);

  const basePricePerM2 = PRICE_PER_M2[kualitas];
  const multiplier = getMultiplier(lantai);
  const costPerM2 = basePricePerM2 * multiplier;
  const totalCost = luas * lantai * costPerM2;

  // Breakdown percentages
  const breakdown = [
    { name: 'Struktur & Fondasi (Beton, Cakar Ayam)', pct: 40, color: 'bg-red-600' },
    { name: 'Dinding, Pasangan Bata & Kusen', pct: 20, color: 'bg-zinc-600' },
    { name: 'Atap Baja Ringan & Plafon Gypsum', pct: 15, color: 'bg-zinc-700' },
    { name: 'Finishing Sempurna & Kramik/Granit', pct: 15, color: 'bg-red-500' },
    { name: 'Instalasi Listrik & Sanitari Air', pct: 10, color: 'bg-neutral-500' },
  ];

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const materialDescriptions = {
    standar: 'Semen padat Tiga Roda, keramik Milan 40x40, cat interior metrolite, kayu lokal berkualitas.',
    medium: 'Bata merah press, granit Indogress 60x60, cat interior Dulux, sanitari Toto standar, kayu kamper.',
    premium: 'Beton K-300, granit impor 80x80 / Marmer, cat exterior Jotun premium, sanitari Toto premium, material kayu jati / alumunium YKK.',
  };

  const handleConsult = () => {
    const textContact = `Halo Agung Kontraktor, saya ingin menanyakan simulasi RAB Kasar:\n` +
      `- Luas Bangunan per Lantai: ${luas} m²\n` +
      `- Jumlah Lantai: ${lantai} Lantai\n` +
      `- Kualitas Material: ${kualitas.toUpperCase()}\n` +
      `- Estimasi Total RAB: ${formatRupiah(totalCost)}\n` +
      `Mohon dihubungi kembali untuk survei lokasi dan konsultasi detail. Terima kasih!`;
    const encoded = encodeURIComponent(textContact);
    window.open(`https://wa.me/6281223404778?text=${encoded}`, '_blank');
  };

  return (
    <div className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-5 md:p-8 text-white relative">
      <div className="absolute top-0 right-0 transform translate-x-1/3 -translate-y-1/3 bg-red-600/10 w-48 h-48 rounded-full blur-3xl pointer-events-none"></div>

      <div className="flex flex-col lg:flex-row gap-8 items-stretch relative z-10">
        
        {/* Left Side: Parameters Slider */}
        <div className="flex-1 space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-red-600/15 text-red-500 rounded-md">
              <CalcIcon className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-lg font-bold uppercase tracking-wider text-white">Kalkulator RAB Kasar</h4>
              <p className="text-xs text-zinc-400">Rencanakan anggaran pembangunan rumah Anda di Tangerang Selatan & Tangerang Kota secara efisien.</p>
            </div>
          </div>

          <hr className="border-zinc-800" />

          {/* Area Input */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm">
              <label htmlFor="area-range" className="text-zinc-300 font-medium flex items-center gap-1.5">
                <Building className="w-4 h-4 text-red-500" /> Luas Bangunan per Lantai
              </label>
              <span className="font-mono text-red-500 font-bold bg-zinc-950 px-2.5 py-1 border border-zinc-805 rounded text-xs">
                {luas} m²
              </span>
            </div>
            <input
              id="area-range"
              type="range"
              min="20"
              max="600"
              step="5"
              value={luas}
              onChange={(e) => setLuas(Number(e.target.value))}
              className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-red-600"
            />
            <div className="flex justify-between text-[10px] text-zinc-500 font-mono">
              <span>20 m²</span>
              <span>300 m²</span>
              <span>600 m²</span>
            </div>
          </div>

          {/* Floor Level Level Selector */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm">
              <span className="text-zinc-300 font-medium flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-red-500" /> Jumlah Lantai
              </span>
              <span className="font-mono text-red-500 font-bold bg-zinc-950 px-2 rounded text-xs py-1 border border-zinc-805">
                {lantai} Lantai
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setLantai(f)}
                  className={`py-2 text-xs font-mono font-medium rounded border transition-all ${
                    lantai === f
                      ? 'bg-red-600 border-red-600 text-white font-bold'
                      : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                  }`}
                >
                  {f} {f === 1 ? 'Lantai' : 'Lantai'}
                </button>
              ))}
            </div>
            <p className="text-[10px] text-zinc-500 italic">
              Note: Lantai 2+ membutuhkan konstruksi cakar ayam & struktur kolom beton bertulang kompresis tinggi.
            </p>
          </div>

          {/* Material Quality Options */}
          <div className="space-y-2.5">
            <span className="text-zinc-300 text-sm font-medium flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-red-500" /> Kualitas Material Finishing
            </span>
            <div className="grid grid-cols-3 gap-2">
              {(['standar', 'medium', 'premium'] as const).map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setKualitas(q)}
                  className={`py-2 text-xs font-bold uppercase tracking-wider rounded border transition-all ${
                    kualitas === q
                      ? 'bg-red-600 border-red-600 text-white shadow-md shadow-red-600/10'
                      : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>
            
            {/* Displaying Material Description */}
            <div className="bg-zinc-950 border border-zinc-805 p-3 rounded text-xs text-zinc-400">
              <span className="text-[10px] font-mono tracking-widest text-red-500 uppercase block mb-1">
                Spesifikasi Struktur {kualitas}:
              </span>
              {materialDescriptions[kualitas]}
            </div>
          </div>
        </div>

        {/* Right Side: Estimates Output */}
        <div className="flex-1 bg-zinc-950 border border-zinc-800 rounded-lg p-5 md:p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div>
              <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">
                Hasil Kalkulasi RAB Kasar
              </span>
              <h5 className="text-2xl md:text-3xl font-extrabold text-red-500 font-mono tracking-tight mt-1">
                {formatRupiah(totalCost)}
              </h5>
              <div className="text-[11px] text-zinc-400 mt-1 flex items-center gap-1">
                <span>Rata-rata Biaya Konstruksi:</span>
                <span className="text-zinc-200 font-bold font-mono">
                  {formatRupiah(costPerM2)} / m²
                </span>
              </div>
            </div>

            <hr className="border-zinc-900" />

            {/* Visual Breakdown Indicators */}
            <div className="space-y-2.5">
              <span className="text-[10px] font-mono text-zinc-400 tracking-wider uppercase block">
                Estimasi Alokasi Dana:
              </span>
              <div className="space-y-1.5">
                {breakdown.map((item, index) => {
                  const shareCost = (totalCost * item.pct) / 100;
                  return (
                    <div key={index} className="space-y-1">
                      <div className="flex justify-between items-center text-[11px]">
                        <span className="text-zinc-400 flex items-center gap-1.5 text-ellipsis overflow-hidden whitespace-nowrap">
                          <CheckCircle className="w-3 h-3 text-red-500 shrink-0" /> {item.name}
                        </span>
                        <span className="font-mono text-zinc-200 shrink-0">
                          {formatRupiah(shareCost)}
                        </span>
                      </div>
                      <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                        <div className={`h-full ${item.color}`} style={{ width: `${item.pct}%` }}></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-zinc-900">
            <button
              onClick={handleConsult}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded transition-all text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-red-600/10"
            >
              <Send className="w-4 h-4" /> Hubungi Agung via WhatsApp
            </button>
            <p className="text-[9px] text-zinc-500 text-center mt-2">
              *RAB di atas adalah estimasi kasar berdasarkan survei area Tangerang/Batu Ceper. Anggaran real ditentukan setelah pembuatan cetak cetak arsitektur penuh (Layout DED).
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
