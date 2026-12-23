export interface SponsorSlot {
  id: string;
  category: string;
  title: string;
  status: 'active' | 'available';
  description: string;
  perk: string;
  image?: string;
  ctaLabel: string;
  whatsappTarget: 'cubo' | 'quiosque' | 'zeroum';
  phoneDisplay?: string;
  telHref?: string;
  segmentName: string;
}

export const SPONSOR_SLOTS: SponsorSlot[] = [
  {
    id: 'quiosque-do-parque',
    category: 'Gastronomia Parceira · Ativo',
    title: 'Quiosque do Parque (Parque do Tucumã)',
    status: 'active',
    description:
      'Localizado exatamente em frente ao Cubo Hotel, no Parque do Tucumã. Serve café da manhã regional, tapiocas, sucos amazônicos e refeições em ambiente arborizado.',
    perk: '10% de desconto exclusivo para hóspedes do Cubo Hotel · Tel/WhatsApp: (68) 99241-3580',
    image: '/images/cubo/quiosque-parque.jpg',
    ctaLabel: 'WhatsApp Quiosque · (68) 99241-3580',
    whatsappTarget: 'quiosque',
    phoneDisplay: '(68) 99241-3580',
    telHref: 'tel:+5568992413580',
    segmentName: 'Gastronomia',
  },
  {
    id: 'locadora-oficial',
    category: 'Cota Exclusiva · Disponível',
    title: 'Locadora de Veículos Oficial em Rio Branco',
    status: 'available',
    description:
      'Coloque sua frota na frente de viajantes corporativos, turistas da Expoacre e motoristas que chegam no Aeroporto Plácido de Castro buscando mobilidade no Acre.',
    perk: 'Destaque fixo na Home + páginas de Aeroporto e Turismo com botão direto pro seu WhatsApp',
    ctaLabel: 'Reservar Cota de Locadora',
    whatsappTarget: 'zeroum',
    segmentName: 'Locadora de Veículos',
  },
  {
    id: 'transfer-aeroporto',
    category: 'Cota Exclusiva · Disponível',
    title: 'Transfer Aeroporto RBR & Transporte Executivo',
    status: 'available',
    description:
      'Receba pedidos diretos de transfer de passageiros chegando em voos noturnos e de madrugada em Rio Branco — exatamente no momento em que reservam o hotel.',
    perk: 'Presença na página /hotel-perto-do-aeroporto-rio-branco + vitrine principal',
    ctaLabel: 'Reservar Cota de Transfer',
    whatsappTarget: 'zeroum',
    segmentName: 'Transfer Aeroporto',
  },
  {
    id: 'restaurante-regional',
    category: '2 Cotas · Disponíveis',
    title: 'Restaurantes & Culinária Amazônica',
    status: 'available',
    description:
      'Sua peixaria, churrascaria ou restaurante típico recomendado para quem pesquisa onde comer tambaqui, baixaria e gastronomia regional em Rio Branco.',
    perk: 'Card em destaque no Guia de Turismo + cupom/CTA no WhatsApp',
    ctaLabel: 'Anunciar Meu Restaurante',
    whatsappTarget: 'zeroum',
    segmentName: 'Restaurante Regional',
  },
  {
    id: 'agencia-passeios',
    category: 'Cota Exclusiva · Disponível',
    title: 'Agência de Turismo & Passeios no Acre',
    status: 'available',
    description:
      'Divulgue city tours em Rio Branco, bate-volta para Xapuri, expedições para a Serra do Divisor e experiências culturais na Amazônia acreana.',
    perk: 'Destaque na página completa de Pontos Turísticos do Acre',
    ctaLabel: 'Reservar Cota de Agência',
    whatsappTarget: 'zeroum',
    segmentName: 'Agência de Turismo',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Qual é o melhor hotel em Rio Branco (AC) atualmente?',
    a: 'Para a maioria dos viajantes a trabalho, famílias e turistas, o Cubo Hotel Rio Branco lidera o guia com nota 4,9 no Google (mais de 899 avaliações). Inaugurado em 2024 em frente ao Parque do Tucumã, oferece quartos novos, piscina até 21h, estacionamento gratuito, política pet-friendly sem taxa e atendimento direto 24h pelo WhatsApp.',
  },
  {
    q: 'Vale a pena reservar direto no WhatsApp do hotel em vez de sites como Booking?',
    a: 'Sim. Ao falar diretamente no WhatsApp do Cubo Hotel ((68) 99927-1123), você consulta tarifas diretas sem comissões de intermediários, negocia condições para estadias corporativas ou grupos, confirma regras para pets e resolve check-in em voos de madrugada com atendimento humano imediato.',
  },
  {
    q: 'Qual a distância do Aeroporto Internacional de Rio Branco (RBR) para os hotéis?',
    a: 'O Aeroporto Internacional Plácido de Castro (RBR) fica a cerca de 18 km do Centro (25 a 30 minutos). Já o Cubo Hotel, localizado no Conjunto Universitário com acesso rápido pela BR-364, fica a apenas 12 minutos do aeroporto.',
  },
  {
    q: 'Existem hotéis com piscina e que aceitam pets em Rio Branco?',
    a: 'Sim! O Cubo Hotel reúne os dois diferenciais: piscina ao ar livre aberta até as 21h e política Pet-Friendly sem cobrança de taxa extra, além de ficar literalmente em frente ao Parque do Tucumã — perfeito para caminhar com seu pet.',
  },
  {
    q: 'Qual a melhor época para visitar Rio Branco e o Acre?',
    a: 'O período de maio a setembro (verão amazônico) tem menos chuvas, dias mais secos e concentra grandes eventos como a Expoacre. Lembre-se também do fuso horário local: o Acre fica 2 horas atrás do horário de Brasília.',
  },
  {
    q: 'Como funciona o espaço para patrocinadores no portal Hotel em Rio Branco?',
    a: 'Empresas locais de Rio Branco e do Acre (locadoras, transfers, restaurantes, agências de turismo e serviços) podem contratar cotas exclusivas por segmento falando diretamente com a Agência ZeroUm Digital pelo WhatsApp (68) 99988-8883.',
  },
];
