/**
 * Direct second-year B.E./B.Tech admission in Tamil Nadu ('lateral entry'):
 * the official rules and last year's lowest marks, for the Polytechnic pages.
 *
 * EVERY YEAR: when tnlea.com publishes the new instructions and the new
 * 'Previous year cut-off' list, update the years, the rules and the table.
 * Never write these figures as a promise. They say who got a seat, not who will.
 */
export const lateralEntry = {
  year: '2026–27',
  cutoffYear: '2025',
  /** Minimum average of all diploma semesters. No rounding up. */
  minimum: { general: 45, reserved: 40 },
  sources: {
    rules: { label: 'Directorate of Technical Education: instructions for direct second-year B.E./B.Tech admission, 2026–27', href: 'https://www.tnlea.com/QuickLinks/LEA-2026/General%20Information%20to%20Candidates%20(English)-%20LEA%202026.pdf' },
    cutoffs: { label: 'Directorate of Technical Education: highest and lowest marks admitted in 2025', href: 'https://www.tnlea.com/QuickLinks/LEA-2026/Previous_Year_cutoff2025.pdf' },
    aicte: { label: 'AICTE Approval Process Handbook 2024–27, clause 6.13 and table 8.2', href: 'https://cdnbbsr.s3waas.gov.in/s35938b4d054136e5d59ada6ec9c295d7a/uploads/2025/03/2025031399.pdf' },
    study: { label: 'Nandakumar and Palanivelu (2019), a study of lateral entry students in Coimbatore', href: 'https://www.ijeat.org/wp-content/uploads/papers/v8i6S3/F12920986S319.pdf' },
    tnpsc: { label: 'TNPSC addendum 06A/2026: technical services examination for diploma and ITI holders', href: 'https://tnpsc.gov.in/Document/english/Addendum%206A_2026-ENGLISH.pdf' },
  },
};

export const beBranches = {
  ME: 'Mechanical',
  CE: 'Civil',
  EE: 'Electrical (EEE)',
  EC: 'Electronics (ECE)',
  CS: 'Computer Science',
  IT: 'Information Technology',
  AU: 'Automobile',
} as const;
export type BeBranch = keyof typeof beBranches;

/** Column order of the official table. OC seats are open to every community. */
export const communities = ['OC', 'BCM', 'BC', 'MBC', 'SC', 'SCA', 'ST'] as const;

type Row = [number | null, number | null, number | null, number | null, number | null, number | null, number | null];
export interface CollegeMarks {
  /** College code in the State's counselling. */
  code: number;
  name: string;
  place: string;
  /** Salem and Kallakurichi districts. */
  near: boolean;
  /** Lowest diploma average admitted in 2025, in the order of `communities`, rounded up to one decimal. null: nobody admitted in that category. */
  lowest: Partial<Record<BeBranch, Row>>;
}

