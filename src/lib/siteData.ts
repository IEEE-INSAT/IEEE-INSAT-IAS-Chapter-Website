// Authentic IEEE IAS INSAT Student Branch Chapter data (Mandate 2026-2027).
// Structured cleanly to match the Supabase schema.

import type {
  BootcampEdition,
  ChapterInfo,
  ChapterPillar,
  FeaturedCover,
  FeaturedEvent,
  GaugeStat,
  HomeMoment,
  Officer,
  OfficerLink,
  PreviousOfficer,
  SponsorItem,
  TechnicalDomain,
} from '../types/site';

export const CHAPTER_INFO: ChapterInfo = {
  name: 'IEEE IAS INSAT',
  fullName: 'IEEE Industry Applications Society — INSAT Student Branch Chapter',
  mandate: '2026–2027',
  tagline: 'Linking Research To Practice',
  subtitle:
    'Bridging engineering students and the industrial world through hands-on workshops, industrial visits, technical competitions, and global IEEE expertise.',
  email: 'ieeeinsatsb.ias@gmail.com',
  phone: '+216 99 993 611',
  address: 'INSAT, Centre Urbain Nord, BP 676, 1080 Tunis Cedex, Tunisia',
  sbWebsite: 'https://insat.ieee.tn/',
  socials: {
    facebook: 'https://www.facebook.com/IASINSAT/',
    linkedin: 'https://www.linkedin.com/company/ieee-insat-ias-sbc/mycompany/',
    instagram: 'https://www.instagram.com/ieeeiasinsat/',
  },
};

// "What We Do" on the About page: the former three pillars and four technical
// domains, summarised into three cards (icon = lucide component name).
export const CHAPTER_PILLARS: ChapterPillar[] = [
  {
    number: '01',
    icon: 'Factory',
    title: 'Industrial Visits',
    description:
      'On-site visits to manufacturing, aerospace, automotive and pharmaceutical plants, to see real production lines and the engineers who run them.',
    metric: 'Safran · Visteon · Teriak · Stunas · Adwya',
  },
  {
    number: '02',
    icon: 'Cpu',
    title: 'Certified Technical Training',
    description:
      'Workshops and Summer Schools across our four domains: Industry 4.0 & IoT, process & manufacturing, quality & Lean Six Sigma, power & energy systems.',
    metric: 'Summer School 9.0 · Aspen HYSYS · CATIA · LabVIEW',
  },
  {
    number: '03',
    icon: 'Network',
    title: 'IEEE Network & Competitions',
    description:
      'Connecting INSAT students with industry professionals, IEEE IAS Tunisia and Region 8, conferences, and national and international contests.',
    metric: 'IASTAM · Bootcamp · Region 8',
  },
];

export const TECHNICAL_DOMAINS: TechnicalDomain[] = [
  {
    code: '01',
    title: 'Industry 4.0 & Industrial IoT',
    description:
      'Connected factory telemetry, smart sensors, industrial computer vision, and automation systems driving modern production floors.',
  },
  {
    code: '02',
    title: 'Process & Manufacturing Engineering',
    description:
      'Chemical process simulation with Aspen HYSYS, mechanical CAD with CATIA, and real-world factory floor optimization.',
  },
  {
    code: '03',
    title: 'Quality, Standards & Lean Six Sigma',
    description:
      'Certified training tracks in ISO 9001, ISO 14001, MS Project, and Lean Six Sigma Green Belt methodologies.',
  },
  {
    code: '04',
    title: 'Power, Automation & Energy Systems',
    description:
      'Electrical systems, LabVIEW instrumentation, smart grid design, and sustainable industrial transition.',
  },
];

