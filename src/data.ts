// Mock data for the 724 Dental Monitoring UI showcase.
// Nothing here is real; names & photos are placeholders.

const portrait = (g: 'men' | 'women', n: number) =>
  `https://randomuser.me/api/portraits/${g}/${n}.jpg`;

export const patient = {
  first: 'Maria',
  last: 'Scott',
  avatar: portrait('women', 44),
  email: 'maria.scott@mail.com',
  phone: '+1 (604) 555-0142',
  dob: 'Mar 14, 1991',
  sex: 'Female',
  height: '168 cm',
  weight: '61 kg',
  city: 'Vancouver, BC',
  occupation: 'Product Designer',
  patientId: 'PT-20418',
  emergency: { name: 'Daniel Scott', relation: 'Spouse', phone: '+1 (604) 555-0177' },
};

export type Doctor = {
  id: string;
  name: string;
  short: string;
  title: string;
  degree: string;
  avatar: string;
  rating: number;
  reviews: number;
  refers: number;
  distance: string;
  online: boolean;
  clinic: string;
  address: string;
  phone: string;
  specialities: string[];
  services: string[];
  about: string;
  liked: number;
  years: number;
};

export const doctors: Doctor[] = [
  {
    id: 'abolghasemi',
    name: 'Dr. Mohammad Saeed Abolghasemi',
    short: 'Dr. Abolghasemi',
    title: 'Orthodontics Specialist',
    degree: 'BDS, MDS · Oral Medicine & Radiology',
    avatar: portrait('men', 32),
    rating: 4.8,
    reviews: 312,
    refers: 523,
    distance: '0.5 km',
    online: true,
    clinic: 'Bright Smile Dental Studio',
    address: '1088 W Broadway, Vancouver, BC V6H 1E2',
    phone: '+1 (604) 555-0199',
    specialities: ['Cosmetic / Aesthetic Dentist', 'Dental Surgeon', 'Orthodontist'],
    services: ['Orthodontics', 'Implants', 'X-rays', 'Root canals', 'Cosmetic', 'Preventive care'],
    about:
      'Orthodontist with 12 years of experience in clear aligners, fixed braces and smile design. I believe a calm, transparent treatment plan is the best medicine, so every patient gets a clear timeline and continuous remote monitoring between visits.',
    liked: 96,
    years: 12,
  },
  {
    id: 'smith',
    name: 'Dr. Elizabeth Smith',
    short: 'Dr. Smith',
    title: 'Gingival Surgeon',
    degree: 'DDS · Periodontics',
    avatar: portrait('women', 65),
    rating: 4.6,
    reviews: 188,
    refers: 402,
    distance: '1.2 km',
    online: true,
    clinic: 'Downtown Perio Care',
    address: '455 Granville St, Vancouver, BC',
    phone: '+1 (604) 555-0123',
    specialities: ['Periodontist', 'Gum Surgery'],
    services: ['Gum treatment', 'Implants', 'Deep cleaning'],
    about: 'Periodontist focused on minimally-invasive gum therapy and implant site preparation.',
    liked: 94,
    years: 9,
  },
  {
    id: 'green',
    name: 'Dr. Martin Green',
    short: 'Dr. Green',
    title: 'Endodontist',
    degree: 'DMD · Endodontics',
    avatar: portrait('men', 75),
    rating: 4.5,
    reviews: 141,
    refers: 297,
    distance: '2.4 km',
    online: false,
    clinic: 'Green Endo Clinic',
    address: '2150 W 4th Ave, Vancouver, BC',
    phone: '+1 (604) 555-0110',
    specialities: ['Endodontist'],
    services: ['Root canals', 'Retreatment', 'Dental trauma'],
    about: 'Root canal specialist using microscope-guided treatment.',
    liked: 91,
    years: 15,
  },
  {
    id: 'ahmadi',
    name: 'Dr. Setareh Ahmadi',
    short: 'Dr. Ahmadi',
    title: 'Pediatric Dentist',
    degree: 'DDS · Pediatric Dentistry',
    avatar: portrait('women', 26),
    rating: 4.9,
    reviews: 264,
    refers: 611,
    distance: '3.1 km',
    online: true,
    clinic: 'Little Teeth Clinic',
    address: '3305 Main St, Vancouver, BC',
    phone: '+1 (604) 555-0186',
    specialities: ['Pediatric Dentist'],
    services: ['Check-ups', 'Sealants', 'Fluoride'],
    about: 'Making the dental chair a friendly place for kids and anxious adults.',
    liked: 98,
    years: 8,
  },
  {
    id: 'robb',
    name: 'Dr. Jim Robb',
    short: 'Dr. Robb',
    title: 'Prosthodontist',
    degree: 'DDS · Prosthodontics',
    avatar: portrait('men', 46),
    rating: 4.3,
    reviews: 97,
    refers: 210,
    distance: '4.0 km',
    online: true,
    clinic: 'Robb Dental Arts',
    address: '1200 Robson St, Vancouver, BC',
    phone: '+1 (604) 555-0155',
    specialities: ['Prosthodontist'],
    services: ['Dentures', 'Bridges', 'Crowns'],
    about: 'Dentures, bridges and full-mouth rehabilitation.',
    liked: 89,
    years: 20,
  },
  {
    id: 'mann',
    name: 'Dr. Olivia Mann',
    short: 'Dr. Mann',
    title: 'General Dentist',
    degree: 'DMD · General Dentistry',
    avatar: portrait('women', 12),
    rating: 4.7,
    reviews: 220,
    refers: 380,
    distance: '4.6 km',
    online: false,
    clinic: 'Kits Family Dental',
    address: '2685 W Broadway, Vancouver, BC',
    phone: '+1 (604) 555-0131',
    specialities: ['General Dentist'],
    services: ['Check-ups', 'Fillings', 'Whitening'],
    about: 'Family dentistry with a preventive mindset.',
    liked: 95,
    years: 11,
  },
];

