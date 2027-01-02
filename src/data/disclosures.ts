import type { Verification } from './types';
import { aicteApproval } from './polytechnicOffice';

export interface StatutoryCommittee {
  id: string;
  name: string;
  authority: string;
  purpose: string;
  functions: string[];
  reportingMechanism: string;
  membersStatus: Verification;
  membersNote: string;
}

export const statutoryCommittees: StatutoryCommittee[] = [
  {
    id: 'anti-ragging',
    name: 'Anti-Ragging Committee & Anti-Ragging Squad',
    authority: 'AICTE / UGC Regulations on Curbing the Menace of Ragging',
    purpose:
      'The committee and squad are responsible for preventing ragging and responding to reports under the applicable regulations.',
    functions: [
      'Support preventive measures in campus areas.',
      'Review preventive arrangements and reports.',
      'Promote awareness of anti-ragging rules.',
      'Review complaints and recommend action as required by government and AICTE norms.',
    ],
    reportingMechanism:
      'Students or parents can report any incident immediately to the Principal’s Office, any HOD, <span data-contact-key="group-admissions">or on the admissions line <a href="tel:+919751133133" data-contact-key="group-admissions">+91 97511 33133</a>,</span> or via the National Anti-Ragging Helpline (1800-180-5522).',
    membersStatus: 'PENDING',
    membersNote: 'Current academic-year committee roster and member names are awaiting office confirmation for 2026–27.',
  },
  {
    id: 'grievance-redressal',
    name: 'Grievance Redressal Committee (GRC)',
    authority: 'AICTE (Redressal of Grievance of Students) Regulations',
    purpose:
      'Receives student grievances about academic, administrative, facility or campus matters.',
    functions: [
      'Receives written and in-person representations from students regarding academic, examination, laboratory or campus matters.',
      'Review grievances and refer them to the relevant college office or department.',
      'Maintains a record of grievances received and action taken.',
    ],
    reportingMechanism:
      'Grievances may be submitted in writing to the Grievance Redressal Cell at the college office.',
    membersStatus: 'PENDING',
    membersNote: 'Current academic-year GRC member roster and Ombudsperson details are awaiting office confirmation for 2026–27.',
  },
  {
    id: 'icc',
    name: 'Internal Complaints Committee (ICC)',
    authority: 'Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013 & AICTE Norms',
    purpose:
      'Handles complaints of sexual harassment under applicable law.',
    functions: [
      'Promote awareness of applicable prevention and reporting rules.',
      'Receives and enquires into complaints in accordance with statutory POSH Act and AICTE guidelines.',
      'Recommends supportive and corrective measures while protecting complainant confidentiality.',
    ],
    reportingMechanism:
      'Complaints can be submitted directly to the Presiding Officer / ICC Cell through the college office, in confidence.',
    membersStatus: 'PENDING',
    membersNote: 'Current academic-year ICC presiding officer, faculty, counsellor and student representative names are awaiting office confirmation for 2026–27.',
  },
  {
    id: 'sc-st',
    name: 'SC/ST Committee',
    authority: 'AICTE & Scheduled Castes and Scheduled Tribes (Prevention of Atrocities) Guidelines',
    purpose:
      'Addresses concerns about discrimination and student support for SC/ST students and staff.',
    functions: [
      'Guides eligible students on Post Matric Scholarships, UMIS portal applications and fee concessions.',
      'Provides a dedicated forum to address academic, hostel or campus concerns of SC/ST students.',
      'Address equal opportunity and discrimination concerns.',
    ],
    reportingMechanism:
      'Students may approach the SC/ST Committee Coordinator at the college office<span data-contact-key="group-admissions">, or call <a href="tel:+919751133133" data-contact-key="group-admissions">+91 97511 33133</a></span>.',
    membersStatus: 'PENDING',
    membersNote: 'Current academic-year SC/ST Committee member roster is awaiting office confirmation for 2026–27.',
  },
];

export const aicteHistoricalApprovals = [
  '2026–27 (EOA: Southern/1-46222542328/2026/EOA, dated 16 March 2026)',
  '2019–20 Extension of Approval',
  '2018–19 Extension of Approval',
  '2017–18 Extension of Approval',
  '2016–17 Extension of Approval',
  '2015–16 Extension of Approval',
  '2014–15 Extension of Approval & Corrigendum',
  '2013–14 Extension of Approval',
  '2012–13 Extension of Approval',
  '2011–12 Extension of Approval',
  '2010–11 Extension of Approval',
  '2003–04 to 2009–10 Extensions of Approval',
  '1996–97 to 1998–99 Initial Approval Orders (Est. 1996)',
];

export const disclosureSummary = [
  { label: 'Name of the Institution', value: aicteApproval.institution },
  { label: 'Address', value: aicteApproval.address },
  { label: 'Trust / Society', value: aicteApproval.trust },
  { label: 'Year of Establishment', value: aicteApproval.established },
  { label: 'Institution Type', value: aicteApproval.type },
  { label: 'Affiliation listed on the approval', value: aicteApproval.affiliation },
  { label: 'DoTE College Code', value: aicteApproval.doteCode },
  { label: 'AICTE Permanent ID', value: aicteApproval.permanentId },
  { label: 'AICTE Application ID (2026–27)', value: aicteApproval.applicationId },
  { label: 'AICTE EOA File No. (2026–27)', value: `${aicteApproval.fileNo} (dated ${aicteApproval.date})` },
  { label: 'AICTE Region', value: aicteApproval.region },
  { label: 'Admissions contact', value: '+91 97511 33133' },
];
