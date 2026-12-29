/**
 * Photography and logos migrated from maruthiinstitutions.org (Sep 2026).
 * Only real campus photos are used — stock images from the old site were
 * left out on purpose. Files live in public/images/ (see scripts/media-map.json).
 */

export interface Photo {
  src: string;
  alt: string;
  /** Only on stock photos (samplePhotos.ts): makes components show the "Sample photo" label. */
  srcset?: string;
}

const p = (src: string, alt: string): Photo => ({ src: `/images/${src}`, alt });

export const photos = {
  campusAerialFront: p('campus/aerial-front.webp', 'Aerial view of the Maruthi campus buildings and grounds, with hills in the background'),
  campusMain: p('campus/main-building.webp', 'Maruthi campus building with palm trees and lawns'),
  campusAerialWide: p('campus/aerial-wide.webp', 'Aerial view of the Maruthi campus on NH 79 near Attur'),
  campusAerialBuses: p('campus/aerial-buses.webp', 'Aerial view of the campus with the Maruthi school and college buses'),
  buses: p('campus/buses.webp', 'Row of Maruthi school and college buses on campus'),
  lobby: p('campus/lobby.webp', 'Reception lobby in a Maruthi campus building'),
  corridor: p('campus/corridor.webp', 'Covered walkway beside a garden on the Maruthi campus'),
  entrance: p('campus/entrance-road.webp', 'Campus entrance from the highway'),

  // Cleaner authentic view of the same school building; keep the original ground-level asset in the archive.
  schoolBuilding: p('campus/aerial-front.webp', 'Aerial view of Maruthi Matriculation Higher Secondary School building and grounds'),
  schoolStudents: p('school/students-group.webp', 'Maruthi school students in uniform'),
  /** The same photo cropped inside the studio backdrop, for the School hero. */
  schoolStudentsHero: p('school/students-group-hero.webp', 'Five Maruthi school students in uniform, smiling with arms folded'),
  schoolReading: p('school/students-reading.webp', 'School students reading together at a desk'),
  schoolStudentCorridor: p('school/student-corridor.webp', 'A smiling school student giving a thumbs-up in a corridor'),
  parentsMeeting: p('school/parents-meeting.webp', 'Parents attending a meeting at Maruthi'),

  polySurveying: p('polytechnic/surveying.webp', 'Diploma students using a surveying instrument outdoors'),
  polyStudents: p('polytechnic/students-walking.webp', 'Polytechnic students walking together on campus'),
  polyComputerLab: p('polytechnic/computer-lab.webp', 'Students working together in a computer lab'),
  polyIndustrialVisit: p('polytechnic/industrial-visit.webp', 'Polytechnic students on an industrial visit to Mettur Thermal Power Station'),
  polyPlacementOffers: p('polytechnic/placement-offers.webp', 'Maruthi Polytechnic College students holding their placement offer letters'),
  polyCampusInterview: p('polytechnic/campus-interview.webp', 'Campus interview session at Maruthi Polytechnic College'),
  polyAlumniMeet: p('polytechnic/alumni-meet.webp', 'Alumni Meet 2024 at Maruthi Polytechnic College'),

  eduBuilding: p('education/building.webp', 'Maruthi College of Education building'),
  eduStudentTeachers: p('education/student-teachers.webp', 'Student-teachers of Maruthi College of Education'),
  eduLanguageLab: p('education/language-lab.webp', 'Language lab with student-teachers at headset stations'),

  // No hotel management photograph yet: the crest stands in until one is supplied.
  hotelCrest: p('logos/hotel-200.webp', 'Maruthi Institute of Hotel Management crest'),

  lifePongal: p('life/pongal.webp', 'Students and staff celebrating Pongal on campus'),
  lifeKabaddi: p('life/kabaddi.webp', 'Maruthi kabaddi team receiving a trophy'),
  lifeFest: p('life/fest.webp', 'Large crowd of students at a Maruthi campus festival'),

  // Department photos from maruthipolytechnic.com, college photos from maruthicollegeedu.org (checked Dec 2026).
  polyAutoServicing: p('polytechnic/automobile-servicing.webp', 'Students working on motorcycles in the automobile workshop'),
  polyAutoEngines: p('polytechnic/automobile-engines.webp', 'Students at the engine benches in the automobile workshop'),
  polyCivilTesting: p('polytechnic/civil-testing.webp', 'Students using a materials testing machine in the civil engineering lab'),
  polyCivilTesting2: p('polytechnic/civil-testing-2.webp', 'Students working at the testing equipment in the civil engineering lab'),
  polyComputerRows: p('polytechnic/computer-lab-rows.webp', 'Rows of students working at computers in the polytechnic computer lab'),
  polyComputerProgramming: p('polytechnic/computer-lab-programming.webp', 'Students at their screens in the polytechnic computer lab'),
  polyElectricalMachines: p('polytechnic/electrical-machines.webp', 'Students taking readings in the electrical machines lab'),
  polyElectricalMachines2: p('polytechnic/electrical-machines-2.webp', 'Students working with electrical machines and control panels in the lab'),
  polyElectronicsBench: p('polytechnic/electronics-bench.webp', 'Two students testing a circuit at an electronics bench'),
  polyElectronicsLab: p('polytechnic/electronics-lab.webp', 'Students at the benches of the electronics lab'),
  polyPhysicsLab: p('polytechnic/physics-lab.webp', 'Students doing physics experiments in the lab'),
  // Office photo from 2016 (sent 28 Dec 2026), replacing an older 2011 shot.
  polyChemistryLab: p('polytechnic/2026/lab-chemistry.webp', 'First-year students doing a chemistry practical in the lab'),
  polyLathes: p('polytechnic/mechanical-lathes.webp', 'Students working at lathes in the mechanical workshop'),
  polyMilling: p('polytechnic/mechanical-milling.webp', 'Students working at machine tools in the mechanical workshop'),
  polyLibrary: p('polytechnic/library.webp', 'Students reading in the polytechnic library'),
  polyBuilding: p('polytechnic/building.webp', 'Maruthi Polytechnic College building and garden'),
  polyAlumniStage: p('polytechnic/alumni-stage.webp', 'Speaker and guests on stage at the polytechnic’s Alumni Meet 2024'),
  polyVisitGroup: p('polytechnic/industrial-visit-group.webp', 'Polytechnic students and staff outside a building on an industrial visit'),
  polyGuidanceHall: p('polytechnic/guidance-hall.webp', 'Polytechnic students listening to a guidance programme in a hall'),
  polyKabaddi: p('polytechnic/kabaddi-team.webp', 'The Maruthi kabaddi team with medals and a trophy'),
  eduIct: p('education/ict-centre.webp', 'ICT resource centre at Maruthi College of Education'),
  eduLanguageRoom: p('education/language-lab-room.webp', 'Language lab at Maruthi College of Education'),
  eduLibrary: p('education/library.webp', 'Library at Maruthi College of Education'),
  eduReadingRoom: p('education/reading-room.webp', 'Reading room at Maruthi College of Education'),
  eduSeminarHall: p('education/seminar-hall.webp', 'Seminar hall at Maruthi College of Education'),
  eduBiologyLab: p('education/biology-lab.webp', 'Student-teachers using microscopes in the biology lab'),
  eduPsychologyLab: p('education/psychology-lab.webp', 'Psychology lab at Maruthi College of Education'),
  eduEnnum: p('news/coe/ennum-2024-certificates.webp', 'Student-teachers with their Ennum Ezhuthum certificates, September 2024'),
  eduNas: p('news/coe/nas-2024-training.webp', 'Student-teachers in training for the National Achievement Survey, November 2024'),
  eduPongal: p('news/coe/pongal-2024-courtyard.webp', 'Student-teachers and staff celebrating Pongal in the college courtyard'),
  eduTour: p('news/coe/ooty-2024.webp', 'Student-teachers on an educational tour to Ooty, April 2024'),
  eduConvocation: p('news/coe/convocation-2026-degree.webp', 'A graduate receiving a degree at the ninth convocation of Maruthi College of Education, July 2026'),
  eduWomensDay: p('news/coe/womens-day-2025-ring.webp', 'Student-teachers around a Women’s Day courtyard drawing, March 2025'),
  treePlanting: p('campus/tree-planting.webp', 'Staff and guests planting a tree on the Maruthi campus'),
  campusGround: p('campus/aerial-ground.webp', 'Aerial view of the campus sports ground and main building, with hills behind'),
  nurseryBuilding: p('school/nursery-building.webp', 'The Maruthi nursery school building'),

  founders: p('about/founders.webp', 'Portraits of the founders of Maruthi Group of Institutions'),
} as const;

