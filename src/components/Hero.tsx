import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { MEDIA_SLOTS, RESTAURANT_INFO } from '../data/restaurant';
import { buildWhatsAppUrl } from '../utils/links';

export function Hero() {
  const contactUrl = buildWhatsAppUrl('reservation');

  return (
    <section
      id="inicio"
      aria-label="Apresentação"
      className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden bg-[#1B2020] text-[#F3EFE6]"
    >
      {/* Full-bleed atmospheric backdrop */}
      <div className="absolute inset-0">
        {MEDIA_SLOTS.hero.src ? (
          <img
            src={MEDIA_SLOTS.hero.src}
            alt={MEDIA_SLOTS.hero.alt}
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="sync"
            className="h-full w-full object-cover object-[68%_center] lg:object-center"
          />
        ) : null}
        {/* Measured scrim for crisp WCAG AA/AAA text contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#161B1B]/90 via-[#161B1B]/48 to-[#161B1B]/42"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#161B1B]/78 via-[#161B1B]/35 to-transparent"
        />
      </div>

      {/* Main editorial composition */}
      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 pt-32 pb-12 sm:pb-16 lg:pb-20">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-[13px] tracking-[0.04em] text-[#F3EFE6]/80 mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span>{RESTAURANT_INFO.cuisineTagline}</span>
            <span aria-hidden="true" className="text-[#A77B55]">·</span>
            <span>{RESTAURANT_INFO.city}</span>
          </p>

          <h1 className="font-serif text-[clamp(2.55rem,5.4vw,4.5rem)] font-normal leading-[1.06] tracking-[-0.01em] text-[#F3EFE6]">
            Uma experiência para apreciar sem pressa.
          </h1>

          <p className="mt-6 max-w-lg text-[15px] sm:text-[17px] leading-[1.65] text-[#F3EFE6]/85 font-normal">
            Uma cozinha que valoriza sabores, ingredientes e a arte de receber.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#cardapio"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#176F78] px-7 py-3 text-sm font-medium tracking-[0.02em] text-[#F3EFE6] whitespace-nowrap transition-colors duration-200 hover:bg-[#11575F]"
            >
              <span>Conheça nosso cardápio</span>
              <ArrowDownRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </a>

            <a
              href={contactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-[#F3EFE6]/55 px-7 py-3 text-sm font-medium tracking-[0.02em] text-[#F3EFE6] whitespace-nowrap transition-colors duration-200 hover:bg-[#F3EFE6] hover:text-[#252B2B]"
            >
              <span>Fale conosco</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Quiet bottom operational ribbon */}
        <div className="mt-14 sm:mt-16 pt-5 border-t border-[#F3EFE6]/18 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[#F3EFE6]/72">
          <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span>{RESTAURANT_INFO.streetAddress} — {RESTAURANT_INFO.neighborhood}</span>
            <span aria-hidden="true" className="text-[#A77B55]">·</span>
            <span className="tabular-nums">{RESTAURANT_INFO.phoneDisplay}</span>
            <span aria-hidden="true" className="text-[#A77B55]">·</span>
            <span className="tabular-nums">
              {RESTAURANT_INFO.googleRating} no Google ({RESTAURANT_INFO.googleReviewCount} avaliações)
            </span>
          </p>
          <p className="font-serif italic text-[12px] text-[#F3EFE6]/55">
            Imagem atmosférica provisória
          </p>
        </div>
      </div>
    </section>
  );
}
