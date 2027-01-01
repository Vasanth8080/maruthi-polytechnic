import { admissionOpens } from './polytechnicOffice';

export interface AdmissionInfo {
  intro: string;
  eligibility: { route: string; detail: string }[];
  documents: string[];
  steps: { title: string; detail: string }[];
  note: string;
}

export const polytechnicAdmissions: AdmissionInfo = {
  intro: `Admissions generally open from the ${admissionOpens}; confirm dates for your admission year. Join the three-year diploma after Class 10, or apply for direct second-year admission if eligible after Class 12 or a two-year ITI course. There is no age limit.`,
  eligibility: [
    { route: 'After Class 10 (first year, 3 years)', detail: 'A pass in SSLC (Class 10), with any percentage. No age limit.' },
    {
      route: 'After Class 12 (direct second year, 2 years)',
      detail: 'A pass in HSC (Class 12), including a pass in at least three subjects from the DoTE list for the admission year. No age limit. See our <a href="/after-12th/#eligibility">After Class 12 page</a>.',
    },
    { route: 'After ITI (direct second year, 2 years)', detail: 'A pass in SSLC (Class 10) and a two-year ITI course. No age limit. Ask the office about the current DoTE rules and branch availability.' },
  ],
  documents: ['SSLC mark sheet', 'HSC mark sheet (Class 12 applicants)', 'ITI certificate (ITI applicants)', 'Transfer certificate (TC)', 'Community certificate, where applicable'],
  steps: [
    { title: 'Choose a branch', detail: 'Compare the six branches and talk to our faculty if you are unsure which fits you.' },
    { title: 'Check eligibility', detail: 'Confirm whether you are joining the first year or directly in the second year.' },
    { title: 'Apply', detail: 'Fill in the application at the college office, or start with an enquiry and we will guide you.' },
    { title: 'Verify documents and confirm', detail: 'Bring your original certificates for verification, then complete the admission formalities and fee payment to confirm admission.' },
  ],
  note: 'Eligibility, reservation and direct second-year (lateral entry) admission follow the norms of the Directorate of Technical Education, Tamil Nadu, and AICTE for the academic year.',
};
