/**
 * Maruthi Polytechnic College: facts supplied by the college office in
 * December 2026, for the website.
 *
 * - AICTE Extension of Approval 2026–27 (letter dated 16 March 2026)
 * - The office's "Website information details" checklist (branches, seats,
 *   eligibility, documents, labs, equipment, projects, visits, B.E. progression)
 */

export const aicteSource = 'AICTE Extension of Approval 2026–27, dated 16 March 2026';
export const officeSource = 'Polytechnic office, website information checklist (December 2026)';

export const aicteApproval = {
  academicYear: '2026–27',
  date: '16 March 2026',
  fileNo: 'Southern/1-46222542328/2026/EOA',
  permanentId: '1-429826871',
  applicationId: '1-46222542328',
  doteCode: '508',
  doteDirectoryUrl: 'https://www.dte.tn.gov.in/self-financing-polytechnic-colleges',
  institution: 'Maruthi Polytechnic College',
  trust: 'Maruthi Educational Trust',
  type: 'Private, self-financing',
  region: 'Southern',
  established: '1996',
  affiliation: 'Directorate of Technical Education, Chennai',
  address: 'Manivizhundan South Post, Attur, Salem, Tamil Nadu 636121',
};

/** When admissions open, from the office checklist. */
export const admissionOpens = 'first week of May';

export type BranchSlug =
  | 'civil-engineering'
  | 'mechanical-engineering'
  | 'automobile-engineering'
  | 'electrical-electronics-engineering'
  | 'electronics-communication-engineering'
  | 'computer-engineering';

export interface Visit {
  /** Which year's students went. */
  year: 'Second year' | 'Third year';
  kind: 'Industrial visit' | 'Internship' | 'Training';
  where: string;
  when: string;
  duration: string;
}

export interface BranchOffice {
  /** Course name as written on the AICTE approval. */
  aicteCourse: string;
  /** Approved intake, 2025–26 and 2026–27 (unchanged). */
  intake: number;
  /** Direct second-year (lateral entry) seats: 10% of the intake. */
  lateral: number;
  labs: string[];
  equipment: string[];
  project: { title: string; text: string };
  visits: Visit[];
}

const may2026 = '14 to 28 May 2026';

