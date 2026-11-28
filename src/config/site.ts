/**
 * SINGLE SOURCE OF TRUTH — David Rosales, personal portfolio (client-intake.md).
 * Pages, header, footer, schema, llms.txt, the résumé page and its PDF all read from here.
 * Never invent facts — anything unconfirmed stays [TODO] (CLAUDE.md §14).
 */
import type { L, Lang, RouteKey } from '../i18n/routes';

export interface Recommendation {
  highlight: L;  // the most concrete line, in bold
  quote: L;      // 1–2 sentences, approved by the author
  name: string;
  role: L;       // e.g. "Professor, Sheridan College"
}

/** A project in progress, shown under "Coming soon" (clients/david-rosales/guides/NUEVO-PROYECTO.md → Próximamente). */
export interface Upcoming {
  name: L;
  summary: L;          // one line: what it is and what you're building
  status: L;           // e.g. "In progress" / "En progreso"
  eta?: L;             // optional, only if David gives a date
  stack?: string[];
}

export interface CvEntry {
  org: string;
  place: L;
  title: L;
  dates: L;
  bullets: L<string[]>;
  url?: string;
  stack?: string;
}

/** A competition result (incoming/textos/2026-11-10-logros/LOGROS.md). Only confirmed facts; never "winner" unless it was 1st. */
export interface Award {
  id: 'ctf' | 'datathon'; // detail page: lib/pages.ts → awardHref (the Datathon's is the FixNext case study)
  kind: L;             // eyebrow on cards, e.g. "Cybersecurity · incident response"
  summary: L;          // ONE sentence for cards (Competitions, Home) — the detail page has the rest
  highlights: L<string[]>; // 3 short key facts for cards
  title: L;            // the result, e.g. "2nd place overall"
  event: string;       // official event name
  org: L;              // who ran it
  team: L;             // e.g. "team of 5"
  dates: L;
  bullets: L<string[]>;
  schema: string;      // one plain line for Person.award (schema.org) and llms.txt
}

