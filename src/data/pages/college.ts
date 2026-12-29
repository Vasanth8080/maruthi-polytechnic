/**
 * Pages that belong on the college's own website and not on the group site:
 * about the college, leadership, faculty, campus life, scholarships and the
 * statutory pages (AICTE, committees, mandatory disclosure).
 *
 * Sources: the AICTE Extension of Approval 2026–27, the office's website
 * checklist and staff details 2026–27 (December 2026), and the college's own
 * earlier site maruthipolytechnic.com (read 29 Dec 2026) for the history,
 * vision and mission, the principal's message and the committee duties.
 * Anything not confirmed is a need in ../needs.ts, shown only on previews.
 */
import type { Block, PageContent } from './types';
import { photos, polyWork } from '../media';
import { diplomaBranches } from '../programmes';
import {
  aicteApproval,
  aicteSource,
  branchOffice,
  experience,
  firstYearLabs,
  staffIn,
  staffSource,
  teachingStaff,
  totalIntake,
  totalLateral,
  type BranchSlug,
  type StaffMember,
} from '../polytechnicOffice';
import { aicteHistoricalApprovals, disclosureSummary, statutoryCommittees } from '../disclosures';
import { hostel } from '../hostel';

const enquiry = { label: 'Admission Enquiry', href: '/admissions/#enquire' };
const visit = { label: 'Visit campus', href: '/contact/' };
const about = { label: 'About', href: '/about/' };
const disclosures = { label: 'Mandatory Disclosure', href: '/mandatory-disclosure/' };

const office = Object.entries(branchOffice) as [BranchSlug, (typeof branchOffice)[BranchSlug]][];
const list = (xs: string[]) => xs.join(', ');
const deptName = (slug: string) => diplomaBranches.find((b) => b.slug === slug)?.officialName.replace('Diploma in ', '') ?? slug;
const branchLink = (slug: string) => {
  const b = diplomaBranches.find((x) => x.slug === slug);
  return b ? `<a href="${b.url}">${b.officialName}</a>` : slug;
};
const staffRow = (m: StaffMember) => [`${m.name}<br><small>${m.qualification}</small>`, m.subject ? `${m.designation} (${m.subject})` : m.designation, experience(m)];
const staffHead = ['Name and qualification', 'Designation', 'Experience'];
const principal = staffIn('principal')[0];
const ok = (value: string) => ({ value, status: 'VERIFIED' as const });

/** Faculty grouped the way parents look for it: by the branch they are choosing. */
export const facultyGroups = [
  { title: 'Principal', rows: staffIn('principal').map(staffRow) },
  ...office.map(([slug]) => ({ title: deptName(slug), rows: staffIn(slug).map(staffRow) })),
  { title: 'General Engineering (first-year subjects)', rows: staffIn('general').map(staffRow) },
  { title: 'Library, physical education and lab staff', rows: [...staffIn('support'), ...staffIn('technical')].map(staffRow) },
].filter((g) => g.rows.length > 0);

const facultyTable = (id: string, variant?: 'alt'): Block => ({
  kind: 'table',
  id,
  title: `Faculty, ${aicteApproval.academicYear}`,
  intro: `${teachingStaff.length} teaching staff across the six branches and General Engineering, which teaches the first-year subjects. Experience is in years and months, as given by the college office.`,
  variant,
  head: staffHead,
  groups: facultyGroups,
  note: `Source: ${staffSource}.`,
  needs: ['poly-staff-names', 'poly-civil-staff', 'poly-disclosure-extra'],
});

