// Authentic IEEE IAS INSAT Student Branch Chapter data (Mandate 2026-2027).
// Structured cleanly to match the upcoming Supabase schema in Step 4.

export const CHAPTER_INFO = {
  name: 'IEEE IAS INSAT',
  fullName: 'IEEE Industry Applications Society — INSAT Student Branch Chapter',
  mandate: '2026–2027',
  tagline: 'Linking Research To Practice',
  subtitle:
    'Bridging engineering students and the industrial world through hands-on workshops, industrial visits, technical competitions, and global IEEE expertise.',
  email: 'ieeeinsatsb.ias@gmail.com',
  phone: '+216 23 541 694',
  address: 'INSAT, Centre Urbain Nord, BP 676, 1080 Tunis Cedex, Tunisia',
  sbWebsite: 'https://insat.ieee.tn/',
  socials: {
    facebook: 'https://www.facebook.com/IASINSAT/',
    linkedin: 'https://www.linkedin.com/company/ieee-insat-ias-sbc/mycompany/',
    instagram: 'https://www.instagram.com/ieeeiasinsat/',
  },
};

export const CHAPTER_STATS = [
  { value: '15+', label: 'Years of Impact', detail: 'Active at INSAT since 2011' },
  { value: '30+', label: 'Industrial Visits', detail: 'Visteon, Safran, Stunas, Teriak & more' },
  { value: '16+', label: 'IEEE Awards', detail: 'Region 8 & IAS CMD international honors' },
  { value: '5', label: 'Bootcamp Editions', detail: 'Flagship annual industrial challenge' },
];

export const CHAPTER_PILLARS = [
  {
    number: '01',
    title: 'Proximity to Industry',
    description:
      'On-site industrial visits to leading manufacturing, aerospace, automotive, and pharmaceutical facilities to experience real production lines firsthand.',
    metric: 'Safran · Visteon · Teriak · Stunas',
  },
  {
    number: '02',
    title: 'Connecting Engineers',
    description:
      'Bridging INSAT engineering students with seasoned industry professionals, international conferences, and the IEEE IAS Tunisia & Region 8 network.',
    metric: 'IASTAM · Conferences · Networking',
  },
  {
    number: '03',
    title: 'Certified Technical Training',
    description:
      'Hands-on workshops and Summer Schools covering Industrial IoT, Aspen HYSYS, CATIA, LabVIEW, Lean Six Sigma, ISO 9001, and Computer Vision.',
    metric: 'Summer School 8.0 · Workshops',
  },
];

