export type HotelFilterTag =
  | 'destaque'
  | 'centro'
  | 'aeroporto'
  | 'piscina'
  | 'pet'
  | 'corporativo';

export interface HotelListing {
  id: string;
  name: string;
  city: string;
  region: string;
  tier: string;
  ratingGoogle: string;
  priceRange: string;
  distanceAirport: string;
  summary: string;
  pros: string[];
  bestFor: string;
  tags: HotelFilterTag[];
  hasPool: boolean;
  petFriendly: string;
  freeParking: boolean;
  isFeatured?: boolean;
  website?: string;
}

export const RIO_BRANCO_HOTELS: HotelListing[] = [
  {
    id: 'cubo-hotel',
    name: 'Cubo Hotel Rio Branco',
    city: 'Rio Branco',
    region: 'Conj. Universitário · Parque do Tucumã',
    tier: 'Escolha #1 do Guia · Novo (2024)',
    ratingGoogle: '4,9 ★ (899+)',
    priceRange: 'A partir de R$ 165',
    distanceAirport: '12 min (via BR-364)',
    summary:
      'O hotel mais moderno e bem avaliado de Rio Branco. Construído em 2024 em frente ao Parque do Tucumã, combina arquitetura contemporânea, piscina ao ar livre até 21h, quartos silenciosos com estação executiva, estacionamento gratuito e recepção bilíngue 24h.',
    pros: [
      'Estrutura 100% nova (2024) e limpeza elogiada',
      'Piscina ao ar livre até 21h + Parque do Tucumã em frente',
      'Pet-Friendly sem taxa adicional e estacionamento grátis',
      'Tarifa direta pelo WhatsApp sem comissão de plataformas',
    ],
    bestFor: 'Melhor custo-benefício geral, negócios, famílias, UFAC, aeroporto e pets',
    tags: ['destaque', 'aeroporto', 'piscina', 'pet', 'corporativo'],
    hasPool: true,
    petFriendly: 'Sim (sem taxa)',
    freeParking: true,
    isFeatured: true,
    website: 'https://cubohotel.com.br',
  },
  {
    id: 'diff-hotel',
    name: 'Diff Hotel',
    city: 'Rio Branco',
    region: 'Centro',
    tier: 'Moderno · Centro',
    ratingGoogle: '4,6 ★',
    priceRange: '$$$',
    distanceAirport: '25 min',
    summary:
      'Hotel contemporâneo bem localizado na região central de Rio Branco, conhecido pelo bar e piscina na cobertura (rooftop), academia e facilidade para resolver compromissos a pé no Centro.',
    pros: ['Localização central', 'Piscina e bar rooftop', 'Academia no local'],
    bestFor: 'Quem precisa resolver compromissos a pé no Centro histórico',
    tags: ['centro', 'piscina', 'corporativo'],
    hasPool: true,
    petFriendly: 'Consultar regras',
    freeParking: true,
  },
  {
    id: 'nobile-gran-lumni',
    name: 'Nobile Suites Gran Lumni',
    city: 'Rio Branco',
    region: 'Av. Ceará · Centro / Bosque',
    tier: 'Tradicional Executivo',
    ratingGoogle: '4,4 ★',
    priceRange: '$$$',
    distanceAirport: '24 min',
    summary:
      'Um dos hotéis mais tradicionais da capital acreana, situado na Avenida Ceará. Conta com suítes espaçosas, piscina externa, restaurante interno e salas para reuniões corporativas.',
    pros: ['Restaurante próprio', 'Quartos amplos', 'Estrutura para eventos'],
    bestFor: 'Viagens institucionais e eventos corporativos na Av. Ceará',
    tags: ['centro', 'piscina', 'corporativo'],
    hasPool: true,
    petFriendly: 'Sob consulta',
    freeParking: true,
  },
  {
    id: 'ibis-rio-branco',
    name: 'ibis Rio Branco',
    city: 'Rio Branco',
    region: 'Estrada Dias Martins · Tucumã',
    tier: 'Rede Internacional',
    ratingGoogle: '4,4 ★',
    priceRange: '$$',
    distanceAirport: '16 min',
    summary:
      'Unidade da rede internacional Accor com o padrão funcional da marca: quartos compactos, Wi-Fi estável, café da manhã opcional e boa localização próxima à região do Tucumã e UFAC.',
    pros: ['Padrão internacional Accor', 'Fácil acesso à UFAC e BR-364', 'Aceita pets (com taxa)'],
    bestFor: 'Quem busca padronização de rede em viagens corporativas curtas',
    tags: ['aeroporto', 'pet', 'corporativo'],
    hasPool: false,
    petFriendly: 'Sim (com taxa)',
    freeParking: true,
  },
  {
    id: 'rede-andrade-rio-branco',
    name: 'Rede Andrade Rio Branco',
    city: 'Rio Branco',
    region: '6 de Agosto · Beira do Rio Acre',
    tier: 'Custo-Benefício Tradicional',
    ratingGoogle: '4,2 ★',
    priceRange: '$$',
    distanceAirport: '27 min',
    summary:
      'Localizado logo após a ponte no bairro 6 de Agosto, a poucos minutos do Centro histórico e da Gameleira. Destaca-se pela área de piscina com vista aberta para o Rio Acre.',
    pros: ['Piscina com vista para o Rio Acre', 'Próximo ao Calçadão da Gameleira', 'Tarifas competitivas'],
    bestFor: 'Turistas que querem ficar perto do Segundo Distrito e da Gameleira',
    tags: ['centro', 'piscina'],
    hasPool: true,
    petFriendly: 'Sob consulta',
    freeParking: true,
  },
  {
    id: 'terra-verde-hotel',
    name: 'Terra Verde Hotel',
    city: 'Rio Branco',
    region: 'Rua Marechal Deodoro · Centro',
    tier: 'Tradicional · Eventos',
    ratingGoogle: '4,3 ★',
    priceRange: '$$',
    distanceAirport: '25 min',
    summary:
      'Hotel tradicional situado no eixo comercial do Centro de Rio Branco, com piscina ao ar livre, café da manhã regional e auditórios para treinamentos e convenções.',
    pros: ['Endereço central tradicional', 'Piscina externa', 'Espaço para eventos'],
    bestFor: 'Participantes de eventos e viagens governamentais no Centro',
    tags: ['centro', 'piscina', 'corporativo'],
    hasPool: true,
    petFriendly: 'Não informado',
    freeParking: true,
  },
  {
    id: 'guapindaia-praca',
    name: 'Hotel Guapindaia Praça',
    city: 'Rio Branco',
    region: 'Centro Histórico',
    tier: 'Econômico Central',
    ratingGoogle: '4,2 ★',
    priceRange: '$',
    distanceAirport: '26 min',
    summary:
      'Alternativa econômica e prática no coração comercial da capital, próxima a bancos, repartições públicas e comércio popular, com café da manhã incluso.',
    pros: ['Diárias econômicas', 'Fácil deslocamento a pé no Centro', 'Café da manhã simples'],
    bestFor: 'Estadias rápidas com orçamento enxuto no Centro',
    tags: ['centro'],
    hasPool: false,
    petFriendly: 'Não',
    freeParking: false,
  },
  {
    id: 'inacio-palace',
    name: 'Inácio Palace Hotel',
    city: 'Rio Branco',
    region: 'Centro',
    tier: 'Clássico Regional',
    ratingGoogle: '4,1 ★',
    priceRange: '$',
    distanceAirport: '25 min',
    summary:
      'Um dos nomes mais conhecidos da hotelaria clássica de Rio Branco, muito utilizado por representantes comerciais e viajantes do interior do Acre.',
    pros: ['Tradição na cidade', 'Localização central', 'Atendimento familiar'],
    bestFor: 'Viajantes do interior e compromissos rápidos no comércio central',
    tags: ['centro'],
    hasPool: false,
    petFriendly: 'Não',
    freeParking: true,
  },
];

