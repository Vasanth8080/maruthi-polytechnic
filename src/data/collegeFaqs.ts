import type { Verified } from './types';
import { hostel } from './hostel';

interface Faq {
  q: string;
  a: Verified<string>;
}
const ok = (value: string, source: string): Verified<string> => ({ value, status: 'VERIFIED', source });
const bus = ok(
  `Maruthi runs buses from nearby towns and villages. See the College buses section under Labs & Workshops<span data-contact-key="group-transport">, or call the transport desk on <a href="tel:+919655219493" data-contact-key="group-transport">+91 96552 19493</a> to confirm your stop and pickup time</span>.`,
  'College office transport information',
);

export const polytechnicFaqs: Faq[] = [
  {
    q: 'I passed Class 12 without science. Can I still join?',
    a: ok(
      'Often, yes. Eligible Class 12 students who passed at least three subjects from the prescribed DoTE list can apply for direct second-year admission. For 2026–27 the list includes Computer Science, Biology, Business Studies, Agriculture and vocational subjects, along with Physics, Maths and Chemistry. Send the names of the subjects you passed as text; the office will check eligibility.',
      'src/data/secondYearEntry.ts (DoTE instructions for 2026–27)',
    ),
  },
  {
    q: 'I have finished ITI. Where do I start?',
    a: ok(
      'With Class 10 and a two-year ITI qualification, you can apply to join the second year directly. AICTE permits eligible ITI graduates to apply to engineering diploma branches; check the current DoTE rules and seat availability with the office.',
      'src/data/admissions.ts (DoTE rules)',
    ),
  },
  {
    q: 'Is an engineering seat certain after the diploma?',
    a: ok(
      'No. Lateral entry is competitive. It depends on your diploma marks, the rules and the seats in that year. If you do not get the seat you want, you still hold a diploma and can work.',
      'TNLEA lateral entry rules',
    ),
  },
  { q: 'Is there a college bus near me?', a: bus },
  { q: 'Is there hostel accommodation?', a: ok(`${hostel.separate} ${hostel.college} Ask the office about room availability, fees, meals and supervision.`, hostel.source) },
  {
    q: 'What should I bring for admission?',
    a: ok(
      'Bring your SSLC mark sheet, transfer certificate, HSC mark sheet (if applying after Class 12), ITI certificate (if applying after ITI), and community certificate where applicable. Ask the office whether additional documents or photos are needed.',
      'src/data/admissions.ts (documents)',
    ),
  },
];

export const faqJsonLd = (items: Faq[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items
    .filter((f) => f.a.status === 'VERIFIED')
    .map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.value } })),
});

export const marketingPolytechnicFaqs: Faq[] = [
  { q: 'Why choose a diploma after Class 10?', a: ok('If you are interested in engineering, you can start technical subjects and practical work straight after Class 10. In three years you earn an engineering diploma, with the option of employment or further engineering study.', 'DoTE diploma programmes and TNLEA') },
  { q: 'Can I become an engineer through a diploma?', a: ok('Yes. Eligible diploma graduates can apply for direct second-year B.E. or B.Tech admission through Tamil Nadu lateral entry. A three-year diploma followed by three years of degree study is normally six years after Class 10.', 'DoTE lateral entry instructions 2026–27') },
  { q: 'Will my diploma help me in B.E. or B.Tech?', a: ok('Technical subjects, workshops and laboratory experience can help you understand familiar engineering concepts. Keep mathematics, English and theory strong too, so you are prepared for degree-level study.', 'Diploma-to-engineering guide') },
  { q: 'Can a diploma lead to a well-known engineering college?', a: ok('Strong diploma marks can open opportunities through lateral-entry counselling. Our engineering guide shows historical 2025 admission marks for 40 colleges, including colleges near Salem. Use these to set a target; actual cut-offs change each year.', 'TNLEA previous year 2025 cut-off') },
  { q: 'What can I do if I want to work after the diploma?', a: ok('A diploma is a technical qualification in its own right. Explore technician and trainee roles in your branch, and eligible diploma-level government posts. Maruthi publishes its placement records by company and year.', 'Placement records and TNPSC technical services recruitment') },
  { q: 'How do I choose the right branch?', a: ok('Start with what you enjoy: machines, electricity, electronics, automobiles, computers or construction. Explore the six branches and meet the faculty in their labs before you decide.', 'Maruthi diploma programmes and facilities') },
  { q: 'Can I get help with the cost of studying?', a: ok('Government scholarship and fee assistance schemes are available for eligible students. Explore our scholarships guide and speak to admissions about your situation.', 'Scholarships guide') },
  ...polytechnicFaqs.filter((f) => f.q !== 'Is an engineering seat certain after the diploma?'),
];

export const lateralFaqs: Faq[] = [
  {
    q: 'Is it easier than getting in after Class 12?',
    a: ok(
      'Lateral entry is a separate counselling route. The 2026–27 rules rank eligible diploma applicants using all-semester diploma marks. In the 2025 records, lowest marks at many well-known colleges were between 85% and 99%; several colleges around Salem admitted students with marks from 65% to 80%. These historical figures are not a guarantee.',
      'src/data/lateralEntry.ts (2025 marks); DoTE instructions 2026–27',
    ),
  },
  {
    q: 'Is there an entrance exam?',
    a: ok('The State’s instructions for 2026–27 ask for diploma marks, not an entrance exam score.', 'DoTE instructions 2026–27'),
  },
  {
    q: 'Can I change to a different branch in B.E.?',
    a: ok(
      'The national rule accepts a diploma in any branch of engineering and technology. Check the State’s notice for your year before you choose, and remember that a new branch means catching up on its basics.',
      'AICTE Approval Process Handbook 2024–27, table 8.2',
    ),
  },
  {
    q: 'I have a failed paper. Can I apply?',
    a: ok('You must have passed the diploma by the last date of the online application. A pass after that date does not count for that year.', 'DoTE instructions 2026–27, section 3'),
  },
  {
    q: 'Can I work first and do B.E. later?',
    a: ok(
      'Many diploma holders take a job first. Before you decide, check the State’s notice for the year you want to join, because the rules are set every year.',
      'General guidance',
    ),
  },
  {
    q: 'What if I do not get a seat?',
    a: ok(
      'You still hold an engineering diploma. You can take a technical job, try for diploma-level government posts, or apply again next year under that year’s rules.',
      'TNPSC addendum 06A/2026; DoTE instructions 2026–27',
    ),
  },
];
