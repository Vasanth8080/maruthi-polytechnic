import { hostel } from './hostel';
import type { InstitutionId } from './types';

export interface PhoneContact {
  display: string;
  tel: string;
  whatsapp: string;
}

/**
 * Trust office website data sheet (30 Dec 2026): admissions calls use
 * 97511 33133 across the four institutions. Shared enquiries and WhatsApp
 * use 98438 08104. Retain admissions calls, route messages to the named
 * shared WhatsApp; do not imply the admissions call number is WhatsApp-enabled.
 */
const admissionsPhone: PhoneContact = {
  display: '+91 97511 33133',
  tel: '+919751133133',
  whatsapp: '919843808104',
};

const generalPhone: PhoneContact = {
  display: '+91 98438 08104',
  tel: '+919843808104',
  whatsapp: '919843808104',
};

export const contacts = {
  general: generalPhone,
  admissions: admissionsPhone,
};

/** One institution on this site, so every page uses the same admissions line. */
export const admissionContact = (_institution?: InstitutionId): PhoneContact => admissionsPhone;
export const institutionFromPath = (_path: string): InstitutionId | undefined => 'polytechnic';
export const enquiryInstitution = (_path: string): InstitutionId | undefined => 'polytechnic';
export const contextualContact = (path: string): PhoneContact => path.startsWith('/admissions') ? admissionsPhone : generalPhone;

export const site = {
  name: 'Maruthi Polytechnic College',
  shortName: 'Maruthi Polytechnic',
  trust: 'Maruthi Educational Trust',
  established: '1996',
  doteCode: '508',
  descriptor:
    'AICTE-approved diploma college near Attur, Salem. Teaching engineering diplomas since 1996; six branches today.',
  url: 'https://www.maruthipolytechnic.com',
  groupUrl: 'https://maruthiinstitutions.org/',
  address: {
    lines: ['NH 79, Manivizhundhan South (PO)', 'Thalaivasal Taluk, Attur', 'Salem, Tamil Nadu 636 121'],
    geo: { lat: 11.5853293, lng: 78.7198755 },
    placeId: 'ChIJ8VIb9-h3qzsRd3va8maATks',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Maruthi%20Group%20of%20Institutions&query_place_id=ChIJ8VIb9-h3qzsRd3va8maATks',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Maruthi%20Group%20of%20Institutions&destination_place_id=ChIJ8VIb9-h3qzsRd3va8maATks',
    mapEmbed: 'https://maps.google.com/maps?q=11.5853293,78.7198755&z=16&t=m&output=embed',
  },
  phones: [{ label: 'Admissions', display: admissionsPhone.display, tel: admissionsPhone.tel }, { label: 'General enquiries', display: generalPhone.display, tel: generalPhone.tel }],
  primaryPhone: admissionsPhone,
  generalPhone,
  transportPhone: { display: '+91 96552 19493', tel: '+919655219493' },
  whatsapp: generalPhone.whatsapp,
  whatsappDisplay: generalPhone.display,
  // Current Trust office email until the college's own address is confirmed.
  email: 'maruthiedutrust1995@gmail.com',
  // Office opening hours are awaiting confirmation. Never display an assumed schedule.
  officeHours: 'Please contact the office to confirm opening hours and arrange a visit.',
  social: [
    { label: 'Facebook', href: 'https://www.facebook.com/maruthigroupofinstitution' },
    { label: 'Instagram', href: 'https://www.instagram.com/maruthiinstitutions/' },
    { label: 'YouTube', href: 'https://www.youtube.com/@maruthigroupofinstitutions/' },
  ],
} as const;

export const whatsappUrl = (
  text = 'Hello, I have an enquiry about Maruthi Polytechnic College.',
  _institution?: InstitutionId,
) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export interface NavLink {
  label: string;
  href: string;
  note?: string;
}
export interface NavGroup {
  heading?: string;
  links: NavLink[];
}
export interface NavItem {
  label: string;
  href: string;
  groups?: NavGroup[];
}

