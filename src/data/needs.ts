/**
 * Everything the site still needs from the institutions before it can be
 * called complete and correct. Pages reference these ids; production shows
 * nothing for a missing fact, preview builds show a "Pending" note, and
 * scripts/content-status.mjs turns this list into the checklist handed to
 * the Trust office.
 *
 * When a detail arrives: put the fact in the right data file (records.ts,
 * institutions.ts, programmes.ts, site.ts…) as VERIFIED with its source, then
 * delete the need here.
 */

export type NeedArea = 'Group' | 'School' | 'Polytechnic' | 'College of Education' | 'Hotel Management';
export type NeedPriority = 'Before launch' | 'Soon after launch' | 'When available';

export interface Need {
  id: string;
  area: NeedArea;
  what: string;
  /** Why the site needs it / what goes wrong without it. */
  why: string;
  /** Who can supply it and in what form. */
  from: string;
  priority: NeedPriority;
}

const n = (id: string, area: NeedArea, priority: NeedPriority, what: string, why: string, from: string): Need => ({ id, area, what, why, from, priority });

export const needs: Need[] = [
  // GROUP
  n('contact-phones', 'Group', 'Soon after launch', 'Confirm the common enquiry line, four distinct admission lines and management office number. Historical landlines 04282 230400/230580 are not currently displayed', 'The draft uses the common placeholder for admissions and a non-dialable management placeholder; do not publish unconfirmed numbers.', 'Trust office'),
  n('whatsapp', 'Group', 'Before launch', 'Confirm ownership and backup for the shared WhatsApp +91 98438 08104', 'Trust office confirmed the shared general/WhatsApp line on 30 Dec 2026; confirm who monitors and routes Polytechnic enquiries.', 'Admissions office'),
  n('office-hours', 'Group', 'Before launch', 'Confirm current office hours; website now asks visitors to arrange a visit', 'Families plan visits around these hours.', 'Trust office'),
  n('google-listing', 'Group', 'Soon after launch', 'Claim/clean up the Google Maps listings: one "Maruthi Group of Institutions" listing plus one per institution, all with the same PIN 636 121 and phone numbers', 'Google shows PIN 636112 and a different landline on some listings, and one listing name says "Best Polytechnic College in Salem" (a claim the IA forbids).', 'Whoever manages the Google Business Profile'),
  n('trust-leadership', 'Group', 'Before launch', 'Confirm the current Trust office-bearers. The two official sites disagree: maruthicollegeedu.org (Profiles) lists M. Ramasamy (Chairman), S. Sivaprakasam (Vice-Chairman), S. S. Prabu (Secretary), R. Elango (Joint Secretary), S. Rajavel (Treasurer); maruthipolytechnic.com (Management) lists I. Selvam (Chairman), A. Govindasamy (Secretary), P. R. Raja (Treasurer), M. Ramasamy (Vice-Chairman), R. Elango (Joint Secretary). Send the current list, photos and a short message for each', 'Names are not published until the Trust confirms which list is current.', 'Trust office'),
  n('founders-names', 'Group', 'Before launch', 'Names of the founders shown in the "Our honorable founders" photo, and the year each role began', 'The founders photo currently has no names.', 'Trust office'),
  n('vision-mission', 'Group', 'Before launch', 'The Trust\'s approved vision and mission wording (if one exists)', 'We will not write a vision statement on the Trust\'s behalf.', 'Trust office'),
  n('institution-years', 'Group', 'Before launch', 'Year each institution started. Found so far: Polytechnic 1996–97 (maruthipolytechnic.com; AICTE approval order 1996–97), College of Education 2007 with an intake of 100 (maruthicollegeedu.org). Still needed: School, Hotel Management, and the Teacher Training Institute if it existed', 'Needed for the Milestones timeline.', 'Trust office — dates from approval letters'),
  n('closed-institutions', 'Group', 'Before launch', 'Years of operation and current status of Shreemaruthi Polytechnic College, Sri Jay Maruthi Polytechnic College and Maruthi Teacher Training Institute (D.T.Ed)', 'These appear only as history. We must describe them accurately and never send their students to the active polytechnic.', 'Trust office'),
  n('transport-routes', 'Group', 'Before launch', 'Bus routes for 2026–27: route, villages and towns covered, approximate pickup time, which institutions use each bus, transport contact. (maruthipolytechnic.com lists about 40 bus areas — e.g. Attur town, Thammampatti, Chinnasalem, Vazhapadi, Thalaivasal side villages — but the list is undated)', 'Routes are not published until the current list is confirmed.', 'Transport in-charge'),
  n('transport-fees', 'Group', 'When available', 'Whether transport is charged separately, and how fees are communicated (no amounts will be published unless you want them)', 'Parents ask this first.', 'Accounts office'),
  n('hostel', 'Group', 'Before launch', 'Confirm current capacity and vacancies by school/college arrangements and boys/girls; room types, supervision and warden/enquiry contacts, fees and application process, meal arrangements, rules, daily routines, travel arrangements and genuine dated hostel photos', 'The Trust confirmed separate hostel arrangements for school pupils and college/institute students, and separate accommodation for boys and girls on 25 December 2026. Current operational details remain to be confirmed.', 'Trust office'),
  n('scholarship-desk', 'Group', 'Soon after launch', 'Fee concessions are decided case by case (confirmed December 2026). Still needed: who a family should speak to, and which government scholarships the office helps with', 'Families need one person to ask.', 'Accounts / scholarship office'),
  n('student-support-cells', 'Group', 'Before launch', 'Current members and contact for the anti-ragging committee, grievance redressal committee, Internal Complaints Committee and SC/ST committee of each college (maruthipolytechnic.com lists these committees with older student members), plus the student counsellor', 'AICTE and NCTE expect these to be public; parents look for them.', 'Principals'),
  n('events-calendar', 'Group', 'Soon after launch', 'Upcoming events for 2026–27 (date, institution, title, one line, open to parents/public?)', 'The Events page is empty without them.', 'Each institution office'),
  n('news-items', 'Group', 'Soon after launch', 'News from the last 12 months: date, institution, headline, 2–3 sentences, 1–3 photos (placement drives, expos, sports, school events, seminars)', 'The News page and home-page news band stay hidden until at least three verified items exist.', 'Each institution office'),
  n('achievements', 'Group', 'Soon after launch', 'Student and staff achievements with year, level (district/state/national), event name, and written consent to name the student', 'Achievements must be dated and consented before publishing.', 'Each institution office'),
  n('alumni-stories', 'Group', 'When available', '3–6 alumni stories: name, course and passing year, current job/study, a 2–3 sentence quote, photo, written consent', 'The IA requires real, consented stories only.', 'Alumni coordinator'),
  n('gallery-photos', 'Group', 'Soon after launch', 'Recent real photos for each institution (labs, classrooms, kitchens, library, sports, events) with a one-line caption and year', 'Several pages use placeholders or reuse the same few photos.', 'Each institution office'),
  n('prospectus', 'Group', 'Soon after launch', 'Current prospectus / brochure PDFs and application forms (if paper forms are used)', 'The Downloads page only has placement reports today.', 'Admissions office'),
  n('privacy-contact', 'Group', 'Before launch', 'Name and email of the person who handles requests about personal data (for the Privacy Policy)', 'Required by the Digital Personal Data Protection Act, 2023.', 'Trust office'),
  n('enquiry-backend', 'Group', 'Before launch', 'Where web enquiries should go: WhatsApp only (today), email, or a Google Sheet', 'Decides how the enquiry form is wired.', 'Trust office'),
  n('group-stats', 'Group', 'When available', 'Headline numbers you are happy to publish, each with year and source (e.g. students enrolled 2026–27 per institution)', 'The IA forbids any number without its year and source, so the stats row is hidden.', 'Trust office'),


  // POLYTECHNIC
  n('poly-disclosure-extra', 'Polytechnic', 'Before launch', 'Three things AICTE asks the polytechnic to publish that the office papers do not give: (1) student-faculty ratio and cadre ratio, worked out by the office from current enrolment and staff in post; (2) audited financial statements for the last three financial years; (3) for each teacher, years of service at Maruthi as well as total experience. Also supply current AICTE EOA PDF, current affiliation and approved fee schedule/refund policy. Say which one the staff list’s "Experience" column is', 'AICTE’s 2026–27 approval letter makes these part of the mandatory disclosure on the website.', 'Polytechnic office / Trust accounts'),
  n('poly-staff-names', 'Polytechnic', 'Before launch', 'Confirm spellings and designations where the office checklist and the 2026–27 staff list differ. The site follows the staff list: D. Vengadesh (checklist: Venkatesh), A. Williyam Jayaprakash (William), S. Reguka (Renuka), B. Sakthivel in EEE (Sakthivel S), Y. Nandhini B.E. (B.Tech.), S. Vadivel M.Sc., B.Ed. (checklist adds M.Phil.); Senior Lecturer for Williyam Jayaprakash, Nagaraj, Ashok, Kandhan, Vinothkumar, S. Sakthivel, Vadivel, Senthilkumar, Pandiyan, Srinivasan (checklist: Lecturer). Mechanical lists two Heads of Department (B. Manikandan and A. Santhosh Kumar): confirm which', 'Faculty names are public on the Faculty and AICTE disclosure pages.', 'Polytechnic office'),
  n('poly-civil-staff', 'Polytechnic', 'Before launch', 'Civil Engineering lists one lecturer (S. Kowsalya, B.E.) and no Head of Department for an intake of 60. Send the full Civil staff list', 'A branch with one teacher looks incomplete to parents and to AICTE.', 'Polytechnic office'),
  n('poly-committees', 'Polytechnic', 'Before launch', 'Member lists for 2026–27 of the Anti-Ragging Committee and Squad, Grievance Redressal Committee (with the Ombudsperson), Internal Complaints Committee and SC/ST Committee: name, designation, role on the committee and a mobile number to contact. The lists on maruthipolytechnic.com are from an earlier year', 'AICTE requires these committees and their contacts to be on the website.', 'Principal'),
  n('poly-dote-code', 'Polytechnic', 'Before launch', 'DoTE code 508 is in the official directory; confirm current-session SBTET affiliation and supply its current official record', 'Students search by college code.', 'Polytechnic office'),
  n('poly-lab-photos', 'Polytechnic', 'Before launch', 'Original photos of students using each branch’s labs. Project, visit and internship photos arrived on 28 Dec 2026; still missing: Civil and Computer project photos, a Civil visit photo, and internship photos for EEE, ECE, Computer and Civil', 'The lab photos on the site come from maruthipolytechnic.com and are undated.', 'Heads of department'),
  n('poly-iti-trades', 'Polytechnic', 'Soon after launch', 'Which ITI trades the college accepts for direct second-year entry into each branch', 'ITI students need this to know which branch they can join.', 'Polytechnic office'),
  n('poly-placement-2324', 'Polytechnic', 'Before launch', 'Placement figures: the office checklist (Dec 2026) gives 2023–24: 168 eligible, 138 placed; 2024–25: 250 eligible, 200 placed; 2025–26: 256 eligible, 179 placed, with four employers each year. The published reports say 209 for 2023–24 (a copy of 2022–23) and 215 for 2024–25. Confirm which figures are right, and what "total offers" (6, 4, 4) means', 'Both disputed years are withheld from the website until placement cell reconciliation.', 'Placement cell'),
  n('poly-placement-2122', 'Polytechnic', 'When available', 'Corrected placement report for 2021–22: the table on maruthipolytechnic.com says 338 but its company rows add up to 322. For 2016–17 it says 262 and the rows add up to 264', 'Gap in the year-by-year record.', 'Placement cell'),
  n('poly-higher-study', 'Polytechnic', 'Before launch', 'The office gave B.E./B.Tech counts for three batches at Anna University, PSG Tech, VIT, CIT and Kumaraguru (now on Diploma to Engineering). Still to confirm for the homepage: College of Engineering Guindy and Sri Sairam Engineering College from the Instagram posters, the 1,000+ joined B.E. count, and one student’s quote with name and written permission', 'The homepage shows 51 office-recorded admissions at the five named institutions only.', 'Polytechnic office'),
  n('poly-lateral-entry', 'Polytechnic', 'When available', 'How many of our diploma holders joined B.E./B.Tech through lateral entry each year, with the colleges where possible', 'The recorded 51 admissions at five institutions are not an overall higher-study total.', 'Polytechnic office'),
  n('poly-placement-eligible', 'Polytechnic', 'When available', 'Eligible (final-year) students for each year in the published reports. The office checklist gives eligible numbers for 2023–24 to 2025–26, but its placed numbers differ from the reports (see poly-placement-2324)', 'Placed-only counts are less meaningful to parents.', 'Placement cell'),
  n('poly-principal', 'Polytechnic', 'Soon after launch', 'The 2026–27 staff list confirms N. Dharmalingam, M.E. as Principal (28 years 7 months of experience). Send an updated portrait and a short welcome note when available', 'The portrait on the site is an older official-profile photo.', 'Polytechnic office'),
  n('poly-contacts', 'Polytechnic', 'Soon after launch', 'Confirm the polytechnic mobile (+91 98438 08105) and emails (maruthipolytechnic@gmail.com, maruthipolytechnic@yahoo.com) listed on maruthipolytechnic.com', 'Direct contacts for diploma applicants.', 'Polytechnic office'),
  n('poly-clubs', 'Polytechnic', 'When available', 'Are the NSS, Youth Red Cross and Red Ribbon Club units still active? Recent activities with dates and photos', 'maruthipolytechnic.com describes these units; we only mention what is active.', 'Polytechnic office'),


  n('trust-office-bearers', 'Group', 'Before launch', 'Current Chairman, Secretary and Treasurer of the Trust. The college websites show different names', 'The Leadership page names none of them until this is settled.', 'Trust office'),

  n('skill-courses', 'Group', 'Soon after launch', 'The present website lists short skill courses (tailoring, four-wheeler mechanic, basic electrical training). Do they still run? If yes: length, who can join, dates', 'The new site leaves them out until confirmed.', 'Trust office'),
];

export const needById = (id: string): Need => {
  const found = needs.find((x) => x.id === id);
  if (!found) throw new Error(`Unknown need id: ${id}`);
  return found;
};