export const FEATURED_EVENTS: FeaturedEvent[] = [
  {
    id: 'adwiya-visit-2026',
    title: 'Industrial Visit — Laboratoires Adwya',
    date: '2026-11-25',
    category: 'Industrial Visits',
    location: 'La Marsa, Tunis',
    description:
      'Industrial field visit exploring pharmaceutical production lines, quality control standards, and industrial process automation at Laboratoires Adwya.',
    media: {
      source: 'local',
      path: '/images/media/industrial-visits/2026-11-25_adwiya/adwiya_01.webp',
      alt: 'IEEE IAS INSAT industrial visit to Laboratoires Adwya',
    },
  },
  {
    id: 'visteon-visit-2026',
    title: 'Industrial Visit — Visteon Tunisia',
    date: '2026-11-19',
    category: 'Industrial Visits',
    location: 'Borj Cédria, Ben Arous',
    description:
      'Immersion inside Visteon Tunisia’s automotive electronics lines, quality testing stations, and automated assembly workflows.',
    media: {
      source: 'local',
      path: '/images/media/industrial-visits/2026-11-19_visteon/visteon_02.webp',
      alt: 'IEEE IAS INSAT members on an industrial visit to Visteon Tunisia',
    },
  },
  {
    id: 'summer-school-9-0',
    title: 'Summer School 9.0',
    date: '2026-09-26',
    category: 'Workshops',
    location: 'INSAT, Tunis',
    description:
      'Ninth edition of the IEEE IAS INSAT Summer School featuring hands-on industrial engineering workshops and technical training sessions.',
    media: {
      source: 'local',
      path: '/images/media/activities/workshops/summer-school/2026-09-26_summer-school-9-0/summer-school-9-0_01.webp',
      alt: 'Summer School 9.0 workshop session at INSAT',
    },
  },
  {
    id: 'bootcamp-5-0',
    title: 'Bootcamp 5.0: The Rise of the Phoenix',
    date: '2026-02-14',
    category: 'Competitions',
    location: 'INSAT, Centre Urbain Nord, Tunis',
    description:
      'The 5th edition of our flagship industrial competition uniting student teams to solve real-world engineering and manufacturing challenges.',
    media: {
      source: 'local',
      path: '/images/media/bootcamp/2026-02-14_bootcamp-5-0-the-rise-of-the-phoenix/bootcamp-5-0-the-rise-of-the-phoenix_08.webp',
      alt: 'Bootcamp 5.0 participants posing in front of the Industrial Bootcamp 5.0 banner',
    },
  },
  {
    id: 'industrial-iot-2026',
    title: 'Industrial IoT Workshop',
    date: '2026-01-24',
    category: 'Workshops',
    location: 'INSAT, Tunis',
    description:
      'Practical Industry 4.0 session exploring industrial sensors, connected systems, telemetry, and smart factory monitoring.',
    media: {
      source: 'local',
      path: '/images/media/activities/workshops/2026-01-24_industrial-iot-workshop/industrial-iot-workshop_01.webp',
      alt: 'Students attending the Industrial IoT Workshop at INSAT',
    },
  },
  {
    id: 'aspen-hysys-2026',
    title: 'Aspen HYSYS Process Simulation Workshop',
    date: '2026-01-24',
    category: 'Workshops',
    location: 'INSAT, Tunis',
    description:
      'Hands-on process engineering training introducing chemical and energy systems modeling with Aspen HYSYS.',
    media: {
      source: 'local',
      path: '/images/media/activities/workshops/2026-01-24_aspen-hysys-workshop/aspen-hysys-workshop_01.webp',
      alt: 'Aspen HYSYS process simulation workshop session',
    },
  },
];

// Photos removed from the site (matched on the end of their path).
export const HIDDEN_PHOTOS: string[] = [
  '/about-us/iastam/2021-02-06_ias-tunisia-annual-meeting/ias-tunisia-annual-meeting_01.webp', // IASTAM poster
];

// Cover photo shown on the home "Recent highlights" display, by event slug. Overrides the
// first photo stored in the database (which can be a poster or a schedule).
export const FEATURED_COVERS: Record<string, FeaturedCover> = {
  '2026-02-14-bootcamp-5-0-the-rise-of-the-pheonix': {
    path: '/images/media/bootcamp/2026-02-14_bootcamp-5-0-the-rise-of-the-phoenix/bootcamp-5-0-the-rise-of-the-phoenix_08.webp',
    alt: 'Bootcamp 5.0 participants posing in front of the Industrial Bootcamp 5.0 banner',
  },
};

