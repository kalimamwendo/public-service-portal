export const REPORT_STATUSES = [
  'Submitted to Platform',
  'Under Classification Review',
  'Referral Recommended',
  'Awaiting Citizen Submission',
  'Referred Through Authorised Integration',
  'Institution Acknowledged',
  'Update Available',
];

export const INITIAL_REPORTS = [
  {
    id: 'MPS-2026-1042',
    userId: 'user-citizen-1',
    citizenName: 'Chisomo Banda',
    description:
      'An employee at a government hospital demanded extra money before providing urgent maternity consultation service despite treatment being officially free.',
    sector: 'Healthcare',
    location: 'Lilongwe (Area 25 — sample location)',
    incidentDate: '2026-12-12',
    submittedDate: '2026-12-13',
    evidenceFiles: [{ name: 'clinic-receipt-sample.jpg', size: '248 KB' }],
    privacyPreference: 'identified',
    consentGiven: true,
    primaryCategoryId: 'cat-corruption',
    primaryCategory: 'Suspected Corruption',
    secondaryCategory: 'Healthcare Service Delivery',
    confidence: 92,
    needsHumanReview: false,
    recommendedInstitutionId: 'inst-acb',
    recommendedInstitution: 'Anti-Corruption Bureau (ACB)',
    secondaryInstitutionId: 'inst-moh',
    secondaryInstitution: 'Ministry of Health / Hospital Authority',
    referralMethod: 'Citizen-Submitted Official Channel (Guidance Provided)',
    referralDate: '2026-12-13',
    status: 'Awaiting Citizen Submission',
    aiExplanation:
      'The description mentions a public officer allegedly demanding an unauthorized payment before delivering a public healthcare service. This strongly aligns with suspected corruption indicators, with a secondary link to healthcare service delivery.',
    timeline: [
      {
        id: 't1',
        type: 'platform',
        title: 'Submitted to Platform',
        date: '2026-12-13 09:14',
        note: 'Report saved to your demo account for classification.',
      },
      {
        id: 't2',
        type: 'platform',
        title: 'AI Classification Completed (Demo)',
        date: '2026-12-13 09:15',
        note: 'Recommended primary category: Suspected Corruption (92% sample confidence).',
      },
      {
        id: 't3',
        type: 'platform',
        title: 'Referral Guidance Ready',
        date: '2026-12-13 09:16',
        note: 'Recommended destination: Anti-Corruption Bureau (ACB). Awaiting your direct submission on the official channel.',
      },
    ],
  },
  {
    id: 'MPS-2026-1038',
    userId: 'user-citizen-1',
    citizenName: 'Chisomo Banda',
    description:
      'My land-lease renewal application has been pending at the public office for over nine months with no written update or explanation despite repeated follow-ups.',
    sector: 'Public Administration',
    location: 'Blantyre (City Centre — sample location)',
    incidentDate: '2026-11-28',
    submittedDate: '2026-12-01',
    evidenceFiles: [],
    privacyPreference: 'identified',
    consentGiven: true,
    primaryCategoryId: 'cat-maladministration',
    primaryCategory: 'Maladministration',
    secondaryCategory: 'Local Government Service Delivery',
    confidence: 86,
    needsHumanReview: false,
    recommendedInstitutionId: 'inst-ombudsman',
    recommendedInstitution: 'Office of the Ombudsman',
    secondaryInstitutionId: 'inst-local',
    secondaryInstitution: 'Local Authorities (City & District Councils)',
    referralMethod: 'Citizen-Submitted Official Channel (Guidance Provided)',
    referralDate: '2026-12-02',
    status: 'Referral Recommended',
    aiExplanation:
      'Extended unexplained delays and failure to provide administrative updates match typical maladministration criteria reviewed by the Office of the Ombudsman.',
    timeline: [
      {
        id: 't1',
        type: 'platform',
        title: 'Submitted to Platform',
        date: '2026-12-01 14:22',
        note: 'Report logged on the portal.',
      },
      {
        id: 't2',
        type: 'platform',
        title: 'Referral Guidance Issued',
        date: '2026-12-02 10:05',
        note: 'Recommended destination: Office of the Ombudsman.',
      },
    ],
  },
  {
    id: 'MPS-2026-1029',
    userId: 'user-citizen-1',
    citizenName: 'Chisomo Banda',
    description:
      'Drainage channels near the main municipal market have been blocked for weeks, causing flooding and uncollected waste along pedestrian walkways.',
    sector: 'Local Government',
    location: 'Mzuzu (Market Area — sample location)',
    incidentDate: '2026-11-18',
    submittedDate: '2026-11-20',
    evidenceFiles: [{ name: 'drainage-photo-sample.png', size: '512 KB' }],
    privacyPreference: 'anonymous',
    consentGiven: true,
    primaryCategoryId: 'cat-local-gov',
    primaryCategory: 'Local Government Service Delivery',
    secondaryCategory: null,
    confidence: 90,
    needsHumanReview: false,
    recommendedInstitutionId: 'inst-local',
    recommendedInstitution: 'Local Authorities (City & District Councils)',
    secondaryInstitutionId: null,
    secondaryInstitution: null,
    referralMethod: 'Authorised Integration (Simulated Sample)',
    referralDate: '2026-11-21',
    status: 'Referred Through Authorised Integration',
    aiExplanation:
      'Blocked drainage and market refuse collection fall under local council service delivery responsibilities.',
    timeline: [
      {
        id: 't1',
        type: 'platform',
        title: 'Submitted to Platform',
        date: '2026-11-20 11:40',
        note: 'Submitted with anonymous preference (note: council follow-up rules apply).',
      },
      {
        id: 't2',
        type: 'platform',
        title: 'Referred Through Authorised Integration (Sample)',
        date: '2026-11-21 08:30',
        note: 'Simulated demonstration entry showing how an authorised API referral would appear.',
      },
      {
        id: 't3',
        type: 'institution',
        title: 'Update Available (Sample)',
        date: '2026-11-25 15:10',
        note: 'Demonstration notice: real institutional acknowledgements will only appear once integrated.',
      },
    ],
  },
  {
    id: 'MPS-2026-1021',
    userId: 'user-citizen-1',
    citizenName: 'Chisomo Banda',
    description:
      'Parents at a public primary school were told to pay unreceipted cash contributions before learners could sit for end-of-term tests.',
    sector: 'Education',
    location: 'Zomba (Urban — sample location)',
    incidentDate: '2026-11-08',
    submittedDate: '2026-11-10',
    evidenceFiles: [],
    privacyPreference: 'identified',
    consentGiven: true,
    primaryCategoryId: 'cat-education',
    primaryCategory: 'Education Service Delivery',
    secondaryCategory: 'Suspected Corruption',
    confidence: 58,
    needsHumanReview: true,
    recommendedInstitutionId: 'inst-education',
    recommendedInstitution: 'Ministry of Education & Education Authorities',
    secondaryInstitutionId: 'inst-acb',
    secondaryInstitution: 'Anti-Corruption Bureau (ACB)',
    referralMethod: 'Pending Reviewer Confirmation',
    referralDate: null,
    status: 'Under Classification Review',
    aiExplanation:
      'Unreceipted school payments overlap between Education Service Delivery and Suspected Corruption. Sample confidence is below threshold (58%), so human review is recommended.',
    timeline: [
      {
        id: 't1',
        type: 'platform',
        title: 'Submitted to Platform',
        date: '2026-11-10 16:04',
        note: 'Report received.',
      },
      {
        id: 't2',
        type: 'platform',
        title: 'Flagged for Human Classification Review',
        date: '2026-11-10 16:05',
        note: 'Low sample confidence (58%) between two categories.',
      },
    ],
  },
  {
    id: 'MPS-2026-1015',
    userId: 'user-citizen-2',
    citizenName: 'Tadala Phiri',
    description:
      'A citizen reported being detained without being informed of the reason for over 48 hours and denied contact with family members.',
    sector: 'Security and Law Enforcement',
    location: 'Lilongwe (Sample district)',
    incidentDate: '2026-11-02',
    submittedDate: '2026-11-04',
    evidenceFiles: [],
    privacyPreference: 'identified',
    consentGiven: true,
    primaryCategoryId: 'cat-human-rights',
    primaryCategory: 'Human Rights Violations',
    secondaryCategory: 'Criminal Offences',
    confidence: 89,
    needsHumanReview: false,
    recommendedInstitutionId: 'inst-mhrc',
    recommendedInstitution: 'Malawi Human Rights Commission (MHRC)',
    secondaryInstitutionId: 'inst-police',
    secondaryInstitution: 'Malawi Police Service',
    referralMethod: 'Citizen-Submitted Official Channel (Guidance Provided)',
    referralDate: '2026-11-04',
    status: 'Institution Acknowledged',
    aiExplanation:
      'Prolonged detention without due process and denial of family access raise serious fundamental rights concerns suitable for MHRC review.',
    timeline: [
      {
        id: 't1',
        type: 'platform',
        title: 'Submitted to Platform',
        date: '2026-11-04 08:20',
        note: 'Report received.',
      },
      {
        id: 't2',
        type: 'institution',
        title: 'Institution Acknowledged (Demo Record)',
        date: '2026-11-06 13:15',
        note: 'Sample acknowledgement record for UI demonstration only.',
      },
    ],
  },
  {
    id: 'MPS-2026-1009',
    userId: 'user-citizen-3',
    citizenName: 'Yamikani Mwale',
    description:
      'Armed individuals broke into a public community clinic storeroom overnight and stole essential medical supplies and equipment.',
    sector: 'Security and Law Enforcement',
    location: 'Mangochi (Sample district)',
    incidentDate: '2026-10-25',
    submittedDate: '2026-10-26',
    evidenceFiles: [],
    privacyPreference: 'identified',
    consentGiven: true,
    primaryCategoryId: 'cat-criminal',
    primaryCategory: 'Criminal Offences',
    secondaryCategory: 'Healthcare Service Delivery',
    confidence: 95,
    needsHumanReview: false,
    recommendedInstitutionId: 'inst-police',
    recommendedInstitution: 'Malawi Police Service',
    secondaryInstitutionId: 'inst-moh',
    secondaryInstitution: 'Ministry of Health / Hospital Authority',
    referralMethod: 'Citizen-Submitted Official Channel (Guidance Provided)',
    referralDate: '2026-10-26',
    status: 'Referral Recommended',
    aiExplanation:
      'Break-in and theft of public supplies constitute criminal offences requiring investigation by the Malawi Police Service.',
    timeline: [
      {
        id: 't1',
        type: 'platform',
        title: 'Submitted to Platform',
        date: '2026-10-26 07:45',
        note: 'Report submitted.',
      },
      {
        id: 't2',
        type: 'platform',
        title: 'Referral Recommended',
        date: '2026-10-26 07:47',
        note: 'Recommended destination: Malawi Police Service.',
      },
    ],
  },
  {
    id: 'MPS-2026-1004',
    userId: 'user-citizen-2',
    citizenName: 'Tadala Phiri',
    description:
      'Concern about unclear service fees and inconsistent eligibility instructions posted at a local public registration desk; unsure which body handles this.',
    sector: 'Other',
    location: 'Kasungu (Sample district)',
    incidentDate: '2026-10-18',
    submittedDate: '2026-10-19',
    evidenceFiles: [],
    privacyPreference: 'anonymous',
    consentGiven: true,
    primaryCategoryId: 'cat-other',
    primaryCategory: 'Other Public Service Issue',
    secondaryCategory: 'Maladministration',
    confidence: 52,
    needsHumanReview: true,
    recommendedInstitutionId: 'inst-ombudsman',
    recommendedInstitution: 'Office of the Ombudsman',
    secondaryInstitutionId: null,
    secondaryInstitution: null,
    referralMethod: 'Pending Reviewer Confirmation',
    referralDate: null,
    status: 'Under Classification Review',
    aiExplanation:
      'The description lacks enough detail to distinguish between routine administrative confusion and formal maladministration. Reviewer confirmation is required.',
    timeline: [
      {
        id: 't1',
        type: 'platform',
        title: 'Submitted to Platform',
        date: '2026-10-19 10:12',
        note: 'Report received.',
      },
      {
        id: 't2',
        type: 'platform',
        title: 'Flagged for Review',
        date: '2026-10-19 10:13',
        note: 'Queued for classification reviewer verification.',
      },
    ],
  },
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'Institution Recommended',
    message:
      'Report MPS-2026-1042 has a recommended destination: Anti-Corruption Bureau (ACB). Review official submission instructions.',
    date: '2026-12-13 09:16',
    read: false,
    reportId: 'MPS-2026-1042',
  },
  {
    id: 'notif-2',
    title: 'Classification Review In Progress',
    message:
      'Report MPS-2026-1021 has been flagged for human classification review because it involves multiple service categories.',
    date: '2026-11-10 16:05',
    read: false,
    reportId: 'MPS-2026-1021',
  },
  {
    id: 'notif-3',
    title: 'Referral Information Updated',
    message:
      'Demonstration update recorded on MPS-2026-1029. View Track Referrals for details.',
    date: '2026-11-25 15:10',
    read: true,
    reportId: 'MPS-2026-1029',
  },
  {
    id: 'notif-4',
    title: 'Report Submitted Successfully',
    message:
      'Your report MPS-2026-1038 was successfully saved to your demonstration portal account.',
    date: '2026-12-01 14:22',
    read: true,
    reportId: 'MPS-2026-1038',
  },
];

