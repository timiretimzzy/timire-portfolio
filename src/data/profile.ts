import type { Evidence, Mechanism } from './types'
import { places } from './places'

export interface ProfileData {
  name: string
  givenName: string
  familyName: string
  location: string
  roles: string[]
  primaryStack: string
  alsoDoes: string[]
  portrait?: string
  voiceLine: string
  contact: Record<string, string>
  companySites: { label: string; href: string; note: string }[]
  interests: string[]
}

export interface ExperienceRecord {
  org: string
  role: string
  period?: string
  place?: string
  notes: string
  evidence: Evidence
}

export interface EducationRecord {
  institution: string
  award: string
  period: string
  note: string
}

/**
 * Identity and contact details. Every value here was supplied by Tawanda.
 * Leave a field `undefined` rather than guessing; components hide empty ones.
 */
export let profile: ProfileData = {
  name: 'Tawanda Timire',
  givenName: 'Tawanda',
  familyName: 'Timire',
  location: 'Harare, Zimbabwe',
  roles: [
    'Software engineer',
    'Data scientist',
    'Founder and Managing Director, FiscalStack Solutions',
  ],
  primaryStack: 'C# / .NET and API development',
  alsoDoes: ['Server administration', 'Data science', 'QA and software testing', 'System architecture', 'Product', 'Running a business'],
  /**
   * Path under public/images/ for your photograph, e.g. 'profile/portrait.jpg'.
   * Leave undefined until a real photograph is supplied.
   */
  portrait: 'profile/tawanda-timire.jpg',
  voiceLine: 'A dossier assembled from repositories, products, writing and the subject’s own account.',
  contact: {
    email: 'tawandattimire@gmail.com',
    phoneDisplay: '+263 78 334 1752',
    phoneHref: 'tel:+263783341752',
    whatsappHref: 'https://wa.me/263783341752',
    github: 'https://github.com/timiretimzzy',
    githubHandle: 'timiretimzzy',
    linkedin: 'https://www.linkedin.com/in/tawanda-timire-91137b149/',
    instagram: 'https://www.instagram.com/timire.tawanda/',
    x: 'https://x.com/timiretimzzy2',
    facebook: 'https://www.facebook.com/tawanda.timire.98',
  },
  companySites: [
    { label: 'fiscalstack.co.zw', href: places.fiscalstackZw, note: 'FiscalStack Solutions, Zimbabwe' },
    { label: 'fiscalstack.co.ls', href: places.fiscalstackLs, note: 'FiscalStack, Lesotho site' },
  ],
  interests: [
    'Technology and software',
    'Data science and predictive analytics',
    'Cricket',
    'Football',
    'Economics and business',
    'African history',
    'Creative writing and humour',
  ],
}

/**
 * Career log. Source: the portfolio context dossier supplied by Tawanda.
 * `evidence: 'stated'` until checked against a CV or records.
 */
export let experience: ExperienceRecord[] = [
  {
    org: 'FiscalStack Solutions',
    role: 'Founder and Managing Director; software developer',
    period: undefined as string | undefined,
    place: 'Harare',
    notes: 'Runs the company and writes much of the software. Product direction, architecture and development across Windows, web and mobile; fiscalisation and payment integration; servers and releases; client onboarding, training and support.',
    evidence: 'stated' as const,
  },
  {
    org: 'BrainStake Technologies',
    role: 'Graduate Trainee, Data and Software Engineering',
    period: '2025',
    place: undefined as string | undefined,
    notes: 'Educational technology; backend and frontend work, data integration on SQL Server, validation, reporting, functional and regression testing in a shared codebase.',
    evidence: 'stated' as const,
  },
  {
    org: 'Axis Solutions Africa',
    role: 'Software Developer and Data Scientist',
    period: '2022–2024',
    place: 'Harare',
    notes: 'C#/.NET and SQL business software around POS and ERP workflows, fiscalisation and integrations, reconciliation, dashboards, data preprocessing, machine-learning prototypes, testing, deployment and support.',
    evidence: 'stated' as const,
  },
  {
    org: 'Brain Bunchy Consultancy',
    role: 'Part-time co-owner; quizmaster, adjudicator, operations',
    period: undefined as string | undefined,
    place: 'Zimbabwe',
    notes: 'School quiz tournaments, educational events, debate and drama programmes, training and adjudication. Took winning students to Botswana as patron.',
    evidence: 'stated' as const,
  },
]