// Ready for Step 4 Cloudinary migration (source swaps seamlessly from 'local' to 'cloudinary')
export const EXECUTIVE_BOARD_2026_2027: Officer[] = [
  {
    id: 'youssef-mhamdi',
    name: 'Youssef Mhamdi',
    role: 'Chair',
    shortRole: 'CHAIR',
    initials: 'YM',
    mandate: '2026–2027',
    media: {
      source: 'local',
      path: '/images/officers/01_chair_youssef-mhamdi.webp',
      alt: 'Youssef Mhamdi — Chair, IEEE IAS INSAT 2026–2027',
    },
  },
  {
    id: 'dalila-zaiter',
    name: 'Dalila Zaiter',
    role: 'Vice Chair Membership Activities (VCMA)',
    shortRole: 'VCMA',
    initials: 'DZ',
    mandate: '2026–2027',
    media: {
      source: 'local',
      path: '/images/officers/02_vcma_dalila-zaiter.webp',
      alt: 'Dalila Zaiter — Vice Chair Membership Activities',
    },
  },
  {
    id: 'mayssem-hergli',
    name: 'Mayssem Hergli',
    role: 'Vice Chair Technical Activities (VCTA)',
    shortRole: 'VCTA',
    initials: 'MH',
    mandate: '2026–2027',
    media: {
      source: 'local',
      path: '/images/officers/03_vcta_mayssem-hergli.webp',
      alt: 'Mayssem Hergli — Vice Chair Technical Activities',
    },
  },
  {
    id: 'eya-touati',
    name: 'Eya Touati',
    role: 'General Secretary',
    shortRole: 'SECRETARY',
    initials: 'ET',
    mandate: '2026–2027',
    media: {
      source: 'local',
      path: '/images/officers/04_general-secretary_eya-touati.webp',
      alt: 'Eya Touati — General Secretary',
    },
  },
  {
    id: 'youssef-atig',
    name: 'Youssef Atig',
    role: 'Treasurer',
    shortRole: 'TREASURER',
    initials: 'YA',
    mandate: '2026–2027',
    media: {
      source: 'local',
      path: '/images/officers/05_treasurer_youssef-atig.webp',
      alt: 'Youssef Atig — Treasurer',
    },
  },
  {
    id: 'mohamed-amine-aissaoui',
    name: 'Mohamed Amine Aissaoui',
    role: 'Media Manager',
    shortRole: 'MEDIA',
    initials: 'MA',
    mandate: '2026–2027',
    media: {
      source: 'local',
      path: '/images/officers/06_media-manager_mohamed-amine-aissaoui.webp',
      alt: 'Mohamed Amine Aissaoui — Media Manager',
    },
  },
  {
    id: 'eya-jendoubi',
    name: 'Eya Jendoubi',
    role: 'Industrial Visits & Logistics Manager',
    shortRole: 'VISITS & LOGISTICS',
    initials: 'EJ',
    mandate: '2026–2027',
    media: {
      source: 'local',
      path: '/images/officers/07_visits-logistics-manager_eya-jendoubi.webp',
      alt: 'Eya Jendoubi — Industrial Visits & Logistics Manager',
    },
  },
];

export const PREVIOUS_BOARD_2025_2026: PreviousOfficer[] = [
  { name: 'Med Aziz Derbali', role: 'Chair' },
  { name: 'Samar Moulahi', role: 'Vice Chair Membership Activities (VCMA)' },
  { name: 'Badie Sakka', role: 'Vice Chair Technical Activities (VCTA)' },
  { name: 'Maram Ben Said', role: 'General Secretary' },
  { name: 'Hiba Elghali', role: 'Treasurer' },
  { name: 'Mohamed Amine Aissaoui', role: 'Media Manager' },
  { name: 'Haroun Ben Romdhane', role: 'Logistics & Industrial Visits Manager' },
];

