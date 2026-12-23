export interface TouristSpot {
  id: string;
  name: string;
  city: string;
  category: 'Natureza & Parques' | 'História & Cultura' | 'Gastronomia & Vida Local' | 'Bate-Volta no Acre';
  distanceFromCubo: string;
  highlight?: string;
  description: string;
  tip: string;
  image: string;
  imageAlt: string;
  photoCredit: string;
}

export const TOURIST_SPOTS: TouristSpot[] = [
  {
    id: 'parque-do-tucuma',
    name: 'Parque do Tucumã',
    city: 'Rio Branco',
    category: 'Natureza & Parques',
    distanceFromCubo: 'Em frente ao Cubo Hotel (1 min a pé)',
    highlight: 'Vizinho do Cubo Hotel',
    description:
      'Um dos espaços verdes mais agradáveis da zona universitária de Rio Branco, com pista de caminhada sombreada, áreas de convivência e o tradicional Quiosque do Parque.',
    tip: 'Hóspedes do Cubo Hotel atravessam a rua para caminhar pela manhã e têm 10% de desconto no café da manhã regional do Quiosque do Parque — WhatsApp/Tel: (68) 99241-3580.',
    image: '/images/cubo/quiosque-parque.jpg',
    imageAlt: 'Área verde e Quiosque do Parque no Parque do Tucumã em Rio Branco, em frente ao Cubo Hotel',
    photoCredit: 'Foto real · Cubo Hotel / Parque do Tucumã',
  },
  {
    id: 'passarela-joaquim-macedo',
    name: 'Passarela Joaquim Macedo & Rio Acre',
    city: 'Rio Branco',
    category: 'História & Cultura',
    distanceFromCubo: '15 min de carro',
    highlight: 'Cartão-postal ao pôr do sol',
    description:
      'Ponte estaiada exclusiva para pedestres e ciclistas que cruza o Rio Acre ligando o Centro histórico ao Segundo Distrito. À noite ganha iluminação especial e rende as melhores fotos da cidade.',
    tip: 'Vá por volta das 17h (horário local) para ver o pôr do sol sobre o Rio Acre e emendar com um jantar no Novo Mercado Velho.',
    image: '/images/turismo/passarela-joaquim-macedo.jpg',
    imageAlt: 'Foto real da Passarela Joaquim Macedo iluminada ao entardecer sobre o Rio Acre em Rio Branco',
    photoCredit: 'Foto: Marcos Vicentti / MTur Destinos',
  },
  {
    id: 'palacio-rio-branco',
    name: 'Palácio Rio Branco',
    city: 'Rio Branco',
    category: 'História & Cultura',
    distanceFromCubo: '14 min de carro',
    description:
      'Sede histórica do governo do Acre em estilo neoclássico, inaugurada em 1930. Abriga exposições permanentes sobre a Revolução Acreana, o ciclo da borracha e a formação do estado.',
    tip: 'Combine a visita com o Memorial dos Autonomistas e a Praça dos Povos da Floresta, que ficam ao lado.',
    image: '/images/turismo/palacio-rio-branco.jpg?v=2',
    imageAlt: 'Foto real ao entardecer do Palácio Rio Branco iluminado com fonte na praça no centro histórico do Acre',
    photoCredit: 'Foto real · Palácio Rio Branco, Acre',
  },
  {
    id: 'calcadao-gameleira',
    name: 'Calçadão da Gameleira',
    city: 'Rio Branco',
    category: 'História & Cultura',
    distanceFromCubo: '16 min de carro',
    highlight: 'Marco Zero de Rio Branco',
    description:
      'Marco zero de Rio Branco, onde o seringal Volta da Empreza nasceu em 1882 sob a famosa árvore gameleira centenária. Reúne casarões históricos coloridos, bares e vista do Rio Acre.',
    tip: 'Atravesse a Passarela Joaquim Macedo a pé saindo do Centro para chegar direto à Gameleira no final da tarde.',
    image: '/images/turismo/calcadao-gameleira.jpg',
    imageAlt: 'Foto real dos casarões históricos coloridos no Calçadão da Gameleira em Rio Branco, Acre',
    photoCredit: 'Foto: MTur Destinos',
  },
  {
    id: 'novo-mercado-velho',
    name: 'Novo Mercado Velho',
    city: 'Rio Branco',
    category: 'Gastronomia & Vida Local',
    distanceFromCubo: '15 min de carro',
    description:
      'Mercado histórico revitalizado às margens do Rio Acre. Reúne artesanato indígena e regional, ervas amazônicas, produtos da floresta e boxes de gastronomia típica.',
    tip: 'Experimente a baixaria acreana, o tacacá de fim de tarde e um suco natural de cupuaçu ou buriti.',
    image: '/images/turismo/novo-mercado-velho.jpg',
    imageAlt: 'Foto real da fachada iluminada do Novo Mercado Velho em Rio Branco, Acre',
    photoCredit: 'Foto: Agência de Notícias do Acre (CC BY 2.0)',
  },
  {
    id: 'parque-chico-mendes',
    name: 'Parque Ambiental Chico Mendes',
    city: 'Rio Branco',
    category: 'Natureza & Parques',
    distanceFromCubo: '18 min de carro',
    highlight: 'Floresta Amazônica urbana',
    description:
      'Mais de 50 hectares de floresta amazônica preservada dentro da capital, com trilhas ecológicas sombreadas, Casa do Seringueiro, memorial dedicado a Chico Mendes e fauna regional.',
    tip: 'Visite pela manhã (antes das 10h) com roupas leves e protetor solar para aproveitar o clima mais ameno nas trilhas.',
    image: '/images/turismo/parque-chico-mendes.jpg',
    imageAlt: 'Foto real da trilha ecológica e placa do Parque Ambiental Chico Mendes em Rio Branco, Acre',
    photoCredit: 'Foto: Marcos Vicentti / MTur Destinos',
  },
  {
    id: 'parque-da-maternidade',
    name: 'Parque da Maternidade',
    city: 'Rio Branco',
    category: 'Natureza & Parques',
    distanceFromCubo: '10 min de carro',
    description:
      'Extenso parque linear de cerca de 6 km que corta a cidade com ciclovias, quadras esportivas, quiosques, pórticos em arco e áreas arborizadas muito frequentadas no fim de tarde.',
    tip: 'Excelente opção para corrida leve no final do dia e para conhecer a Casa dos Povos da Floresta.',
    image: '/images/turismo/parque-maternidade.jpg',
    imageAlt: 'Foto real dos arcos e jardins floridos do Parque da Maternidade em Rio Branco, Acre',
    photoCredit: 'Foto: Assis Lima / MTur Destinos',
  },
  {
    id: 'lago-do-amor-ufac',
    name: 'Campus UFAC & Lago do Amor',
    city: 'Rio Branco',
    category: 'Natureza & Parques',
    distanceFromCubo: '4 min de carro',
    highlight: 'Ao lado do Cubo Hotel',
    description:
      'Sede da Universidade Federal do Acre (UFAC) e seu famoso Lago do Amor, muito procurados por estudantes, participantes de congressos, concursos públicos e moradores para passeios.',
    tip: 'Se você vem para congresso, concurso ou visita à UFAC, ficar no Cubo Hotel economiza trânsito diário.',
    image: '/images/turismo/ufac-rio-branco.jpg',
    imageAlt: 'Foto real do pórtico de entrada da Universidade Federal do Acre (UFAC) em Rio Branco',
    photoCredit: 'Foto: Filipe Mesquita de Oliveira (CC BY 2.5)',
  },
  {
    id: 'xapuri-chico-mendes',
    name: 'Xapuri & Casa de Chico Mendes',
    city: 'Xapuri (Bate-volta)',
    category: 'Bate-Volta no Acre',
    distanceFromCubo: '2h30 pela BR-317 (saída rápida)',
    description:
      'Cidade histórica a 188 km de Rio Branco que preserva a casa onde viveu o líder ambientalista Chico Mendes, além de casarões do ciclo da borracha e o Seringal Cachoeira.',
    tip: 'Saindo do Cubo Hotel pela manhã, você já está próximo à saída da BR-364/BR-317 sem precisar cruzar o trânsito do Centro.',
    image: '/images/turismo/xapuri-chico-mendes.jpg',
    imageAlt: 'Foto real da Casa-Museu de Chico Mendes em Xapuri, Acre',
    photoCredit: 'Foto: Agência de Notícias do Acre (CC BY 2.5)',
  },
  {
    id: 'serra-do-divisor',
    name: 'Parque Nacional da Serra do Divisor',
    city: 'Cruzeiro do Sul / Vale do Juruá',
    category: 'Bate-Volta no Acre',
    distanceFromCubo: '1h de voo saindo do Aeroporto RBR',
    description:
      'Uma das áreas de maior biodiversidade da Amazônia, famosa pelas serras, Rio Moa, cachoeiras cristalinas e comunidades ribeirinhas no extremo oeste do Brasil.',
    tip: 'Use Rio Branco (e o Cubo Hotel, a 12 min do aeroporto) como base antes e depois do voo regional para Cruzeiro do Sul.',
    image: '/images/turismo/serra-do-divisor.jpg',
    imageAlt: 'Foto real do Rio Moa e montanhas amazônicas no Parque Nacional da Serra do Divisor no Acre',
    photoCredit: 'Foto: Hector Bottai (CC BY-SA 4.0)',
  },
];

