import type { Programme } from './types';
import { aicteApproval, aicteSource, branchOffice, type BranchSlug } from './polytechnicOffice';

const threeYearDiploma = {
  value: '3 years / 6 semesters (2 years for direct second-year entry)',
  status: 'VERIFIED' as const,
  source: 'Tamil Nadu Polytechnic Academic Regulation 2023 (DoTE)',
};

export interface DiplomaBranch extends Programme {
  slug: BranchSlug;
  interest: string;
  youWillLearn: string[];
  labs: string[];
  lateralSeats: number;
  equipment: string[];
  careers: string[];
  subjects: { second: string[]; third: string[]; electives: string[] };
}

const diploma = (
  slug: BranchSlug,
  officialName: string,
  shortName: string,
  interest: string,
  descriptor: string,
  youWillLearn: string[],
  careers: string[],
  subjects: DiplomaBranch['subjects'],
): DiplomaBranch => ({
  id: `dip-${slug}`,
  slug,
  institution: 'polytechnic',
  officialName,
  shortName,
  descriptor,
  duration: threeYearDiploma,
  entryLevel: 'After Class 10 (first year), or eligible Class 12 or two-year ITI candidates (direct second year)',
  intake: { value: branchOffice[slug].intake, status: 'VERIFIED', source: aicteSource },
  approvalStatus: {
    value: `AICTE Extension of Approval ${aicteApproval.academicYear} (${aicteApproval.date})`,
    status: 'VERIFIED',
    source: aicteSource,
  },
  activeYear: aicteApproval.academicYear,
  url: `/diploma/${slug}/`,
  interest,
  youWillLearn,
  labs: branchOffice[slug].labs,
  lateralSeats: branchOffice[slug].lateral,
  equipment: branchOffice[slug].equipment,
  careers,
  subjects,
});

export const diplomaBranches: DiplomaBranch[] = [
  diploma(
    'mechanical-engineering',
    'Diploma in Mechanical Engineering',
    'Mechanical',
    'Do you like machines and how things are made?',
    'Machines, manufacturing and how things are made.',
    ['Engineering drawing and CAD', 'Machining, welding and fitting', 'Thermal engineering and fluid machines', 'Production planning and quality control'],
    ['Production and maintenance technician', 'CNC operator / programmer', 'Quality inspector', 'Lateral entry to B.E. Mechanical'],
    {
      second: ['Manufacturing Process', 'Strength of Materials', 'Machine Tool Technology', 'Fluid Mechanics', 'Heat Power Engineering', 'Sensors and Actuators'],
      third: ['Elements of Machine Design', 'Industrial Engineering and Management', 'Maintenance, Repairs and Service'],
      electives: ['CNC Programming', 'Industrial Robotics', 'Refrigeration and Air-Conditioning', 'Electric Vehicle Technology', 'Additive Manufacturing'],
    },
  ),
  diploma(
    'electrical-electronics-engineering',
    'Diploma in Electrical and Electronics Engineering',
    'EEE',
    'Are you curious about electrical systems and power?',
    'Power, wiring, motors and electrical systems.',
    ['Electrical circuits and machines', 'Power generation and distribution', 'Wiring, estimation and safety', 'Control systems and PLC basics'],
    ['Electrical technician / supervisor', 'Electrical maintenance technician (plants and buildings)', 'Electrical contracting roles with required licensing and experience', 'Lateral entry to B.E. EEE'],
    {
      second: ['Electrical Machines', 'Electrical Circuit Theory', 'Generation, Transmission and Distribution', 'Microcontroller and Embedded Systems', 'Electrical CAD Design', 'Programming in C'],
      third: ['Power System Protection and Utilization', 'Electric Vehicle Technology', 'Power Electronics', 'PLC and Automation'],
      electives: ['Internet of Things', 'PCB Design', 'Renewable Energy Systems', 'Computer Hardware and Networking'],
    },
  ),
  diploma(
    'electronics-communication-engineering',
    'Diploma in Electronics and Communication Engineering',
    'ECE',
    'Do you enjoy electronics, circuits and communication?',
    'Circuits, devices and communication systems.',
    ['Analog and digital electronics', 'Microcontrollers and embedded basics', 'Communication systems', 'PCB design and troubleshooting'],
    ['Electronics service technician', 'Telecom and networking technician', 'Embedded / assembly technician', 'Lateral entry to B.E. ECE'],
    {
      second: ['Electronic Devices and Circuits', 'Digital Electronics', 'Linear Integrated Circuits', 'Microcontroller', 'Data Communication and Networking', 'Programming in C'],
      third: ['Advanced Communication Systems', 'Mobile Communication', 'Embedded Systems'],
      electives: ['Robotics', 'PCB Design', 'VLSI', 'Artificial Intelligence', 'Industrial IoT'],
    },
  ),
  diploma(
    'automobile-engineering',
    'Diploma in Automobile Engineering',
    'Automobile',
    'Do you love vehicles and how they work?',
    'Engines, vehicle systems and servicing.',
    ['Automotive engines and transmission', 'Vehicle electrical systems', 'Servicing and diagnostics', 'Workshop practice'],
    ['Service technician / advisor at dealerships', 'Workshop supervisor', 'Automotive production roles', 'Lateral entry to B.E. Automobile / Mechanical'],
    {
      second: ['Automotive Engines', 'Automotive Electrical and Electronics Systems', 'Power Units and Transmission', 'Fuels, Combustion and Emission Control', 'Sensors and Actuators', 'Fluid Power Systems'],
      third: ['Vehicle Body Engineering', 'Electric and Hybrid Vehicle Technology', 'Automobile Servicing'],
      electives: ['Two and Three-Wheeler Technology', 'Engine Testing', 'Automotive Safety', 'Earth Moving Equipment'],
    },
  ),
  diploma(
    'computer-engineering',
    'Diploma in Computer Engineering',
    'Computer',
    'Do you like computers and programming?',
    'Programming, hardware and networks.',
    ['Programming in C, Python and Java', 'Web and database basics', 'Computer hardware and networking', 'Operating systems'],
    ['Junior developer / tester', 'Hardware and network support', 'Technical support roles', 'Lateral entry to B.E. CSE / IT'],
    {
      second: ['C Programming', 'Web Designing', 'Operating Systems', 'Computer Networks and Security', 'Data Structures Using Python', 'Java Programming'],
      third: ['Cloud Computing', 'Internet of Things and Digital Twins', 'Computer Hardware and Networking'],
      electives: ['Artificial Intelligence', 'Machine Learning', 'Ethical Hacking', 'Mobile Applications', 'Data Science'],
    },
  ),
  diploma(
    'civil-engineering',
    'Diploma in Civil Engineering',
    'Civil',
    'Are you interested in construction and infrastructure?',
    'Buildings, roads, surveying and construction.',
    ['Surveying and levelling', 'Building materials and construction', 'Structural basics and estimation', 'AutoCAD drafting'],
    ['Site supervisor', 'Surveyor / draughtsperson', 'Quantity and estimation assistant', 'Lateral entry to B.E. Civil'],
    {
      second: ['Construction Materials', 'Surveying Practice', 'Building Planning and Drawing', 'Concrete Technology', 'Transportation Engineering', 'Estimation and Costing'],
      third: ['Design of RCC Structures', 'Computer Applications in Civil Engineering', 'Construction Management and Safety', 'Environmental Engineering'],
      electives: ['Structural Detailing', 'Steel Design'],
    },
  ),
];