const approvalFacts: Block = {
  kind: 'facts',
  title: 'Approval',
  rows: [
    { label: 'Approved by', value: ok(`All India Council for Technical Education (AICTE): Extension of Approval for ${aicteApproval.academicYear}`) },
    { label: 'Date of approval', value: ok(aicteApproval.date) },
    { label: 'File number', value: ok(aicteApproval.fileNo) },
    { label: 'AICTE permanent ID', value: ok(aicteApproval.permanentId) },
    { label: 'AICTE application ID', value: ok(aicteApproval.applicationId) },
    { label: 'AICTE region', value: ok(aicteApproval.region) },
    { label: 'Run by', value: ok(aicteApproval.trust) },
    { label: 'Type', value: ok(aicteApproval.type) },
    { label: 'Established', value: ok(aicteApproval.established) },
    { label: 'Affiliated to', value: ok(aicteApproval.affiliation) },
    { label: 'DoTE college code', value: ok(aicteApproval.doteCode) },
    { label: 'Address on the approval', value: ok(aicteApproval.address) },
  ],
};

const intakeTable = (variant?: 'alt'): Block => ({
  kind: 'table',
  id: 'intake',
  title: 'Approved courses and intake',
  intro: 'All six are three-year diploma programmes. The approved intake is the same for 2025–26 and 2026–27.',
  variant,
  head: ['Diploma in', 'Intake 2025–26', 'Intake 2026–27', 'Direct second year'],
  rows: office.map(([slug, o]) => [branchLink(slug), String(o.intake), String(o.intake), String(o.lateral)]),
  foot: ['Total', String(totalIntake), String(totalIntake), String(totalLateral)],
  note: `Direct second-year seats are 10% of each branch’s intake, for Class 12 and ITI students. Admission follows the rules of the Directorate of Technical Education, Tamil Nadu, including reservation. Source: ${aicteSource}.`,
});

const labsTable: Block = {
  kind: 'table',
  id: 'infrastructure',
  title: 'Labs and workshops by department',
  head: ['Department', 'Labs and workshops'],
  rows: [...office.map(([slug, o]) => [deptName(slug), list(o.labs)]), ['General Engineering (first year)', list(firstYearLabs.map((l) => l.lab))]],
  note: 'Major equipment for each branch is on its programme page. <a href="/facilities/">See the labs and workshops</a>.',
};

const officialSources: Block = {
  kind: 'sources',
  intro: 'The approval can be checked on the AICTE website with the permanent ID above, and the college code in the DoTE directory.',
  items: [
    { label: 'AICTE: approved institutions', href: 'https://www.aicte-india.org/' },
    { label: 'DoTE self-financing polytechnic directory (college code 508)', href: aicteApproval.doteDirectoryUrl },
  ],
};

