export interface MediaAsset {
  src: string | null;
  alt: string;
  caption: string;
  isPlaceholder: boolean;
  slotCode: string;
}

export interface HighlightItem {
  id: string;
  index: string;
  title: string;
  categoryLabel: string;
  note: string;
  menuCategoryId?: 'files' | 'carnes' | 'entrecot' | 'peixes';
  photo: MediaAsset;
  aspectClass: string;
}

export interface ReviewTheme {
  index: string;
  title: string;
  summary: string;
}

export const RESTAURANT_INFO = {
  name: 'Melina Cozinha e Vinho',
  shortName: 'Melina',
  cuisineTagline: 'Cozinha Italiana e Francesa',
  city: 'Santa Cruz do Sul — RS',
  streetAddress: 'Rua Borges de Medeiros, 534',
  neighborhood: 'Centro',
  postalCode: '96810-130',
  fullAddress: 'Rua Borges de Medeiros, 534 — Centro, Santa Cruz do Sul — RS, CEP 96810-130',
  mapsQuery: 'Rua Borges de Medeiros, 534, Centro, Santa Cruz do Sul, RS, 96810-130',
  phoneDisplay: '(51) 99969-8110',
  whatsappNumber: '5551999698110',
  instagramHandle: '@melinacozinhaevinho',
  instagramUrl: 'https://www.instagram.com/melinacozinhaevinho/',
  googleRating: '4,7',
  googleReviewCount: 157,
  googleReviewsQuery: 'Melina Cozinha e Vinho Santa Cruz do Sul RS',
  hoursStatus: 'Horários de funcionamento em atualização. Consulte a disponibilidade do dia pelo WhatsApp.',
  openingHours: [
    { label: 'Terça a Sábado', value: 'A confirmar' },
    { label: 'Domingo', value: 'A confirmar' },
    { label: 'Segunda-feira', value: 'A confirmar' },
  ],
} as const;

/**
 * Manifesto central de fotografias.
 * Para substituir pelas fotografias oficiais do restaurante,
 * basta atualizar o campo `src` e alterar `isPlaceholder` para `false`.
 */
export const MEDIA_SLOTS = {
  hero: {
    src: '/src/assets/images/hero_table_atmosphere_1796764805776.jpg',
    alt: 'Mesa posta à meia-luz com taças de vinho tinto, vela acesa e toalha de linho em restaurante europeu contemporâneo',
    caption: 'Imagem de referência atmosférica · Espaço preparado para fotografia oficial do salão',
    isPlaceholder: true,
    slotCode: 'FOT. 01',
  },
  essence: {
    src: '/src/assets/images/essence_wine_pour_1796764808071.jpg',
    alt: 'Serviço de vinho tinto em taça de cristal sobre mesa de madeira sob luz natural de janela',
    caption: 'Fig. 01 — Serviço de vinho e luz natural · Imagem ilustrativa provisória',
    isPlaceholder: true,
    slotCode: 'FOT. 02',
  },
  menuSide: {
    src: '/src/assets/images/ambience_tableware_detail_1796764809964.jpg',
    alt: 'Detalhe de pratos de cerâmica artesanal, guardanapo de linho, talheres em bronze fosco e ramo de alecrim sobre madeira',
    caption: 'Fig. 02 — Mesa posta e cerâmica · Imagem ilustrativa provisória',
    isPlaceholder: true,
    slotCode: 'FOT. 03',
  },
  ambienceMain: {
    src: '/src/assets/images/ambience_interior_detail_1796764810101.jpg',
    alt: 'Salão íntimo de restaurante contemporâneo com cadeiras de madeira, toalhas de linho marfim e detalhe em azul petróleo',
    caption: 'Fig. 03 — Atmosfera do salão · Imagem ilustrativa provisória',
    isPlaceholder: true,
    slotCode: 'FOT. 04',
  },
  ambienceFacade: {
    src: null,
    alt: 'Espaço reservado para fotografia oficial da fachada do Melina Cozinha e Vinho',
    caption: 'Fig. 04 — Fachada na Rua Borges de Medeiros, 534 · Fotografia oficial em breve',
    isPlaceholder: true,
    slotCode: 'FOT. 05',
  },
  ambienceCellar: {
    src: null,
    alt: 'Espaço reservado para fotografia oficial da adega e seleção de vinhos do Melina',
    caption: 'Fig. 05 — Seleção de vinhos e detalhes do salão · Fotografia oficial em breve',
    isPlaceholder: true,
    slotCode: 'FOT. 06',
  },
} satisfies Record<string, MediaAsset>;

