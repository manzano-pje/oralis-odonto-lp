export interface ProtocolItem {
  id: string;
  num: string;
  name: string;
  description: string;
  summary: string;
  clinicalNote: string;
  imageUrl: string;
  duration: string;
  recovery: string;
}

export interface SecondaryTreatment {
  id: string;
  name: string;
  description: string;
}

export interface BookingTimeRange {
  start: string;
  end: string;
}

export interface BookingScheduleConfig {
  daysOfWeek: number[];
  timeRangesByDay: Record<number, BookingTimeRange[]>;
  intervalMinutes: 30 | 60;
  annualClosures: string[];
}

export interface TestimonialItem {
  id: string;
  patientName: string;
  procedure: string;
  quote: string;
}

export const clinicConfig = {
  brandName: 'ORALIS',
  brandSubtitle: 'ODONTOLOGIA ESTÉTICA',
  logoUrl: '/images/logo-oralis.webp',
  logofooterUrl: '/images/logo.webp',
  logoAlt: 'Oralis Odontologia Estética e Reabilitação',
  whatsappNumber: '551183050657',
  phoneDisplay: '+55 (11) 8305-0657',
  email: 'contato@oralisodontologia.com.br',
  instagramUrl: 'https://www.instagram.com/oralis.odontologia/',
  defaultWhatsappMessage:
    'Olá! Acessei o site da Oralis Odontologia Estética e gostaria de agendar uma consulta de avaliação.',
  address: 'Av. Brigadeiro Faria Lima, 2277 — Conj. 1402 • Itaim Bibi, São Paulo - SP',
  bookingSchedule: {
    // Para ajustar a agenda do cliente: dias de Date.getDay() (0=dom, 1=seg, ..., 6=sáb).
    // Para habilitar sábado, inclua 6 em daysOfWeek e configure timeRangesByDay[6].
    daysOfWeek: [1, 2, 3, 4, 5],
    // Horários de início por dia; o fim de cada faixa não é oferecido como horário de início.
    timeRangesByDay: {
      1: [
        { start: '09:00', end: '12:00' },
        { start: '14:00', end: '20:00' },
      ],
      2: [
        { start: '09:00', end: '12:00' },
        { start: '14:00', end: '20:00' },
      ],
      3: [
        { start: '09:00', end: '12:00' },
        { start: '14:00', end: '20:00' },
      ],
      4: [
        { start: '09:00', end: '12:00' },
        { start: '14:00', end: '20:00' },
      ],
      5: [
        { start: '09:00', end: '12:00' },
        { start: '14:00', end: '20:00' },
      ],
      6: [],
    },
    // Altere para 60 para apresentar horários de hora em hora.
    intervalMinutes: 30,
    // Fechamentos anuais adicionais; feriados nacionais são calculados automaticamente.
    annualClosures: ['12-24'],
  } satisfies BookingScheduleConfig,
  instagramHandle: '@oralis.odontologia',
  technicalDirector: 'Dra. Helena Martins • CRO-SP 46.219',
};

export const heroData = {
  badge: 'REABILITAÇÃO ORAL & ESTÉTICA DE ALTO PADRÃO',
  title: 'A arte de desenhar sorrisos naturais e duradouros.',
  subtitle:
    'Odontologia estética de alta performance. Planejamos digitalmente a harmonia do seu sorriso antes mesmo de iniciar o tratamento, unindo precisão 3D e conforto absoluto.',
  primaryCta: 'Agendar Consulta',
  secondaryCta: 'Conhecer Protocolos',
  imageUrl: '/images/hero.webp',
  imageAlt: 'Paciente sorrindo com naturalidade na Oralis Odontologia Estética',
};