export const primaryNav: NavItem[] = [
  {
    label: 'About',
    href: '/about/',
    groups: [
      {
        links: [
          { label: 'About the College', href: '/about/' },
          { label: 'Vision & Mission', href: '/about/vision-mission/' },
          { label: 'Leadership & Trust', href: '/about/leadership/' },
          { label: 'Campus Life (NSS, YRC, RRC)', href: '/campus-life/' },
          { label: 'News & Events', href: '/news/' },
        ],
      },
    ],
  },
  {
    label: 'Programmes',
    href: '/programmes/',
    groups: [
      {
        heading: 'Six Diploma Branches',
        links: [
          { label: 'Mechanical Engineering', href: '/diploma/mechanical-engineering/' },
          { label: 'Electrical & Electronics (EEE)', href: '/diploma/electrical-electronics-engineering/' },
          { label: 'Electronics & Communication (ECE)', href: '/diploma/electronics-communication-engineering/' },
          { label: 'Automobile Engineering', href: '/diploma/automobile-engineering/' },
          { label: 'Computer Engineering', href: '/diploma/computer-engineering/' },
          { label: 'Civil Engineering', href: '/diploma/civil-engineering/' },
        ],
      },
      {
        heading: 'Compare & Learn',
        links: [
          { label: 'Compare all six branches', href: '/programmes/' },
          { label: 'Learn by Doing', href: '/learn-by-doing/' },
          { label: 'Labs & Workshops', href: '/facilities/' },
        ],
      },
    ],
  },
  {
    label: 'Admissions',
    href: '/admissions/',
    groups: [
      {
        links: [
          { label: 'Admissions & Eligibility', href: '/admissions/' },
          { label: 'After Class 10 (3 years)', href: '/after-10th/' },
          { label: 'After Class 12 (2 years)', href: '/after-12th/' },
          { label: 'After ITI (2 years)', href: '/after-iti/' },
          { label: 'Why a diploma?', href: '/why-diploma/' },
          { label: 'Scholarships', href: '/scholarships/' },
        ],
      },
    ],
  },
  {
    label: 'Placements',
    href: '/placements/',
    groups: [
      {
        links: [
          { label: 'Placement reports', href: '/placements/' },
          { label: 'Diploma to Engineering (B.E./B.Tech)', href: '/diploma-to-engineering/' },
          { label: 'Projects & Industry Visits', href: '/projects-industry/' },
        ],
      },
    ],
  },
  {
    label: 'Facilities',
    href: '/facilities/',
    groups: [
      {
        links: [
          { label: 'Labs & Workshops', href: '/facilities/' },
          { label: 'Learn by Doing', href: '/learn-by-doing/' },
          { label: 'Hostel & Transport', href: '/facilities/#hostel' },
        ],
      },
    ],
  },
  {
    label: 'Disclosures',
    href: '/mandatory-disclosure/',
    groups: [
      {
        links: [
          { label: 'Mandatory Disclosure', href: '/mandatory-disclosure/' },
          { label: 'AICTE Approvals (EOA 2026–27)', href: '/aicte/' },
          { label: 'Statutory Committees', href: '/committees/' },
        ],
      },
    ],
  },
  { label: 'Contact', href: '/contact/' },
];

export const mobilePriority = ['Programmes', 'Admissions', 'Placements', 'Disclosures'];
export const mobileSecondary = ['About', 'Facilities', 'Contact'];

export const footerColumns: { heading: string; links: NavLink[] }[] = [
  {
    heading: 'Diploma Branches',
    links: [
      { label: 'Mechanical Engineering', href: '/diploma/mechanical-engineering/' },
      { label: 'Electrical & Electronics', href: '/diploma/electrical-electronics-engineering/' },
      { label: 'Electronics & Comm.', href: '/diploma/electronics-communication-engineering/' },
      { label: 'Automobile Engineering', href: '/diploma/automobile-engineering/' },
      { label: 'Computer Engineering', href: '/diploma/computer-engineering/' },
      { label: 'Civil Engineering', href: '/diploma/civil-engineering/' },
    ],
  },
  {
    heading: 'Admissions & Pathways',
    links: [
      { label: 'How to apply', href: '/admissions/' },
      { label: 'After Class 10', href: '/after-10th/' },
      { label: 'After Class 12', href: '/after-12th/' },
      { label: 'After ITI', href: '/after-iti/' },
      { label: 'Diploma to Engineering', href: '/diploma-to-engineering/' },
      { label: 'Scholarships', href: '/scholarships/' },
    ],
  },
  {
    heading: 'Campus & Careers',
    links: [
      { label: 'Placements 2025–26', href: '/placements/' },
      { label: 'Projects & Industry', href: '/projects-industry/' },
      { label: 'Labs & Workshops', href: '/facilities/' },
      { label: 'Hostel & Buses', href: hostel.href },
      { label: 'Campus Life (NSS/YRC)', href: '/campus-life/' },
      { label: 'News & Events', href: '/news/' },
      { label: 'About the College', href: '/about/' },
    ],
  },
  {
    heading: 'Disclosures & Group',
    links: [
      { label: 'Mandatory Disclosure', href: '/mandatory-disclosure/' },
      { label: 'AICTE Approvals', href: '/aicte/' },
      { label: 'Statutory Committees', href: '/committees/' },
      { label: 'Contact Us', href: '/contact/' },
      { label: 'Maruthi Institutions Group', href: 'https://maruthiinstitutions.org/' },
    ],
  },
];