export const site = {
  url: 'https://davidrosales.tech', // bought 2026-10-25 at Name.com, no trailing slash
  /** Where the site is hosted (client-intake S6). GitHub Pages for now (2026-10-22): no Netlify Forms there. */
  hosting: 'github' as 'github' | 'netlify',
  /** Forms on hosts without built-in forms: a Formspree endpoint (https://formspree.io/f/…).
   *  Empty and not on Netlify = the forms are hidden and the pages show email + LinkedIn instead. */
  forms: { formspree: '' },
  locale: { en: 'en_CA', es: 'es_ES' } as L,

  person: {
    name: 'David Rosales',
    jobTitle: { en: 'Software developer', es: 'Desarrollador de software' } as L,
    role: {
      en: 'Computer Science (Cloud Computing) at Sheridan College',
      es: 'Ciencias de la Computación (Cloud Computing) en Sheridan College',
    } as L,
    location: { en: 'Toronto area (GTA), Ontario, Canada', es: 'Área de Toronto (GTA), Ontario, Canadá' } as L,
    locationShort: { en: 'Toronto area', es: 'Área de Toronto' } as L,
    // Rewritten 2026-11-17 with David (content/reescritura-2026-11-es.md): short, first person, everyday Latin American Spanish.
    slogan: { en: 'I already ship software, and I’m still learning.', es: 'Ya tengo software publicado, y sigo aprendiendo.' } as L,
    bio: {
      en: 'Computer Science (Cloud Computing) student at Sheridan College, near Toronto. I built studIA Notes, an AI study app for Android and Windows: I designed its architecture and built its server. 2nd place at Ontario’s Cyber Security CTF Competition 2026. Bilingual (English/Spanish). Looking for an internship or co-op now, in the GTA or remote.',
      es: 'Estudiante de Ciencias de la Computación (Cloud Computing) en Sheridan College, cerca de Toronto. Creé studIA Notes, una app para estudiar con IA en Android y Windows: diseñé su arquitectura y programé su servidor. 2.º lugar en el CTF de ciberseguridad de Ontario 2026. Bilingüe (español e inglés). Busco un internship o co-op ya, en el GTA o en remoto.',
    } as L,
    email: 'david.rosales.dev@gmail.com',
    linkedin: 'https://www.linkedin.com/in/david-rosales-078615333',
    github: 'https://github.com/DavidRosales21',
    school: { name: 'Sheridan College', url: 'https://www.sheridancollege.ca' },
    knowsLanguage: ['en', 'es', 'fr'],
    knowsAbout: ['Python', 'C#', '.NET', 'Flutter', 'Node.js', 'Software architecture', 'Cloud computing'],
    /** Real photo (temporary, 2026-11-09: Montevideo, cropped 4:5 — David will send a better one, content/image-prompts.md §1).
     *  Public URL for the Person schema; About shows the optimized copy in src/assets/david/portrait.jpg. Empty = "DR" monogram. */
    photo: '/david-rosales.jpg',
  },

  /** Main nav (max 6). Blog joins automatically once the first post exists (lib/pages.ts). */
  nav: ['projects', 'competitions', 'about', 'resume', 'contact'] as RouteKey[],

  /** David's LinkedIn posts, newest first → Home "Latest" (one line each) and "Also on LinkedIn" links. Empty = section hidden.
   *  URLs without tracking parameters. The posts may name teammates; this site never does (it only links). */
  linkedinPosts: [
    {
      id: 'competitions-2026-11', // both competitions: linked from Home, Competitions, the CTF page and the FixNext case
      date: { en: 'Nov 17, 2026', es: '17 nov. 2026' },
      title: { en: 'One week, two competitions', es: 'Una semana, dos competencias' },
      text: {
        en: '2nd place at Ontario’s CTF, and FixNext up and running at the Sheridan Datathon.',
        es: '2.º lugar en el CTF de Ontario y FixNext funcionando en el Sheridan Datathon.',
      },
      url: 'https://www.linkedin.com/posts/david-rosales-078615333_cybersecurity-incidentresponse-ctf-ugcPost-7528324841242968064--4Nj/',
    },
  ] as { id: string; date: L; title: L; text: L; url: string }[],

  /** Ontario CTF detail page (/competitions/ontario-ctf-2026/). Facts: incoming/_procesado/2026-11-13-ctf-datathon/LOGROS.md
   *  + the certificate and badge (incoming/_procesado/2026-11-17-fotos-competencias/ENTREGA.md). */
  ctf: {
    slug: 'ontario-ctf-2026',
    date: { en: 'November 10, 2026', es: '10 de noviembre de 2026' } as L,
  },

  /** One-file portfolio for recruiters who screen with AI: generated after every build from the built pages
   *  (integrations/ai-portfolio.mjs), so it never disagrees with the site. */
  aiDoc: { en: '/David-Rosales-Portfolio-for-AI.md', es: '/David-Rosales-Portafolio-para-IA.md' } as L,

  studia: {
    name: 'studIA Notes',
    url: 'https://studianotes.com',
    aboutUrl: 'https://studianotes.com/sobre-studia', // names David as founder — sameAs for the Person entity
    playUrl: '', // Google Play link once live — empty = the plan in ui.ts → playSoon / playSoonShort
    // Launch paused for now (David, 2026-11-17): «a inicios del 2027 o finales de este año».
    githubShowcase: '', // [TODO] public showcase repo (clients/david-rosales/guides/github-studia-public.md) — empty = link hidden
    slug: 'studia-notes',
    stack: ['Flutter', 'Node.js', 'OpenAI API', 'Google Play Billing', 'SQLite'],
    platforms: { en: 'Android (phone + tablet) · Windows', es: 'Android (celular y tablet) · Windows' } as L,
  },

  /** Team hackathon project (Sheridan Datathon 2026, IBM track). Facts only from the public repo, its commits/PRs
   *  and the app's Team page. The repo is FROZEN for judging: we link to it, never change it. */
  fixnext: {
    name: 'FixNext',
    slug: 'fixnext',
    event: { en: 'Sheridan Datathon 2026 · IBM track', es: 'Sheridan Datathon 2026 · categoría IBM' } as L,
    dates: { en: 'November 7–8, 2026', es: '7 y 8 de noviembre de 2026' } as L,
    url: 'https://fixnext.select',
    appUrl: 'https://fixnext.streamlit.app',
    repo: 'https://github.com/DavidRosales21/FixNext',
    video: 'https://youtu.be/ml9asW7tW0Q',
    // Reached the final judging round of the IBM track; only 1st place was awarded there, and it wasn't ours (David, 2026-11-10).
    // Overall position unknown — never a number, "winner" or "awarded".
    award: { en: 'Finalist · IBM track', es: 'Finalista · categoría IBM' } as L,
    stack: ['Python', 'Streamlit', 'Plotly', 'LightGBM', 'IBM Granite', 'Google Gemini', 'GitHub Pages'],
  },

  /** Team term project (PROG10065, Sheridan, Mar–Apr 2026), written by hand — no AI coding tools (David, 2026-11-09).
   *  Facts only from the public repo: README, code, commits and git blame (content/05-projects.md → Smart Calories). */
  smartCalories: {
    name: 'Smart Calories',
    slug: 'smart-calories',
    course: { en: 'PROG10065 term project · Sheridan College', es: 'Proyecto final de PROG10065 · Sheridan College' } as L,
    dates: { en: 'March–April 2026', es: 'Marzo y abril de 2026' } as L,
    repo: 'https://github.com/DavidRosales21/smart-calories',
    hardest: { en: '', es: '' } as L, // [TODO] "the hardest part" in David's own words — empty = section hidden
    stack: ['C#', '.NET MAUI', 'XAML', 'JSON', 'Git'],
  },

  skills: {
    strongest: ['Python', 'C#', '.NET'],
    also: ['Flutter', 'Node.js', 'JavaScript', 'SQL', 'JSON', '.NET MAUI', 'XAML', 'Git'],
    learning: { en: 'Cloud computing', es: 'Cloud computing' } as L,
  },

  languages: {
    en: 'English and Spanish, bilingual · basic French',
    es: 'Español e inglés, bilingüe · francés básico',
  } as L,

  education: [
    {
      org: 'Sheridan College',
      place: { en: 'Oakville, ON', es: 'Oakville, ON' },
      title: { en: 'Honours Bachelor of Computer Science (Cloud Computing)', es: 'Honours Bachelor of Computer Science (Cloud Computing)' },
      dates: { en: 'Sept 2025 – Apr 2029 (expected)', es: 'sept. 2025 – abr. 2029 (previsto)' },
      bullets: { en: [], es: [] },
    },
  ] as CvEntry[],

  experience: [
    {
      org: 'COORATIENDAS',
      place: { en: 'Bogotá, Colombia · my family’s business: on site when I’m in Colombia, remote the rest of the year', es: 'Bogotá, Colombia · el negocio de mi familia: trabajo allá cuando estoy en Colombia y a distancia el resto del año' },
      title: { en: 'Store Manager and Tech Assistant', es: 'Encargado de tienda y soporte técnico' },
      dates: { en: 'Jan 2022 – Present', es: 'ene. 2022 – hoy' },
      bullets: {
        en: [
          'Run the store’s accounting software and keep sales and inventory up to date.',
          'Fix the store’s computers and cash registers when they fail.',
          'Give remote support: for example, I got the staff time-clock software running again over AnyDesk.',
          'Supervise staff, negotiate with suppliers and handle the cash.',
        ],
        es: [
          'Manejo el software contable y mantengo al día las ventas y el inventario.',
          'Arreglo los computadores y las cajas registradoras cuando fallan.',
          'Doy soporte a distancia: por ejemplo, volví a poner en marcha por AnyDesk el programa del reloj donde el personal marca entrada y salida.',
          'Superviso al personal, negocio con proveedores y llevo la caja.',
        ],
      },
    },
  ] as CvEntry[],

  projectCv: {
    org: 'studIA Notes',
    place: { en: 'Founder & developer', es: 'Fundador y desarrollador' },
    title: { en: 'Founder & developer', es: 'Fundador y desarrollador' },
    dates: { en: '2026 – present', es: '2026 – hoy' },
    url: 'https://studianotes.com',
    stack: 'Flutter · Node.js · OpenAI API · Google Play Billing · SQLite',
    bullets: {
      en: [
        'Designed the architecture of an AI note-taking app for university students: one Flutter codebase for Android and Windows.',
        'Built the Node.js server: AI requests and payments go through it, so no key ships inside the app.',
        'Notebooks stay on the device (private by default) and core features work offline.',
        'Used AI tools to write part of the app, following my design and with my review.',
        'Released a Windows installer; in testing with real users. Google Play: late 2026 or early 2027.',
      ],
      es: [
        'Diseñé la arquitectura de una app de apuntes con IA para universitarios: un solo código en Flutter para Android y Windows.',
        'Programé el servidor en Node.js: la IA y los pagos pasan por él, así ninguna clave va dentro de la app.',
        'Los cuadernos se guardan en el dispositivo (privados por defecto) y lo principal funciona sin internet.',
        'Usé herramientas de IA para escribir parte de la app, con mi diseño y mi revisión.',
        'Instalador para Windows publicado; en pruebas con usuarios reales. Google Play: finales de 2026 o inicios de 2027.',
      ],
    },
  } as CvEntry,

  /** Competition results, newest first (LOGROS.md, 2026-11-10). Feed the résumé + PDF, About, Person.award and llms.txt.
   *  The CTF's score PDFs and question breakdown are never published (scenarios may be reused); teammates stay unnamed. */
  awards: [
    {
      id: 'ctf',
      kind: { en: 'Cybersecurity · incident response', es: 'Ciberseguridad · respuesta a incidentes' },
      summary: {
        en: 'Cybersecurity: investigate attacks by real groups and present them to the judges. Run by the Government of Ontario with Google Mandiant.',
        es: 'Ciberseguridad: investigar ataques de grupos reales y presentarlos a los jueces. Del Gobierno de Ontario con Google Mandiant.',
      },
      highlights: {
        en: ['6th of 81 in the individual round', '3rd of 14 teams on points', 'I built the final presentation'],
        es: ['6.º de 81 en la ronda individual', '3.º de 14 equipos por puntos', 'Hice la presentación final'],
      },
      title: { en: '2nd place overall', es: '2.º lugar general' },
      event: 'Ontario’s Cyber Security CTF Competition: 2026 Edition', // exact name from the certificate (2026-11-17)
      org: { en: 'Government of Ontario with Google Mandiant', es: 'Gobierno de Ontario con Google Mandiant' },
      team: { en: 'team of 5', es: 'equipo de 5' },
      dates: { en: 'Nov 2026', es: 'nov. 2026' },
      bullets: {
        en: [
          'Incident response on real attack groups (FIN11, APT40) with Google SecOps. 6th of 81 in the individual round (18 of 18); 3rd of 14 teams on points.',
          'Built the final presentation, which the judges ranked 2nd overall.',
        ],
        es: [
          'Respuesta a incidentes sobre grupos de ataque reales (FIN11, APT40) con Google SecOps. 6.º de 81 en la ronda individual (18 de 18); 3.º de 14 equipos por puntos.',
          'Hice la presentación final, que los jueces pusieron 2.ª en la general.',
        ],
      },
      schema: '2nd place overall, Ontario’s Cyber Security CTF Competition: 2026 Edition (Ontario’s 2026 Cyber Security Summit; Government of Ontario with Google Mandiant), November 2026',
    },
    {
      id: 'datathon',
      kind: { en: 'Hackathon · data & AI', es: 'Hackathon · datos e IA' },
      summary: {
        en: 'With FixNext, we reached the final round of the IBM track.',
        es: 'Con FixNext llegamos a la ronda final de la categoría IBM.',
      },
      highlights: {
        en: ['My part: repo, hosting and deploys', 'I fixed the Gemini assistant on demo day'],
        es: ['Lo mío: repo, hosting y publicación', 'Arreglé el asistente de Gemini el día de la demo'],
      },
      title: { en: 'Finalist, IBM track', es: 'Finalista, categoría IBM' },
      event: 'Sheridan Datathon 2026',
      org: { en: 'GDG on Campus Sheridan College', es: 'GDG on Campus Sheridan College' },
      team: { en: 'team of 4', es: 'equipo de 4' },
      dates: { en: 'Nov 2026', es: 'nov. 2026' },
      bullets: {
        en: ['Reached the final round with FixNext, which ranks 2026 vulnerabilities by how likely attackers are to use them.'],
        es: ['Llegamos a la ronda final con FixNext, que ordena las vulnerabilidades de 2026 según qué tan probable es que las usen los atacantes.'],
      },
      schema: 'Finalist, IBM track, Sheridan Datathon 2026 (FixNext), November 2026',
    },
  ] as Award[],

  /** Projects in progress for "Coming soon". Empty = one generic, honest card (no invented projects). */
  upcoming: [
    {
      // proyectos/03-corner-store/PLAN.md — planned, not started (2026-11-09). No date until David starts it.
      name: { en: 'Corner Store', es: 'Corner Store' },
      summary: {
        en: 'A cash register for a corner store, in C and by hand, for my PROG24310 class. Eight stages, from pointers to strings.',
        es: 'Una caja registradora para una tienda de barrio, en C y a mano, para la clase PROG24310. Ocho etapas, de punteros a strings.',
      },
      status: { en: 'Planning', es: 'En planeación' },
      stack: ['C', 'gcc', 'CLion'],
    },
  ] as Upcoming[],

  /** Résumé PDFs in /public, exported from the résumé page (npm run resume:pdf). */
  resumePdf: { en: '/David-Rosales-Resume.pdf', es: '/David-Rosales-CV-ES.pdf' } as L,

  /** REAL recommendations only, with written permission (content/07-recommendations.md). Empty = section hidden. */
  recommendations: [] as Recommendation[],

  /** Site-wide FAQ (content/11-faq.md) — feeds FAQPage schema + llms.txt. */
  faq: {
    en: [
      { q: 'When can you start?', a: 'Now. I’m looking for an internship or co-op as soon as possible, to gain experience while I finish my degree (I graduate in April 2029). In the GTA or remote.' },
      { q: 'On site or remote?', a: 'Both. I live in the Toronto area (Oakville): I can come to the office in the GTA, work hybrid or remote.' },
      { q: 'What languages do you code in?', a: 'My strongest are Python, C# and .NET. I’ve also built projects with Flutter, Node.js, JavaScript and SQL, and I’m studying cloud computing.' },
      { q: 'Did you build studIA Notes alone?', a: 'Yes. I designed the app, built the server (including everything around the AI keys) and used AI to write part of the app, reviewing all of it.' },
      { q: 'How do you use AI when you code?', a: 'As a tool. I decide the structure, ask it for specific pieces, review what it writes and can explain every decision.' },
      { q: 'What languages do you speak?', a: 'English and Spanish (bilingual), and basic French.' },
      { q: 'How long is your program’s co-op?', a: 'Between third and fourth year there’s a work term: a four-month summer internship or a paid co-op of up to 16 months.' },
      { q: 'How fast do you reply?', a: 'Within one day. Email david.rosales.dev@gmail.com or message me on LinkedIn.' },
    ],
    es: [
      { q: '¿Cuándo puedes empezar?', a: 'Ya. Busco un internship o co-op lo antes posible, para ganar experiencia mientras termino la carrera (me gradúo en abril de 2029). En el GTA o en remoto.' },
      { q: '¿Presencial o remoto?', a: 'Las dos. Vivo en el área de Toronto (Oakville): puedo ir a la oficina en el GTA, trabajar híbrido o en remoto.' },
      { q: '¿Con qué lenguajes trabajas?', a: 'Lo que mejor manejo es Python, C# y .NET. También he hecho proyectos con Flutter, Node.js, JavaScript y SQL, y estoy estudiando cloud computing.' },
      { q: '¿Hiciste studIA Notes solo?', a: 'Sí. Diseñé la app, programé el servidor (con todo lo de las claves de la IA) y usé IA para escribir parte de la app, revisándolo todo.' },
      { q: '¿Cómo usas la IA para programar?', a: 'Como una herramienta. Yo decido la estructura, le pido piezas concretas, reviso lo que escribe y puedo explicar cada decisión.' },
      { q: '¿Qué idiomas hablas?', a: 'Español e inglés (bilingüe), y francés básico.' },
      { q: '¿Cuánto dura el co-op de tu carrera?', a: 'Entre tercer y cuarto año hay un periodo de trabajo: un internship de cuatro meses en verano o un co-op pagado de hasta 16 meses.' },
      { q: '¿Cuánto tardas en responder?', a: 'Un día como máximo. Escríbeme a david.rosales.dev@gmail.com o por LinkedIn.' },
    ],
  } as L<{ q: string; a: string }[]>,

  analytics: {
    ga4Id: '',      // [TODO] G-XXXXXXXXXX — David's GA4 property (david.rosales.dev@gmail.com). Off until a lawyer reviews the privacy policy (David, 2026-10-22).
    clarityId: '',  // [TODO] Microsoft Clarity project id
    consentRequired: true, // banner for everyone (content/12-legal.md)
  },
};

// ---------- Derived helpers ----------
export const emailHref = `mailto:${site.person.email}`;
/** Forms only render where they can be delivered (Netlify Forms, or a Formspree endpoint on any other host). */
export const formsOn = site.hosting === 'netlify' || Boolean(site.forms.formspree);
export const analyticsOn = Boolean(site.analytics.ga4Id || site.analytics.clarityId);

export type CtaType = 'email' | 'resume' | 'contact' | 'linkedin';

export function absoluteUrl(path = '/') {
  return `${site.url}${path}`;
}

/** URL path of the current page in the routes.ts form: always ends in "/" (no index.html, no .html). */
export function cleanPath(pathname: string) {
  const p = pathname.replace(/index\.html$/, '').replace(/\.html$/, '');
  return p.endsWith('/') ? p : `${p}/`;
}

export const isLang = (x: string): x is Lang => x === 'en' || x === 'es';
