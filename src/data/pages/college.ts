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

const enquiry = { label: 'Admission enquiry', href: '/admissions/#enquire' };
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
  intro: `${teachingStaff.length} teaching staff across the six branches and General Engineering, which teaches the first-year subjects. Experience is shown in years and months.`,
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
    { label: 'Affiliation listed on the approval', value: ok(aicteApproval.affiliation) },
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
  head: ['Diploma in', 'Intake 2025–26', 'Intake 2026–27', 'Additional direct second-year seats'],
  rows: office.map(([slug, o]) => [branchLink(slug), String(o.intake), String(o.intake), String(o.lateral)]),
  foot: ['Total', String(totalIntake), String(totalIntake), String(totalLateral)],
  note: `Up to 10% of the approved intake may be added for direct second-year admission. Unfilled first-year places may also be available. Eligibility, actual seats and reservation follow current DoTE rules. First-year intake source: ${aicteSource}; lateral-entry basis: <a href="https://aicte.gov.in/sites/default/files/APH%20Final.pdf">AICTE Approval Process Handbook 2024–27, section 6.13</a>.`,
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
          'The Maruthi Educational Trust was founded in 1995. The Polytechnic opened in 1996–97. Today Maruthi also has a school, College of Education and Institute of Hotel Management on the campus near Attur.',
          'The college provides practical technical education and a route to employment or further study for students from nearby towns and villages.',
          'The Trust considers fee concessions case by case.',
        ],
      },
      {
        kind: 'highlights',
        title: 'The college today',
        variant: 'alt',
        items: [
          { title: 'Six branches', text: 'Mechanical, Electrical & Electronics, Electronics & Communication, Automobile, Computer and Civil Engineering.' },
          { title: `${totalIntake} first-year seats`, text: `Approved by AICTE for ${aicteApproval.academicYear}; up to ${totalLateral} additional direct second-year places, plus eligible first-year vacancies where available.` },
          { title: 'DoTE college code 508', text: `Listed in the ${aicteApproval.affiliation} directory.` },
          { title: `${teachingStaff.length} teaching staff`, text: 'In the six branches and the General Engineering department that teaches the first year.' },
        ],
      },
      {
        kind: 'links',
        title: 'More about the college',
        items: [
          { label: 'Vision & Mission', href: '/about/vision-mission/', text: 'What the college sets out to do for its students.' },
          { label: 'Leadership', href: '/about/leadership/', text: 'The Principal and the Trust that runs the college.' },
          { label: 'Faculty', href: '/faculty/', text: 'Teaching staff, qualifications and experience by branch.' },
          { label: 'Campus Life', href: '/campus-life/', text: 'Campus activities, sports and hostel arrangements.' },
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
    heading: 'Our vision and mission',
    lede: 'The aims of Maruthi Polytechnic College, summarised from its published vision and mission.',
    photo: photos.polyStudents,
    blocks: [
      {
        kind: 'prose',
        title: 'Vision',
        paras: [
          'To develop knowledgeable, responsible students through technical education and personal growth.',
        ],
      },
      {
        kind: 'list',
        title: 'Mission',
        variant: 'alt',
        items: [
          'Provide practical technical education relevant to industry.',
          'Make technical education accessible to rural students.',
          'Encourage enterprise, responsibility and personal development.',
          'Help students discover and develop their abilities.'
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
          'The Principal leads the teaching staff and oversees the day-to-day work of the college.',
        ],
        needs: ['poly-principal'],
      },
      {
        kind: 'prose',
        id: 'trust',
        title: 'The Maruthi Educational Trust',
        variant: 'alt',
        paras: [
          'The Trust was founded in 1995 and runs the Polytechnic, the School, the College of Education and the Institute of Hotel Management on the Maruthi campus near Attur.',
        ],
        needs: ['trust-leadership'],
      },
      {
        kind: 'links',
        items: [
          { label: 'Faculty', href: '/faculty/', text: 'Teaching staff, qualifications and experience by branch.' },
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
    description: `Faculty of Maruthi Polytechnic College for ${aicteApproval.academicYear}: name, qualification, designation and experience as reported by the college, by branch.`,
    heading: 'Meet the people who teach',
    lede: `Meet the teaching staff for 2026–27. First-year subjects (English, Tamil, physics, chemistry and mathematics) are taught by the General Engineering department.`,
    photo: photos.polyComputerProgramming,
    primary: visit,
    secondary: enquiry,
    blocks: [facultyTable('faculty')],
    cta: { headline: 'Want to meet the faculty?', text: 'Arrange a visit and ask to meet teaching staff in the branch you are considering.', primary: visit, secondary: enquiry },
  },

  {
    path: '/campus-life/',
    title: 'Campus Life',
    description: 'Life at Maruthi Polytechnic College: NSS, Youth Red Cross, Red Ribbon Club, sports, industrial visits, alumni meets and hostel accommodation.',
    heading: 'More than *classrooms*',
    lede: 'Campus activities include sports, industrial visits and alumni meets.',
    photo: photos.polyKabaddi,
    blocks: [
      {
        kind: 'prose',
        id: 'nss',
        title: 'National Service Scheme (NSS)',
        paras: [
          'The National Service Scheme focuses on student community service. Ask the college about current activities.',
        ],
        needs: ['poly-clubs'],
      },
      {
        kind: 'cards',
        cols: 2,
        variant: 'alt',
        title: 'Youth Red Cross and Red Ribbon Club',
        items: [
          { title: 'Youth Red Cross (YRC)', text: '<span id="yrc"></span>Focuses on health awareness and community service.' },
          { title: 'Red Ribbon Club (RRC)', text: '<span id="rrc"></span>Focuses on HIV/AIDS awareness and safe blood donation. Ask the college about current events.' },
        ],
        needs: ['poly-clubs'],
      },
      {
        kind: 'photos',
        title: 'Campus activity photographs',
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
    lede: 'Scholarships depend on the scheme rules, family income and other eligibility conditions. Ask the college office which application process applies to you.',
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
          'Separate from these concessions, AICTE’s Tuition Fee Waiver Scheme allows up to 5% additional seats in courses where at least half the approved intake was filled in the previous academic year. The State admission authority makes the allocation. Parents’ annual income must not exceed ₹8 lakh. The waiver covers approved tuition fees only, not other charges. Ask whether seats are available for your branch and how to apply.',
        ],
      },
      {
        kind: 'cards',
        title: 'Schemes diploma students often ask about',
        cols: 2,
        items: [
          { title: 'AICTE Pragati for girls in diploma programmes', text: '₹50,000 a year for selected eligible girls entering the first year or joining the second year through lateral entry. Family income must not exceed ₹8 lakh a year. Apply when the National Scholarship Portal opens for the relevant session.' },
          { title: 'AICTE Saksham for students with disabilities', text: '₹50,000 a year for eligible diploma students with a disability of at least 40% and family income up to ₹8 lakh a year. Apply through the National Scholarship Portal for the relevant session.' },
          { title: 'Pudhumai Penn and Tamil Pudhalvan', text: '₹1,000 a month from the Tamil Nadu Government for girls (Pudhumai Penn) and boys (Tamil Pudhalvan) in higher education who studied Classes 6 to 12 in government schools, or in Tamil medium at government-aided schools. If you are joining a diploma after Class 10, ask us to check this year’s rule first.' },
          { title: 'Tamil Nadu post-matric scholarships', text: 'State scholarships for eligible students of various communities, for courses after Class 10 such as polytechnic diplomas. Apply through the portal named in that year’s notice.' },
          { title: 'AICTE Swanath for students facing serious family hardship', text: '₹50,000 a year for selected eligible students in specified hardship categories, with an annual family income up to ₹8 lakh and other scheme conditions. Check the official Swanath guidelines and application dates.' },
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
          { label: 'National Scholarship Portal: scheme list and deadlines', href: 'https://scholarships.gov.in/All-Scholarships' },
          { label: 'Pragati diploma guidelines', href: 'https://scholarships.gov.in/public/schemeGuidelines/AICTE/AICTE_2011_G.pdf' },
          { label: 'Saksham diploma guidelines', href: 'https://scholarships.gov.in/public/schemeGuidelines/AICTE/AICTE_2013_G.pdf' },
          { label: 'Swanath guidelines', href: 'https://scholarships.gov.in/public/schemeGuidelines/AICTE/AICTE_3038_G.pdf' },
          { label: 'AICTE Tuition Fee Waiver rules (Approval Process Handbook)', href: 'https://aicte.gov.in/sites/default/files/APH%20Final.pdf' },
          { label: 'AICTE student schemes', href: 'https://www.aicte-india.org/' },
          { label: 'Directorate of Technical Education: Pudhumai Penn', href: 'https://www.dte.tn.gov.in/pudhumai-penn-schemes' },
          { label: 'Directorate of Technical Education: Tamil Pudhalvan', href: 'https://www.dte.tn.gov.in/tamil-pudhalvan' },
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
    lede: `AICTE has extended the college’s approval for ${aicteApproval.academicYear}, for six diploma programmes with ${totalIntake} first-year seats. The college opened in 1996–97.`,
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
    heading: 'Statutory committees and reporting contacts',
    lede: 'The committees listed below address ragging, student grievances, harassment complaints and SC/ST student support. Contact the college for the current committee members and direct reporting contacts.',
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
    lede: `Institutional information for ${aicteApproval.academicYear}, including approved intake, faculty and facilities.`,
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
          { label: 'Placement reports', href: '/placements/', text: 'Published placement records for selected academic years.' },
          { label: 'Admissions', href: '/admissions/', text: 'Eligibility, documents and the admission steps.' },
        ],
      },
      { kind: 'prose', title: 'Request additional institutional documents', paras: ['For the full mandatory disclosure record, contact the college office: approval and affiliation documents, student–faculty and cadre ratios, audited financial statements for the last three financial years, faculty service details, approved fees and refund policy, and current committee rosters. This page does not yet contain those documents.'], needs: ['poly-disclosure-extra', 'poly-dote-code', 'poly-committees'] },
      officialSources,
    ],
    cta: { headline: 'Need an official document?', text: 'Tell us which document and academic year you need. The office can advise on availability.', primary: { label: 'Contact the office', href: '/contact/' } },
  },
];
