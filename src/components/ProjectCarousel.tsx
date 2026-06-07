/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import OptimizedImage from './OptimizedImage';

interface ProjectCarouselProps {
  images: string[];
  altPrefix?: string;
  id?: string;
}

export default function ProjectCarousel({
  images,
  altPrefix = 'Proyek Galeri',
  id,
}: ProjectCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 3000);
  };

  useEffect(() => {
    startTimer();
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [images.length]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
    startTimer(); // Reset auto-slide timer to index restart
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
    startTimer(); // Reset auto-slide timer to index restart
  };

  const jumpToSlide = (idx: number) => {
    setActiveIndex(idx);
    startTimer();
  };

  return (
    <div id={id ? `carousel-project-${id}` : undefined} className="flex flex-col gap-2 w-full">
      {/* Slide Visual Area with standard aspect ratio */}
      <div className="relative overflow-hidden rounded bg-zinc-900 border border-zinc-800 aspect-[4/3] w-full">
        {images.map((imgUrl, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 w-full h-full transition-opacity duration-700 ease-in-out ${
              idx === activeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            {idx === activeIndex && (
              <OptimizedImage
                src={imgUrl}
                alt={`${altPrefix} - Foto ${idx + 1}`}
                aspectRatio="aspect-[4/3]"
                objectFit="cover"
              />
            )}
          </div>
        ))}

        {/* Small transparent page tag */}
        <div className="absolute top-2.5 right-2.5 z-20 bg-zinc-950/85 backdrop-blur-xs px-2.5 py-1 text-[10px] font-mono font-medium text-zinc-300 border border-zinc-800 rounded">
          {activeIndex + 1} / {images.length}
        </div>
      </div>

      {/* Control console placed permanently directly below */}
      <div className="flex items-center justify-between bg-zinc-950 border border-zinc-800 rounded px-3 py-2">
        {/* Breadcrumb line indicator */}
        <div className="flex items-center gap-1.5">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => jumpToSlide(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === activeIndex ? 'w-6 bg-red-600' : 'w-1.5 bg-zinc-700 hover:bg-zinc-500'
              }`}
              title={`Buka Foto ${idx + 1}`}
              aria-label={`Ke Foto ${idx + 1}`}
            />
          ))}
        </div>

        {/* Arrow controllers */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={handlePrev}
            className="flex items-center justify-center w-8 h-8 rounded bg-zinc-900 border border-zinc-800 hover:border-red-600 text-zinc-400 hover:text-white transition-all"
            title="Foto Sebelumnya"
            aria-label="Kembali ke slide sebelumnya"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          
          <button
            onClick={handleNext}
            className="flex items-center justify-center w-8 h-8 rounded bg-zinc-900 border border-zinc-800 hover:border-red-600 text-zinc-400 hover:text-white transition-all"
            title="Foto Selanjutnya"
            aria-label="Lanjut ke slide berikutnya"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
