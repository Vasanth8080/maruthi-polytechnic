import type { InstitutionId } from './types';
import type { Block } from './pages/types';

/**
 * Hostel arrangements confirmed by the Trust, 25 December 2026.
 * School pupils and the other institution students have separate arrangements;
 * boys and girls have separate accommodation. It does not establish a building
 * count, room capacity, supervision arrangements, fees or available vacancies.
 */
export const hostel = {
  href: '/campus-life/#hostel',
  source: 'Trust confirmation, 25 December 2026',
  separate: 'Boys and girls have separate hostel accommodation.',
  school: 'School pupils have hostel arrangements separate from students of the colleges and institute.',
  college: 'Students at the Polytechnic, College of Education and Institute of Hotel Management have hostel arrangements separate from school pupils.',
} as const;

export const hostelFor = (institution: InstitutionId) =>
  institution === 'school' ? 'Hostel arrangements are provided for school pupils.' : 'Hostel arrangements are provided for students of this institution.';

export const hostelFacilityBlock = (institution: InstitutionId): Block => ({
  kind: 'prose',
  title: 'Hostel accommodation',
  paras: [`${hostelFor(institution)} See <a href="${hostel.href}">Hostel &amp; Residential Life</a> and ask the admissions office about room availability and arrangements.`],
});