export const branchOffice: Record<BranchSlug, BranchOffice> = {
  'civil-engineering': {
    aicteCourse: 'Civil Engineering',
    intake: 60,
    lateral: 6,
    labs: ['Estimation and Costing Lab', 'Surveying Practice Lab', 'Hydraulics Lab', 'Material Testing Lab', 'Concrete Technology Lab', 'Construction Practice Lab'],
    equipment: ['Universal Testing Machine', 'Rockwell Hardness Testing Machine', 'Reciprocating pump', 'Centrifugal pump', 'Venturi meter', 'Pelton wheel', 'Francis turbine'],
    project: { title: 'Design, planning and analysis of a greenhouse building', text: 'A greenhouse planned to give crops a controlled environment while using water, energy and materials carefully.' },
    visits: [{ year: 'Second year', kind: 'Industrial visit', where: 'Sathanoor Dam, Thiruvannamalai', when: '11 September 2026', duration: 'One day' }],
  },
  'mechanical-engineering': {
    aicteCourse: 'Mechanical Engineering',
    intake: 120,
    lateral: 12,
    labs: ['Machine Shop', 'Thermal Engineering Lab', 'Metrology and Measurement Lab', 'Welding Technology Lab', 'CNC Lab', 'CAD and SolidWorks Practical Lab', 'Process Automation Lab', 'Refrigeration and Air Conditioning Lab'],
    equipment: ['Lathes (3-jaw and 4-jaw)', 'Drilling machine', 'Milling machine', 'Grinding machine', 'Arc, gas, spot, TIG and MIG welding', 'Universal bevel protractor', 'Vernier height gauge', 'Petrol and diesel engines', 'CNC lathe and milling machine', '3D printer', 'Pneumatic and hydraulic automation'],
    project: { title: 'Pneumatic coconut de-husking machine', text: 'A machine that uses compressed air to remove coconut husks safely and at low cost.' },
    visits: [
      { year: 'Second year', kind: 'Industrial visit', where: 'Brakes India Pvt Ltd, Chennai', when: '8 August 2026', duration: 'One day' },
      { year: 'Third year', kind: 'Internship', where: 'Saravana TVS, Attur; Rajalakshmi Motors, Chinnasalem; SM Cars, Kallakurichi', when: may2026, duration: '15 days' },
    ],
  },
  'automobile-engineering': {
    aicteCourse: 'Automobile Engineering',
    intake: 60,
    lateral: 6,
    labs: ['Automobile Servicing Practical', 'Two and Three Wheeler Technology Lab', 'Electric and Hybrid Vehicle Technology Lab', 'Automotive Electrical and Electronics Systems Lab'],
    equipment: ['Wheel alignment kit', 'Wheel balancing kit', 'Buck converter and inverter', 'Two-wheeler wiring harness kit', 'Electric three-wheeler'],
    project: { title: 'Solar-powered EV charging station', text: 'A charging station that uses solar energy to charge electric vehicles and cut grid electricity use.' },
    visits: [
      { year: 'Second year', kind: 'Industrial visit', where: 'Turbo Energy Pvt Ltd, Chennai', when: '8 August 2026', duration: 'One day' },
      { year: 'Third year', kind: 'Internship', where: 'Saravana TVS, Attur; Rajalakshmi Motors, Chinnasalem; SM Cars, Kallakurichi', when: may2026, duration: '15 days' },
    ],
  },
  'electrical-electronics-engineering': {
    aicteCourse: 'Electrical and Electronics Engineering',
    intake: 60,
    lateral: 6,
    labs: ['Electrical Machines Lab', 'Microcontroller Lab', 'EEE CAD Lab', 'Servicing and Appliances Practical Lab'],
    equipment: ['Three-phase motor', 'Three-phase alternator', 'Single-phase motor', 'Slip-ring induction motor', 'Synchronous motor', 'Water heater', 'Microwave ovens', 'Induction stove', 'Microcontroller kit'],
    project: { title: 'Automatic medicine dispenser for patients', text: 'A device that releases prescribed medicines at the scheduled times, so patients take them on time.' },
    visits: [
      { year: 'Second year', kind: 'Industrial visit', where: 'Turbo Energy Pvt Ltd, Chennai', when: '8 August 2026', duration: 'One day' },
      { year: 'Third year', kind: 'Internship', where: 'KS Transformers and Engineering Works, Manjini', when: may2026, duration: '15 days' },
    ],
  },
  'electronics-communication-engineering': {
    aicteCourse: 'Electronics and Communications Engineering',
    intake: 60,
    lateral: 6,
    labs: ['Electronic Devices and Circuits Lab', 'VLSI Lab', 'Communication Engineering Lab', 'Electrical Circuits and Machines Lab', 'Measuring Instruments and Sensors Lab', 'Embedded Systems Lab', 'Digital Electronics Lab'],
    equipment: ['Digital storage oscilloscope (DSO)', 'Cathode ray oscilloscope (CRO)', 'Regulated power supply', 'Embedded kit', 'Digital trainer kit', 'Strain gauge kit', 'LVDT kit', 'Maxwell bridge kit', 'VLSI kit'],
    project: { title: 'Footstep power generation with RFID-based charging', text: 'Floor panels that turn footsteps into electricity, with an RFID card deciding who can use it to charge small devices.' },
    visits: [
      { year: 'Second year', kind: 'Industrial visit', where: 'Systech Pvt Ltd, Trichy', when: '5 August 2026', duration: 'One day' },
      { year: 'Third year', kind: 'Internship', where: 'KS InfoTech, Thiruchengode', when: may2026, duration: '15 days' },
    ],
  },
  'computer-engineering': {
    aicteCourse: 'Computer Engineering',
    intake: 60,
    lateral: 6,
    labs: ['Software Lab (operating systems, Java, Python, C programming and web designing)', 'Hardware Lab'],
    equipment: ['Desktop computers', 'High-speed internet', 'Servers', 'Network switches and routers', 'Printers and scanners', 'LCD projector', 'UPS and power backup', 'Licensed software and programming tools'],
    project: { title: 'Bank loan approval analysis and prediction', text: 'A data science model that studies applicants’ financial details and predicts whether a loan is likely to be approved.' },
    visits: [
      { year: 'Second year', kind: 'Industrial visit', where: 'Systech Pvt Ltd, Trichy', when: '5 August 2026', duration: 'One day' },
      { year: 'Third year', kind: 'Training', where: 'AI tools and prompt engineering, CADD Centre, Salem', when: may2026, duration: '15 days' },
    ],
  },
};

export const totalIntake = Object.values(branchOffice).reduce((s, b) => s + b.intake, 0);
export const totalLateral = Object.values(branchOffice).reduce((s, b) => s + b.lateral, 0);

/** First-year (General Engineering) labs, common to every branch. */
export const firstYearLabs: { lab: string; equipment: string[] }[] = [
  { lab: 'English Communication Lab', equipment: ['Computers with headphones and microphones', 'Language learning software', 'LCD projector'] },
  { lab: 'Engineering Physics Lab', equipment: ['Vernier calipers and screw gauges', 'Spectrometers', 'Optical bench'] },
  { lab: 'Engineering Chemistry Lab', equipment: ['pH meter', 'Glass apparatus'] },
  { lab: 'Basic Engineering Practice Lab', equipment: ['Bench vices and work benches', 'Drilling machine', 'Welding equipment'] },
  { lab: 'Drafting Practice Lab', equipment: ['Drawing boards with mini drafters', 'Drawing instruments', 'CAD workstations'] },
];

/** Diploma holders who joined B.E./B.Tech, by diploma batch (all six branches), from the office checklist. */
export const beProgression = {
  batches: ['2023–24', '2024–25', '2025–26'],
  colleges: [
    { name: 'Anna University, Chennai', counts: [4, 7, 4] },
    { name: 'PSG College of Technology, Coimbatore', counts: [4, 3, 1] },
    { name: 'VIT, Vellore', counts: [3, 4, 1] },
    { name: 'Coimbatore Institute of Technology', counts: [4, 6, 3] },
    { name: 'Kumaraguru College of Technology, Coimbatore', counts: [2, 3, 2] },
  ],
};
export const beTotals = beProgression.batches.map((_, i) => beProgression.colleges.reduce((s, c) => s + c.counts[i], 0));