export const protocolsData: ProtocolItem[] = [
  {
    id: 'lentes',
    num: '01',
    name: 'LENTES DE PORCELANA ULTRAFINAS',
    description:
      'Facetas cerâmicas personalizadas com mínimo desgaste, translucidez natural e alta durabilidade.',
    summary:
      'Restauração milimétrica da harmonia facial, proporção e microtextura do esmalte natural com fragmentos cerâmicos confeccionados em laboratório próprio.',
    clinicalNote: 'Caso Clínico 01 • Restauração Cerâmica Minimamente Invasiva',
    imageUrl: '/images/caso-01-lentes.webp',
    duration: '2 a 3 sessões',
    recovery: 'Imediata • Sem repouso',
  },
  {
    id: 'implantes',
    num: '02',
    name: 'IMPLANTES GUIADOS 3D',
    description:
      'Cirurgia guiada por computador sem cortes extensos, com cicatrização acelerada e precisão milimétrica.',
    summary:
      'Planejamento tomográfico tridimensional que permite a instalação de implantes e coroas cerâmicas personalizadas com conforto pós-operatório superior.',
    clinicalNote: 'Caso Clínico 02 • Reabilitação Unitária Guiada por Tomografia 3D',
    imageUrl: '/images/caso-02-implantes.webp',
    duration: 'Planejamento + 1 sessão',
    recovery: '24 a 48 horas',
  },
  {
    id: 'alinhadores',
    num: '03',
    name: 'ALINHAMENTO INVISÍVEL',
    description:
      'Ortodontia estética digital com placas transparentes removíveis e previsibilidade total de etapas.',
    summary:
      'Nivelamento do arco dentário por meio de escaneamento intraoral 3D, oferecendo discrição absoluta e visualização prévia de cada estágio do sorriso.',
    clinicalNote: 'Caso Clínico 03 • Alinhamento Ortodôntico Digital e Harmonia de Arco',
    imageUrl: '/images/caso-03-alinhadores.webp',
    duration: '6 a 12 meses',
    recovery: 'Uso contínuo e confortável',
  },
  {
    id: 'reabilitacao',
    num: '04',
    name: 'REABILITAÇÃO ORAL ESTÉTICA',
    description:
      'Reconstrução funcional e estética completa da arcada com planejamento facial integrado.',
    summary:
      'Protocolo multidisciplinar para restabelecimento da dimensão vertical, função mastigatória e rejuvenescimento do suporte labial.',
    clinicalNote: 'Caso Clínico 04 • Reabilitação Oral Completa e Proporção Facial',
    imageUrl: '/images/caso-04-reabilitacao.webp',
    duration: 'Cronograma sob medida',
    recovery: 'Acompanhamento assistido',
  },
];
export const secondaryTreatments: SecondaryTreatment[] = [
  {
    id: 'clareamento',
    name: 'Clareamento Dental a Laser',
    description: 'Protocolo fotoativado com dessensibilização clínica e luminosidade natural.',
  },
  {
    id: 'plastica',
    name: 'Plástica Gengival',
    description: 'Remodelação estética do contorno gengival para equilíbrio das proporções.',
  },
  {
    id: 'facetas',
    name: 'Facetas em Resina Esculpida',
    description: 'Harmonização estratificada em sessão única com acabamento de alto brilho.',
  },
  {
    id: 'hof',
    name: 'Harmonização Orofacial (HOF)',
    description: 'Equilíbrio sutil entre lábios, sorriso e arquitetura facial.',
  },
];

export const specialistData = {
  eyebrow: 'DIREÇÃO CLÍNICA',
  name: 'Dra. Helena Martins',
  cro: 'CRO-SP 46.219',
  role: 'Especialista em Reabilitação Oral e Estética Avançada',
  institution: 'Universidade de São Paulo (USP)',
  bio: 'Dedicação exclusiva ao planejamento estético integrado de alta complexidade, unindo fluxos digitais 3D, laboratório cerâmico próprio e odontologia minimamente invasiva.',
  quote:
    '“A naturalidade é a máxima expressão da precisão. Cada sorriso é único, planejado digitalmente para refletir a essência e a harmonia facial de cada paciente.”',
  signature: 'Helena Martins',
  imageUrl: '/images/especialista.webp',
};

export const testimonialsData: TestimonialItem[] = [
  {
    id: 't1',
    patientName: 'Mariana Silva',
    procedure: 'Lentes de Porcelana',
    quote:
      'O resultado ficou incrivelmente natural. Ninguém diz que coloquei lentes, apenas elogiam como meu sorriso está iluminado e harmônico. Atendimento impecável.',
  },
  {
    id: 't2',
    patientName: 'Rafael Torres',
    procedure: 'Implantes 3D',
    quote:
      'Fiz todo o procedimento com sedação consciente e cirurgia guiada. Zero dor no pós-operatório e um nível de precisão técnica que me surpreendeu.',
  },
  {
    id: 't3',
    patientName: 'Camila Miranda.',
    procedure: 'Alinhamento Invisível',
    quote:
      'O escaneamento 3D me mostrou exatamente como ficaria meu sorriso antes mesmo de começar. Todo o processo foi discreto, pontual e acolhedor.',
  },
];
