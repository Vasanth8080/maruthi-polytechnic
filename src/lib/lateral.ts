import { collegeMarks, communities, type BeBranch, type CollegeMarks } from '../data/lateralEntry';

export type Community = (typeof communities)[number];
export interface Hit {
  college: CollegeMarks;
  lowest: number;
}

/**
 * The lowest average that got a seat for this student: the better of the open (OC)
 * column, which every community can use, and their own community's column.
 */
const lowestFor = (c: CollegeMarks, branch: BeBranch, community: Community): number | undefined => {
  const row = c.lowest[branch];
  if (!row) return undefined;
  const found = [row[0], row[communities.indexOf(community)]].filter((x): x is number => typeof x === 'number');
  return found.length ? Math.min(...found) : undefined;
};

/** Colleges that admitted someone at or below this average, and those up to five marks above it. Hardest to enter first. */
export function openAt(average: number, branch: BeBranch, community: Community): { open: Hit[]; next: Hit[] } {
  const all = collegeMarks
    .flatMap((college) => {
      const lowest = lowestFor(college, branch, community);
      return lowest === undefined ? [] : [{ college, lowest }];
    })
    .sort((a, b) => b.lowest - a.lowest);
  return {
    open: all.filter((h) => h.lowest <= average),
    next: all.filter((h) => h.lowest > average && h.lowest <= average + 5).reverse(),
  };
}
