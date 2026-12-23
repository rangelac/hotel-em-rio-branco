export const SITE = {
  brandName: 'Hotel em Rio Branco',
  tagline: 'Guia Independente de Hospedagem & Turismo no Acre',
  domain: 'hotelemriobranco.com.br',
  stagingUrl: 'https://hotelemriobranco.cartao.in',
  year: 2026,
  locale: 'pt-BR',
} as const;

export const CUBO_HOTEL = {
  name: 'Cubo Hotel Rio Branco',
  shortName: 'Cubo Hotel',
  officialSite: 'https://cubohotel.com.br',
  builtYear: 2024,
  phoneDisplay: '(68) 99927-1123',
  phoneRaw: '5568999271123',
  email: 'cuboexecutive@gmail.com',
  instagramHandle: '@cubo.hotel',
  instagramUrl: 'https://www.instagram.com/cubo.hotel/',
  address: 'Rua Bem-te-vi, 285 – Conj. Universitário, Rio Branco – AC, 69917-682',
  neighborhood: 'Conjunto Universitário · Em frente ao Parque do Tucumã',
  mapsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Cubo+Hotel+Rio+Branco&destination_place_id=ChIJT46Z372Pf5ERu1_6gxKY9NA',
  googleReviewsUrl:
    'https://search.google.com/local/reviews?placeid=ChIJT46Z372Pf5ERu1_6gxKY9NA',
  omnibeesChain: '11272',
  omnibeesHotel: '21409',
  omnibeesBaseUrl: 'https://book.omnibees.com/hotel/21409',
  ratings: {
    google: { score: '4,9', count: '899+', max: '5' },
    tripadvisor: { score: '4,8', count: '70', max: '5' },
    booking: { score: '8,6', label: 'Fabuloso', max: '10' },
  },
  priceFrom: 165,
  highlights: [
    'Construído em 2024 — estrutura mais nova da cidade',
    'Nota 4,9 no Google com mais de 899 avaliações reais',
    'Piscina ao ar livre estilo caribenho aberta até 21h',
    'Pet-Friendly sem taxa adicional (consulte regras)',
    'Estacionamento privativo gratuito no local',
    'Recepção bilíngue 24h (Português e Espanhol)',
    'Em frente ao Parque do Tucumã e a 4 min da UFAC',
    'A apenas 12 min do Aeroporto Internacional (RBR)',
    '10% de desconto no Quiosque do Parque (café regional em frente)',
  ],
  suites: [
    {
      name: 'Standard Casal',
      badge: 'Praticidade & Conforto',
      featured: false,
      priceFrom: 165,
      capacity: 'Até 2 hóspedes · 1 cama casal',
      image: '/images/cubo/suite-casal-2.jpg',
      features: ['Ar-condicionado Split', 'Smart TV Streaming', 'Frigobar Retrô', 'Mesa de Trabalho', 'Wi-Fi Fibra'],
      whatsappMsg:
        'Olá! Vim pelo portal Hotel em Rio Branco e gostaria de consultar disponibilidade e tarifa direta da suíte Standard Casal no Cubo Hotel.',
    },
    {
      name: 'Padrão Casal Premium',
      badge: 'Mais Escolhida',
      featured: true,
      priceFrom: 175,
      capacity: 'Até 2 hóspedes · Planta mais ampla',
      image: '/images/cubo/suite-premium.jpg',
      features: ['Quarto mais amplo', 'Espelho LED', 'Estação Executiva', 'Frigobar Retrô', 'Vista para o verde'],
      whatsappMsg:
        'Olá! Vim pelo portal Hotel em Rio Branco e gostaria de consultar disponibilidade e tarifa direta da suíte Padrão Casal Premium no Cubo Hotel.',
    },
    {
      name: 'Standard Triplo',
      badge: 'Famílias & Equipes',
      featured: false,
      priceFrom: 185,
      capacity: 'Até 3 hóspedes · 1 casal + 1 solteiro',
      image: '/images/cubo/suite-triplo.jpg',
      features: ['1 Casal + 1 Solteiro', 'Ideal para famílias/equipes', 'Pet-Friendly', 'Estacionamento Grátis', 'Piscina até 21h'],
      whatsappMsg:
        'Olá! Vim pelo portal Hotel em Rio Branco e gostaria de consultar disponibilidade e tarifa direta da suíte Standard Triplo (até 3 pessoas) no Cubo Hotel.',
    },
  ],
  gallery: [
    { src: '/images/cubo/hero-piscina.jpg', alt: 'Piscina ao ar livre do Cubo Hotel em Rio Branco com arquitetura moderna', caption: 'Piscina ao ar livre aberta até 21h' },
    { src: '/images/cubo/fachada-noite.jpg', alt: 'Fachada iluminada à noite do Cubo Hotel no Conjunto Universitário em Rio Branco', caption: 'Fachada contemporânea construída em 2024' },
    { src: '/images/cubo/suite-premium.jpg', alt: 'Suíte Padrão Casal Premium do Cubo Hotel com iluminação LED indireta', caption: 'Suíte Padrão Casal Premium' },
    { src: '/images/cubo/piscina-aerea.jpg', alt: 'Vista aérea da área de lazer e piscina do Cubo Hotel Rio Branco', caption: 'Área de lazer e descanso' },
    { src: '/images/cubo/recepcao.jpg', alt: 'Recepção 24 horas bilíngue do Cubo Hotel Rio Branco', caption: 'Recepção bilíngue 24h (PT / ES)' },
    { src: '/images/cubo/suite-workspace.jpg', alt: 'Estação de trabalho executiva e Wi-Fi de alta velocidade nas suítes do Cubo Hotel', caption: 'Estação executiva para viagens a trabalho' },
    { src: '/images/cubo/suite-triplo.jpg', alt: 'Suíte Standard Triplo do Cubo Hotel para famílias e equipes em Rio Branco', caption: 'Suíte Standard Triplo (até 3 pessoas)' },
    { src: '/images/cubo/quiosque-parque.jpg', alt: 'Quiosque do Parque em frente ao Cubo Hotel no Parque do Tucumã com café regional', caption: 'Quiosque do Parque — 10% off em frente ao hotel' },
  ],
} as const;