// Categories from mouthhealthy.org (ADA) — Adults 40-60 concerns
export const problems = [
  { key: 'bridges', label: 'Bridges', hint: 'Replace one or more missing teeth anchored on neighbours.' },
  { key: 'dentures', label: 'Dentures', hint: 'Removable replacement for missing teeth.' },
  { key: 'implants', label: 'Implants', hint: 'A titanium root that holds a crown or bridge.' },
  { key: 'decay', label: 'Tooth decay', hint: 'Cavities, sensitivity or a visible dark spot.' },
  { key: 'fractured', label: 'Fractured teeth', hint: 'Chipped, cracked or broken teeth.' },
  { key: 'fillings', label: 'Worn fillings', hint: 'Old fillings that feel rough or loose.' },
  { key: 'enamel', label: 'Worn tooth enamel', hint: 'Thin, translucent or sensitive edges.' },
  { key: 'root', label: 'Exposed tooth root', hint: 'Receding gums and root sensitivity.' },
  { key: 'gum', label: 'Gum disease', hint: 'Bleeding, swollen or tender gums.' },
  { key: 'dry', label: 'Dry mouth', hint: 'A constant dry or sticky feeling.' },
];

export type ApptStatus = 'Done' | 'Ongoing' | 'Confirmed' | 'Waiting';
export const timeline: {
  id: string;
  kind: 'appointment' | 'reminder';
  day: string;
  month: string;
  time: string;
  doctor?: string;
  title?: string;
  subtitle?: string;
  status?: ApptStatus;
  mode?: 'In-person' | 'Video' | 'Text';
  prescription?: boolean;
  upcoming: boolean;
}[] = [
  { id: 't1', kind: 'appointment', day: '02', month: 'Jun', time: '10:30', doctor: 'green', status: 'Done', mode: 'In-person', prescription: true, upcoming: false },
  { id: 't2', kind: 'appointment', day: '13', month: 'Jun', time: '12:30', doctor: 'smith', status: 'Ongoing', mode: 'Video', prescription: true, upcoming: false },
  { id: 't3', kind: 'reminder', day: '14', month: 'Jun', time: '15:00', title: 'Record a new 3D scan', subtitle: 'Ordered by Dr. Elizabeth Smith', upcoming: true },
  { id: 't4', kind: 'appointment', day: '18', month: 'Jun', time: '14:00', doctor: 'abolghasemi', status: 'Confirmed', mode: 'In-person', prescription: false, upcoming: true },
  { id: 't5', kind: 'reminder', day: '18', month: 'Jun', time: '20:30', title: 'Dental hygiene routine', subtitle: 'Brush · floss · mouthwash', upcoming: true },
  { id: 't6', kind: 'appointment', day: '24', month: 'Jun', time: '16:30', doctor: 'ahmadi', status: 'Waiting', mode: 'Text', prescription: false, upcoming: true },
];

