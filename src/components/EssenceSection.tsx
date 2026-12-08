import { ESSENCE_PILLARS, MEDIA_SLOTS } from '../data/restaurant';
import { EditorialMediaFrame } from './EditorialMediaFrame';
import { Reveal } from './Reveal';

export function EssenceSection() {
  return (
    <section
      id="essencia"
      aria-labelledby="essence-heading"
      className="bg-[#F3EFE6] py-20 sm:py-28 lg:py-32 border-b border-[#252B2B]/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Editorial prose column */}
          <Reveal className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-[0.08em] text-[#A77B55] font-medium mb-4">
                A essência do Melina
              </p>

              <h2
                id="essence-heading"
                className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.12] text-[#252B2B]"
              >
                Mais do que uma refeição, um momento para apreciar.
              </h2>

              <p className="mt-6 max-w-prose text-[15px] sm:text-base leading-[1.75] text-[#555D5C]">
                No coração de Santa Cruz do Sul, o Melina Cozinha e Vinho reúne o conforto da
                mesa italiana e a delicadeza da técnica francesa. Cada detalhe — do ritmo da
                cozinha à escolha da taça — convida a desacelerar e celebrar bons encontros.
              </p>
            </div>

            <dl className="mt-12 divide-y divide-[#252B2B]/12 border-t border-b border-[#252B2B]/12">
              {ESSENCE_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="py-5 grid grid-cols-12 gap-4 items-baseline"
                >
                  <dt className="col-span-12 sm:col-span-5 flex items-baseline gap-3">
                    <span className="font-serif text-sm italic text-[#A77B55] tabular-nums">
                      {pillar.index}.
                    </span>
                    <span className="font-serif text-xl font-medium text-[#252B2B] leading-snug">
                      {pillar.title}
                    </span>
                  </dt>
                  <dd className="col-span-12 sm:col-span-7 text-sm leading-relaxed text-[#555D5C]">
                    {pillar.description}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Vertical atmospheric media column */}
          <Reveal delay={0.08} className="lg:col-span-6 lg:pl-6 flex flex-col justify-center">
            <EditorialMediaFrame
              asset={MEDIA_SLOTS.essence}
              aspectClass="aspect-[3/4] lg:h-full lg:min-h-[580px]"
              className="h-full"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