export let education: EducationRecord[] = [
  {
    institution: 'University of Zimbabwe',
    award: 'BSc Honours, Data Science and Systems',
    period: '2021–2025',
    note: 'Dissertation on real-time ODI cricket outcome prediction.',
  },
  {
    institution: 'Namibia University of Science and Technology',
    award: 'BSc Electronics and Telecommunications Engineering (two years, not completed)',
    period: '2018–2020',
    note: 'Completed two years of study before moving to the next stage of his work and training.',
  },
]

/**
 * The six mechanisms of the machine, in index-ring order.
 * The ring is divided into six 60-degree sectors in this order, clockwise.
 */
export let mechanisms: Mechanism[] = [
  {
    id: 'A',
    shortLabel: 'Commerce',
    label: 'Commercial systems',
    partName: 'The Ledger',
    summary: 'Software people pay for and run their businesses on: point of sale, fiscalisation, accounting, integrations.',
  },
  {
    id: 'B',
    shortLabel: 'Architecture',
    label: 'Software architecture',
    partName: 'The Frame',
    summary: 'The structural part: C# and .NET services, APIs, data models and the decisions that hold them together.',
  },
  {
    id: 'C',
    shortLabel: 'Data',
    label: 'Data and research',
    partName: 'The Estimator',
    summary: 'Predictive analytics, feature engineering and the habit of asking what the numbers can actually support.',
  },
  {
    id: 'D',
    shortLabel: 'Testing',
    label: 'Testing and verification',
    partName: 'The Gauge',
    summary: 'QA practice: checking that the thing does what it claims, including when the network, the device or the user misbehaves.',
  },
  {
    id: 'E',
    shortLabel: 'Experiments',
    label: 'Products and experiments',
    partName: 'The Loose Gear',
    summary: 'Games, prototypes and product bets. The part of the machine that is allowed to rattle.',
  },
  {
    id: 'F',
    shortLabel: 'Writing',
    label: 'Writing and teaching',
    partName: 'The Mouthpiece',
    summary: 'Quizmastering, adjudication, educational events and Rumblings of a Fool.',
  },
]

export interface SkillGroup {
  name: string
  items: string[]
  /** Slugs of the sheets where the skill can be seen in use. */
  seenIn: string[]
}

/**
 * The skills register on the About sheet. List only what a project sheet, the
 * career log or the degree can back up.
 */
