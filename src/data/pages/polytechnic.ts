/**
 * Maruthi Polytechnic College — Phase 2/3 pages.
 *
 * Regulatory statements follow the Tamil Nadu Polytechnic Academic Regulation
 * 2023 (DoTE) and current TNLEA / AICTE scheme information (checked Sep 2026).
 * College-specific facts come from the college's own records: placement
 * reports, the campus-drive photo record on maruthipolytechnic.com and the
 * April 2025 notice on maruthiinstitutions.org. Anything else is a pending need.
 */
import type { PageContent } from './types';
import { hostel } from '../hostel';
import { photos, polyWork, branchWorkPhotos } from '../media';
import { diplomaBranches } from '../programmes';
import { branchOffice, firstYearLabs, type BranchSlug } from '../polytechnicOffice';

const inst = 'polytechnic' as const;
const enquiry = { label: 'Admission enquiry', href: '/admissions/#enquire' };
const eligibility = { label: 'Check eligibility', href: '/admissions/#eligibility' };
const visit = { label: 'Visit campus', href: '/contact/' };
const dote = { label: 'Directorate of Technical Education, Tamil Nadu', href: 'https://dte.tn.gov.in/' };

const branchName = (slug: string) => diplomaBranches.find((b) => b.slug === slug)?.shortName ?? slug;
const office = Object.entries(branchOffice) as [BranchSlug, (typeof branchOffice)[BranchSlug]][];
const list = (xs: string[]) => xs.join(', ');

/** Campus drives recorded in the college's own photo gallery (maruthipolytechnic.com, checked Sep 2026). */
const campusDrives = [
  { year: '2022', companies: 'Delphi TVS, Hyundai, Turbo Energy, Brakes India' },
  { year: '2021', companies: 'Hyundai WIA India, Brakes India, Turbo Energy' },
  { year: '2020', companies: 'Hyundai Motor India, India Yamaha Motor, Brakes India' },
  { year: '2018–19', companies: 'Hyundai Motor India, Brakes India, Delphi-TVS Diesel Systems' },
];