export const QUIOSQUE_PARQUE = {
  name: 'Quiosque do Parque (Parque do Tucumã)',
  phoneDisplay: '(68) 99241-3580',
  phoneRaw: '5568992413580',
  telHref: 'tel:+5568992413580',
  location: 'Parque do Tucumã · Em frente ao Cubo Hotel, Rio Branco – AC',
} as const;

export const AGENCY_ZEROUM = {
  name: 'Agência ZeroUm Digital',
  phoneDisplay: '(68) 99988-8883',
  phoneRaw: '556899988883',
  email: 'contato@agenciazeroumdigital.com.br',
  website: 'https://agenciazeroumdigital.com.br',
} as const;

export function buildCuboWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Olá! Encontrei o Cubo Hotel no portal Hotel em Rio Branco e gostaria de consultar disponibilidade e tarifa direta.';
  return `https://wa.me/${CUBO_HOTEL.phoneRaw}?text=${encodeURIComponent(message || defaultMsg)}`;
}

export function buildQuiosqueWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Olá, Quiosque do Parque! Vi vocês no portal Hotel em Rio Branco e gostaria de informações sobre o café da manhã e cardápio (e o desconto de 10% para hóspedes do Cubo Hotel).';
  return `https://wa.me/${QUIOSQUE_PARQUE.phoneRaw}?text=${encodeURIComponent(message || defaultMsg)}`;
}

export function buildSponsorWhatsAppUrl(segment?: string): string {
  const text = segment
    ? `Olá, Agência ZeroUm! Tenho interesse na cota de patrocinador (${segment}) no portal Hotel em Rio Branco.`
    : 'Olá, Agência ZeroUm! Quero saber como anunciar minha empresa como patrocinador no portal Hotel em Rio Branco.';
  return `https://wa.me/${AGENCY_ZEROUM.phoneRaw}?text=${encodeURIComponent(text)}`;
}

export function buildCuboOmnibeesUrl(params?: {
  checkIn?: string;
  checkOut?: string;
  adults?: number;
  lang?: 'pt' | 'es';
}): string {
  const langCode = params?.lang === 'es' ? 'es-ES' : 'pt-BR';
  if (params?.checkIn && params?.checkOut) {
    const fmt = (iso: string) => {
      const [y, m, d] = iso.split('-');
      return `${d}${m}${y}`;
    };
    const q = new URLSearchParams({
      c: CUBO_HOTEL.omnibeesChain,
      q: CUBO_HOTEL.omnibeesHotel,
      CheckIn: fmt(params.checkIn),
      CheckOut: fmt(params.checkOut),
      ad: String(params.adults ?? 2),
      ch: '0',
      NRooms: '1',
      lang: langCode,
      currencyId: '16',
    });
    return `https://book.omnibees.com/hotelresults?${q.toString()}`;
  }
  return `${CUBO_HOTEL.omnibeesBaseUrl}?lang=${langCode}&currencyId=16`;
}
