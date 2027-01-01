/**
 * Centralized factual records (IA §12). Add entries here — never type
 * numbers directly into pages. Each record needs a verification status;
 * only VERIFIED records render in production.
 *
 * Arrays are intentionally empty until the institution supplies source
 * documents. Templates are shown in comments.
 */
import type { Approval, InstitutionId, NewsItem, PlacementYear, Stat, Story, TransportRoute, Verification } from './types';

export const approvals: Approval[] = [
  // {
  //   institution: 'polytechnic',
  //   authority: 'AICTE',
  //   programme: 'Diploma in Mechanical Engineering',
  //   recognitionNumber: 'F.No. …',
  //   academicYear: '2026–27',
  //   documentDate: '2026-05-10',
  //   intake: 60,
  //   pdf: '/downloads/approvals/aicte-eoa-2026-27.pdf',
  //   status: 'VERIFIED',
  // },
];

/**
 * Maruthi Polytechnic College placement reports, as published by the college
 * on maruthiinstitutions.org (PDFs copied to public/downloads/placements/).
 */
const report = (y: string) => `/downloads/placements/placement-${y}.pdf`;
const src = 'College placement report (PDF), published on maruthiinstitutions.org';
// Tables on the college's own site, used only where the company rows add up to the stated total (checked Dec 2026).
const webSrc = 'College placement table';