export const ESSENCE_PILLARS = [
  {
    index: '01',
    title: 'Gastronomia italiana e francesa',
    description:
      'Referências clássicas de duas tradições europeias conduzidas com delicadeza e equilíbrio.',
  },
  {
    index: '02',
    title: 'Pratos cuidadosamente elaborados',
    description:
      'Cozinha atenta ao tempo de preparo, ao ponto exato e ao respeito aos ingredientes.',
  },
  {
    index: '03',
    title: 'Seleção de vinhos',
    description:
      'Carta pensada para acompanhar conversas longas e harmonizar com diferentes momentos da mesa.',
  },
  {
    index: '04',
    title: 'Ambiente charmoso e acolhedor',
    description:
      'Um salão intimista no centro de Santa Cruz do Sul, feito para receber com tranquilidade.',
  },
] as const;

/**
 * Destaques gastronômicos institucionais.
 * Sem ingredientes ou preços inventados; espaços prontos para receber as fotos oficiais.
 */
export const GASTRONOMY_HIGHLIGHTS: HighlightItem[] = [
  {
    id: 'magret-de-pato',
    index: '01',
    title: 'Magret de Pato',
    categoryLabel: 'Carnes · Inspiração francesa',
    note: 'Um dos preparos emblemáticos da casa, presente no cardápio em duas versões clássicas.',
    menuCategoryId: 'carnes',
    photo: {
      src: null,
      alt: 'Espaço reservado para fotografia oficial do Magret de Pato',
      caption: 'Fotografia oficial em preparação',
      isPlaceholder: true,
      slotCode: 'PRATO 01',
    },
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'entrecot',
    index: '02',
    title: 'Entrecot',
    categoryLabel: 'Cortes grelhados',
    note: 'Servido em combinações autorais que valorizam o corte e acompanhamentos clássicos.',
    menuCategoryId: 'entrecot',
    photo: {
      src: null,
      alt: 'Espaço reservado para fotografia oficial do Entrecot',
      caption: 'Fotografia oficial em preparação',
      isPlaceholder: true,
      slotCode: 'PRATO 02',
    },
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'burrata',
    index: '03',
    title: 'Burrata',
    categoryLabel: 'Sugestão de entrada · Consulte disponibilidade',
    note: 'Referência da tradição italiana, preparada para abrir a refeição com leveza. Descrição detalhada sujeita à confirmação no salão.',
    photo: {
      src: null,
      alt: 'Espaço reservado para fotografia oficial da Burrata',
      caption: 'Fotografia oficial em preparação',
      isPlaceholder: true,
      slotCode: 'PRATO 03',
    },
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'bruschetta-de-cogumelo',
    index: '04',
    title: 'Bruschetta de Cogumelo',
    categoryLabel: 'Sugestão de entrada · Consulte disponibilidade',
    note: 'Uma entrada acolhedora para compartilhar ao lado de uma taça de vinho. Disponibilidade e composição confirmadas junto à equipe.',
    photo: {
      src: null,
      alt: 'Espaço reservado para fotografia oficial da Bruschetta de Cogumelo',
      caption: 'Fotografia oficial em preparação',
      isPlaceholder: true,
      slotCode: 'PRATO 04',
    },
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'risotto',
    index: '05',
    title: 'Risotto',
    categoryLabel: 'Inspiração italiana',
    note: 'Presença marcante nas harmonizações da cozinha, acompanhando carnes, aves e peixes do cardápio.',
    menuCategoryId: 'files',
    photo: {
      src: null,
      alt: 'Espaço reservado para fotografia oficial do Risotto',
      caption: 'Fotografia oficial em preparação',
      isPlaceholder: true,
      slotCode: 'PRATO 05',
    },
    aspectClass: 'aspect-[4/3]',
  },
];

export const REVIEW_THEMES: ReviewTheme[] = [
  {
    index: '01',
    title: 'Qualidade da gastronomia',
    summary: 'Reconhecimento recorrente pelo sabor, apresentação e cuidado no preparo dos pratos.',
  },
  {
    index: '02',
    title: 'Atendimento atencioso',
    summary: 'Hospitalidade próxima, cordial e presente no ritmo certo de cada mesa.',
  },
  {
    index: '03',
    title: 'Ambiente acolhedor',
    summary: 'Atmosfera intimista e elegante, apreciada para jantares a dois e encontros especiais.',
  },
  {
    index: '04',
    title: 'Seleção de vinhos',
    summary: 'Curadoria elogiada para acompanhar os pratos da cozinha italiana e francesa.',
  },
  {
    index: '05',
    title: 'Experiência gastronômica',
    summary: 'Harmonia entre cozinha, serviço e espaço que convida a aproveitar sem pressa.',
  },
];

export const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Gastronomia', href: '#gastronomia' },
  { label: 'Cardápio', href: '#cardapio' },
  { label: 'Experiência', href: '#experiencia' },
  { label: 'Contato', href: '#contato' },
] as const;
