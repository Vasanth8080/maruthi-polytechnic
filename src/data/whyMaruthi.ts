/**
 * What a family gets at each institution. Every line rests on a fact already on
 * this site or published by the institution. No comparisons with other colleges:
 * we hold no evidence about them.
 */
import type { InstitutionId } from './types';

export const whyMaruthi: Record<InstitutionId, { title: string; points: { title: string; text: string }[] }> = {
  school: {
    title: 'What your child gets at Maruthi School',
    points: [
      { title: 'A teacher who sees every notebook', text: 'With about 30 in a class, the teacher can check each child’s work and hear each child read.' },
      { title: 'Strong everyday foundations', text: 'Reading, writing, handwriting and number skills develop alongside understanding and application.' },
      { title: 'Progress that teachers can guide', text: 'Classroom questions, regular work and tests help reveal what a child understands and where more practice is useful.' },
      { title: 'One school up to Class 12', text: 'No new school to find after Class 5, 8 or 10.' },
    ],
  },
  polytechnic: {
    title: 'What you get at Maruthi Polytechnic',
    points: [
      { title: 'Teaching diplomas since 1996', text: 'The first institution the Trust started.' },
      { title: 'Named recruiters, year by year', text: 'Placement reports list each company and how many students it took.' },
      { title: 'Six branches, three ways in', text: 'Join after Class 10, or directly into the second year after eligible Class 12 or ITI.' },
      { title: 'College buses', text: 'Ask us whether a bus stops near you before you decide.' },
    ],
  },
  'college-of-education': {
    title: 'What you get at Maruthi College of Education',
    points: [
      { title: 'Training teachers since 2007', text: 'See the dated NCTE recognition orders and the June 2026 TNTEU exam centre listing; confirm current affiliation with the college.' },
      { title: 'B.Ed and M.Ed together', text: 'Dated NCTE orders record sanctioned intake of 100 B.Ed (1 November 2023) and 50 M.Ed (29 November 2021); confirm current-session intake.' },
      { title: 'A working library', text: '8,053 books and 30 journals, with seats for 50 (2023–24).' },
      { title: 'Labs for classroom practice', text: 'Language, computer, psychology and science laboratories and an ICT resource centre.' },
    ],
  },
  'hotel-management': {
    title: 'Why learn hotel management at Maruthi',
    points: [
      { title: 'Explore your interests', text: 'Students who have passed Class 8 or above can enquire with their family. Discuss schooling, eligibility and readiness before deciding.' },
      { title: 'Learn by doing', text: 'Training is built around practice in kitchen, service, housekeeping and front office.' },
      { title: 'Four work areas in one course', text: 'Students try all four before deciding where they fit best.' },
      { title: 'Close to home', text: 'On the Maruthi campus near Attur. Families are welcome to visit first.' },
    ],
  },
};
