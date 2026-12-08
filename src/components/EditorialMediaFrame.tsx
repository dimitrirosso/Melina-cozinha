import { useState } from 'react';
import type { MediaAsset } from '../data/restaurant';

interface EditorialMediaFrameProps {
  asset: MediaAsset;
  className?: string;
  aspectClass?: string;
  title?: string;
  subtitle?: string;
  tone?: 'warm' | 'stone' | 'petrol' | 'graphite';
  showCaption?: boolean;
  priority?: boolean;
}

const TONE_CLASSES: Record<NonNullable<EditorialMediaFrameProps['tone']>, string> = {
  warm: 'bg-[#EAE3D5] text-[#252B2B] border-[#252B2B]/14',
  stone: 'bg-[#E4DDD0] text-[#252B2B] border-[#252B2B]/14',
  petrol: 'bg-[#1D3B3F] text-[#F3EFE6] border-[#F3EFE6]/16',
  graphite: 'bg-[#252B2B] text-[#F3EFE6] border-[#F3EFE6]/14',
};

export function EditorialMediaFrame({
  asset,
  className = '',
  aspectClass = 'aspect-[4/3]',
  title,
  subtitle,
  tone = 'warm',
  showCaption = true,
  priority = false,
}: EditorialMediaFrameProps) {
  const [imageError, setImageError] = useState(false);
  const hasActiveImage = Boolean(asset.src) && !imageError;
  const isDarkTone = tone === 'petrol' || tone === 'graphite';

  return (
    <figure className={`group flex flex-col ${className}`}>
      <div
        className={`relative w-full overflow-hidden border ${aspectClass} ${
          hasActiveImage ? 'border-[#252B2B]/10 bg-[#E6DFD1]' : TONE_CLASSES[tone]
        }`}
      >
        {hasActiveImage && asset.src ? (
          <img
            src={asset.src}
            alt={asset.alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <div
            role="img"
            aria-label={asset.alt}
            className="relative flex h-full w-full flex-col justify-between p-6 sm:p-8"
          >
            {/* Subtle architectural inner frame */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-4 border ${
                isDarkTone ? 'border-[#F3EFE6]/12' : 'border-[#252B2B]/10'
              }`}
            />

            <div className="relative flex items-center justify-between text-[11px] tracking-[0.16em] tabular-nums opacity-65">
              <span>{asset.slotCode}</span>
              <span>Melina</span>
            </div>

            <div className="relative my-auto flex flex-col items-center text-center px-3">
              <svg
                aria-hidden="true"
                viewBox="0 0 64 24"
                className={`mb-5 h-5 w-14 ${
                  isDarkTone ? 'text-[#A77B55]/80' : 'text-[#A77B55]'
                }`}
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              >
                <line x1="0" y1="12" x2="22" y2="12" />
                <path d="M32 4 L38 12 L32 20 L26 12 Z" />
                <line x1="42" y1="12" x2="64" y2="12" />
              </svg>

              {title ? (
                <span className="font-serif text-2xl sm:text-[1.75rem] font-normal italic leading-tight">
                  {title}
                </span>
              ) : null}

              {subtitle ? (
                <span
                  className={`mt-2 max-w-[24ch] text-xs leading-relaxed ${
                    isDarkTone ? 'text-[#F3EFE6]/70' : 'text-[#555D5C]'
                  }`}
                >
                  {subtitle}
                </span>
              ) : null}
            </div>

            <div
              className={`relative flex items-center justify-center text-center text-[11px] italic font-serif ${
                isDarkTone ? 'text-[#F3EFE6]/65' : 'text-[#555D5C]'
              }`}
            >
              <span>Espaço reservado para fotografia oficial</span>
            </div>
          </div>
        )}
      </div>

      {showCaption && asset.caption ? (
        <figcaption className="mt-2.5 flex items-baseline justify-between gap-4 text-xs italic font-serif text-[#555D5C]">
          <span>{asset.caption}</span>
        </figcaption>
      ) : null}
    </figure>
  );
}