export const TECHNICAL_DOMAINS = [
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

export const FEATURED_EVENTS = [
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

// Cover photo shown on the home "Recent highlights" display, by event slug. Overrides the
// first photo stored in the database (which can be a poster or a schedule).
export const FEATURED_COVERS = {
  '2026-02-14-bootcamp-5-0-the-rise-of-the-pheonix': {
    path: '/images/media/bootcamp/2026-02-14_bootcamp-5-0-the-rise-of-the-phoenix/bootcamp-5-0-the-rise-of-the-phoenix_08.webp',
    alt: 'Bootcamp 5.0 participants posing in front of the Industrial Bootcamp 5.0 banner',
  },
};

// Ready for Step 4 Cloudinary migration (source swaps seamlessly from 'local' to 'cloudinary')
export const EXECUTIVE_BOARD_2026_2027 = [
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

export const PREVIOUS_BOARD_2025_2026 = [
  { name: 'Med Aziz Derbali', role: 'Chair' },
  { name: 'Samar Moulahi', role: 'Vice Chair Membership Activities (VCMA)' },
  { name: 'Badie Sakka', role: 'Vice Chair Technical Activities (VCTA)' },
  { name: 'Maram Ben Said', role: 'General Secretary' },
  { name: 'Hiba Elghali', role: 'Treasurer' },
  { name: 'Mohamed Amine Aissaoui', role: 'Media Manager' },
  { name: 'Haroun Ben Romdhane', role: 'Logistics & Industrial Visits Manager' },
];

export const CHAPTER_TIMELINE = [
  {
    year: '2026–2027',
    title: 'New Mandate & Bootcamp 5.0',
    description:
      'Launch of the 2026–2027 Executive Board, Bootcamp 5.0: The Rise of the Phoenix, Industrial IoT & Aspen HYSYS tracks, and ongoing industrial partnerships.',
  },
  {
    year: '2024–2025',
    title: 'Summer School 7.0 & 8.0 · Field Immersion',
    description:
      'Industrial visits to Safran Group, Visteon Tunisia, Stunas Industries, and Teriak Laboratory alongside Bootcamp 4.0: Pillars of the Future and NextGen Industry 1.0.',
  },
  {
    year: '2021–2022',
    title: 'Global IAS CMD Sweep',
    description:
      'Winner of the IAS Chapter Web Contest (2021 & 2022), 1st Place in IEEE IAS GMP Contest (Career Hunt), Most Impactful Webinar, and host of the first IASTAM.',
  },
  {
    year: '2019–2020',
    title: 'Region 8 Chapter of the Year',
    description:
      'Named IEEE Region 8 Student Branch Chapter of the Year (2020), Outstanding Large IAS Chapter (2019), PEASC Acceleration Program winner with IAS Bootcamp, and 1st place in Tunisia Section IAS Challenge.',
  },
  {
    year: '2015–2018',
    title: 'International Technical Recognition',
    description:
      '2nd Prize in IAS Myron Zucker Design Contest (Texas, 2015), 1st Prize in IAS Web Design Contest (Ohio, 2017), and Outstanding Student Branch Chapter Chair (Oregon, 2018).',
  },
];

export const ALL_AWARDS = [
  {
    id: 'web-contest-2022',
    year: '2022',
    title: 'IAS Chapter Web Contest Winner',
    scope: 'IEEE IAS Global',
    detail: 'Recognized globally by the IEEE Industry Applications Society for chapter digital excellence.',
  },
  {
    id: 'cmd-outstanding',
    year: '2021',
    title: 'IAS CMD Outstanding Chapter Award',
    scope: 'IEEE IAS Global',
    detail: 'Honored by the Chapters & Membership Department for sustained technical and community impact.',
  },
  {
    id: 'cmd-most-happening-2021',
    year: '2021',
    title: 'IAS CMD Most Happening Chapter Contest Award',
    scope: 'IEEE IAS Global',
    detail: 'Awarded for the breadth and consistency of technical activities throughout the year.',
  },
  {
    id: 'cmd-web-2021',
    year: '2021',
    title: 'IAS CMD Chapter Web Contest Award',
    scope: 'IEEE IAS Global',
    detail: 'Recognized for web design, accessibility, and chapter showcase quality.',
  },
  {
    id: 'gmp-2021',
    year: '2021',
    title: 'IEEE IAS GMP Contest — 1st Place (Career Hunt)',
    scope: 'IEEE IAS Global',
    detail: 'First place worldwide with the Career Hunt initiative preparing students for industrial careers.',
  },
  {
    id: 'webinar-2021',
    year: '2021',
    title: 'IAS Most Impactful Webinar Contest Award',
    scope: 'IEEE IAS Global',
    detail: 'Recognized for high-impact online technical knowledge sharing during the 2021 mandate.',
  },
  {
    id: 'r8-sbc-2020',
    year: '2020',
    title: 'Region 8 Student Branch Chapter of the Year (Small Category)',
    scope: 'IEEE Region 8',
    detail: 'Selected across Europe, Middle East, and Africa as top Student Branch Chapter in its category.',
  },
  {
    id: 'iec-social-2020',
    year: '2020',
    title: 'Industry Engagement Committee Social Media Competition',
    scope: 'IEEE IAS Global',
    detail: 'Awarded for creative industrial outreach and digital engagement across the IEEE IAS network.',
  },
  {
    id: 'cmd-creative-2020',
    year: '2020',
    title: 'CMD Web Contest — 1st Place (Most Creative Category)',
    scope: 'IEEE IAS Global',
    detail: 'First place winner in the Most Creative Category of the 2020 IAS CMD Web Contest.',
  },
  {
    id: 'outstanding-large-2019',
    year: '2019',
    title: 'Outstanding Large IAS Chapter Award',
    scope: 'IEEE IAS Global',
    detail: 'Recognized as an outstanding large student branch chapter for membership growth and activities.',
  },
  {
    id: 'peasc-2019',
    year: '2019',
    title: 'IEEE Region 8 PEASC Acceleration Program Winner (University Category)',
    scope: 'IEEE Region 8',
    detail: 'Won Region 8 acceleration recognition with the flagship IEEE IAS INSAT Industrial Bootcamp.',
  },
  {
    id: 'smart-green-2019',
    year: '2019',
    title: 'Smart Green Tunisia Makeathon — 2nd Prize',
    scope: 'Tunisia Section',
    detail: 'Awarded 2nd prize in September 2019 for sustainable engineering prototyping.',
  },
  {
    id: 'tunisia-ias-challenge-2019',
    year: '2019',
    title: 'Tunisia Section IAS Challenge — 1st Place & First IASTAM Host',
    scope: 'Tunisia Section',
    detail: 'First place winner and selected as the official organizer of the inaugural IEEE IAS Tunisia Annual Meeting.',
  },
  {
    id: 'outstanding-chair-2018',
    year: '2018',
    title: 'IAS Annual Meeting (Oregon, USA) — Outstanding Student Branch Chapter Chair',
    scope: 'IEEE IAS Global',
    detail: 'Individual international leadership honor awarded to chapter chair Eya Bourguiba.',
  },
  {
    id: 'ohio-web-tsyp-2017',
    year: '2017',
    title: 'IAS Annual Meeting (Ohio, USA) — 1st Prize Web Design Contest & TSYP Certificate',
    scope: 'IEEE IAS Global',
    detail: 'First prize in the international Web Design Contest plus Certificate of Appreciation at TSYP 2017 Sousse.',
  },
  {
    id: 'myron-zucker-2015',
    year: '2015',
    title: 'IAS Myron Zucker Undergraduate Student Design Contest — 2nd Prize (Texas, USA)',
    scope: 'IEEE IAS Global',
    detail: 'Awarded for "Design and Implementation of a Simulation Tool for the Reconfigurable Smart Grid".',
  },
];

export const FEATURED_AWARDS = ALL_AWARDS.slice(0, 4);

export const IEEE_ECOSYSTEM = [
  {
    level: '01',
    name: 'IEEE Global',
    description: 'The world’s largest technical professional organization advancing technology for humanity.',
  },
  {
    level: '02',
    name: 'IEEE IAS',
    description: 'Industry Applications Society — nearly 10,000 members across 100+ global chapters.',
  },
  {
    level: '03',
    name: 'IEEE Tunisia Section',
    description: 'One of the most dynamic IEEE sections in Region 8, home to IASTAM and national congresses.',
  },
  {
    level: '04',
    name: 'IEEE INSAT Student Branch',
    description: 'Our home student branch at the National Institute of Applied Science and Technology.',
  },
];

export const BOOTCAMP_EDITIONS = [
  {
    edition: '5.0',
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

export const BOOTCAMP_FAQ = [
  {
    question: 'Who can participate in the IEEE IAS INSAT Industrial Bootcamp?',
    answer:
      'The Bootcamp welcomes engineering and university students from INSAT and across Tunisia — both IEEE members and non-members interested in industrial innovation, engineering design, and entrepreneurship.',
  },
  {
    question: 'What happens during the 2-day Bootcamp?',
    answer:
      'Day 1 opens with expert conferences and industrial panels before unveiling the official challenge specs and launching the hackathon sprint. Day 2 wraps up with pre-selection, jury pitching, and the closing awards ceremony.',
  },
  {
    question: 'Do we need a pre-formed team to join?',
    answer:
      'You can register either with a full multidisciplinary team or individually — our organizing committee helps match solo participants with complementary skills before the hackathon starts.',
  },
  {
    question: 'How can companies sponsor or mentor an upcoming edition?',
    answer:
      'Industrial partners can propose technical challenges, provide mentors or jury members, or sponsor prizes. Reach out via our Contact page or email ieeeinsatsb.ias@gmail.com.',
  },
];

// ─── Home page design data (Step 5 redesign) ────────────────────────────────

// Analog gauge readings: `reading` is where the needle settles (0–1 of the dial).
export const GAUGE_STATS = [
  { id: 'years', value: '15+', unit: 'YRS', label: 'Years of Impact', detail: 'Active at INSAT since 2011', reading: 0.75, scale: ['0', '10', '20'] },
  { id: 'visits', value: '30+', unit: 'SITES', label: 'Industrial Visits', detail: 'Visteon, Safran, Stunas, Teriak & more', reading: 0.72, scale: ['0', '20', '40'] },
  { id: 'awards', value: '16+', unit: 'AWARDS', label: 'IEEE Awards', detail: 'Region 8 & IAS CMD international honors', reading: 0.8, scale: ['0', '10', '20'] },
  { id: 'bootcamp', value: '5', unit: 'ED.', label: 'Bootcamp Editions', detail: 'Flagship annual industrial challenge', reading: 0.83, scale: ['0', '3', '6'] },
];

// Photos for the "Field Notes" blueprint board on the home page.
export const HOME_MOMENTS = [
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
export const SPONSORS = [
  { id: 'orange-digital-center', name: 'Orange Digital Center', file: 'orange-digital-center' },
  { id: 'magic-hotels', name: 'Magic Hotels', file: 'magic-hotels' },
  { id: 'mira', name: 'Mira', file: 'mira' },
  { id: 'hlc-tech', name: 'HLC Tech', file: 'hlc-tech' },
  { id: 'technical-partner', name: 'Technical Partner', file: 'partenaire-technique' },
  { id: 'moulin-dor', name: "Moulin d'Or", file: 'moulin-dor' },
  { id: 'max-chips', name: 'Maxxx Chips', file: 'max-chips' },
  { id: 'takis', name: 'Takis', file: 'takis' },
  { id: 'mad', name: 'MAD', file: 'mad' },
  { id: 'power-cups', name: 'Power Cups', file: 'power-cups' },
];

// Institutional partners (static row, same shine treatment).
export const PARTNERS = [
  { id: 'insat', name: 'INSAT', file: 'insat' },
  { id: 'insat-ieee-sb', name: 'INSAT IEEE Student Branch', file: 'insat-ieee-sb' },
  { id: 'ias-tunisia-section', name: 'IEEE IAS Tunisia Section', file: 'ias-tunisia-section' },
  { id: 'ias-insat-sb', name: 'IEEE IAS INSAT SBC', file: 'ias-insat-sb' },
];

export const CHAPTER_VISION = {
  mission:
    'To link research to practice by putting INSAT engineering students in direct contact with real industry: factory floors, certified technical training, and the global IEEE IAS network.',
  vision:
    'To be the reference student chapter in Tunisia for industry-ready engineers, where every member leaves with field experience, a professional network, and the confidence to solve real industrial problems.',
};

// Short presentation of each executive role (shown under the officers carousel).
export const OFFICER_BIOS = {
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