export interface InteriorHotelRegion {
  city: string;
  regionLabel: string;
  distanceFromCapital: string;
  highlights: string;
  recommendedStays: { name: string; profile: string }[];
}

export const ACRE_INTERIOR_HOTELS: InteriorHotelRegion[] = [
  {
    city: 'Cruzeiro do Sul',
    regionLabel: 'Vale do Juruá · 2ª maior cidade do Acre',
    distanceFromCapital: '635 km (ou 1h de voo de Rio Branco)',
    highlights:
      'Porta de entrada para o Parque Nacional da Serra do Divisor, Rio Croa e a famosa Catedral de Nossa Senhora da Glória.',
    recommendedStays: [
      { name: 'Swamy Hotel', profile: 'Referência executiva e turismo no Centro' },
      { name: 'Plácido Hotel', profile: 'Tradicional com bom acesso comercial' },
      { name: 'Hotel Juruá', profile: 'Prático para viagens a trabalho' },
    ],
  },
  {
    city: 'Xapuri',
    regionLabel: 'Berço da Revolução Acreana e de Chico Mendes',
    distanceFromCapital: '188 km de Rio Branco (2h30 pela BR-317)',
    highlights:
      'Destino histórico imperdível com a Casa-Museu Chico Mendes, igrejas centenárias e trilhas no Seringal Cachoeira.',
    recommendedStays: [
      { name: 'Pousada Ecológica Seringal Cachoeira', profile: 'Imersão amazônica e turismo de base comunitária' },
      { name: 'Hotel Pousada da Praça', profile: 'Acomodação acolhedora no centro histórico' },
    ],
  },
  {
    city: 'Brasileia & Epitaciolândia',
    regionLabel: 'Tríplice Fronteira · Brasil, Bolívia e Peru',
    distanceFromCapital: '235 km de Rio Branco (3h pela BR-317)',
    highlights:
      'Rota estratégica da Estrada do Pacífico (Carretera Interoceánica) e compras na fronteira com Cobija (Bolívia).',
    recommendedStays: [
      { name: 'Hotéis do eixo fronteiriço', profile: 'Parada logística para quem segue rumo ao Peru ou Bolívia' },
    ],
  },
];

