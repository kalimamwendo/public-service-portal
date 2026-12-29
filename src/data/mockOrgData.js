export const INITIAL_ORG_PROFILE = {
  id: 'org-acb',
  name: 'Anti-Corruption Bureau (ACB)',
  shortCode: 'ACB',
  portalTitle: 'ACB - Organisation Portal',
  verified: true,
  description:
    'Independent statutory body mandated to prevent and investigate corrupt practices in the public and private sectors in Malawi.',
  mandate:
    'Investigating bribery, abuse of office, fraud, extortion, and improper solicitation of payments by public officers.',
  website: 'https://www.acb.gov.mw',
  email: 'intake-placeholder@acb.demo.mw',
  phone: '+265 (0)1 000 000 (placeholder)',
  address: 'Headquarters Office, Lilongwe, Malawi (placeholder)',
  categories: [
    'Corruption',
    'Service Delivery',
    'Maladministration',
    'Human Rights',
    'Public Utilities',
  ],
};

export const INITIAL_ORG_STAFF = [
  {
    id: 'staff-1',
    name: 'John Chirwa',
    email: 'org@demo.portal.mw',
    role: 'Organisation Admin',
    department: 'Case Oversight',
    assignedCases: 9,
    status: 'Active',
    joined: '2025-11-10',
  },
  {
    id: 'staff-2',
    name: 'Grace Mbewe',
    email: 'grace.mbewe@demo.portal.mw',
    role: 'Senior Case Reviewer',
    department: 'Intake & Triage',
    assignedCases: 7,
    status: 'Active',
    joined: '2026-01-18',
  },
  {
    id: 'staff-3',
    name: 'Patrick Gondwe',
    email: 'patrick.gondwe@demo.portal.mw',
    role: 'Investigations Officer',
    department: 'Field Investigations',
    assignedCases: 6,
    status: 'Active',
    joined: '2026-02-05',
  },
  {
    id: 'staff-4',
    name: 'Chimwemwe Phiri',
    email: 'chimwemwe.phiri@demo.portal.mw',
    role: 'Citizen Liaison Officer',
    department: 'Public Communications',
    assignedCases: 4,
    status: 'Active',
    joined: '2026-03-01',
  },
  {
    id: 'staff-5',
    name: 'Kelvin Kachale',
    email: 'kelvin.kachale@demo.portal.mw',
    role: 'Intake Analyst',
    department: 'Intake & Triage',
    assignedCases: 2,
    status: 'Inactive',
    joined: '2026-03-14',
  },
];