export const placementYears: PlacementYear[] = [
  {
    academicYear: '2025–26',
    placedStudents: 179,
    recruiters: [
      { name: 'Brakes India Ltd., Chennai', placed: 65 },
      { name: 'Turbo Energy Pvt Ltd., Chennai', placed: 48 },
      { name: 'Hyundai WIA India Pvt Ltd', placed: 43 },
      { name: 'Lucas TVS Pvt Ltd., Chennai', placed: 23 },
    ],
    pdf: report('2025-26'),
    source: src,
    status: 'VERIFIED',
  },
  {
    academicYear: '2024–25',
    placedStudents: 215,
    recruiters: [
      { name: 'Brakes India Ltd., Chennai', placed: 85 },
      { name: 'Hyundai WIA India Pvt Ltd', placed: 40 },
      { name: 'India Yamaha Motor Pvt Ltd., Chennai', placed: 37 },
      { name: 'Turbo Energy Pvt Ltd., Chennai', placed: 33 },
      { name: 'Nokia Solutions and Network System', placed: 20 },
    ],
    pdf: report('2024-25'),
    source: src,
    status: 'PENDING',
    note: 'Published report and December 2026 office checklist disagree; awaiting placement cell reconciliation.',
  },
  {
    academicYear: '2023–24',
    placedStudents: 209,
    recruiters: [
      { name: 'Brakes India Pvt Ltd, Chennai', placed: 71 },
      { name: 'Iljin Automotive Pvt Ltd, Chennai', placed: 47 },
      { name: 'Turbo Energy Pvt Ltd, Chennai', placed: 40 },
      { name: 'India Yamaha Motor Pvt Ltd, Chennai', placed: 28 },
      { name: 'Hyundai WIA India Pvt Ltd, Chennai', placed: 23 },
    ],
    pdf: report('2023-24'),
    source: src,
    // The 2023–24 report repeats the 2022–23 figures company for company — confirm with the placement cell.
    status: 'PENDING',
    note: 'Figures identical to 2022–23; confirm before publishing.',
  },
  {
    academicYear: '2022–23',
    placedStudents: 209,
    recruiters: [
      { name: 'Brakes India Ltd., Chennai', placed: 71 },
      { name: 'Iljin Automotive, Chennai', placed: 47 },
      { name: 'Turbo Energy Pvt Ltd., Chennai', placed: 40 },
      { name: 'India Yamaha Motor Pvt Ltd., Chennai', placed: 28 },
      { name: 'Hyundai WIA India Pvt Ltd', placed: 23 },
    ],
    pdf: report('2022-23'),
    source: src,
    status: 'VERIFIED',
  },
  {
    academicYear: '2020–21',
    placedStudents: 470,
    recruiters: [
      { name: 'Hyundai Motors India Pvt Ltd, Chennai', placed: 139 },
      { name: 'Brakes India Ltd., Chennai', placed: 90 },
      { name: 'TVS Motor Company Ltd (Training & Services), Hosur', placed: 59 },
      { name: 'Iljin Automotive, Chennai', placed: 56 },
      { name: 'India Yamaha Motor Pvt Ltd., Chennai', placed: 30 },
      { name: 'Hyundai WIA India Pvt Ltd', placed: 30 },
      { name: 'Tractors and Farm Equipment Ltd (TAFE), Bangalore', placed: 30 },
      { name: 'Bridgestone India Automotive Products Pvt Ltd, Chennai', placed: 19 },
      { name: 'Turbo Energy Pvt Ltd., Chennai', placed: 14 },
      { name: 'Aqua Sub Training Center (Sri Lakshmi Motors), Attur', placed: 3 },
    ],
    pdf: report('2020-21'),
    source: src,
    status: 'VERIFIED',
  },
  {
    academicYear: '2019–20',
    placedStudents: 233,
    recruiters: [
      { name: 'Hyundai Motors Pvt Ltd, Chennai', placed: 54 },
      { name: 'India Yamaha Motor Pvt Ltd, Chennai', placed: 48 },
      { name: 'Brakes India Ltd, Chennai', placed: 46 },
      { name: 'TVS Training & Service, Chennai', placed: 32 },
      { name: 'Avalon Technologies Pvt Ltd, Chennai', placed: 27 },
      { name: 'Bridgestone India Automotive Products Pvt Ltd, Chennai', placed: 13 },
      { name: 'Hyundai WIA India Pvt Ltd', placed: 13 },
    ],
    source: webSrc,
    status: 'VERIFIED',
  },
  {
    academicYear: '2018–19',
    placedStudents: 212,
    recruiters: [
      { name: 'Hyundai Motors Pvt Ltd, Chennai', placed: 81 },
      { name: 'Brakes India Ltd, Chennai', placed: 55 },
      { name: 'Delphi TVS India Ltd, Chennai', placed: 23 },
      { name: 'Yamaha Motors, Chennai', placed: 20 },
      { name: 'Avalon Technologies', placed: 17 },
      { name: 'Hyundai WIA India Pvt Ltd', placed: 14 },
      { name: 'Anand Electronics and Industries Ltd', placed: 2 },
    ],
    source: webSrc,
    status: 'VERIFIED',
  },
  {
    academicYear: '2017–18',
    placedStudents: 227,
    recruiters: [
      { name: 'Hyundai Motors Pvt Ltd, Chennai', placed: 70 },
      { name: 'Delphi TVS India Ltd, Chennai', placed: 43 },
      { name: 'Iljin Automotive Pvt Ltd, Chennai', placed: 41 },
      { name: 'WABCO India Pvt Ltd, Chennai', placed: 23 },
      { name: 'Brakes India Ltd, Chennai', placed: 21 },
      { name: 'Yamaha Motors, Chennai', placed: 18 },
      { name: 'Nokia Solutions and Networking Systems, Chennai', placed: 11 },
    ],
    source: webSrc,
    status: 'VERIFIED',
  },
  {
    academicYear: '2015–16',
    placedStudents: 260,
    recruiters: [
      { name: 'Brakes India Ltd, Chennai', placed: 67 },
      { name: 'Sakthi Auto Components Ltd, Perundurai', placed: 62 },
      { name: 'Hyundai Motors Pvt Ltd, Chennai', placed: 47 },
      { name: 'Alstom Transport India Ltd, Coimbatore', placed: 42 },
      { name: 'WABCO India Pvt Ltd, Chennai', placed: 22 },
      { name: 'Iljin Automotive Pvt Ltd, Chennai', placed: 16 },
      { name: 'Delphi TVS India Ltd, Chennai', placed: 4 },
    ],
    source: webSrc,
    status: 'VERIFIED',
  },
  {
    academicYear: '2014–15',
    placedStudents: 235,
    recruiters: [
      { name: 'Hyundai Motors Pvt Ltd, Chennai', placed: 30 },
      { name: 'Sakthi Auto Components Ltd, Perundurai', placed: 40 },
      { name: 'Iljin Automotive Pvt Ltd, Chennai', placed: 26 },
      { name: 'Delphi (TVS) India Ltd, Chennai', placed: 83 },
      { name: 'Brakes India Ltd, Chennai', placed: 18 },
      { name: 'WABCO India Pvt Ltd, Chennai', placed: 8 },
      { name: 'HCL Service, Chennai', placed: 1 },
      { name: 'HCL, Andromeda and High Tech India Pvt Ltd (combined row)', placed: 20 },
      { name: 'Gestamp Automotive Chennai Pvt Ltd, Sriperumbudur', placed: 9 },
    ],
    source: 'College placement table (legacy website 2014–15 report, checked 1 January 2027)',
    status: 'VERIFIED',
  },
];