/** Each diploma branch in its own lab or workshop: the first is the lead photo. Keyed by branch slug. */
export const branchPhotos: Record<string, [Photo, Photo]> = {
  'mechanical-engineering': [photos.polyLathes, photos.polyMilling],
  'electrical-electronics-engineering': [photos.polyElectricalMachines, photos.polyElectricalMachines2],
  'electronics-communication-engineering': [photos.polyElectronicsBench, photos.polyElectronicsLab],
  'automobile-engineering': [photos.polyAutoServicing, photos.polyAutoEngines],
  'computer-engineering': [photos.polyComputerRows, photos.polyComputerProgramming],
  'civil-engineering': [photos.polyCivilTesting, photos.polySurveying],
};

/** Official logos. Full-size originals sit alongside these small web versions. */
export const logos = {
  group: '/images/logos/group-240.png',
  groupMark: '/images/logos/group-mark.webp',
  groupOnDark: '/images/logos/group-on-dark-240.png',
  school: '/images/logos/school-200.webp',
  polytechnic: '/images/logos/polytechnic-200.webp',
  'college-of-education': '/images/logos/education-200.webp',
  'hotel-management': '/images/logos/hotel-200.webp',
} as const;

// Aerial view of the whole campus, 1200x630, for link previews (WhatsApp, Facebook).
export const ogImage = '/images/og/maruthi-campus.jpg';
export const ogImageAlt = 'Aerial view of the Maruthi campus on NH 79 near Attur';

