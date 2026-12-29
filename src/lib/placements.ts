import { placementYears } from '../data/records';

/** Only verified placement reports are used in public or preview totals. */
export const verifiedPlacementYears = placementYears.filter(y => y.status === 'VERIFIED');
export const reportedPlacements = verifiedPlacementYears.reduce((sum, y) => sum + y.placedStudents, 0);
export const latestPlacement = verifiedPlacementYears[0];
export const previousPlacement = verifiedPlacementYears[1];

/** The four companies that took the most students, with "Ltd., Chennai" and the like trimmed off. */
export const topRecruiters = (latestPlacement?.recruiters ?? [])
  .filter((r) => typeof r.placed === 'number')
  .slice(0, 4)
  .map((r) => ({ name: r.name.split(',')[0].replace(/\s+(Pvt|Ltd|Private|Limited)\b.*$/i, '').trim(), placed: r.placed as number }));

/** Examples from the 2025 official lateral-entry dataset, not evidence of Maruthi alumni progression. */
export const engineeringColleges = [
  'PSG College of Technology',
  'College of Engineering, Guindy',
  'Kumaraguru College of Technology',
  'Government College of Technology, Coimbatore',
];
