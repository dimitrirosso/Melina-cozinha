import { MEDIA_SLOTS } from '../data/restaurant';
import { EditorialMediaFrame } from './EditorialMediaFrame';
import { Reveal } from './Reveal';

export function AmbienceSection() {
  return (
    <section
      id="experiencia"
      aria-labelledby="ambience-heading"
      className="bg-[#ECE6DA] py-20 sm:py-28 lg:py-32 border-b border-[#252B2B]/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-12 border-b border-[#252B2B]/12">
          <div className="lg:col-span-7">
            <p className="text-xs tracking-[0.08em] text-[#A77B55] font-medium mb-4">
              Ambiente e experiência
            </p>
            <h2
              id="ambience-heading"
              className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] font-normal leading-[1.12] text-[#252B2B]"
            >
              Um ambiente pensado para bons encontros.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.7] text-[#555D5C]">
              Luz suave, madeira quente, detalhes em azul petróleo inspirados em nossa
              fachada e mesas preparadas com cuidado para receber jantares íntimos,
              celebrações e noites de vinho.
            </p>
          </div>
        </Reveal>

        {/* Asymmetric gallery composition */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <Reveal className="lg:col-span-7">
            <EditorialMediaFrame
              asset={MEDIA_SLOTS.ambienceMain}
              aspectClass="aspect-[4/3]"
            />
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5 lg:pt-12 flex flex-col gap-8">
            <EditorialMediaFrame
              asset={MEDIA_SLOTS.ambienceFacade}
              aspectClass="aspect-[4/3]"
              title="A Fachada"
              subtitle="Rua Borges de Medeiros, 534 — Centro"
              tone="petrol"
            />
          </Reveal>
        </div>

        <div className="mt-10 lg:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <Reveal className="lg:col-span-5 lg:pr-6">
            <blockquote className="py-8 border-t border-b border-[#252B2B]/15">
              <p className="font-serif italic text-2xl sm:text-[1.75rem] leading-[1.35] text-[#252B2B]">
                &ldquo;Receber bem está no tempo que se oferece à mesa — sem pressa, com
                boa conversa e uma taça escolhida com atenção.&rdquo;
              </p>
              <footer className="mt-4 text-xs text-[#555D5C]">
                Melina Cozinha e Vinho · Santa Cruz do Sul
              </footer>
            </blockquote>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <EditorialMediaFrame
              asset={MEDIA_SLOTS.ambienceCellar}
              aspectClass="aspect-[16/9]"
              title="Adega &amp; Detalhes do Salão"
              subtitle="Seleção de vinhos e luz de serviço"
              tone="graphite"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