export const INITIAL_ORG_ACCOUNTS = [
  {
    id: 'org-acc-1',
    fullName: 'John Chirwa',
    email: 'org@demo.portal.mw',
    phone: '+265 990 000 400',
    institutionId: 'inst-acb',
    institutionName: 'Anti-Corruption Bureau (ACB)',
    portalTitle: 'ACB - Organisation Portal',
    orgRole: 'Organisation Admin',
    passwordHint: 'demo1234',
    status: 'Active',
    createdDate: '2025-11-10',
  },
  {
    id: 'org-acc-2',
    fullName: 'Mercy Kalonga',
    email: 'ombudsman@demo.portal.mw',
    phone: '+265 888 000 510',
    institutionId: 'inst-ombudsman',
    institutionName: 'Office of the Ombudsman',
    portalTitle: 'Ombudsman - Organisation Portal',
    orgRole: 'Organisation Admin',
    passwordHint: 'demo1234',
    status: 'Active',
    createdDate: '2026-02-14',
  },
];

export const INITIAL_USERS = [
  {
    id: 'user-citizen-1',
    name: 'Chisomo Banda',
    email: 'citizen@demo.portal.mw',
    phone: '+265 999 000 101',
    role: 'citizen',
    status: 'Active',
    joined: '2026-09-14',
  },
  {
    id: 'user-citizen-2',
    name: 'Tadala Phiri',
    email: 'tadala.sample@demo.portal.mw',
    phone: '+265 888 000 202',
    role: 'citizen',
    status: 'Active',
    joined: '2026-10-03',
  },
  {
    id: 'user-citizen-3',
    name: 'Yamikani Mwale',
    email: 'yamikani.sample@demo.portal.mw',
    phone: '+265 991 000 303',
    role: 'citizen',
    status: 'Active',
    joined: '2026-10-20',
  },
  {
    id: 'user-admin-1',
    name: 'Mphatso Chirwa',
    email: 'admin@demo.portal.mw',
    phone: '+265 990 000 900',
    role: 'admin',
    status: 'Active',
    joined: '2026-08-01',
  },
];