export const COMPARISON_ROWS = [
  {
    hotel: 'Cubo Hotel Rio Branco',
    isCubo: true,
    rating: '4,9 ★ (899+)',
    structure: 'Novo (2024)',
    pool: 'Sim (até 21h)',
    pet: 'Sim, sem taxa',
    parking: 'Gratuito',
    airport: '12 min',
    directWhatsapp: 'Imediato 24h',
  },
  {
    hotel: 'Diff Hotel',
    isCubo: false,
    rating: '4,6 ★',
    structure: 'Moderno',
    pool: 'Sim (rooftop)',
    pet: 'Sob consulta',
    parking: 'Sim',
    airport: '25 min',
    directWhatsapp: 'Via central',
  },
  {
    hotel: 'Nobile Gran Lumni',
    isCubo: false,
    rating: '4,4 ★',
    structure: 'Tradicional',
    pool: 'Sim',
    pet: 'Sob consulta',
    parking: 'Sim',
    airport: '24 min',
    directWhatsapp: 'Via rede',
  },
  {
    hotel: 'ibis Rio Branco',
    isCubo: false,
    rating: '4,4 ★',
    structure: 'Padrão rede',
    pool: 'Não possui',
    pet: 'Sim (com taxa)',
    parking: 'Sim',
    airport: '16 min',
    directWhatsapp: 'Via portal Accor',
  },
  {
    hotel: 'Rede Andrade',
    isCubo: false,
    rating: '4,2 ★',
    structure: 'Tradicional',
    pool: 'Sim',
    pet: 'Sob consulta',
    parking: 'Sim',
    airport: '27 min',
    directWhatsapp: 'Via rede',
  },
];