export const records = [
  {
    id: 'r1',
    date: 'Tue, Jun 7, 2026',
    title: 'Upper arch · aligner week 6',
    assigned: 'Dr. Abolghasemi',
    tag: 'Orthodontics',
    note:
      "Here is my latest scan. I've felt much better over the last 3 days, but there is still some pain around my last two lower teeth. I'm keeping up with my medication — could we book a follow-up?",
    images: 3,
    comments: 2,
  },
  {
    id: 'r2',
    date: 'Mon, May 23, 2026',
    title: 'Lower molars · sensitivity',
    assigned: 'Dr. Smith',
    tag: 'Gum care',
    note: 'Sensitivity to cold drinks on the lower right side.',
    images: 4,
    comments: 1,
  },
  {
    id: 'r3',
    date: 'Fri, Apr 29, 2026',
    title: 'Panoramic X-ray',
    assigned: 'Dr. Green',
    tag: 'Radiography',
    note: 'Imported from email attachment · Clinic radiology centre.',
    images: 1,
    comments: 3,
  },
];

export const doctorComments = [
  {
    by: 'Dr. Abolghasemi',
    when: '2 days ago',
    text: 'The inflammation is settling well. Keep using the prescribed rinse twice a day and send another scan on Friday so we can compare.',
  },
  {
    by: 'Dr. Elizabeth Smith',
    when: '1 week ago',
    text: 'Gum line looks healthier compared to last month. Continue gentle brushing with a soft brush.',
  },
];

export const reviews = [
  { name: 'Hannah K.', when: '2 weeks ago', rating: 5, title: 'Truly caring!', text: 'Explained every step of my aligner treatment and checked my scans within a day. The remote follow-ups saved me so many trips.' },
  { name: 'Reza M.', when: '1 month ago', rating: 5, title: 'Painless root canal', text: 'I was terrified but it was over before I knew it. Clear instructions afterwards and a quick video check-in.' },
  { name: 'Lucy T.', when: '3 months ago', rating: 4, title: 'Great clinic', text: 'Friendly staff, on time and very clean. Parking is a bit tricky.' },
];

// Health-history form (ADA S500) — condensed into app sections
export type YN = 'yes' | 'no' | 'dk' | undefined;
export const healthForm: { section: string; caption: string; items: { q: string; a: YN }[] }[] = [
  {
    section: 'Dental information',
    caption: 'Your teeth, gums and previous treatments',
    items: [
      { q: 'Do your gums bleed when you brush or floss?', a: 'yes' },
      { q: 'Are your teeth sensitive to cold, hot, sweets or pressure?', a: 'yes' },
      { q: 'Does food or floss catch between your teeth?', a: 'no' },
      { q: 'Is your mouth dry?', a: 'no' },
      { q: 'Have you had any periodontal (gum) treatments?', a: 'no' },
      { q: 'Have you ever had orthodontic (braces) treatment?', a: 'yes' },
      { q: 'Do you have earaches or neck pains?', a: 'no' },
      { q: 'Any clicking, popping or discomfort in the jaw?', a: 'dk' },
      { q: 'Do you brux or grind your teeth?', a: 'yes' },
      { q: 'Do you wear dentures or partials?', a: 'no' },
    ],
  },
  {
    section: 'Medical information',
    caption: 'Physician care, medication and general health',
    items: [
      { q: 'Are you now under the care of a physician?', a: 'no' },
      { q: 'Are you in good health?', a: 'yes' },
      { q: 'Any change in your general health within the past year?', a: 'no' },
      { q: 'Serious illness, operation or hospitalization in the past 5 years?', a: 'no' },
      { q: 'Are you taking any prescription or OTC medicine?', a: 'yes' },
      { q: 'Do you wear contact lenses?', a: 'yes' },
      { q: 'Do you use tobacco?', a: 'no' },
      { q: 'Do you drink alcoholic beverages?', a: 'no' },
    ],
  },
  {
    section: 'Allergies',
    caption: 'Are you allergic to, or have you had a reaction to…',
    items: [
      { q: 'Local anesthetics', a: 'no' },
      { q: 'Aspirin', a: 'no' },
      { q: 'Penicillin or other antibiotics', a: 'yes' },
      { q: 'Latex (rubber)', a: 'no' },
      { q: 'Metals', a: 'dk' },
      { q: 'Hay fever / seasonal', a: 'yes' },
    ],
  },
  {
    section: 'Conditions',
    caption: 'Have you had any of the following?',
    items: [
      { q: 'Artificial (prosthetic) heart valve', a: 'no' },
      { q: 'High / low blood pressure', a: 'no' },
      { q: 'Diabetes Type I or II', a: 'no' },
      { q: 'Asthma', a: 'yes' },
      { q: 'Thyroid problems', a: 'no' },
      { q: 'Osteoporosis', a: 'no' },
    ],
  },
];