export const collegePages: PageContent[] = [
  {
    path: '/about/',
    title: 'About the College',
    description: 'Maruthi Polytechnic College near Attur, Salem: started in 1996–97 by the Maruthi Educational Trust to bring technical education to rural students. AICTE approved, DoTE code 508.',
    heading: 'Technical education for rural students, since 1996',
    lede: 'Maruthi Polytechnic College was the first institution the Maruthi Educational Trust started. It opened in the 1996–97 academic year to give students from the villages around Attur a technical education close to home.',
    photo: photos.polyBuilding,
    primary: enquiry,
    secondary: visit,
    blocks: [
      {
        kind: 'prose',
        title: 'How the college began',
        paras: [
          'The Maruthi Educational Trust was formed in 1996 to start educational institutions in the Attur and Thalaivasal area. Its first was this polytechnic. The Trust later started Maruthi Matriculation Higher Secondary School and Maruthi College of Education on the same campus.',
          'The aim then is the aim now: to give young people from rural families a practical technical education, so that they can become skilled technicians for a growing industry, or go on to an engineering degree.',
          'The Trust offers fee concessions to students from families who find the fees hard, considered case by case, and recognises students who do well.',
        ],
      },
      {
        kind: 'highlights',
        title: 'The college today',
        variant: 'alt',
        items: [
          { title: 'Six branches', text: 'Mechanical, Electrical & Electronics, Electronics & Communication, Automobile, Computer and Civil Engineering.' },
          { title: `${totalIntake} first-year seats`, text: `Approved by AICTE for ${aicteApproval.academicYear}, plus ${totalLateral} direct second-year seats.` },
          { title: 'DoTE college code 508', text: `Affiliated to the ${aicteApproval.affiliation}.` },
          { title: `${teachingStaff.length} teaching staff`, text: 'In the six branches and the General Engineering department that teaches the first year.' },
        ],
      },
      {
        kind: 'links',
        title: 'More about the college',
        items: [
          { label: 'Vision & Mission', href: '/about/vision-mission/', text: 'What the college sets out to do for its students.' },
          { label: 'Leadership', href: '/about/leadership/', text: 'The Principal and the Trust that runs the college.' },
          { label: 'Faculty', href: '/faculty/', text: 'Every teacher, by branch, with qualification and experience.' },
          { label: 'Campus Life', href: '/campus-life/', text: 'NSS, Youth Red Cross, Red Ribbon Club, sports and hostel.' },
          { label: 'AICTE Approvals', href: '/aicte/', text: `The ${aicteApproval.academicYear} approval and earlier approval orders.` },
          { label: 'Maruthi Institutions', href: 'https://maruthiinstitutions.org/', text: 'The group of institutions on the Maruthi campus.' },
        ],
      },
    ],
  },

  {
    path: '/about/vision-mission/',
    title: 'Vision & Mission',
    parent: about,
    description: 'The vision and mission of Maruthi Polytechnic College, Attur: practical, value-based technical education for rural students.',
    heading: 'Transform knowledge to work',
    lede: 'The college’s vision and mission, as the college has published them.',
    photo: photos.polyStudents,
    blocks: [
      {
        kind: 'prose',
        title: 'Vision',
        paras: [
          'To redefine the scope of higher education by infusing into each of our pursuits initiatives that encourage intellectual, emotional, social and spiritual growth, thereby nurturing a generation of committed, knowledgeable and socially responsible citizens.',
        ],
      },
      {
        kind: 'list',
        title: 'Mission',
        variant: 'alt',
        items: [
          'Ensure a state-of-the-art learning experience',
          'Espouse value-based education',
          'Empower rural education',
          'Instil the spirit of entrepreneurship and enterprise',
          'Create a resource pool of socially responsible citizens',
          'Identify the inherent talents of students and give them a platform to show them',
          'Provide industry-oriented quality education and training',
          'Provide a holistic environment for overall personal development',
          'Help every student reach their full potential',
        ],
      },
      {
        kind: 'links',
        items: [
          { label: 'About the College', href: '/about/' },
          { label: 'Learn by Doing', href: '/learn-by-doing/' },
          { label: 'Projects & Industry', href: '/projects-industry/' },
        ],
      },
    ],
  },

  {
    path: '/about/leadership/',
    title: 'Leadership',
    parent: about,
    description: `Leadership of Maruthi Polytechnic College: Principal ${principal?.name ?? ''} and the Maruthi Educational Trust.`,
    heading: 'Who leads the college',
    lede: 'The college is run by the Maruthi Educational Trust. The Principal leads the teaching staff and the day-to-day work of the college.',
    photo: photos.polyGuidanceHall,
    blocks: [
      {
        kind: 'prose',
        id: 'principal',
        title: principal ? `Principal: ${principal.name}, ${principal.qualification}` : 'Principal',
        paras: [
          ...(principal ? [`${principal.name} has ${experience(principal)} of experience in technical education.`] : []),
          'The Principal’s message to students puts their academic success alongside their social and emotional well-being. The college prepares students for work or for further study, with qualified and dedicated faculty, well-equipped laboratories, a seminar hall, an auditorium, a library and a computer lab with internet access.',
        ],
        needs: ['poly-principal'],
      },
      {
        kind: 'prose',
        id: 'trust',
        title: 'The Maruthi Educational Trust',
        variant: 'alt',
        paras: [
          'The Trust was formed in 1996 and runs the polytechnic, Maruthi Matriculation Higher Secondary School and Maruthi College of Education on the Maruthi campus near Attur. Its members come from farming, industry and teaching.',
          'The names of the current office-bearers will be added here once the Trust confirms them.',
        ],
        needs: ['trust-leadership'],
      },
      {
        kind: 'links',
        items: [
          { label: 'Faculty', href: '/faculty/', text: 'Heads of department and teaching staff for each branch.' },
          { label: 'Statutory Committees', href: '/committees/', text: 'Anti-ragging, grievance, ICC and SC/ST committees.' },
          { label: 'Maruthi Institutions', href: 'https://maruthiinstitutions.org/', text: 'The group of institutions on the Maruthi campus.' },
        ],
      },
    ],
  },

  {
    path: '/faculty/',
    title: 'Faculty',
    parent: about,
    description: `Faculty of Maruthi Polytechnic College for ${aicteApproval.academicYear}: name, qualification, designation and experience of every teacher, by branch.`,
    heading: 'Meet the people who teach',
    lede: `Every branch has its own Head of Department and lecturers. First-year subjects (English, Tamil, physics, chemistry and mathematics) are taught by the General Engineering department.`,
    photo: photos.polyComputerProgramming,
    primary: visit,
    secondary: enquiry,
    blocks: [facultyTable('faculty')],
    cta: { headline: 'Want to meet the faculty?', text: 'Visit with your parents and talk to the head of the branch you are interested in.', primary: visit, secondary: enquiry },
  },

  {
    path: '/campus-life/',
    title: 'Campus Life',
    description: 'Life at Maruthi Polytechnic College: NSS, Youth Red Cross, Red Ribbon Club, sports, industrial visits, alumni meets and hostel accommodation.',
    heading: 'More than *classrooms*',
    lede: 'Service schemes, sports, industrial visits and alumni meets give students room to grow beyond the syllabus.',
    photo: photos.polyKabaddi,
    blocks: [
      {
        kind: 'prose',
        id: 'nss',
        title: 'National Service Scheme (NSS)',
        paras: [
          'NSS is a Government of India programme, run by the Department of Youth Affairs and Sports since 1969. Students take part in service in the villages around the college, and learn to understand a community’s needs and work on them together.',
          'It builds confidence, leadership, discipline and a sense of civic responsibility.',
        ],
        needs: ['poly-clubs'],
      },
      {
        kind: 'cards',
        cols: 2,
        variant: 'alt',
        title: 'Youth Red Cross and Red Ribbon Club',
        items: [
          { title: 'Youth Red Cross (YRC)', text: '<span id="yrc"></span>Promotes health and hygiene and service to others, and builds a spirit of service and duty, with friendship towards all.' },
          { title: 'Red Ribbon Club (RRC)', text: '<span id="rrc"></span>Spreads awareness of HIV/AIDS and safe blood donation, with a focus on reaching the villages through students.' },
        ],
        needs: ['poly-clubs'],
      },
      {
        kind: 'photos',
        title: 'Moments from the year',
        photos: [
          { photo: photos.polyKabaddi, caption: 'The polytechnic kabaddi team' },
          { photo: polyWork.visitBrakes2, caption: 'Industrial visit to Brakes India, Chennai, 2026' },
          { photo: photos.polyAlumniMeet, caption: 'Alumni Meet 2024' },
          { photo: photos.polyPlacementOffers, caption: 'Students with their offer letters' },
          { photo: photos.lifePongal, caption: 'Pongal celebrations on campus' },
          { photo: photos.treePlanting, caption: 'Tree planting on campus' },
        ],
        needs: ['gallery-photos'],
      },
      {
        kind: 'prose',
        id: 'hostel',
        title: 'Hostel accommodation',
        variant: 'alt',
        paras: [
          `Hostel arrangements are provided for students of the polytechnic. ${hostel.separate} ${hostel.college}`,
          'Before admission, ask the office about room availability, fees, meals and supervision.',
        ],
      },
    ],
  },

  {
    path: '/scholarships/',
    title: 'Scholarships',
    parent: { label: 'Admissions', href: '/admissions/' },
    description: 'Scholarships diploma students at Maruthi Polytechnic College may be eligible for (AICTE Pragati and Saksham, Tamil Nadu schemes), Trust fee concessions and the documents you usually need.',
    heading: 'Understand the support you may be eligible for',
    lede: 'Scholarships depend on your community, family income and the scheme rules for that year. We help eligible students with the documents and the application.',
    photo: photos.polyLibrary,
    primary: { label: 'Ask about scholarships', href: '/contact/' },
    secondary: enquiry,
    blocks: [
      {
        kind: 'prose',
        title: 'Fee concessions from the Trust',
        paras: [
          'The Trust considers fee concessions case by case. There is no fixed mark that guarantees one.',
          'Talk to the admissions office before you pay any fee. Bring the student’s mark sheets and, if you have one, an income certificate. Ask for the decision in writing.',
        ],
      },
      {
        kind: 'cards',
        title: 'Schemes diploma students often ask about',
        cols: 2,
        items: [
          { title: 'AICTE Pragati for girls in diploma programmes', text: '₹50,000 a year for eligible girls in AICTE-approved diploma programmes, for family incomes up to ₹8 lakh a year. Applied for on the National Scholarship Portal.' },
          { title: 'AICTE Saksham for students with disabilities', text: 'For diploma students with a disability of 40% or more at AICTE-approved institutions. Applied for on the National Scholarship Portal.' },
          { title: 'Pudhumai Penn and Tamil Pudhalvan', text: '₹1,000 a month from the Tamil Nadu Government for girls (Pudhumai Penn) and boys (Tamil Pudhalvan) in higher education who studied Classes 6 to 12 in government schools, or in Tamil medium at government-aided schools. If you are joining a diploma after Class 10, ask us to check this year’s rule first.' },
          { title: 'Tamil Nadu post-matric scholarships', text: 'State scholarships for eligible students of various communities, for courses after Class 10 such as polytechnic diplomas. Apply through the portal named in that year’s notice.' },
          { title: 'Central scholarships for minorities', text: 'Post-matric scholarships for eligible minority students on the National Scholarship Portal.' },
        ],
        needs: ['scholarship-desk'],
      },
      {
        kind: 'list',
        title: 'Documents you may need',
        style: 'bullet',
        variant: 'alt',
        items: ['Community certificate', 'Income certificate', 'Aadhaar card', 'Bank account details in the student’s name', 'Mark sheets and certificates', 'Any other document the scheme asks for'],
        note: 'Scholarship rules, amounts and deadlines change. Please confirm the current rules with us before applying.',
      },
      {
        kind: 'sources',
        items: [
          { label: 'National Scholarship Portal', href: 'https://scholarships.gov.in/', note: 'AICTE Pragati and Saksham' },
          { label: 'AICTE student schemes', href: 'https://www.aicte-india.org/' },
          { label: 'Directorate of Technical Education: Pudhumai Penn', href: 'https://dte.tn.gov.in/pudhumai-penn-schemes' },
          { label: 'Tamil Nadu UMIS scholarship portal', href: 'https://umis.tn.gov.in/' },
          { label: 'BC, MBC & Minorities Welfare Department, Tamil Nadu', href: 'https://bcw.tn.gov.in/' },
        ],
      },
    ],
  },

  {
    path: '/aicte/',
    title: 'AICTE Approvals',
    parent: disclosures,
    description: `AICTE approval of Maruthi Polytechnic College for ${aicteApproval.academicYear} (permanent ID ${aicteApproval.permanentId}): approved courses, intake, labs and earlier approval orders since 1996.`,
    heading: `Approved by AICTE for ${aicteApproval.academicYear}`,
    lede: `AICTE has extended the college’s approval for ${aicteApproval.academicYear}, for six diploma programmes with ${totalIntake} first-year seats. The college has held AICTE approval since it opened in 1996–97.`,
    primary: enquiry,
    secondary: disclosures,
    blocks: [
      approvalFacts,
      intakeTable('alt'),
      labsTable,
      {
        kind: 'list',
        id: 'history',
        title: 'Approval orders over the years',
        style: 'bullet',
        variant: 'alt',
        items: aicteHistoricalApprovals,
        note: 'Copies of earlier approval orders are available from the college office.',
      },
      officialSources,
    ],
    cta: { headline: 'Need a copy of an approval order?', text: 'Tell the office the academic year and we will share the copy.', primary: { label: 'Contact the office', href: '/contact/' }, secondary: enquiry },
  },

  {
    path: '/committees/',
    title: 'Statutory Committees',
    parent: disclosures,
    description: 'Statutory committees of Maruthi Polytechnic College: Anti-Ragging Committee and Squad, Grievance Redressal Committee, Internal Complaints Committee and SC/ST Committee.',
    heading: 'Committees that keep students safe and heard',
    lede: 'As an AICTE-approved college, Maruthi Polytechnic has committees to prevent ragging, hear grievances, deal with complaints of harassment and support SC/ST students. Here is what each one does and how to reach it.',
    blocks: [
      {
        kind: 'prose',
        title: 'In an emergency',
        paras: ['For ragging, call the National Anti-Ragging Helpline on <a href="tel:18001805522">1800-180-5522</a> (free, 24 hours) or write to helpline@antiragging.in, and tell the Principal’s office at once.'],
      },
      ...statutoryCommittees.map(
        (c, i): Block => ({
          kind: 'list',
          id: c.id,
          title: c.name,
          intro: `${c.purpose} Under: ${c.authority}.`,
          variant: i % 2 === 0 ? 'alt' : 'default',
          items: c.functions,
          note: `<strong>How to reach it:</strong> ${c.reportingMechanism}`,
          needs: ['poly-committees'],
        }),
      ),
      { kind: 'sources', title: 'Regulations', intro: 'The rules these committees follow.', items: [{ label: 'UGC anti-ragging portal and helpline', href: 'https://antiragging.in/' }, { label: 'AICTE regulations', href: 'https://www.aicte-india.org/' }] },
    ],
    cta: { headline: 'Have a concern?', text: 'Speak to the Principal’s office in confidence, in person or by phone.', primary: { label: 'Contact the office', href: '/contact/' } },
  },

  {
    path: '/mandatory-disclosure/',
    title: 'Mandatory Disclosure',
    description: `AICTE mandatory disclosure for Maruthi Polytechnic College, ${aicteApproval.academicYear}: institution details, approval, courses and intake, labs, faculty and committees.`,
    heading: 'Mandatory disclosure',
    lede: `What AICTE asks every approved institution to publish, for ${aicteApproval.academicYear}. Ask the office for any document you need a copy of.`,
    primary: { label: 'AICTE Approvals', href: '/aicte/' },
    secondary: { label: 'Statutory Committees', href: '/committees/' },
    blocks: [
      { kind: 'facts', title: 'The institution', rows: disclosureSummary.map((r) => ({ label: r.label, value: ok(r.value) })) },
      intakeTable('alt'),
      labsTable,
      facultyTable('faculty', 'alt'),
      {
        kind: 'links',
        title: 'Also part of the disclosure',
        items: [
          { label: 'Statutory Committees', href: '/committees/', text: 'Anti-ragging, grievance redressal, ICC and SC/ST committees.' },
          { label: 'Placement reports', href: '/placements/', text: 'Year-by-year placement reports from 2020–21.' },
          { label: 'Admissions', href: '/admissions/', text: 'Eligibility, documents and the admission steps.' },
        ],
      },
      { kind: 'needs', needs: ['poly-disclosure-extra'] },
      officialSources,
    ],
    cta: { headline: 'Need an official document?', text: 'Tell us the document and academic year, and the office will share the current copy.', primary: { label: 'Contact the office', href: '/contact/' } },
  },
];