export const ITINERARIES = [
  {
    id: '1-dia',
    tabLabel: '1 Dia (Trabalho + Essencial)',
    title: 'Roteiro Express: Negócios & Cartões-Postais',
    audience: 'Ideal para quem chega de voo corporativo ou escala rápida',
    steps: [
      { time: 'Manhã', text: 'Café regional no Quiosque do Parque (em frente ao Cubo Hotel) e compromissos na UFAC, órgãos públicos ou Via Verde Shopping.' },
      { time: 'Almoço', text: 'Tambaqui assado ou peixada amazônica na região central ou próximos ao Parque da Maternidade.' },
      { time: 'Fim de tarde', text: 'Visita ao Palácio Rio Branco, travessia a pé na Passarela Joaquim Macedo ao pôr do sol e parada no Novo Mercado Velho.' },
      { time: 'Noite', text: 'Relaxamento na piscina iluminada do Cubo Hotel (aberta até 21h) e descanso em suíte silenciosa.' },
    ],
  },
  {
    id: '2-dias',
    tabLabel: '2 Dias (Clássico Rio Branco)',
    title: 'Fim de Semana Completo na Capital Acreana',
    audience: 'Ideal para casais, famílias e visitantes de primeira viagem',
    steps: [
      { time: 'Dia 1 · Manhã', text: 'Caminhada no Parque do Tucumã + visita ao Parque Ambiental Chico Mendes para contato direto com a floresta amazônica.' },
      { time: 'Dia 1 · Tarde/Noite', text: 'Palácio Rio Branco, Memorial dos Autonomistas, pôr do sol na Gameleira e jantar típico com baixaria ou tambaqui.' },
      { time: 'Dia 2 · Manhã', text: 'Café no Novo Mercado Velho, compras de artesanato indígena e passeio pelo Parque da Maternidade e Lago do Amor.' },
      { time: 'Dia 2 · Tarde', text: 'Piscina no Cubo Hotel antes do embarque (apenas 12 minutos até o Aeroporto Plácido de Castro).' },
    ],
  },
  {
    id: '3-dias',
    tabLabel: '3 Dias (Rio Branco + Xapuri)',
    title: 'Imersão Histórica & Amazônica no Acre',
    audience: 'Ideal para quem quer conhecer a história da Revolução Acreana e o interior',
    steps: [
      { time: 'Dia 1', text: 'Centro Histórico de Rio Branco: Palácio Rio Branco, Gameleira, Passarela Joaquim Macedo e Novo Mercado Velho.' },
      { time: 'Dia 2', text: 'Bate-volta de carro para Xapuri (2h30): Casa de Chico Mendes, Igreja de São Sebastião, almoço regional e Seringal Cachoeira.' },
      { time: 'Dia 3', text: 'Manhã no Parque Ambiental Chico Mendes + compras no Via Verde Shopping + descanso na piscina do Cubo Hotel.' },
    ],
  },
];

export const TRAVEL_ESSENTIALS = [
  {
    label: 'Fuso Horário',
    value: '-2h de Brasília',
    detail: 'O Acre segue o horário UTC-5 (duas horas atrás de Brasília). Ajuste compromissos e voos!',
  },
  {
    label: 'Melhor Época',
    value: 'Maio a Setembro',
    detail: 'Verão amazônico com menos chuvas, ideal para parques, trilhas e a tradicional Expoacre.',
  },
  {
    label: 'Aeroporto (RBR)',
    value: '18 km do Centro',
    detail: 'Do Aeroporto Plácido de Castro ao Cubo Hotel são apenas ~12 minutos pela BR-364.',
  },
  {
    label: 'Gastronomia Típica',
    value: 'Tambaqui & Baixaria',
    detail: 'Não saia sem provar costela de tambaqui, baixaria acreana, tacacá, pirarucu e cupuaçu.',
  },
];