/** Placement reports published on the old site, newest first. */
export const placementReports = [
  { year: '2025–26', href: '/downloads/placements/placement-2025-26.pdf' },
  { year: '2024–25', href: '/downloads/placements/placement-2024-25.pdf' },
  { year: '2023–24', href: '/downloads/placements/placement-2023-24.pdf' },
  { year: '2022–23', href: '/downloads/placements/placement-2022-23.pdf' },
  { year: '2020–21', href: '/downloads/placements/placement-2020-21.pdf' },
];

/** Photos the polytechnic office sent on 28 Dec 2026: 2026 industrial visits, May 2026 internships and final-year projects. */
const w = (name: string, alt: string): Photo => p(`polytechnic/2026/${name}.webp`, alt);
export const polyWork = {
  visitBrakes1: w('visit-brakes-india-1', 'Second-year Mechanical students on their industrial visit to Brakes India, Chennai, in August 2026'),
  visitBrakes2: w('visit-brakes-india-2', 'Mechanical students with their lecturer during the visit to Brakes India, Chennai'),
  visitSystech1: w('visit-systech-1', 'Second-year Computer and ECE students watching a demonstration during their visit to Systech, Trichy'),
  visitSystech2: w('visit-systech-2', 'Computer and ECE students in the operations room at Systech, Trichy'),
  visitTurbo: w('visit-turbo-energy', 'Second-year Automobile and EEE students outside Turbo Energy, Chennai, in August 2026'),
  internAuto1: w('internship-automobile-1', 'A third-year Automobile student servicing a motorcycle during the May 2026 internship'),
  internAuto2: w('internship-automobile-2', 'An Automobile student working on a motorcycle on a service ramp during the internship'),
  internMech1: w('internship-mechanical-1', 'A Mechanical student checking the underside of a car on a lift during the internship'),
  internMech2: w('internship-mechanical-2', 'A Mechanical student working in a car’s engine bay during the internship'),
  projectEce: w('project-ece-footstep-power', 'Footstep power generation project with its RFID reader and control boards, built by ECE students'),
  projectEee: w('project-eee-medicine-dispenser', 'Automatic medicine dispenser built by EEE students, with its rotating tray and control board'),
  projectMech: w('project-mech-coconut-dehusker', 'Pneumatic coconut de-husking machine built by Mechanical students'),
  projectAuto: w('project-auto-solar-ev-charging', 'Solar-powered EV charging station built by Automobile students'),
};

/** Which of those photos show on each branch page. */
export const branchWorkPhotos: Record<string, { project?: Photo; visit?: Photo; internship?: Photo }> = {
  'mechanical-engineering': { project: polyWork.projectMech, visit: polyWork.visitBrakes1, internship: polyWork.internMech2 },
  'automobile-engineering': { project: polyWork.projectAuto, visit: polyWork.visitTurbo, internship: polyWork.internAuto2 },
  'electrical-electronics-engineering': { project: polyWork.projectEee, visit: polyWork.visitTurbo },
  'electronics-communication-engineering': { project: polyWork.projectEce, visit: polyWork.visitSystech1 },
  'computer-engineering': { visit: polyWork.visitSystech2 },
};

/** Lab photos the office sent on 28 Dec 2026 that the site did not have yet (the rest were already in use). */
export const branchLabPhotos: Record<string, Photo[]> = {
  'mechanical-engineering': [
    w('lab-mech-cnc', 'CNC lathe and CNC milling trainers with their computers in the CNC lab'),
    w('lab-mech-process-automation', 'Workstations in the process automation lab'),
  ],
  'electrical-electronics-engineering': [
    w('lab-eee-machines', 'Motors and machine test benches in the electrical machines lab'),
    w('lab-eee-cad', 'Students at computers in the EEE CAD lab'),
  ],
  'electronics-communication-engineering': [w('lab-ece-electronics', 'Benches with oscilloscopes and power supplies in the electronics lab')],
  'civil-engineering': [w('lab-civil-hydraulics', 'Students taking readings at the hydraulics lab equipment')],
};