export const INITIAL_ORG_COMPLAINTS = [
  {
    id: 'MPSC-2026-00123',
    summary: 'An employee demanded extra money at the hospital...',
    description:
      'An employee at a government hospital demanded an informal cash payment before allowing a patient to access standard consultation services that are officially free.',
    category: 'Corruption',
    location: 'Lilongwe (Area 25 — sample location)',
    dateReceived: '24 Apr 2026, 10:30 AM',
    isoDate: '2026-04-24',
    status: 'In Progress',
    priority: 'High',
    assignedTo: 'Grace Mbewe',
    source: 'Citizen Portal Referral (Demo)',
    privacyMode: 'Identified (Demo)',
    messages: [
      {
        id: 'm1',
        sender: 'system',
        author: 'Platform Triage (Demo)',
        time: '24 Apr 2026, 10:32 AM',
        body: 'Report flagged under Corruption (92% demo confidence) and routed to the ACB Organisation Portal queue.',
      },
      {
        id: 'm2',
        sender: 'org',
        author: 'Grace Mbewe',
        time: '24 Apr 2026, 02:15 PM',
        body: 'Thank you for submitting your report. Our intake team is reviewing the initial details and will confirm next steps shortly.',
      },
    ],
  },
  {
    id: 'MPSC-2026-00122',
    summary: 'Poor service at the district office...',
    description:
      'Citizens waited over six hours at the district office registration desk without guidance while staff closed service counters early without notice.',
    category: 'Service Delivery',
    location: 'Blantyre (City Centre — sample location)',
    dateReceived: '23 Apr 2026, 04:15 PM',
    isoDate: '2026-04-23',
    status: 'Under Review',
    priority: 'Medium',
    assignedTo: 'Unassigned',
    source: 'Citizen Portal Referral (Demo)',
    privacyMode: 'Anonymous Preference (Demo)',
    messages: [
      {
        id: 'm1',
        sender: 'system',
        author: 'Platform Triage (Demo)',
        time: '23 Apr 2026, 04:18 PM',
        body: 'Awaiting initial desk review by an organisation case officer.',
      },
    ],
  },
  {
    id: 'MPSC-2026-00121',
    summary: 'No clean water in the community...',
    description:
      'Community borehole and municipal water tap have been out of service for three weeks with no repair schedule communicated to residents.',
    category: 'Public Utilities',
    location: 'Mzuzu (Ward 4 — sample location)',
    dateReceived: '22 Apr 2026, 09:20 AM',
    isoDate: '2026-04-22',
    status: 'Resolved',
    priority: 'Medium',
    assignedTo: 'Patrick Gondwe',
    source: 'Citizen Portal Referral (Demo)',
    privacyMode: 'Identified (Demo)',
    messages: [
      {
        id: 'm1',
        sender: 'org',
        author: 'Patrick Gondwe',
        time: '22 Apr 2026, 11:05 AM',
        body: 'We have coordinated with the relevant local utility authority to restore community access.',
      },
      {
        id: 'm2',
        sender: 'org',
        author: 'Chimwemwe Phiri',
        time: '23 Apr 2026, 03:40 PM',
        body: 'Demo update: Water service restoration recorded and citizen notified. Case closed.',
      },
    ],
  },
  {
    id: 'MPSC-2026-00120',
    summary: 'Unexplained delay in vendor contract payment...',
    description:
      'A small local supplier reports their verified invoice has remained unpaid for five months while other bidders were asked for facilitation fees.',
    category: 'Corruption',
    location: 'Lilongwe (Capital Hill — sample location)',
    dateReceived: '20 Apr 2026, 01:45 PM',
    isoDate: '2026-04-20',
    status: 'Awaiting Citizen Response',
    priority: 'High',
    assignedTo: 'John Chirwa',
    source: 'Citizen Portal Referral (Demo)',
    privacyMode: 'Identified (Demo)',
    messages: [
      {
        id: 'm1',
        sender: 'org',
        author: 'John Chirwa',
        time: '21 Apr 2026, 09:10 AM',
        body: 'Could you please confirm the procurement reference date so our team can complete preliminary verification?',
      },
    ],
  },
  {
    id: 'MPSC-2026-00119',
    summary: 'Unfair administrative rejection of business permit...',
    description:
      'Applicant reports their market trading license was rejected verbally with no written explanation or appeal instructions provided.',
    category: 'Maladministration',
    location: 'Zomba (Urban — sample location)',
    dateReceived: '18 Apr 2026, 11:00 AM',
    isoDate: '2026-04-18',
    status: 'Under Review',
    priority: 'Medium',
    assignedTo: 'Grace Mbewe',
    source: 'Citizen Portal Referral (Demo)',
    privacyMode: 'Identified (Demo)',
    messages: [],
  },
  {
    id: 'MPSC-2026-00118',
    summary: 'Alleged discriminatory treatment at public clinic...',
    description:
      'Patient states they were refused priority triage because of language barriers and treated disrespectfully by intake staff.',
    category: 'Human Rights',
    location: 'Mangochi (Sample district)',
    dateReceived: '16 Apr 2026, 08:50 AM',
    isoDate: '2026-04-16',
    status: 'In Progress',
    priority: 'High',
    assignedTo: 'Chimwemwe Phiri',
    source: 'Cross-Institution Referral (Demo)',
    privacyMode: 'Anonymous Preference (Demo)',
    messages: [],
  },
  {
    id: 'MPSC-2026-00117',
    summary: 'Unreceipted cash fees charged for school exam entry...',
    description:
      'Parents were instructed to pay informal cash sums directly to staff without official school receipts before learners could sit examinations.',
    category: 'Corruption',
    location: 'Kasungu (Sample district)',
    dateReceived: '12 Apr 2026, 03:10 PM',
    isoDate: '2026-04-12',
    status: 'Resolved',
    priority: 'High',
    assignedTo: 'Patrick Gondwe',
    source: 'Citizen Portal Referral (Demo)',
    privacyMode: 'Identified (Demo)',
    messages: [],
  },
  {
    id: 'MPSC-2026-00116',
    summary: 'Delayed pension processing with no status letters...',
    description:
      'Retired public servant waited over a year without receiving written updates regarding pending pension documentation.',
    category: 'Maladministration',
    location: 'Blantyre (Sample district)',
    dateReceived: '09 Apr 2026, 10:05 AM',
    isoDate: '2026-04-09',
    status: 'Awaiting Citizen Response',
    priority: 'Medium',
    assignedTo: 'John Chirwa',
    source: 'Citizen Portal Referral (Demo)',
    privacyMode: 'Identified (Demo)',
    messages: [],
  },
];

export const INITIAL_ORG_NOTIFICATIONS = [
  {
    id: 'org-n1',
    title: 'New High-Priority Report Assigned',
    message:
      'MPSC-2026-00123 (Corruption — Hospital informal fee allegation) was added to your organisation queue.',
    date: '24 Apr 2026, 10:32 AM',
    read: false,
    complaintId: 'MPSC-2026-00123',
  },
  {
    id: 'org-n2',
    title: 'Complaint Awaiting Initial Review',
    message:
      'MPSC-2026-00122 has not yet been assigned to a case reviewer. Please assign an officer.',
    date: '23 Apr 2026, 04:20 PM',
    read: false,
    complaintId: 'MPSC-2026-00122',
  },
  {
    id: 'org-n3',
    title: 'Citizen Follow-Up Reminder',
    message:
      'MPSC-2026-00120 is marked Awaiting Citizen Response for over 3 days (sample alert).',
    date: '24 Apr 2026, 08:00 AM',
    read: false,
    complaintId: 'MPSC-2026-00120',
  },
  {
    id: 'org-n4',
    title: 'Case Marked Resolved (Demo)',
    message:
      'MPSC-2026-00121 status was updated to Resolved by Chimwemwe Phiri.',
    date: '23 Apr 2026, 03:40 PM',
    read: true,
    complaintId: 'MPSC-2026-00121',
  },
];

export const ORG_CATEGORY_BREAKDOWN = [
  { label: 'Corruption', pct: 32, color: '#087A3D' },
  { label: 'Service Delivery', pct: 28, color: '#1D6FE2' },
  { label: 'Maladministration', pct: 20, color: '#F59E0B' },
  { label: 'Human Rights', pct: 12, color: '#8B5CF6' },
  { label: 'Other', pct: 8, color: '#9CA3AF' },
];

export const ORG_MONTHLY_SERIES_6M = {
  labels: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
  values: [14, 20, 27, 22, 30, 27],
};

export const ORG_MONTHLY_SERIES_12M = {
  labels: ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
  values: [10, 12, 16, 15, 21, 18, 14, 20, 27, 22, 30, 27],
};

export const ORG_STATUS_OPTIONS = [
  'Under Review',
  'In Progress',
  'Awaiting Citizen Response',
  'Resolved',
];
