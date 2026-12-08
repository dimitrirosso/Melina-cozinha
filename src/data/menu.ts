export type MenuCategoryId =
  | 'files'
  | 'carnes'
  | 'entrecot'
  | 'peixes'
  | 'sobremesas'
  | 'cervejas';

export interface MenuItem {
  id: string;
  name: string;
  description: string | null;
  price: number | null;
  priceNote?: string;
  descriptionPending?: boolean;
}

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  editorialNumber: string;
  subtitle?: string;
  layout: 'dishes' | 'compact' | 'consult';
  consultMessage?: string;
  footnote?: string;
  items: MenuItem[];
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'files',
    label: 'Filés',
    editorialNumber: '01',
    subtitle: 'Cortes de filé mignon preparados com molhos clássicos e acompanhamentos da casa.',
    layout: 'dishes',
    items: [
      {
        id: 'file-molho-vinho',
        name: 'Filé ao Molho de Vinho',
        description: null,
        price: 75,
        descriptionPending: true,
      },
      {
        id: 'file-molho-mostarda',
        name: 'Filé ao Molho Mostarda',
        description: null,
        price: 70,
        descriptionPending: true,
      },
      {
        id: 'file-com-salada',
        name: 'Filé com Salada',
        description:
          'Dois medalhões de filé, mix de verdes, cenoura ralada, tomate cereja, queijo e sunomono.',
        price: 65,
      },
      {
        id: 'file-com-massa',
        name: 'Filé com Massa',
        description:
          'Dois medalhões de filé com massa fresca ao molho. Escolha seu molho: pesto (manjericão, nozes, queijo parmesão e azeite de oliva), tomate, queijo ou molho do Chef.',
        price: 85,
      },
      {
        id: 'file-agridoce',
        name: 'Filé Agridoce',
        description: 'Dois medalhões de filé guarnecidos de molho de gorgonzola com figo.',
        price: 85,
      },
      {
        id: 'file-au-poivre',
        name: 'Filé au Poivre',
        description:
          'Medalhão de filé ao clássico molho francês de creme de leite fresco com pimenta preta em grãos, acompanhado de risoto de queijo parmesão.',
        price: 80,
      },
      {
        id: 'file-limana',
        name: 'Filé Limana',
        description:
          'Medalhões de filé selados, finalizados com molho de mostarda Dijon, acompanhados de batata laminada assada.',
        price: 75,
      },
      {
        id: 'file-parmegiana',
        name: 'Filé à Parmegiana',
        description:
          'Filé mignon bovino empanado e frito, coberto por queijo e molho de tomate artesanal, acompanhado de arroz branco e mix de folhas.',
        price: 70,
      },
    ],
  },
  {
    id: 'carnes',
    label: 'Carnes',
    editorialNumber: '02',
    subtitle: 'Pato, cordeiro e suíno em cocções cuidadosas e contrastes equilibrados.',
    layout: 'dishes',
    items: [
      {
        id: 'magret-com-risoto',
        name: 'Magret com Risoto',
        description: 'Peito de pato grelhado, guarnecido com risoto de laranja e damasco.',
        price: 85,
      },
      {
        id: 'magret-laranja-mel',
        name: 'Magret Laranja e Mel',
        description:
          'Magret de pato acompanhado de mousseline de batata baroa, finalizado com molho de laranja e mel.',
        price: 80,
      },
      {
        id: 'carre-de-cordeiro',
        name: 'Carré de Cordeiro',
        description:
          'Carré de cordeiro acompanhado de massa papardelle ao pesto ou risoto de queijo parmesão.',
        price: 90,
      },
      {
        id: 'carre-com-cuscuz',
        name: 'Carré com Cuscuz',
        description: 'Cuscuz marroquino, molho de menta e carré de cordeiro.',
        price: 93,
      },
      {
        id: 'costelinha-de-porco',
        name: 'Costelinha de Porco',
        description:
          'Costela de porco temperada com especiarias da casa e molho barbecue da casa, assada em baixa temperatura, acompanhada de farofa e batatas rústicas ou arroz branco.',
        price: 65,
      },
    ],
  },
  {
    id: 'entrecot',
    label: 'Entrecot',
    editorialNumber: '03',
    subtitle: 'Entrecot bovino grelhado em duas harmonizações clássicas da casa.',
    layout: 'dishes',
    items: [
      {
        id: 'entrecot-amabile',
        name: 'Entrecot Amábile',
        description:
          'Entrecot bovino grelhado, guarnecido de purê de batata, cenoura confit, cogumelos e mini cebola salteada.',
        price: 72,
      },
      {
        id: 'entrecot-fiorindo',
        name: 'Entrecot Fiorindo',
        description:
          'Entrecot bovino grelhado, guarnecido de risoto de alho-poró e queijo provolone.',
        price: 77,
      },
    ],
  },
  {
    id: 'peixes',
    label: 'Peixes',
    editorialNumber: '04',
    subtitle: 'Salmão, bacalhau, tilápia e pirarucu com molhos delicados e guarnições frescas.',
    layout: 'dishes',
    items: [
      {
        id: 'salmao-melina',
        name: 'Salmão Melina',
        description:
          'Salmão na manteiga de ervas, pistache, nozes, arroz negro e mousseline de batata baroa.',
        price: 79,
      },
      {
        id: 'salmao-maracuja',
        name: 'Salmão ao Maracujá',
        description: 'Salmão grelhado ao molho de maracujá, legumes e purê de batatas.',
        price: 85,
      },
      {
        id: 'bacalhau-portofino',
        name: 'Bacalhau Portofino',
        description:
          'Bacalhau assado, finalizado com o clássico molho de natas, acompanhado de batatas com páprica e mousseline de batata baroa.',
        price: 105,
      },
      {
        id: 'tilapia-baiana',
        name: 'Tilápia Baiana',
        description:
          'Filé de tilápia grelhado ao molho de azeite de dendê, leite de coco, tomate, pimentão e pimenta fresca, acompanhado de batata ao murro.',
        price: 70,
      },
      {
        id: 'tilapia-belle-meuniere',
        name: 'Tilápia à Belle Meunière',
        description:
          'Filé de tilápia grelhado, finalizado com molho à base de manteiga, alcaparras, cogumelo, camarões e temperos picados, acompanhado de purê de batata.',
        price: 75,
      },
      {
        id: 'pirarucu',
        name: 'Pirarucu',
        description:
          'Risoto de arroz negro, camarões e pirarucu grelhados, finalizado com leite de coco.',
        price: null,
        priceNote: 'A confirmar',
      },
    ],
  },
  {
    id: 'sobremesas',
    label: 'Sobremesas',
    editorialNumber: '05',
    layout: 'consult',
    consultMessage:
      'Consulte opções disponíveis no dia com nossa equipe no salão ou pelo WhatsApp.',
    items: [],
  },
  {
    id: 'cervejas',
    label: 'Cervejas',
    editorialNumber: '06',
    subtitle: 'Seleção em garrafa e rótulos artesanais.',
    layout: 'compact',
    footnote: 'Valores disponíveis no cardápio presencial ou mediante consulta. Carta de vinhos selecionada disponível no salão.',
    items: [
      { id: 'heineken-ln', name: 'Heineken Long Neck', description: null, price: null },
      { id: 'heineken-zero', name: 'Heineken 0.0', description: null, price: null },
      { id: 'stella-ln', name: 'Stella Artois Long Neck', description: null, price: null },
      { id: 'stella-sg', name: 'Stella sem Glúten', description: null, price: null },
      { id: 'stella-600', name: 'Stella Artois 600 ml', description: null, price: null },
      { id: 'heineken-600', name: 'Heineken 600 ml', description: null, price: null },
      {
        id: 'heilige',
        name: 'Heilige Santa Cruz do Sul',
        description: 'Consulte sabores',
        price: null,
      },
      {
        id: 'leopoldina',
        name: 'Leopoldina',
        description: 'Consulte opções',
        price: null,
      },
    ],
  },
];
