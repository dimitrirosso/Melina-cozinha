import { ArrowDownRight } from 'lucide-react';
import type { MenuCategoryId } from '../data/menu';
import { GASTRONOMY_HIGHLIGHTS, type HighlightItem } from '../data/restaurant';
import { EditorialMediaFrame } from './EditorialMediaFrame';
import { Reveal } from './Reveal';

interface HighlightsSectionProps {
  onSelectMenuCategory: (categoryId: MenuCategoryId) => void;
}

function HighlightCard({
  item,
  tone,
  onSelectMenuCategory,
}: {
  item: HighlightItem;
  tone: 'warm' | 'stone' | 'petrol' | 'graphite';
  onSelectMenuCategory: (categoryId: MenuCategoryId) => void;
}) {
  return (
    <article className="flex flex-col">
      <EditorialMediaFrame
        asset={item.photo}
        aspectClass={item.aspectClass}
        title={item.title}
        subtitle={item.categoryLabel}
        tone={tone}
        showCaption={false}
      />

      <div className="mt-5 pt-4 border-t border-[#252B2B]/12">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-serif text-2xl sm:text-[1.7rem] font-normal text-[#252B2B] leading-tight">
            {item.title}
          </h3>
          <span className="font-serif italic text-sm text-[#A77B55] tabular-nums shrink-0">
            {item.index}
          </span>
        </div>

        <p className="mt-1.5 text-xs text-[#555D5C]">{item.categoryLabel}</p>

        <p className="mt-3 text-sm leading-relaxed text-[#555D5C] max-w-[44ch]">
          {item.note}
        </p>

        {item.menuCategoryId ? (
          <button
            type="button"
            onClick={() => onSelectMenuCategory(item.menuCategoryId!)}
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.02em] text-[#176F78] transition-colors hover:text-[#11575F] border-b border-[#176F78]/35 pb-0.5 hover:border-[#11575F]"
          >
            <span>Ver no cardápio</span>
            <ArrowDownRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
          </button>
        ) : null}
      </div>
    </article>
  );
}

export function HighlightsSection({ onSelectMenuCategory }: HighlightsSectionProps) {
  const [magret, entrecot, burrata, bruschetta, risotto] = GASTRONOMY_HIGHLIGHTS;

  return (
    <section
      id="gastronomia"
      aria-labelledby="highlights-heading"
      className="bg-[#ECE6DA] py-20 sm:py-28 lg:py-32 border-b border-[#252B2B]/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-12 border-b border-[#252B2B]/12">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.08em] text-[#A77B55] font-medium mb-4">
              Gastronomia · Destaques
            </p>
            <h2
              id="highlights-heading"
              className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.12] text-[#252B2B]"
            >
              Sabores que traduzem a identidade da casa.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#555D5C]">
            As fotografias oficiais dos pratos serão incorporadas diretamente nesta galeria,
            preservando a autenticidade do que chega à mesa.
          </p>
        </Reveal>

        {/* Row 1: Asymmetric 7 / 5 editorial pair */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <Reveal className="lg:col-span-5">
            <HighlightCard
              item={magret}
              tone="petrol"
              onSelectMenuCategory={onSelectMenuCategory}
            />
          </Reveal>

          <Reveal delay={0.07} className="lg:col-span-7 lg:pt-16">
            <HighlightCard
              item={entrecot}
              tone="warm"
              onSelectMenuCategory={onSelectMenuCategory}
            />
          </Reveal>
        </div>

        {/* Row 2: Asymmetric 4 / 4 / 4 staggered trio */}
        <div className="mt-14 lg:mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <Reveal className="lg:col-span-4 lg:pt-10">
            <HighlightCard
              item={burrata}
              tone="stone"
              onSelectMenuCategory={onSelectMenuCategory}
            />
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-4">
            <HighlightCard
              item={bruschetta}
              tone="graphite"
              onSelectMenuCategory={onSelectMenuCategory}
            />
          </Reveal>

          <Reveal delay={0.12} className="md:col-span-2 lg:col-span-4 lg:pt-20">
            <HighlightCard
              item={risotto}
              tone="warm"
              onSelectMenuCategory={onSelectMenuCategory}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
