/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, ChangeEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import OptimizedImage from './OptimizedImage';

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt?: string;
  afterAlt?: string;
  aspectRatio?: string;
  id?: string;
}

export default function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt = 'Sebelum Konstruksi',
  afterAlt = 'Setelah Pengerjaan',
  aspectRatio = 'aspect-[16/10]',
  id,
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleSliderChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  return (
    <div
      id={id ? `slider-box-${id}` : undefined}
      className={`relative w-full overflow-hidden rounded bg-zinc-950 border border-zinc-805 select-none ${aspectRatio}`}
    >
      {/* Before Image (underneath) */}
      <div className="absolute inset-0">
        <OptimizedImage src={beforeSrc} alt={beforeAlt} aspectRatio={aspectRatio} objectFit="cover" />
        <div className="absolute bottom-3 left-3 bg-zinc-950/80 backdrop-blur-xs px-2.5 py-1 text-[9px] md:text-[10px] font-mono tracking-widest text-zinc-400 border border-zinc-800 rounded">
          SEBELUM RENOVASI
        </div>
      </div>

      {/* After Image (on top, clipped) */}
      <div
        className="absolute inset-0 z-10 overflow-hidden"
        style={{
          clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`,
        }}
      >
        <OptimizedImage src={afterSrc} alt={afterAlt} aspectRatio={aspectRatio} objectFit="cover" />
        <div className="absolute bottom-3 right-3 bg-red-600 px-2.5 py-1 text-[9px] md:text-[10px] font-mono tracking-widest text-white font-medium rounded shadow shadow-red-600/20">
          HASIL AKHIR
        </div>
      </div>

      {/* Handle and Divider */}
      <div
        className="absolute top-0 bottom-0 z-20 w-[2px] bg-red-600 cursor-ew-resize pointer-events-none"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-zinc-900 border-2 border-red-600 flex items-center justify-center text-white shadow-xl shadow-black/80">
          <div className="flex items-center justify-center -space-x-1 pointer-events-none">
            <ChevronLeft className="w-3 px-0 h-3 text-zinc-400" />
            <ChevronRight className="w-3 px-0 h-3 text-red-500" />
          </div>
        </div>
      </div>

      {/* Invisible Touch Interaction Slider Overlay */}
      <input
        type="range"
        min="0"
        max="100"
        value={sliderPosition}
        onChange={handleSliderChange}
        className="absolute inset-0 z-30 w-full h-full opacity-0 cursor-ew-resize"
        aria-label="Before after image slider"
      />
    </div>
  );
}