export const polytechnicPages: PageContent[] = [
  {
    path: '/after-iti/',
    title: 'Diploma after ITI',
    description: 'Direct second-year diploma admission for eligible ITI candidates at Maruthi Polytechnic College, under Tamil Nadu DoTE rules.',
    heading: 'Turn your ITI into a diploma',
    lede: 'Eligible candidates with Class 10 and a two-year ITI qualification can apply for direct second-year admission to the diploma, and complete it in two years.',
    photo: photos.polyMilling,
    institution: inst,
    primary: eligibility,
    secondary: enquiry,
    blocks: [
      {
        "kind": "prose",
        "title": "From trade skills to engineering knowledge",
        "paras": [
          "An ITI fitter may understand how parts fit together. The diploma adds the opportunity to understand drawings, materials and how machines are designed or maintained. An electrical trade student can deepen their understanding of circuits, machines and power systems.",
          "For someone who wants to continue growing in a technical field, a diploma can be the bridge between trade training, broader technical responsibilities and a possible engineering degree."
        ]
      },
      {
        kind: 'list',
        id: 'eligibility',
        title: 'Who can apply?',
        items: [
          'You have passed Class 10 (SSLC) <strong>and</strong> a two-year ITI course.',
          'AICTE permits eligible two-year ITI graduates to apply to engineering diploma branches. The college will check the current DoTE rules and seat availability.',
          'AICTE permits up to 10% additional seats (6 for most branches, 12 for Mechanical), plus eligible unfilled first-year seats. Class 12 and ITI applicants share the direct-entry route. Confirm actual availability.',
          'There is no age limit.',
        ],
        note: 'Tell us your ITI trade and year of passing on WhatsApp, and we will check which branches you can apply for.',
        needs: ['poly-iti-trades'],
      },
      {
        kind: 'cards',
        title: 'Why a diploma after ITI?',
        cols: 3,
        variant: 'alt',
        items: [
          { title: 'Build on what you know', text: 'Your ITI workshop skills are a strong start. The diploma adds engineering theory, drawing and wider technical knowledge.' },
          { title: 'Two years, not three', text: 'Direct second-year entry means four semesters to complete the diploma.' },
          { title: 'More doors open', text: 'A diploma can lead to supervisor and technician roles, and eligible diploma holders can apply for lateral entry into B.E./B.Tech.' },
        ],
      },
      {
        kind: 'links',
        title: 'Next',
        items: [
          { label: 'Compare the six branches', href: '/programmes/' },
          { label: 'Diploma to Engineering', href: '/diploma-to-engineering/' },
          { label: 'Admissions', href: '/admissions/' },
        ],
      },
      { kind: 'sources', items: [dote, { label: 'AICTE Approval Process Handbook 2024–27 (section 6.13 and Annexure 8.2)', href: 'https://aicte.gov.in/sites/default/files/APH%20Final.pdf' }] },
    ],
    cta: { headline: 'Check your ITI trade', text: 'Call or WhatsApp the polytechnic office with your ITI trade and marks.', primary: enquiry, secondary: { label: 'Compare branches', href: '/programmes/' } },
  },

  {
    path: '/learn-by-doing/',
    title: 'Learn by Doing',
    description: 'Practical learning at Maruthi Polytechnic College: laboratories, workshops, projects and industrial training as part of the DoTE diploma curriculum.',
    heading: 'Practical learning is built into the diploma',
    lede: 'The diploma combines classroom study with laboratories, workshops, technical exercises and projects.',
    photo: photos.polyAutoServicing,
    institution: inst,
    primary: enquiry,
    secondary: visit,
    blocks: [
      {
        "kind": "cards",
        "title": "What theory looks like in practice",
        "cols": 3,
        "intro": "An example of the learning process across technical subjects.",
        "items": [
          {
            "title": "Learn the principle",
            "text": "Understand a circuit, machine, program or measurement in the classroom."
          },
          {
            "title": "Put it to work",
            "text": "Use a lab or workshop exercise to test the idea, record results and identify a mistake."
          },
          {
            "title": "Explain the result",
            "text": "Show why the method works. That habit helps in a technical interview, a project and later engineering study."
          }
        ]
      },
      {
        kind: 'cards',
        title: 'How practical learning fits in',
        cols: 3,
        items: [
          { title: 'Practical courses every semester', text: 'The DoTE diploma curriculum pairs theory with practical courses in laboratories and workshops.' },
          { title: 'Industrial training', text: 'Two weeks (90 hours) of industrial training in the summer holidays before the third year, under the State’s 2023 regulation.' },
          { title: 'The last semester', text: 'One subject, and 540 hours of internship, industrial training or project work.' },
        ],
      },
      {
        kind: 'photos',
        title: 'From our campus',
        variant: 'alt',
        photos: [
          { photo: photos.polySurveying, caption: 'Surveying practice outdoors' },
          { photo: photos.polyElectronicsBench, caption: 'Testing a circuit at the electronics bench' },
          { photo: photos.polyIndustrialVisit, caption: 'Industrial visit to Mettur Thermal Power Station' },
        ],
        needs: ['poly-lab-photos', 'gallery-photos'],
      },
      {
        kind: 'links',
        items: [
          { label: 'Labs & Workshops', href: '/facilities/' },
          { label: 'Projects & Industry', href: '/projects-industry/' },
          { label: 'Diploma branches', href: '/programmes/' },
        ],
      },
      { kind: 'sources', items: [{ label: 'DoTE diploma syllabus (Regulation 2023)', href: 'https://dte.tn.gov.in/diploma-syllabus' }] },
    ],
    cta: { headline: 'See the labs for yourself', primary: visit, secondary: enquiry },
  },

  {
    path: '/facilities/',
    title: 'Labs & Workshops',
    description: 'Laboratories, workshops and learning spaces at Maruthi Polytechnic College, near Attur.',
    heading: 'Where diploma students practise',
    lede: 'Each branch has its own practical work: machining, wiring, circuits, engines, programming and surveying. Visit the campus to see the labs and workshops.',
    photo: photos.polyMilling,
    institution: inst,
    primary: visit,
    secondary: enquiry,
    blocks: [
      {
        kind: 'cards',
        title: 'Labs by branch',
        intro: 'The labs and workshops in use this year, as listed by the college. Open a branch to see its major equipment.',
        cols: 3,
        items: [
          { title: 'Mechanical', photo: photos.polyLathes, text: `${branchOffice['mechanical-engineering'].labs.length} labs: ${list(branchOffice['mechanical-engineering'].labs)}.`, href: '/diploma/mechanical-engineering/' },
          { title: 'Electrical & Electronics', photo: photos.polyElectricalMachines, text: `${branchOffice['electrical-electronics-engineering'].labs.length} labs: ${list(branchOffice['electrical-electronics-engineering'].labs)}.`, href: '/diploma/electrical-electronics-engineering/' },
          { title: 'Electronics & Communication', photo: photos.polyElectronicsBench, text: `${branchOffice['electronics-communication-engineering'].labs.length} labs: ${list(branchOffice['electronics-communication-engineering'].labs)}.`, href: '/diploma/electronics-communication-engineering/' },
          { title: 'Automobile', photo: photos.polyAutoEngines, text: `${branchOffice['automobile-engineering'].labs.length} labs: ${list(branchOffice['automobile-engineering'].labs)}.`, href: '/diploma/automobile-engineering/' },
          { title: 'Computer', photo: photos.polyComputerRows, text: `Software lab for operating systems, Java, Python, C programming and web designing, and a hardware lab.`, href: '/diploma/computer-engineering/' },
          { title: 'Civil', photo: photos.polyCivilTesting, text: `${branchOffice['civil-engineering'].labs.length} labs: ${list(branchOffice['civil-engineering'].labs)}.`, href: '/diploma/civil-engineering/' },
        ],
        needs: ['poly-lab-photos'],
      },
      {
        kind: 'table',
        title: 'First-year labs, shared by every branch',
        intro: 'Run by the General Engineering department for first-year students.',
        head: ['Lab', 'Major equipment'],
        rows: firstYearLabs.map((l) => [l.lab, list(l.equipment)]),
      },
      {
        kind: 'photos',
        title: 'From the first-year labs and library',
        variant: 'alt',
        photos: [
          { photo: photos.polyPhysicsLab, caption: 'Physics lab' },
          { photo: photos.polyChemistryLab, caption: 'Chemistry lab' },
          { photo: photos.polyLibrary, caption: 'Library' },
        ],
        needs: ['gallery-photos'],
      },
      {
        kind: 'prose',
        id: 'hostel',
        title: 'Hostel accommodation',
        paras: [
          `Hostel arrangements are provided for polytechnic students. ${hostel.separate} ${hostel.college}`,
          'Ask the admissions office about room availability, fees, meals and supervision before admission.',
        ],
      },
      { kind: 'transport', id: 'transport', title: 'College buses', intro: 'Maruthi runs its own buses for students from the towns and villages around Attur, Thalaivasal and Chinnasalem. Selected routes below are from the Trust office’s 30 December 2026 list. Call the transport desk to confirm other routes, your stop and the pickup time.', variant: 'alt', needs: ['transport-routes', 'transport-fees'] },
      {
        kind: 'contact',
        title: 'Is there a bus near you?',
        phone: 'transport',
        text: 'Call the transport desk to check your stop and pickup time, or message your town or village.',
        whatsappText: 'Hello, is there a Maruthi bus near ___ (town or village)? I am asking about Maruthi Polytechnic College.',
      },
    ],
    cta: { headline: 'Visit the labs', text: 'Come with your parents and see the labs and workshops before you choose a branch.', primary: visit, secondary: enquiry },
  },

  {
    path: '/projects-industry/',
    title: 'Projects & Industry',
    description: 'Industry exposure at Maruthi Polytechnic College: campus recruitment drives, industrial visits, projects and the placement order distribution function.',
    heading: 'Meeting industry before you graduate',
    lede: 'Examples of final-year projects, visits and training from the college’s 2026 records.',
    photo: photos.polyCampusInterview,
    photoFrame: 'wide',
    photoPos: '50% 20%',
    institution: inst,
    primary: { label: 'Placement results', href: '/placements/' },
    secondary: enquiry,
    blocks: [
      {
        kind: 'cards',
        title: 'Recent final-year projects',
        intro: 'One project from each branch’s third-year students.',
        cols: 3,
        items: office.map(([slug, o]) => ({ title: branchName(slug), text: `<strong>${o.project.title}.</strong> ${o.project.text}`, href: `/diploma/${slug}/`, photo: branchWorkPhotos[slug]?.project })),
      },
      {
        kind: 'table',
        title: 'Industrial visits and internships, 2026',
        intro: 'Examples of second-year visits and 15-day third-year training in May 2026.',
        variant: 'alt',
        head: ['Branch', 'Second year: industrial visit', 'Third year: internship or training'],
        rows: office.map(([slug, o]) => {
          const cell = (y: 'Second year' | 'Third year') => o.visits.filter((x) => x.year === y).map((x) => `${x.where}<br><small>${x.when}, ${x.duration.toLowerCase()}</small>`).join('<br>') || 'Not listed';
          return [branchName(slug), cell('Second year'), cell('Third year')];
        }),
        note: 'Mechanical and Automobile students trained at vehicle dealerships and workshops. Computer students took a 15-day AI tools and prompt engineering course. Third-year Civil training is not listed in these records.',
      },
      {
        kind: 'cards',
        title: 'Companies that have held campus drives at the college',
        intro: 'From the college’s own photo record of campus drives.',
        cols: 2,
        items: campusDrives.map((d) => ({ title: d.year, text: d.companies })),
      },
      {
        kind: 'photos',
        title: 'From the 2026 visits and internships',
        variant: 'alt',
        photos: [
          { photo: polyWork.visitBrakes2, caption: 'Mechanical students at Brakes India, Chennai, August 2026' },
          { photo: polyWork.visitSystech1, caption: 'Computer and ECE students at Systech, Trichy, August 2026' },
          { photo: polyWork.visitTurbo, caption: 'Automobile and EEE students at Turbo Energy, Chennai, August 2026' },
          { photo: polyWork.internAuto1, caption: 'Automobile internship, May 2026' },
          { photo: polyWork.internMech1, caption: 'Mechanical internship, May 2026' },
          { photo: polyWork.internMech2, caption: 'Mechanical internship, May 2026' },
        ],
        needs: ['poly-lab-photos'],
      },
      {
        kind: 'split',
        title: 'Seeing engineering at work',
        paras: [
          'Students visit working plants to see machines, systems and safety practice at scale. An earlier batch visited the Mettur Thermal Power Station, shown here.',
          'The college announced a Placement Order Distribution Function and Project Expo for 3 April 2025.',
        ],
        photo: photos.polyIndustrialVisit,
      },
    ],
  },
];