export const medications = [
  { name: 'Ibuprofen 400 mg', dose: '1 tablet', period: 'Every 8 h · after meals', left: '3 days left' },
  { name: 'Chlorhexidine rinse 0.12%', dose: '15 ml', period: 'Twice a day · 30 s', left: '9 days left' },
  { name: 'Amoxicillin 500 mg', dose: '1 capsule', period: 'Every 12 h', left: 'Completed' },
];

export const prescription = {
  id: 'RX-2026-0613-118',
  date: 'Jun 13, 2026',
  doctor: 'abolghasemi',
  diagnosis: 'Localized gingival inflammation, lower right molars',
  items: [
    { drug: 'Ibuprofen', strength: '400 mg', form: 'Tablet', sig: '1 tab every 8 h after meals, 5 days', qty: 15 },
    { drug: 'Chlorhexidine gluconate', strength: '0.12%', form: 'Oral rinse', sig: 'Rinse 15 ml for 30 s twice daily', qty: 1 },
  ],
  xrays: ['Periapical — lower right (46, 47)', 'Bitewing — both sides'],
};

export const blog = [
  { id: 'b1', title: 'Becoming fearless: my path to pediatric dentistry', author: 'Dr. Setareh Ahmadi', read: '4 min', likes: 124, img: 'blog3', tag: 'Kids' },
  { id: 'b2', title: 'The 2-minute routine that protects your gums', author: 'Dr. Elizabeth Smith', read: '3 min', likes: 98, img: 'blog1', tag: 'Hygiene' },
  { id: 'b3', title: 'Floss, water flosser or interdental brush?', author: 'Dr. Olivia Mann', read: '5 min', likes: 76, img: 'blog2', tag: 'Products' },
];

// Doctor-side data
export const doctorPatients = [
  { name: 'Maria Scott', avatar: portrait('women', 44), clinic: 'Bright Smile Studio', treatment: 'Orthodontics', next: 'Jun 18 · 14:00', visits: 7, status: 'Active' },
  { name: 'Dolci Holliday James', avatar: portrait('women', 68), clinic: 'Bright Smile Studio', treatment: 'Implants', next: 'Jun 14 · 10:30', visits: 4, status: 'Active' },
  { name: 'Emad Ebrahimi', avatar: portrait('men', 52), clinic: 'Kits Family Dental', treatment: 'Root canals', next: 'Jun 21 · 09:00', visits: 2, status: 'New' },
  { name: 'Lucas Farahpour', avatar: portrait('men', 22), clinic: 'Bright Smile Studio', treatment: 'Cosmetic', next: '—', visits: 9, status: 'Follow-up' },
  { name: 'Hannah Kim', avatar: portrait('women', 33), clinic: 'Kits Family Dental', treatment: 'Preventive care', next: 'Jun 25 · 16:00', visits: 3, status: 'Active' },
  { name: 'Darabi Arman', avatar: portrait('men', 61), clinic: 'Bright Smile Studio', treatment: 'Orthodontics', next: '—', visits: 5, status: 'Follow-up' },
  { name: 'Sofia Rossi', avatar: portrait('women', 8), clinic: 'Kits Family Dental', treatment: 'X-rays', next: 'Jun 15 · 11:30', visits: 1, status: 'New' },
];

export const communityCases = [
  { id: 'c1', title: 'Class II malocclusion — aligners vs. functional appliance?', by: 'Dr. Abolghasemi', avatar: portrait('men', 32), tag: 'Orthodontics', replies: 14, when: '3h ago', img: 'case1' },
  { id: 'c2', title: 'Periapical lesion on 36 after RCT — retreat or apicoectomy?', by: 'Dr. Martin Green', avatar: portrait('men', 75), tag: 'Endodontics', replies: 9, when: 'Yesterday', img: 'xray' },
  { id: 'c3', title: 'Immediate implant in the aesthetic zone, 12-month follow-up', by: 'Dr. Elizabeth Smith', avatar: portrait('women', 65), tag: 'Implants', replies: 21, when: '2 days ago', img: 'clinic' },
];