export const skills: SkillGroup[] = [
  {
    name: 'Desktop software',
    items: ['C#', '.NET 10 and .NET Framework 4.8', 'WPF', 'Windows Forms', 'Electron', 'WebView2', 'Inno Setup installers'],
    seenIn: ['fiscalstack-retail', 'cmd-security-checkout', 'clubstack'],
  },
  {
    name: 'Web and mobile',
    items: ['TypeScript and JavaScript', 'React', 'Preact', 'Vite', 'Tailwind CSS', 'Progressive web apps', 'Expo and React Native'],
    seenIn: ['fiscalstack-web', 'fiscalstack-fieldpos', 'zivvvo'],
  },
  {
    name: 'APIs and back ends',
    items: ['ASP.NET Core', 'Node.js and Express', 'REST API design', 'Sign-in, roles and permissions', 'Multi-tenant systems', 'Offline queues and safe retries'],
    seenIn: ['clubstack', 'fiscalstack-web', 'fiscalstack-online-store'],
  },
  {
    name: 'Databases',
    items: ['PostgreSQL', 'SQL Server', 'SQLite', 'Entity Framework Core', 'Drizzle ORM', 'Supabase', 'Schema design and migrations'],
    seenIn: ['clubstack', 'cmd-security-checkout', 'kombi-empire'],
  },
  {
    name: 'Servers and releases',
    items: ['Linux (Ubuntu)', 'Nginx', 'HTTPS certificates', 'systemd and PM2', 'Scheduled backups and restores', 'Versioned releases and rollback', 'Logs and health checks', 'Git', 'Bash and PowerShell'],
    seenIn: ['server-operations', 'kombi-empire'],
  },
  {
    name: 'Fiscalisation and payments',
    items: ['ZIMRA FDMS', 'RSL e-invoicing, Lesotho', 'Digital signing and certificates', 'Paynow', 'EcoCash and OneMoney', 'Pesepay'],
    seenIn: ['fiscalstack-engine', 'fiscalstack-lesotho', 'paynow-storefronts'],
  },
  {
    name: 'Shop-floor hardware',
    items: ['Receipt printers', 'Barcode scanners', 'Cash drawers', 'Card readers', 'Butchery scale labels', 'Multi-till networks'],
    seenIn: ['fiscalstack-retail', 'butchery-pos', 'cmd-security-checkout'],
  },
  {
    name: 'Testing',
    items: ['xUnit and MSTest', 'Vitest', 'Playwright', 'Integration tests on real databases', 'Acceptance testing', 'Accessibility checks'],
    seenIn: ['cmd-security-checkout', 'clubstack', 'kombi-empire'],
  },
  {
    name: 'Data science',
    items: ['Python', 'pandas and NumPy', 'scikit-learn', 'XGBoost and LightGBM', 'Feature engineering', 'Power BI and DAX', 'Excel and VBA'],
    seenIn: ['cricket-odi-prediction'],
  },
  {
    name: 'Games and 3D',
    items: ['Three.js and WebGL', 'Blender to glTF', 'Simulation design', 'OpenStreetMap data', 'Leaderboards and online tables'],
    seenIn: ['kombi-empire', 'crazy-eights', 'stacked'],
  },
  {
    name: 'Business',
    items: ['Requirements and workflow analysis', 'Pricing and proposals', 'Client onboarding and training', 'Support', 'Running a software company'],
    seenIn: ['fiscalstack', 'brain-bunchy'],
  },
  {
    name: 'Writing and speaking',
    items: ['Technical documentation', 'Essays and humour', 'Quizmastering', 'Debate adjudication', 'Event hosting'],
    seenIn: ['brain-bunchy', 'chaos-cup'],
  },
]

/** What pays the bills and what does not, on the About sheet. */
export const occupations: { title: string; note: string; projects: string[] }[] = [
  {
    title: 'By day',
    note: 'He runs FiscalStack Solutions: tills, fiscalisation, accounting and the systems around them, for businesses in Zimbabwe and Lesotho. He also builds to order for clients, and looks after the servers.',
    projects: ['fiscalstack', 'fiscalstack-web', 'fiscalstack-retail', 'cmd-security-checkout', 'butchery-pos', 'clubstack', 'server-operations'],
  },
  {
    title: 'After hours',
    note: 'Games, study tools, school quizzes, an adult field day and a blog. Nobody asked for most of these. Some have turned into products anyway.',
    projects: ['kombi-empire', 'zivvvo', 'crazy-eights', 'stacked', 'the-interrogation', 'chaos-cup', 'brain-bunchy'],
  },
]

export function replaceProfileContent(content: {
  profile: ProfileData
  experience: ExperienceRecord[]
  education: EducationRecord[]
  mechanisms: Mechanism[]
}) {
  profile = content.profile
  experience = content.experience
  education = content.education
  mechanisms = content.mechanisms
}

export function mechanismById(id: string) {
  return mechanisms.find((m) => m.id === id)
}
