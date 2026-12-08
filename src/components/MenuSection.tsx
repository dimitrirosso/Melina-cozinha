import { ArrowUpRight, BookOpen } from 'lucide-react';
import {
  MENU_CATEGORIES,
  type MenuCategory,
  type MenuCategoryId,
} from '../data/menu';
import { MEDIA_SLOTS } from '../data/restaurant';
import {
  buildWhatsAppUrl,
  formatMenuPrice,
  getVisibleMenuCategories,
} from '../utils/links';
import { EditorialMediaFrame } from './EditorialMediaFrame';
import { Reveal } from './Reveal';

interface MenuSectionProps {
  activeCategory: MenuCategoryId;
  showAll: boolean;
  onSelectCategory: (categoryId: MenuCategoryId) => void;
  onToggleShowAll: () => void;
}

function CategoryBlock({
  category,
  compactHeading = false,
}: {
  category: MenuCategory;
  compactHeading?: boolean;
}) {
  const dessertsUrl = buildWhatsAppUrl('desserts');

  return (
    <div
      id={`menu-cat-${category.id}`}
      data-testid={`menu-category-${category.id}`}
      className="flex flex-col"
    >
      <div className="pb-4 border-b border-[#252B2B]/25 flex items-baseline justify-between gap-4">
        <div>
          <span className="font-serif italic text-sm text-[#A77B55] tabular-nums mr-2.5">
            {category.editorialNumber}.
          </span>
          <h3
            className={`inline font-serif font-normal text-[#252B2B] ${
              compactHeading
                ? 'text-2xl sm:text-[1.9rem]'
                : 'text-3xl sm:text-[2.35rem]'
            }`}
          >
            {category.label}
          </h3>
          {category.subtitle ? (
            <p className="mt-2 text-sm text-[#555D5C] max-w-[54ch]">
              {category.subtitle}
            </p>
          ) : null}
        </div>
        {category.items.length > 0 ? (
          <span className="text-xs text-[#555D5C] tabular-nums whitespace-nowrap shrink-0">
            {category.items.length} {category.items.length === 1 ? 'opção' : 'opções'}
          </span>
        ) : null}
      </div>

      {category.layout === 'dishes' ? (
        <ul className="divide-y divide-[#252B2B]/12">
          {category.items.map((item) => {
            const isPendingPrice = item.price === null;
            return (
              <li
                key={item.id}
                className="py-5 sm:py-6 transition-colors duration-200 hover:bg-[#EBE5D8]/45 -mx-3 px-3"
              >
                <div className="flex items-baseline justify-between gap-6">
                  <h4 className="font-serif text-[1.25rem] sm:text-[1.42rem] font-medium text-[#252B2B] leading-snug">
                    {item.name}
                  </h4>
                  <span
                    className={`shrink-0 whitespace-nowrap tabular-nums ${
                      isPendingPrice
                        ? 'font-serif italic text-[14px] text-[#8C6443]'
                        : 'font-sans text-[15px] font-medium text-[#252B2B]'
                    }`}
                  >
                    {formatMenuPrice(item.price, item.priceNote)}
                  </span>
                </div>

                {item.description ? (
                  <p className="mt-1.5 max-w-[60ch] text-[13.5px] sm:text-[14px] leading-[1.65] text-[#555D5C]">
                    {item.description}
                  </p>
                ) : item.descriptionPending ? (
                  <p className="mt-1.5 font-serif italic text-[14px] text-[#767E7C]">
                    Descrição pendente de confirmação.
                  </p>
                ) : null}
              </li>
            );
          })}
        </ul>
      ) : null}

      {category.layout === 'consult' ? (
        <div className="py-10 sm:py-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div>
            <p className="font-serif text-2xl italic text-[#252B2B]">
              Consulte opções.
            </p>
            {category.consultMessage ? (
              <p className="mt-2 max-w-[48ch] text-sm leading-relaxed text-[#555D5C]">
                {category.consultMessage}
              </p>
            ) : null}
          </div>
          <a
            href={dessertsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 border border-[#252B2B]/25 px-5 py-2.5 text-xs font-medium tracking-[0.02em] text-[#252B2B] whitespace-nowrap shrink-0 transition-colors hover:border-[#176F78] hover:text-[#176F78]"
          >
            <span>Consultar pelo WhatsApp</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      ) : null}

      {category.layout === 'compact' ? (
        <div className="pt-2">
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10">
            {category.items.map((item) => (
              <li
                key={item.id}
                className="flex items-baseline justify-between gap-4 border-b border-[#252B2B]/12 py-3.5"
              >
                <span className="font-serif text-[1.15rem] text-[#252B2B]">
                  {item.name}
                </span>
                {item.description ? (
                  <span className="text-xs italic font-serif text-[#555D5C] whitespace-nowrap shrink-0">
                    {item.description}
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
          {category.footnote ? (
            <p className="mt-4 text-xs leading-relaxed text-[#555D5C]">
              {category.footnote}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export function MenuSection({
  activeCategory,
  showAll,
  onSelectCategory,
  onToggleShowAll,
}: MenuSectionProps) {
  const visibleCategories = getVisibleMenuCategories(activeCategory, showAll);
  const reservationUrl = buildWhatsAppUrl('reservation');
  const menuInfoUrl = buildWhatsAppUrl('menu');

  return (
    <section
      id="cardapio"
      aria-labelledby="menu-heading"
      className="bg-[#F3EFE6] py-22 sm:py-28 lg:py-36 border-b border-[#252B2B]/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Editorial Menu Header */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.08em] text-[#A77B55] font-medium mb-4">
              Cardápio
            </p>
            <h2
              id="menu-heading"
              className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-normal leading-[1.08] text-[#252B2B]"
            >
              Nossa mesa, por categoria.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onToggleShowAll}
              aria-pressed={showAll}
              className={`inline-flex min-h-[42px] items-center justify-center gap-2 border px-5 py-2.5 text-xs font-medium tracking-[0.02em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                showAll
                  ? 'border-[#252B2B] bg-[#252B2B] text-[#F3EFE6] hover:bg-[#1B2020]'
                  : 'border-[#252B2B]/25 bg-transparent text-[#252B2B] hover:border-[#176F78] hover:text-[#176F78]'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
              <span>{showAll ? 'Visualizar por categoria' : 'Ver cardápio completo'}</span>
            </button>
          </div>
        </Reveal>

        {/* Category Navigation Tabs */}
        <div className="mt-10 border-b border-[#252B2B]/15">
          <div
            role="tablist"
            aria-label="Categorias do cardápio"
            className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar -mb-px"
          >
            {MENU_CATEGORIES.map((category) => {
              const isSelected = !showAll && activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectCategory(category.id)}
                  className={`relative min-h-[46px] px-3.5 sm:px-5 py-3 text-sm whitespace-nowrap shrink-0 transition-colors duration-200 border-b-2 ${
                    isSelected
                      ? 'border-[#176F78] text-[#176F78] font-medium'
                      : 'border-transparent text-[#555D5C] hover:text-[#252B2B]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu Content Body */}
        <div className="mt-12 lg:mt-16" role="tabpanel">
          {showAll ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-16 lg:gap-x-16 lg:gap-y-20 items-start">
              {visibleCategories.map((category) => (
                <CategoryBlock
                  key={category.id}
                  category={category}
                  compactHeading
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-8">
                {visibleCategories.map((category) => (
                  <CategoryBlock key={category.id} category={category} />
                ))}

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#252B2B]/10 text-xs text-[#555D5C]">
                  <p>
                    Valores em reais (R$). Itens com descrição ou preço em aberto aguardam
                    confirmação oficial da casa.
                  </p>
                  <button
                    type="button"
                    onClick={onToggleShowAll}
                    className="font-medium text-[#176F78] hover:text-[#11575F] underline underline-offset-4 whitespace-nowrap shrink-0"
                  >
                    Ver cardápio completo
                  </button>
                </div>
              </div>

              {/* Quiet side editorial photograph */}
              <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
                <EditorialMediaFrame
                  asset={MEDIA_SLOTS.menuSide}
                  aspectClass="aspect-[3/4]"
                />
                <div className="pt-4 border-t border-[#252B2B]/12 space-y-2">
                  <p className="font-serif text-lg text-[#252B2B]">
                    Carta de vinhos &amp; harmonização
                  </p>
                  <p className="text-xs leading-relaxed text-[#555D5C]">
                    Nossa seleção de vinhos e sugestões de harmonização é apresentada no
                    salão e pode ser consultada previamente com a equipe.
                  </p>
                </div>
              </aside>
            </div>
          )}
        </div>

        {/* Post-Menu Reservation Callout */}
        <Reveal className="mt-16 sm:mt-20 pt-10 sm:pt-12 border-t border-[#252B2B]/18">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 bg-[#EAE4D7] border border-[#252B2B]/12 px-7 py-9 sm:px-12 sm:py-11">
            <div className="max-w-xl">
              <p className="font-serif text-[1.7rem] sm:text-[2.1rem] font-normal leading-snug text-[#252B2B]">
                Ficou com vontade? Fale conosco e faça sua reserva.
              </p>
              <p className="mt-2 text-sm text-[#555D5C]">
                Atendimento direto pelo WhatsApp para consultar disponibilidade de mesas e
                tirar dúvidas sobre o cardápio.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <a
                href={reservationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#176F78] px-7 py-3 text-sm font-medium tracking-[0.02em] text-[#F3EFE6] whitespace-nowrap transition-colors duration-200 hover:bg-[#11575F]"
              >
                <span>Faça sua reserva</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              </a>
              <a
                href={menuInfoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-[#252B2B]/25 px-6 py-3 text-sm font-medium text-[#252B2B] whitespace-nowrap transition-colors duration-200 hover:border-[#176F78] hover:text-[#176F78]"
              >
                <span>Dúvidas sobre o menu</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
