/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { ImageOff } from 'lucide-react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string; // Styling classes for the image elements
  aspectRatio?: string; // Aspect ratio of the box to prevent Layout Shifts (e.g., 'aspect-[16/9]')
  objectFit?: 'cover' | 'contain' | 'fill';
  id?: string;
}

export default function OptimizedImage({
  src,
  alt,
  className = '',
  aspectRatio = 'aspect-[16/9]',
  objectFit = 'cover',
  id,
}: OptimizedImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  return (
    <div
      id={id ? `img-wrapper-${id}` : undefined}
      className={`relative w-full overflow-hidden bg-zinc-900 ${aspectRatio} rounded flex items-center justify-center`}
    >
      {hasError ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center text-zinc-500 bg-zinc-950 border border-zinc-800">
          <ImageOff className="w-8 h-8 text-red-600 mb-2 animate-pulse" />
          <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">Agung Kontraktor</span>
          <span className="text-[9px] text-zinc-600 mt-0.5">Gagal memuat gambar</span>
        </div>
      ) : (
        <>
          {/* Skeleton Load Shimmer */}
          {!isLoaded && (
            <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center">
              <div className="text-center opacity-75">
                <div className="w-12 h-[3px] bg-red-600 mx-auto mb-2 rounded animate-pulse"></div>
                <div className="text-[9px] font-mono text-zinc-500 tracking-wider">LOAD ASSET...</div>
              </div>
            </div>
          )}

          <motion.img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            id={id}
            onLoad={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
            initial={{ opacity: 0 }}
            animate={{
              opacity: isLoaded ? 1 : 0,
            }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className={`w-full h-full object-${objectFit} ${className}`}
          />
        </>
      )}
    </div>
  );
}
