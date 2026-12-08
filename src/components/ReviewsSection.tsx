import { ArrowUpRight, Star } from 'lucide-react';
import { RESTAURANT_INFO, REVIEW_THEMES } from '../data/restaurant';
import { buildGoogleReviewsSearchUrl } from '../utils/links';
import { Reveal } from './Reveal';

export function ReviewsSection() {
  const googleReviewsUrl = buildGoogleReviewsSearchUrl();

  return (
    <section
      id="avaliacoes"
      aria-labelledby="reviews-heading"
      className="bg-[#F3EFE6] py-20 sm:py-28 lg:py-32 border-b border-[#252B2B]/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Verified Google Rating Summary */}
          <Reveal className="lg:col-span-5">
            <p className="text-xs tracking-[0.08em] text-[#A77B55] font-medium mb-4">
              Avaliações
            </p>

            <h2
              id="reviews-heading"
              className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] font-normal leading-[1.12] text-[#252B2B]"
            >
              O que os clientes valorizam em cada visita.
            </h2>

            <div className="mt-10 pt-8 border-t border-[#252B2B]/15">
              <div className="flex items-baseline gap-4">
                <span className="font-serif text-[4.25rem] sm:text-[5rem] leading-none font-normal text-[#252B2B] tabular-nums">
                  {RESTAURANT_INFO.googleRating}
                </span>
                <div className="space-y-1.5 pb-1">
                  <div
                    className="flex items-center gap-1 text-[#A77B55]"
                    aria-label={`Nota ${RESTAURANT_INFO.googleRating} de 5 estrelas no Google`}
                  >
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        className="h-4 w-4 fill-current"
                        strokeWidth={1.2}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-[#555D5C] tabular-nums">
                    {RESTAURANT_INFO.googleReviewCount} avaliações no Google
                  </p>
                </div>
              </div>

              <p className="mt-6 text-sm leading-relaxed text-[#555D5C] max-w-[38ch]">
                Para manter a autenticidade, não publicamos depoimentos fictícios. Confira
                as avaliações reais diretamente no perfil do restaurante no Google.
              </p>

              <a
                href={googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[42px] items-center gap-2 border border-[#252B2B]/25 px-5 py-2.5 text-xs font-medium tracking-[0.02em] text-[#252B2B] whitespace-nowrap transition-colors duration-200 hover:border-[#176F78] hover:text-[#176F78]"
              >
                <span>Ver avaliações no Google</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          {/* Verified recurring themes present in reviews */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <p className="text-xs text-[#555D5C] mb-4">
              Temas recorrentes nas avaliações públicas
            </p>

            <ul className="divide-y divide-[#252B2B]/12 border-t border-b border-[#252B2B]/12">
              {REVIEW_THEMES.map((theme) => (
                <li
                  key={theme.index}
                  className="py-5 sm:py-6 grid grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <div className="col-span-12 sm:col-span-5 flex items-baseline gap-3">
                    <span className="font-serif italic text-sm text-[#A77B55] tabular-nums">
                      {theme.index}.
                    </span>
                    <h3 className="font-serif text-[1.35rem] font-normal text-[#252B2B]">
                      {theme.title}
                    </h3>
                  </div>
                  <p className="col-span-12 sm:col-span-7 text-sm leading-relaxed text-[#555D5C]">
                    {theme.summary}
                  </p>
                </li>
              ))}
            </ul>

            <p className="mt-5 font-serif italic text-xs text-[#555D5C]">
              Espaço preparado para inserção de trechos verificados selecionados pelo
              restaurante.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