/** A choice of nearby and well-known colleges, not the full State list of 400 and more. */
export const collegeMarks: CollegeMarks[] = [
  { code: 1, name: 'College of Engineering, Guindy (Anna University)', place: 'Chennai', near: false, lowest: { ME: [95.5, 89.4, 93.5, 92.3, 87.6, 90.5, null], CE: [96.1, null, 94.2, 88.9, 91.7, null, null], EE: [99.0, null, 98.3, 96.2, 97.1, null, null], EC: [99.2, 98.8, 98.3, 98.9, 97.5, 97.3, null], CS: [99.3, null, 98.9, 97.5, 98.6, 91.2, null] } },
  { code: 4, name: 'MIT Campus, Anna University', place: 'Chennai', near: false, lowest: { EC: [97.7, null, 97.1, 96.8, 95.3, null, 73.2], CS: [98.1, 97.6, 97.9, 96.6, 96.1, null, null], AU: [89.9, null, 87.1, 81.8, 83.8, 70.0, null] } },
  { code: 1315, name: 'SSN College of Engineering', place: 'Kalavakkam, near Chennai', near: false, lowest: { ME: [94.0, null, 91.5, 91.4, 90.1, 69.0, null], CE: [90.4, null, 89.0, 84.2, 88.5, null, null], EE: [94.3, null, 92.5, 91.8, 89.0, null, null], EC: [98.2, 92.2, 94.7, 95.3, 85.2, null, null], CS: [98.6, 92.9, 97.8, 97.3, 82.9, 75.5, null], IT: [97.4, null, 97.0, 96.3, 88.4, null, null] } },
  { code: 2006, name: 'PSG College of Technology', place: 'Coimbatore', near: false, lowest: { ME: [98.9, null, 96.9, 94.7, 96.5, 85.7, null], CE: [98.6, null, 96.7, 92.0, null, null, null], EE: [98.5, 94.5, 97.3, 96.8, 96.1, null, null], EC: [99.0, null, 98.6, 98.6, 97.1, null, 88.7] } },
  { code: 2005, name: 'Government College of Technology', place: 'Coimbatore', near: false, lowest: { ME: [91.4, null, 89.8, 85.9, 84.3, null, null], CE: [90.2, 76.3, 83.2, 87.8, 86.2, null, 80.7], EE: [96.9, null, 95.3, 96.3, 95.9, null, null], EC: [97.6, null, 95.3, 97.0, 95.2, null, null], CS: [98.3, null, 97.2, 97.5, 94.8, null, null], IT: [98.0, 92.9, 96.0, 94.3, 93.3, null, null] } },
  { code: 2007, name: 'Coimbatore Institute of Technology', place: 'Coimbatore', near: false, lowest: { ME: [93.2, 83.3, 90.5, 92.7, 84.5, null, null], CE: [90.5, null, 82.8, 86.8, 88.3, null, null], EE: [96.9, null, 94.2, 94.6, 96.0, null, null], EC: [97.0, 93.7, 96.0, 96.0, null, 71.3, null], CS: [97.4, null, 96.7, 96.4, 88.6, null, null] } },
  { code: 2712, name: 'Kumaraguru College of Technology', place: 'Coimbatore', near: false, lowest: { ME: [93.5, null, 89.2, 83.9, 82.0, null, null], CE: [85.5, null, 75.9, 83.4, 78.8, null, null], EE: [94.5, 82.8, 92.2, 91.6, 73.6, null, null], EC: [93.9, 90.1, 91.5, 91.0, 74.4, null, null], CS: [95.3, 93.9, 93.5, 91.2, 84.4, 77.2, null], IT: [94.0, null, 93.3, 89.4, 81.0, null, null], AU: [92.7, null, 90.3, 82.5, 73.2, null, null] } },
  { code: 2718, name: 'Sri Krishna College of Engineering and Technology', place: 'Coimbatore', near: false, lowest: { ME: [84.1, null, 83.1, 81.3, 75.9, null, null], CE: [86.8, null, 70.9, 83.1, null, null, null], EE: [86.3, null, 85.2, 79.5, 69.6, 76.5, null], EC: [89.7, 77.0, 87.5, 83.2, 67.2, null, null], CS: [92.4, 88.5, 90.7, 83.2, 72.3, null, null], IT: [90.0, 88.2, 88.6, 78.2, 73.4, null, null] } },
  { code: 2719, name: 'Sri Ramakrishna Engineering College', place: 'Coimbatore', near: false, lowest: { ME: [81.9, null, 79.5, 79.7, 76.3, null, null], CE: [74.0, null, 71.0, 69.0, 70.2, 68.6, null], EE: [72.4, null, 71.9, null, 61.0, null, null], EC: [87.8, null, 71.0, 78.6, null, null, null], CS: [87.6, null, 83.1, 73.8, 76.8, 67.4, null], IT: [80.3, null, 78.2, 70.4, 72.2, null, null] } },
  { code: 5008, name: 'Thiagarajar College of Engineering', place: 'Madurai', near: false, lowest: { ME: [90.0, null, 89.0, 81.3, 81.7, null, null], CE: [90.0, null, 86.3, 84.1, 76.3, null, null], EE: [94.5, null, 94.0, 91.8, 86.5, 90.6, null], EC: [94.8, null, 94.1, 93.0, 91.4, null, null], CS: [97.2, 92.0, 95.7, 96.0, 91.2, null, null] } },
  { code: 2615, name: 'Government College of Engineering', place: 'Salem', near: true, lowest: { ME: [93.8, 92.6, 88.0, 88.8, 81.6, null, null], CE: [91.7, null, 79.2, 87.7, 77.0, null, null], EE: [95.7, null, 93.9, 95.3, 93.1, null, null], EC: [95.1, 92.4, 95.0, 94.5, null, 89.1, null], CS: [96.7, null, 95.4, null, 89.7, 91.2, null] } },
  { code: 2618, name: 'Sona College of Technology', place: 'Salem', near: true, lowest: { ME: [91.5, null, 81.3, 80.4, 72.6, null, null], CE: [87.9, null, 80.6, 84.4, 71.0, null, null], EE: [88.3, null, 86.0, 83.0, 85.9, 83.5, null], EC: [93.9, 82.0, 82.2, 90.8, null, null, null], CS: [93.8, 81.4, 90.6, 90.9, 74.4, null, null], IT: [95.1, null, 89.4, 86.8, null, null, null] } },
  { code: 2653, name: 'Knowledge Institute of Technology', place: 'Kakapalayam, Salem', near: true, lowest: { ME: [88.2, null, 86.6, 84.4, null, null, null], CE: [80.6, null, null, 72.5, null, null, null], EE: [86.1, null, 80.7, 82.0, null, null, null], EC: [93.0, 68.0, 88.5, 90.9, 77.9, 85.0, null], CS: [91.2, null, 71.9, 84.8, null, null, null], IT: [92.9, null, 81.2, 85.3, null, null, null] } },
  { code: 2636, name: 'AVS Engineering College', place: 'Salem', near: true, lowest: { ME: [91.3, null, 80.8, 82.1, 84.2, null, null], CE: [null, null, null, 67.8, null, null, null], EE: [82.5, null, 78.9, 73.3, 69.4, null, null], EC: [74.1, 72.8, 65.3, 68.8, 68.6, null, null], CS: [78.3, null, null, 68.1, 74.9, null, null], IT: [74.9, null, null, 68.9, null, null, null] } },
  { code: 2347, name: 'AVS College of Technology', place: 'Salem, on the Attur road', near: true, lowest: { ME: [75.5, null, 74.5, 75.2, 74.7, null, null], EE: [75.5, null, 83.3, 77.4, 72.1, null, null], EC: [84.0, null, 81.0, 78.1, null, null, null], CS: [79.8, null, 76.0, null, 63.3, null, null] } },
  { code: 2648, name: 'Annapoorana Engineering College', place: 'Salem', near: true, lowest: { ME: [77.1, 61.5, 66.0, 67.7, null, null, null], CE: [91.9, 80.5, 67.1, 71.8, 60.5, 81.0, null], EE: [95.6, null, 76.1, 92.0, 74.6, null, null], EC: [95.1, null, 83.0, null, null, null, null], CS: [93.6, null, 76.5, 77.8, null, null, null], IT: [75.1, null, 68.6, 71.6, null, null, null], AU: [74.5, null, 63.6, 72.8, null, null, null] } },
  { code: 2345, name: 'Dhirajlal Gandhi College of Technology', place: 'Omalur, Salem', near: true, lowest: { ME: [79.3, null, 66.0, 73.8, null, null, null], CE: [63.5, null, null, null, null, null, null], EE: [67.5, null, null, null, null, null, null], EC: [76.2, null, 71.3, 67.3, null, null, null], CS: [64.5, null, null, 63.1, null, null, 58.4] } },
  { code: 2302, name: 'Sri Shanmugha College of Engineering and Technology', place: 'Sankari, Salem', near: true, lowest: { ME: [82.1, 76.2, 66.2, 73.5, 70.9, 79.1, null], EC: [80.3, null, 73.2, 79.7, 70.7, null, null], CS: [75.1, null, null, 74.6, 70.8, null, null] } },
  { code: 2623, name: 'Mahendra College of Engineering', place: 'Minnampalli, Salem', near: true, lowest: { EC: [88.6, null, null, 80.2, null, null, null], CS: [68.4, null, null, null, null, null, null], IT: [92.8, null, null, null, null, null, null] } },
  { code: 2659, name: 'Salem College of Engineering and Technology', place: 'Salem, on the Attur road', near: true, lowest: { ME: [74.4, null, null, null, null, null, null], EE: [74.5, null, null, 68.1, null, null, null], EC: [68.1, null, null, null, null, null, null] } },
  { code: 2341, name: 'Ganesh College of Engineering', place: 'Salem, on the Attur road', near: true, lowest: { ME: [65.8, null, null, null, null, null, null], CE: [68.2, null, null, null, null, null, null], EC: [88.8, null, null, null, null, null, null], IT: [78.4, null, null, null, null, null, null] } },
  { code: 2646, name: 'Tagore Institute of Engineering and Technology', place: 'Deviyakurichi, Attur', near: true, lowest: { EE: [67.3, null, null, null, null, null, null] } },
  { code: 2643, name: 'Bharathiyar Institute of Engineering for Women', place: 'Deviyakurichi, Attur', near: true, lowest: { CS: [73.6, null, null, null, null, null, null] } },
  { code: 1430, name: 'Maha Barathi Engineering College', place: 'Chinnasalem', near: true, lowest: { EE: [67.5, null, null, null, null, null, null], CS: [67.5, null, null, null, null, null, null] } },
  { code: 1441, name: 'A.K.T. Memorial College of Engineering and Technology', place: 'Kallakurichi', near: true, lowest: { ME: [75.6, null, null, null, null, null, null], EC: [70.0, null, null, null, null, null, null], CS: [79.8, null, null, null, null, null, null], IT: [83.7, null, null, null, null, null, null] } },
  { code: 1415, name: 'T.S.M. Jain College of Technology', place: 'Kallakurichi', near: true, lowest: { ME: [61.1, null, null, null, null, null, null], CE: [74.1, null, null, null, null, null, null], EE: [73.0, 61.8, 72.5, 68.1, null, null, null], EC: [67.5, null, null, null, null, null, null], CS: [74.0, null, null, null, null, null, null] } },
  { code: 2369, name: 'Government College of Engineering', place: 'Dharmapuri', near: false, lowest: { ME: [88.8, null, 76.8, 80.8, 64.3, 69.3, null], CE: [83.5, 74.3, 70.9, 80.6, 73.4, 73.7, null], EE: [88.1, 77.6, 81.7, 86.3, 76.0, null, null], EC: [90.0, null, 82.4, 87.7, 69.4, null, 68.8], CS: [92.5, null, 86.1, 90.0, 85.6, null, null] } },
  { code: 2603, name: 'Government College of Engineering', place: 'Bargur, Krishnagiri', near: false, lowest: { ME: [84.9, null, 80.2, 83.1, 75.5, null, null], EE: [91.3, null, 86.7, 88.4, 86.5, 76.2, null], EC: [91.6, null, 88.3, 89.3, 80.2, null, null], CS: [94.2, 88.3, 93.5, 93.2, 90.2, null, null] } },
  { code: 2709, name: 'Government College of Engineering', place: 'Erode', near: false, lowest: { ME: [84.8, 78.1, 82.9, 82.9, null, null, null], CE: [84.2, null, 72.9, 80.9, 78.3, null, null], EE: [92.5, 86.8, 91.8, 92.0, 80.1, null, 81.7], EC: [92.0, null, 87.8, 90.9, 81.9, null, null], CS: [93.7, null, 92.3, null, null, 89.0, null], IT: [93.8, null, 92.5, 91.3, null, 69.3, null], AU: [81.1, null, 67.8, 72.6, 68.3, null, null] } },
  { code: 2711, name: 'Kongu Engineering College', place: 'Perundurai, Erode', near: false, lowest: { ME: [80.5, null, 79.6, 75.1, null, null, null], CE: [82.6, null, 71.6, 80.7, null, null, null], EE: [85.0, null, 74.5, 70.5, 68.3, null, null], EC: [81.6, null, 75.0, 79.6, null, null, null], CS: [85.0, 77.3, 75.4, 77.2, null, null, null], IT: [75.5, null, 65.4, null, null, null, null], AU: [81.9, null, null, null, null, null, null] } },
  { code: 2702, name: 'Bannari Amman Institute of Technology', place: 'Sathyamangalam', near: false, lowest: { ME: [85.5, null, 76.1, 77.9, null, null, null], EE: [86.2, null, 79.9, 72.6, 73.8, null, null], EC: [84.0, 65.3, 75.8, 66.9, 75.0, null, null], CS: [87.6, null, 79.3, 76.9, null, null, null], IT: [75.5, null, 73.5, null, null, null, null] } },
  { code: 2607, name: 'K.S. Rangasamy College of Technology', place: 'Tiruchengode', near: false, lowest: { ME: [85.1, null, 68.6, 81.7, null, null, null], CE: [null, null, null, null, 68.6, null, null], EE: [88.0, null, 81.3, 82.6, null, null, null], EC: [79.3, null, 60.5, 64.5, null, null, null], CS: [85.2, null, 69.0, 77.4, 70.8, null, null], IT: [80.9, null, 77.2, 76.2, null, null, null] } },
  { code: 2613, name: 'K.S.R. College of Engineering', place: 'Tiruchengode', near: false, lowest: { ME: [78.7, null, 70.0, 74.3, null, null, null], CE: [79.8, null, 63.1, null, null, null, null], EE: [78.8, null, 73.4, 77.9, null, null, null], EC: [85.7, 74.7, 76.6, 81.8, null, null, null], CS: [84.3, null, 74.4, 73.7, null, null, null], IT: [68.6, null, null, null, null, null, null], AU: [75.3, null, null, 69.0, null, null, null] } },
  { code: 2609, name: 'Mahendra Engineering College', place: 'Namakkal', near: false, lowest: { ME: [84.7, null, 81.9, 78.3, null, null, null], CE: [75.0, null, 72.8, null, null, null, null], EE: [80.6, null, 72.8, 77.0, 68.9, null, null], EC: [71.6, null, null, 68.0, 67.0, null, null], CS: [78.9, null, 68.9, 69.7, null, null, null], IT: [80.1, null, null, 75.7, null, null, null] } },
  { code: 2611, name: 'Paavai Engineering College', place: 'Namakkal', near: false, lowest: { ME: [85.1, null, 70.1, 72.7, null, null, null], CE: [68.5, null, null, null, null, null, null], EE: [83.3, null, 76.1, 68.2, null, null, null], EC: [75.3, null, 74.6, 68.2, 65.2, null, null], CS: [75.3, null, 72.7, null, null, null, null], IT: [67.4, null, null, null, null, null, null] } },
  { code: 2610, name: 'Muthayammal Engineering College', place: 'Rasipuram', near: false, lowest: { ME: [67.8, null, null, null, 61.7, null, null], CE: [69.4, null, null, null, null, null, null], EE: [77.7, 75.6, 65.2, 71.6, null, null, null], EC: [71.7, null, 65.4, 62.8, 71.4, null, null], CS: [68.1, null, null, null, null, null, null], IT: [78.4, null, 71.5, 75.6, null, 75.8, null] } },
  { code: 2634, name: 'Excel Engineering College', place: 'Namakkal', near: false, lowest: { ME: [80.4, null, 66.7, 70.6, null, null, null], CE: [81.3, 71.0, null, 71.3, null, null, null], EE: [73.6, null, null, 69.8, 66.6, null, null], EC: [73.8, null, 65.5, 68.9, null, null, null], CS: [68.0, null, null, null, null, null, null], IT: [65.0, null, null, null, null, null, null] } },
  { code: 3805, name: 'Dhanalakshmi Srinivasan Engineering College', place: 'Perambalur', near: false, lowest: { ME: [61.0, null, null, null, null, null, null], CE: [65.1, null, null, null, null, null, null], EE: [74.0, null, 64.4, 62.0, null, null, null], EC: [77.5, null, null, null, null, null, null], CS: [74.7, null, 67.0, 71.5, 69.0, null, null], IT: [70.8, null, null, null, null, null, null] } },
  { code: 3826, name: 'Kongunadu College of Engineering and Technology', place: 'Thottiam, Tiruchirappalli', near: false, lowest: { ME: [87.0, null, 74.6, 82.8, 79.4, null, null], CE: [66.4, null, null, null, null, null, null], EE: [90.4, null, 90.1, 86.2, null, null, null], EC: [83.7, null, 73.9, null, 76.4, null, null], CS: [84.3, null, 73.8, 69.0, null, null, null], IT: [89.3, null, 87.1, 88.6, null, null, null] } },
  { code: 3819, name: 'Saranathan College of Engineering', place: 'Tiruchirappalli', near: false, lowest: { ME: [84.7, null, null, 76.0, null, 62.6, null], EE: [84.0, null, 75.2, null, null, null, null], EC: [78.9, null, 70.1, 76.4, null, null, null], CS: [84.7, null, 75.5, 65.3, 79.0, null, null], IT: [71.4, null, 68.8, null, null, null, null] } },
];