/** Group-level stats. Every stat MUST have a context (year) and source. */
export const groupStats: Stat[] = [
  // { number: '1,200+', label: 'Students across four institutions', context: 'Academic year 2026–27', source: 'Admissions office', status: 'PENDING' },
];

export const news: NewsItem[] = [];

export const stories: Story[] = [];

/** Selected routes from the Trust office’s 30 Dec 2026 route list (shared across the group). Buses 22 and 23 are omitted pending the Trust's route-number correction. Confirm all stops and pickup times with the transport desk. */
export const transportRoutes: TransportRoute[] = [
  { institution: 'polytechnic', route: 'Bus 1', areas: ['Kondayampalli', 'Sentharappatti', 'Koodamalai', '74 Krishnapuram', 'Anayampatti', 'Gangavalli', 'Pallakkadu', 'Manjini', 'Valkaradu', 'Attur'], contact: '+91 96552 19493', status: 'VERIFIED' },
  { institution: 'polytechnic', route: 'Bus 2', areas: ['Kallanatham', 'Unathur', 'Siruvachur', 'Anna Nagar', 'Navakkurichi', 'Pattuthurai', 'Thalaivasal'], contact: '+91 96552 19493', status: 'VERIFIED' },
  { institution: 'polytechnic', route: 'Bus 3', areas: ['Elavur', 'Melur', 'Varathappanur', 'Thorasalur', 'Ulagiyanallur', 'Amankalathur', 'Esanthai', 'Pethanur', 'Chinnasalem', 'Ammaiyagaram'], contact: '+91 96552 19493', status: 'VERIFIED' },
  { institution: 'polytechnic', route: 'Bus 4', areas: ['Kadambur', 'Pungavadi', 'Paithur', 'Kudagu', 'Attur Gandhi Park', 'Attur'], contact: '+91 96552 19493', status: 'VERIFIED' },
  { institution: 'polytechnic', route: 'Bus 9', areas: ['Manmalai', 'Sellampattu', 'Kosappadi', 'Arasampattu', 'Poottai', 'Sankarapuram', 'Moorarpalayam', 'Alathur', 'Mamanthur', 'Kallakurichi', 'Thatchur', 'Indhili', 'Ulagankathan', 'Kaniyamoor'], contact: '+91 96552 19493', status: 'VERIFIED' },
  { institution: 'polytechnic', route: 'Bus 14', areas: ['Maravanatham', 'Thodankulam', 'Thagarai', 'Nagakuppam', 'Pandiyankuppam', 'Elavadi', 'Moongilpadi', 'Poosappadi', 'Melnariyappanur', 'Thenponparappi', 'Selliyampalayam', 'Puthur'], contact: '+91 96552 19493', status: 'VERIFIED' },
  { institution: 'polytechnic', route: 'Bus 15', areas: ['Pallakkadu', 'Elango Nagar', 'Uthamedu', 'Sivagangaipuram', 'Vanniyapuram', 'Kalpaganur', 'Ramanaickenpalayam', 'Thannankudipalayam', 'Ammasamuthiram', 'Attur Bypass', 'Ammampalayam', 'Gandhipuram'], contact: '+91 96552 19493', status: 'VERIFIED' },
  { institution: 'polytechnic', route: 'Bus 19', areas: ['Muttal', 'Poomarathupatti', 'Kallathumedu', 'Puthupalam', 'Manivizhundan North Puthur', 'Kumarapalayam', 'Manivizhundan South Puthur', 'Samiyarkinaru', 'Sarvoy'], contact: '+91 96552 19493', status: 'VERIFIED' },
  { institution: 'polytechnic', route: 'Bus 20', areas: ['Govindhampalayam', 'Kambalimedu', 'Ayyanarpalayam', 'Odaikadu', 'Veppampoondi', 'Agaram', 'Thalaivasal'], contact: '+91 96552 19493', status: 'VERIFIED' },
  { institution: 'polytechnic', route: 'Bus 21', areas: ['M. Puthur', 'Kothanur', 'Pattakurichi', 'V. Mottur', 'Vallimathuram', 'Karunthalakurichi', 'V. Mamanthur', 'Velluvadi', 'Kariyanur', 'Googaiyur', 'Pakkampadi', 'Periyeri', 'Nathakkarai'], contact: '+91 96552 19493', status: 'VERIFIED' },
  { institution: 'polytechnic', route: 'Bus 24', areas: ['Idaya College', 'Thottapadi', 'Alambalam', 'Veerapayangaram', 'Kural', 'Kalasamuthiram', 'Thagamtheerthapuram', 'Vasudevanur', 'V. Kootroad'], contact: '+91 96552 19493', status: 'VERIFIED' },
  { institution: 'polytechnic', route: 'Bus 25', areas: ['Navalur', 'Periyapunalvasal', 'Thenkumarai', 'Vadakumarai', 'Sarvoy'], contact: '+91 96552 19493', status: 'VERIFIED' },
  { institution: 'polytechnic', route: 'Bus 26', areas: ['Ariyapalayam', 'Kalarampatti', 'Thennampillaiyur', 'Thalavaipatti', 'Palaniyapuri', 'Narasingapuram', 'Vinayagapuram', 'Gandhi Silai', 'Manthaveli', 'Kollampattarai', 'Leigh Bazaar'], contact: '+91 96552 19493', status: 'VERIFIED' },
  { institution: 'polytechnic', route: 'Bus 27', areas: ['Uppu Odai', 'Kallanatham', 'Settlement', 'Muttal', 'N.K. Colony', 'Ayarpadi', 'Muyalkaradu', 'Periyar Nagar', 'Kattukottai', 'Ajish Nagar'], contact: '+91 96552 19493', status: 'VERIFIED' },
  { institution: 'polytechnic', route: 'Bus 28', areas: ['Manjini', 'Valayamadevi', 'Vadachennimalai', 'Sadhasivapuram', 'Sarvoy', 'Sarvoy Pudhur', 'Samiyarkinaru'], contact: '+91 96552 19493', status: 'VERIFIED' },
  { institution: 'polytechnic', route: 'Bus 29', areas: ['Deviyakurichi', 'Deviyakurichi Erikkarai'], contact: '+91 96552 19493', status: 'VERIFIED' },
  { institution: 'polytechnic', route: 'Bus 32', areas: ['Thammampatti', 'Nayakkenpatti', 'Somampatti', 'Keeripatti', 'Arasanatham', 'Malliyakarai', 'Eachampatti', 'Mottur', 'Thandavarayapuram', 'Housing Board'], contact: '+91 96552 19493', status: 'VERIFIED' },
  { institution: 'polytechnic', route: 'Bus 33', areas: ['Thumbal', 'Edayappati', 'Thandanur', 'Ramanathapuram', 'Belur', 'Thukkiyampalayam', 'Valappadi', 'Periyakrishnapuram', 'P.G. Palayam', 'Manakkadu', 'Gandhi Nagar', 'P.N. Palayam', 'Kalichettiyur', 'Kothampadi', 'Mullaivadi'], contact: '+91 96552 19493', status: 'VERIFIED' },
  { institution: 'polytechnic', route: 'Bus 35', areas: ['Nallur Colony', 'Rajagopalapuram', 'Nathakkadu', 'Kilakkurajapalayam', 'Noothappoor', 'Pagadapadi', 'Vellaiyur', 'Puliyankurichi', 'Sitheri', 'Aragalur', 'T. Puthur', 'Union Office'], contact: '+91 96552 19493', status: 'VERIFIED' },
  { institution: 'polytechnic', route: 'Bus 36', areas: ['Poolambadi', 'Kallappatti', 'Udumpiyam', 'Nallur', 'Veeraganur', 'Ramanathapuram', 'Eluppanatham', 'Odaikadu', 'Kamakkapalayam'], contact: '+91 96552 19493', status: 'VERIFIED' },
  { institution: 'polytechnic', route: 'Bus 38', areas: ['Deviyakurichi'], contact: '+91 96552 19493', status: 'VERIFIED' },
  { institution: 'polytechnic', route: 'Bus 39', areas: ['Eriyur', 'Orathur', 'Asakalathur', 'Adari', 'Vinayanthal', 'Mangalur', 'Kudikadu', 'Siruppakkam', 'Arasangudi', 'Keelkuppam', 'Nainarapalayam', 'V. Alambalam', 'V. Kootroad'], contact: '+91 96552 19493', status: 'VERIFIED' },
  { institution: 'polytechnic', route: 'Bus 40', areas: ['Othiyathur', 'Naduvalur', 'Thedavur', 'Anayampatti Pudhur', 'Chinnapunalvasal', 'Periyapunalvasal', 'Sathappadi', 'Thenkumarai', 'Vadakumarai', 'Sarvoy', 'Sarvoy Pudhur'], contact: '+91 96552 19493', status: 'VERIFIED' },
];