export const BOOTCAMP_EDITIONS: BootcampEdition[] = [
  {
    edition: '5.0',
    vtools: 'https://events.vtools.ieee.org/m/551339',
    year: '2026',
    date: 'February 14–15, 2026',
    theme: 'The Rise of the Phoenix',
    location: 'INSAT, Centre Urbain Nord, Tunis',
    summary:
      'A 2-day intensive engineering hackathon combining opening industry conferences & panels, overnight technical prototyping, mentor reviews, and final jury pitching.',
    highlights: [
      'Day 1: Opening Ceremony, Conferences & Panels, Hackathon Launch',
      'Overnight Technical Sprint with Industry Mentors',
      'Day 2: Pre-selection, Pitching Session & Awards Ceremony',
    ],
    photos: [
      {
        source: 'local',
        path: '/images/media/bootcamp/2026-02-14_bootcamp-5-0-the-rise-of-the-phoenix/bootcamp-5-0-the-rise-of-the-phoenix_03.webp',
        alt: 'Bootcamp 5.0 The Rise of the Phoenix — Opening & Keynote',
      },
      {
        source: 'local',
        path: '/images/media/bootcamp/2026-02-14_bootcamp-5-0-the-rise-of-the-phoenix/bootcamp-5-0-the-rise-of-the-phoenix_04.webp',
        alt: 'Bootcamp 5.0 The Rise of the Phoenix — Engineering Teams',
      },
      {
        source: 'local',
        path: '/images/media/bootcamp/2026-02-14_bootcamp-5-0-the-rise-of-the-phoenix/bootcamp-5-0-the-rise-of-the-phoenix_05.webp',
        alt: 'Bootcamp 5.0 The Rise of the Phoenix — Hackathon Sprint',
      },
      {
        source: 'local',
        path: '/images/media/bootcamp/2026-02-14_bootcamp-5-0-the-rise-of-the-phoenix/bootcamp-5-0-the-rise-of-the-phoenix_06.webp',
        alt: 'Bootcamp 5.0 The Rise of the Phoenix — Mentorship',
      },
      {
        source: 'local',
        path: '/images/media/bootcamp/2026-02-14_bootcamp-5-0-the-rise-of-the-phoenix/bootcamp-5-0-the-rise-of-the-phoenix_07.webp',
        alt: 'Bootcamp 5.0 The Rise of the Phoenix — Pitching Session',
      },
      {
        source: 'local',
        path: '/images/media/bootcamp/2026-02-14_bootcamp-5-0-the-rise-of-the-phoenix/bootcamp-5-0-the-rise-of-the-phoenix_08.webp',
        alt: 'Bootcamp 5.0 The Rise of the Phoenix — Closing Ceremony',
      },
      {
        source: 'local',
        path: '/images/media/bootcamp/2026-02-14_bootcamp-5-0-the-rise-of-the-phoenix/bootcamp-5-0-the-rise-of-the-phoenix_01.webp',
        alt: 'Bootcamp 5.0 Day 1 Schedule — The Rise of the Phoenix',
      },
      {
        source: 'local',
        path: '/images/media/bootcamp/2026-02-14_bootcamp-5-0-the-rise-of-the-phoenix/bootcamp-5-0-the-rise-of-the-phoenix_02.webp',
        alt: 'Bootcamp 5.0 Day 2 Schedule — Pitching & Closing Ceremony',
      },
    ],
  },
  {
    edition: '4.0',
    vtools: 'https://events.vtools.ieee.org/m/482816',
    year: '2025',
    date: 'February 22, 2025',
    theme: 'Pillars of the Future',
    location: 'INSAT, Tunis',
    summary:
      'Focused on resilient industrial architecture and cross-disciplinary problem solving, bringing student teams together to design practical industrial solutions.',
    highlights: [
      'Real-world industrial problem statements',
      'Hands-on prototyping & pitch evaluation',
      'Winning teams recognized by industry jurors',
    ],
    photos: [
      {
        source: 'local',
        path: '/images/media/bootcamp/2025-02-22_bootcamp-4-0-pillars-of-the-future/bootcamp-4-0-pillars-of-the-future_01.webp',
        alt: 'Bootcamp 4.0 Pillars of the Future — Winning Team',
      },
      {
        source: 'local',
        path: '/images/media/bootcamp/2025-02-22_bootcamp-4-0-pillars-of-the-future/bootcamp-4-0-pillars-of-the-future_02.webp',
        alt: 'Bootcamp 4.0 Pillars of the Future — Participants',
      },
      {
        source: 'local',
        path: '/images/media/bootcamp/2025-02-22_bootcamp-4-0-pillars-of-the-future/bootcamp-4-0-pillars-of-the-future_03.webp',
        alt: 'Bootcamp 4.0 Pillars of the Future — Session',
      },
      {
        source: 'local',
        path: '/images/media/bootcamp/2025-02-22_bootcamp-4-0-pillars-of-the-future/bootcamp-4-0-pillars-of-the-future_04.webp',
        alt: 'Bootcamp 4.0 Pillars of the Future — Closing',
      },
    ],
  },
  {
    edition: '3.0',
    vtools: 'https://events.vtools.ieee.org/m/361332',
    year: '2023',
    date: 'April 13, 2023',
    theme: 'Industrial Bootcamp 3.0',
    location: 'INSAT, Tunis',
    summary:
      'Established the modern multi-track Bootcamp format combining certified technical workshops with an industrial case-study competition.',
    highlights: [
      'Multi-disciplinary engineering teams',
      'Technical mentorship & industrial evaluation',
      'Strong INSAT & IEEE Tunisia participation',
    ],
    photos: [
      {
        source: 'local',
        path: '/images/media/bootcamp/2023-04-13_industrial-bootcamp-3-0/industrial-bootcamp-3-0_01.webp',
        alt: 'Industrial Bootcamp 3.0 at INSAT',
      },
    ],
  },
];