/**
 * Simulated client-side AI/NLP classifier.
 * Designed as a clean service boundary so a FastAPI endpoint (POST /api/classify)
 * can drop in later without changing UI components.
 */
export function simulateClassification(description, sector, categories, institutions) {
  const text = `${description || ''} ${sector || ''}`.toLowerCase();

  const RULES = [
    {
      categoryId: 'cat-corruption',
      institutionId: 'inst-acb',
      keywords: [
        'bribe',
        'corruption',
        'corrupt',
        'extra money',
        'pay extra',
        'kickback',
        'extortion',
        'demand money',
        'demanded money',
        'fraud',
        'embezzle',
        'misuse of funds',
        'unreceipted',
        'abuse of office',
        'favouritism',
        'nepotism',
      ],
      reason:
        'The description references alleged unauthorized payments, bribery, or misuse of public office, which aligns with suspected corruption indicators.',
    },
    {
      categoryId: 'cat-criminal',
      institutionId: 'inst-police',
      keywords: [
        'stolen',
        'theft',
        'robbery',
        'assault',
        'attack',
        'broke into',
        'violence',
        'murder',
        'weapon',
        'threat',
        'crime',
        'criminal',
        'scam',
      ],
      reason:
        'The description indicates alleged unlawful acts or physical offences that generally require criminal investigation by law enforcement.',
    },
    {
      categoryId: 'cat-human-rights',
      institutionId: 'inst-mhrc',
      keywords: [
        'human right',
        'detained',
        'detention',
        'torture',
        'discriminat',
        'unlawful',
        'denied justice',
        'harassment',
        'abuse',
        'excessive force',
        'free speech',
        'freedom',
      ],
      reason:
        'The complaint describes alleged infringement of fundamental rights, unfair treatment, or unlawful restriction of liberty.',
    },
    {
      categoryId: 'cat-healthcare',
      institutionId: 'inst-moh',
      keywords: [
        'hospital',
        'clinic',
        'doctor',
        'nurse',
        'medicine',
        'drug',
        'patient',
        'health',
        'ward',
        'maternity',
        'treatment',
        'ambulance',
      ],
      reason:
        'The report describes a service delivery concern within a public healthcare facility or medical setting.',
    },
    {
      categoryId: 'cat-education',
      institutionId: 'inst-education',
      keywords: [
        'school',
        'teacher',
        'headteacher',
        'student',
        'learner',
        'pupil',
        'exam',
        'tuition',
        'classroom',
        'university',
        'education',
        'college',
      ],
      reason:
        'The report relates to public education administration, school management, fees, or learning conditions.',
    },
    {
      categoryId: 'cat-local-gov',
      institutionId: 'inst-local',
      keywords: [
        'road',
        'drainage',
        'garbage',
        'waste',
        'refuse',
        'market',
        'council',
        'municipal',
        'pothole',
        'street',
        'sewage',
        'water',
        'toilet',
        'sanitation',
      ],
      reason:
        'The issue describes local infrastructure, sanitation, or municipal services managed by city or district councils.',
    },
    {
      categoryId: 'cat-maladministration',
      institutionId: 'inst-ombudsman',
      keywords: [
        'delay',
        'delayed',
        'waiting',
        'months',
        'no response',
        'unfair',
        'refused to',
        'ignored',
        'permit',
        'license',
        'lease',
        'application',
        'pension',
        'salary',
        'administration',
        'negligence',
      ],
      reason:
        'The complaint highlights administrative delays, unfair decisions, or unresponsiveness by a public office.',
    },
  ];

  const scored = RULES.map((rule) => {
    const matches = rule.keywords.filter((kw) => text.includes(kw)).length;
    return { ...rule, score: matches };
  }).sort((a, b) => b.score - a.score);

  let top = scored[0];
  let second = scored[1]?.score > 0 ? scored[1] : null;

  if (!top || top.score === 0) {
    const sectorFallback = {
      Healthcare: { categoryId: 'cat-healthcare', institutionId: 'inst-moh' },
      Education: { categoryId: 'cat-education', institutionId: 'inst-education' },
      'Local Government': { categoryId: 'cat-local-gov', institutionId: 'inst-local' },
      'Security and Law Enforcement': {
        categoryId: 'cat-criminal',
        institutionId: 'inst-police',
      },
      'Public Administration': {
        categoryId: 'cat-maladministration',
        institutionId: 'inst-ombudsman',
      },
    };
    const fb = sectorFallback[sector] || {
      categoryId: 'cat-other',
      institutionId: 'inst-ombudsman',
    };
    top = {
      ...fb,
      score: 0,
      reason:
        'No strong keyword pattern was detected in this demonstration preview. The recommendation uses the selected service sector and is flagged for human review.',
    };
  }

  const primaryCatObj = categories.find((c) => c.id === top.categoryId) || categories[0];
  const secondaryCatObj = second
    ? categories.find((c) => c.id === second.categoryId)
    : null;
  const primaryInst =
    institutions.find((i) => i.id === top.institutionId) || institutions[0];
  const secondaryInst = second
    ? institutions.find((i) => i.id === second.institutionId)
    : null;

  const confidence =
    top.score >= 3 ? 92 : top.score === 2 ? 84 : top.score === 1 ? 68 : 54;
  const needsHumanReview = confidence < 65;

  return {
    primaryCategoryId: primaryCatObj.id,
    primaryCategory: primaryCatObj.name,
    secondaryCategory: secondaryCatObj ? secondaryCatObj.name : null,
    confidence,
    needsHumanReview,
    recommendedInstitutionId: primaryInst.id,
    recommendedInstitution: primaryInst.name,
    secondaryInstitutionId: secondaryInst ? secondaryInst.id : null,
    secondaryInstitution: secondaryInst ? secondaryInst.name : null,
    aiExplanation: top.reason,
  };
}