/** Trust founding facts — used on Our Story and Milestones. */
export const trustFacts = {
  // Use a fixed year, never "25+ years" (IA §23).
  foundedYear: { value: '1995', status: 'VERIFIED' as const, source: 'Trust confirmation' },
  trustName: { value: 'Maruthi Educational Trust', status: 'VERIFIED' as const, source: 'maruthiinstitutions.org/about-us (Sep 2026)' },
};

/**
 * Milestones for current institutions.
 */
export const milestones: { year: string; title: string; detail: string; status: Approval['status'] }[] = [
  {
    year: '1995',
    title: 'Maruthi Educational Trust founded',
    detail: 'The Trust was set up to bring higher education within reach of students from nearby villages.',
    status: 'VERIFIED',
  },
  {
    year: '1996–97',
    title: 'Maruthi Polytechnic College begins',
    detail: 'The Trust’s first institution: diploma education in engineering for students from the surrounding rural area.',
    // maruthipolytechnic.com /about-us ("started in the academic year 1996 - 97") and its AICTE page (approval order 1996–1997).
    status: 'VERIFIED',
  },
  {
    year: '2001',
    title: 'Maruthi Higher Secondary School begins',
    detail: 'School education joins the Trust’s work.',
    // Year and name given by the Trust, December 2026.
    status: 'VERIFIED',
  },
  {
    year: '2007',
    title: 'Maruthi College of Education begins',
    detail: 'Teacher education starts with the B.Ed programme, recognised by NCTE (order dated 24 October 2006) and affiliated to the Tamil Nadu Teachers Education University.',
    // maruthicollegeedu.org home page (checked 24 Sep 2026).
    status: 'VERIFIED',
  },
  {
    year: '2020',
    title: 'The school becomes a matriculation school',
    detail: 'Maruthi Higher Secondary School becomes Maruthi Matriculation School.',
    // Given by the Trust, December 2026.
    status: 'VERIFIED',
  },

];

/** Public documents. Only VERIFIED rows are listed on /downloads/. */
export interface DownloadItem {
  title: string;
  institution: InstitutionId | 'group';
  category: 'Placement reports' | 'Approvals' | 'Mandatory disclosures' | 'Prospectus' | 'Forms' | 'Academic calendar' | 'Policies';
  year: string;
  href: string;
  format: string;
  status: Verification;
}

export const downloads: DownloadItem[] = placementYears.filter((y) => y.pdf && y.status === 'VERIFIED').map((y) => ({
  title: `Placement report ${y.academicYear}`,
  institution: 'polytechnic' as const,
  category: 'Placement reports' as const,
  year: y.academicYear,
  href: y.pdf ?? '',
  format: 'PDF',
  status: y.status,
}));