// ─── Home page design data (Step 5 redesign) ────────────────────────────────

// Analog gauge readings: `reading` is where the needle settles (0–1 of the dial).
export const GAUGE_STATS: GaugeStat[] = [
  { id: 'years', value: '15+', unit: 'YRS', label: 'Years of Impact', detail: 'Active at INSAT since 2011', reading: 0.75, scale: ['0', '10', '20'] },
  { id: 'visits', value: '30+', unit: 'SITES', label: 'Industrial Visits', detail: 'Visteon, Safran, Stunas, Teriak & more', reading: 0.72, scale: ['0', '20', '40'] },
  { id: 'awards', value: '16+', unit: 'AWARDS', label: 'IEEE Awards', detail: 'Region 8 & IAS CMD international honors', reading: 0.8, scale: ['0', '10', '20'] },
  { id: 'bootcamp', value: '5', unit: 'ED.', label: 'Bootcamp Editions', detail: 'Flagship annual industrial challenge', reading: 0.83, scale: ['0', '3', '6'] },
];

// Photos for the "Field Notes" blueprint board on the home page.
export const HOME_MOMENTS: HomeMoment[] = [
  {
    id: 'ga-2026',
    src: '/images/media/activities/events/general-assemblies/2026-09-22_ias-general-assembly/ias-general-assembly-2026_01.webp',
    alt: 'IEEE IAS INSAT members gathered for the 2026 General Assembly',
    title: 'General Assembly',
    year: '2026',
    width: 928,
    height: 737,
  },
  {
    id: 'iastam-2026',
    src: '/images/media/activities/events/2026_iastam/iastam-2026_01.webp',
    alt: 'IEEE IAS INSAT members holding the first place award at IASTAM 2026',
    title: 'IASTAM Win',
    year: '2026',
    width: 685,
    height: 805,
  },
  {
    id: 'bootcamp-5-winners',
    src: '/images/media/bootcamp/2026-02-14_bootcamp-5-0-the-rise-of-the-phoenix/bootcamp-5-0-the-rise-of-the-phoenix_10.webp',
    alt: 'Winning team on stage at the Industrial Bootcamp 5.0 awards',
    title: 'Bootcamp 5.0 Winners',
    year: '2026',
    width: 926,
    height: 617,
  },
  {
    id: 'ias-letters',
    src: '/images/media/ias-logos/ias-brand-photo_02.webp',
    alt: 'Giant green IAS letters lit with fairy lights',
    title: 'IEEE IAS INSAT',
    year: '',
    width: 1600,
    height: 990,
  },
  {
    id: 'integration-2025',
    src: '/images/media/activities/events/general-assemblies/2025-09-22_ias-general-assembly/insat-integration-day-2025_02.webp',
    alt: 'New INSAT students with the IEEE IAS team during Integration Day 2025',
    title: 'Integration Day',
    year: '2025',
    width: 1280,
    height: 853,
  },
  {
    id: 'bootcamp-5-hackathon',
    src: '/images/media/bootcamp/2026-02-14_bootcamp-5-0-the-rise-of-the-phoenix/bootcamp-5-0-the-rise-of-the-phoenix_05.webp',
    alt: 'Teams working through the night at the Industrial Bootcamp 5.0 hackathon',
    title: 'Bootcamp 5.0 Hackathon',
    year: '2026',
    width: 1176,
    height: 661,
  },
];

// Sponsors (scrolling strip). `file` maps to /images/sponsors/<file>.webp and <file>-blanc.webp
export const SPONSORS: SponsorItem[] = [
  { id: 'orange-digital-center', name: 'Orange Digital Center', file: 'orange-digital-center', width: 593, height: 160 },
  { id: 'magic-hotels', name: 'Magic Hotels', file: 'magic-hotels', width: 469, height: 160 },
  { id: 'mira', name: 'Mira', file: 'mira', width: 183, height: 160 },
  { id: 'hlc-tech', name: 'HLC Tech', file: 'hlc-tech', width: 170, height: 160 },
  // logo only, no name under it
  { id: 'technical-partner', name: 'Technical Partner', file: 'partenaire-technique', width: 139, height: 160, hideName: true },
  { id: 'moulin-dor', name: "Moulin d'Or", file: 'moulin-dor', width: 179, height: 160 },
  { id: 'max-chips', name: 'Maxxx Chips', file: 'max-chips', width: 234, height: 160 },
  { id: 'takis', name: 'Takis', file: 'takis', width: 239, height: 160 },
  { id: 'mad', name: 'MAD', file: 'mad', width: 331, height: 160 },
  { id: 'power-cups', name: 'Power Cups', file: 'power-cups', width: 226, height: 160 },
];

// Institutional partners (static row, same shine treatment).
export const PARTNERS: SponsorItem[] = [
  { id: 'insat', name: 'INSAT', file: 'insat', width: 161, height: 160 },
  { id: 'insat-ieee-sb', name: 'INSAT IEEE Student Branch', file: 'insat-ieee-sb', width: 554, height: 160 },
  { id: 'ias-tunisia-section', name: 'IEEE IAS Tunisia Section', file: 'ias-tunisia-section', width: 479, height: 160 },
  { id: 'ias-insat-sb', name: 'IEEE IAS INSAT SBC', file: 'ias-insat-sb', width: 201, height: 160 },
];

export const CHAPTER_VISION: { mission: string; vision: string } = {
  mission:
    'To link research to practice by putting INSAT engineering students in direct contact with real industry: factory floors, certified technical training, and the global IEEE IAS network.',
  vision:
    'To be the reference student chapter in Tunisia for industry-ready engineers, where every member leaves with field experience, a professional network, and the confidence to solve real industrial problems.',
};

// Short presentation of each executive role (shown under the officers carousel).
// Personal LinkedIn / email per officer (by id). Leave empty until provided: the
// buttons then fall back to the chapter LinkedIn page and the chapter email
// (with the officer's name in the subject).
export const OFFICER_LINKS: Record<string, OfficerLink> = {
  'youssef-mhamdi': { linkedin: '', email: '' },
  'dalila-zaiter': { linkedin: '', email: '' },
  'mayssem-hergli': { linkedin: '', email: '' },
  'eya-touati': { linkedin: '', email: '' },
  'youssef-atig': { linkedin: '', email: '' },
  'mohamed-amine-aissaoui': { linkedin: '', email: '' },
  'eya-jendoubi': { linkedin: '', email: '' },
};

export const OFFICER_BIOS: Record<string, string> = {
  'youssef-mhamdi':
    'Steers the chapter’s vision for the mandate, represents IEEE IAS INSAT across the Tunisia Section and Region 8, and keeps every committee moving in the same direction.',
  'dalila-zaiter':
    'Grows and cares for the community: recruitment, member onboarding, and the moments that turn new INSAT students into active IAS engineers.',
  'mayssem-hergli':
    'Designs the technical program, from certified workshops and Summer School tracks to the challenges of the Industrial Bootcamp.',
  'eya-touati':
    'Keeps the chapter organized: meeting minutes, official correspondence, reporting to IEEE, and the memory of every decision.',
  'youssef-atig':
    'Manages the budget and sponsorship funds so every visit, workshop and competition is financed transparently and sustainably.',
  'mohamed-amine-aissaoui':
    'Shapes how the chapter looks and speaks: visual identity, event coverage, and every post that tells the IAS INSAT story.',
  'eya-jendoubi':
    'Opens factory doors: plans industrial visits with partner companies and handles the logistics that get members onto real production floors.',
};
