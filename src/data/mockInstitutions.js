export const INITIAL_INSTITUTIONS = [
  {
    id: 'inst-acb',
    name: 'Anti-Corruption Bureau (ACB)',
    shortName: 'ACB',
    description:
      'Malawi’s independent statutory body mandated to prevent and investigate corrupt practices in both the public and private sectors.',
    mandate:
      'Investigating bribery, abuse of office, fraud, extortion, and improper solicitation of payments by public officers.',
    categoryIds: ['cat-corruption'],
    website: 'https://www.acb.gov.mw',
    websiteVerified: false,
    reportingChannels: [
      'Official ACB Online Reporting Channel (placeholder — verify URL before launch)',
      'In-person submission at regional ACB offices',
      'Written report submitted via official mail',
    ],
    contactPlaceholder: 'Verified phone/email details to be configured after institutional onboarding.',
    instructions: [
      'Keep any receipts, dates, names, locations, or witness notes relevant to the incident.',
      'Submit your report directly through ACB’s authorised reporting channel.',
      'Follow the receiving institution’s own confidentiality and identification rules.',
    ],
    active: true,
  },
  {
    id: 'inst-ombudsman',
    name: 'Office of the Ombudsman',
    shortName: 'Ombudsman',
    description:
      'Constitutional office mandated to investigate allegations of maladministration, abuse of power, and unfair treatment in the public sector.',
    mandate:
      'Addressing unreasonable delays, unfair administrative decisions, procedural errors, and non-responsiveness by public institutions.',
    categoryIds: ['cat-maladministration', 'cat-other'],
    website: 'https://www.ombudsmanmalawi.org',
    websiteVerified: false,
    reportingChannels: [
      'Official Office of the Ombudsman complaint form (placeholder)',
      'In-person visit to designated public intake desks',
      'Formal letter to the Ombudsman’s registry',
    ],
    contactPlaceholder: 'Verified contact details pending official confirmation.',
    instructions: [
      'Provide a clear timeline showing when you contacted the institution and any responses received.',
      'Attach copies of official letters, receipts, or application references if available.',
      'Use the Ombudsman’s official intake channel to receive an official case reference.',
    ],
    active: true,
  },
  {
    id: 'inst-mhrc',
    name: 'Malawi Human Rights Commission (MHRC)',
    shortName: 'MHRC',
    description:
      'Independent national human rights institution responsible for protecting, promoting, and investigating violations of human rights.',
    mandate:
      'Investigating alleged human rights abuses, discrimination, unlawful detention, and denials of fundamental freedoms.',
    categoryIds: ['cat-human-rights'],
    website: 'https://www.mhrc.mw',
    websiteVerified: false,
    reportingChannels: [
      'Official MHRC complaint desk (placeholder)',
      'Regional commission offices',
      'Written complaint submission',
    ],
    contactPlaceholder: 'Verified helpline and office addresses to be added before launch.',
    instructions: [
      'Record dates, times, individuals involved, and any immediate safety concerns.',
      'If there is an immediate physical threat, prioritize personal safety and local emergency support.',
      'Submit directly to MHRC through their official reporting channels.',
    ],
    active: true,
  },
  {
    id: 'inst-police',
    name: 'Malawi Police Service',
    shortName: 'MPS',
    description:
      'National law enforcement agency responsible for preserving law and order, investigating crimes, and protecting lives and property.',
    mandate:
      'Receiving and investigating reports of theft, assault, violence, threats, fraud, and other criminal offences.',
    categoryIds: ['cat-criminal'],
    website: 'https://www.police.gov.mw',
    websiteVerified: false,
    reportingChannels: [
      'Nearest local police station occurrence book (primary channel)',
      'Official emergency dispatch numbers (verify before deployment)',
    ],
    contactPlaceholder: 'Verified station directory and hotline numbers pending confirmation.',
    instructions: [
      'For active emergencies or immediate danger, contact your nearest police station directly.',
      'Prepare a factual summary of the incident including location, time, and any witnesses.',
      'Note that criminal investigations typically require official statement filing in person.',
    ],
    active: true,
  },
  {
    id: 'inst-moh',
    name: 'Ministry of Health / Hospital Authority',
    shortName: 'Ministry of Health',
    description:
      'Government authority overseeing public hospitals, health centres, clinical standards, and healthcare service delivery.',
    mandate:
      'Handling complaints about hospital care, medicine availability, staff professionalism, patient neglect, and facility conditions.',
    categoryIds: ['cat-healthcare'],
    website: 'https://www.health.gov.mw',
    websiteVerified: false,
    reportingChannels: [
      'Hospital Ombudsman / Patient Feedback Desk at the facility',
      'District Health Office (DHO) complaint channel',
      'Ministry of Health quality assurance unit (placeholder)',
    ],
    contactPlaceholder: 'Verified facility desk contacts to be confirmed.',
    instructions: [
      'Include the facility name, ward or department, and approximate date of the visit.',
      'If informal payment was demanded, consider submitting a parallel report to the ACB.',
      'Retain medical cards or receipts only where appropriate and protect sensitive health details.',
    ],
    active: true,
  },
  {
    id: 'inst-education',
    name: 'Ministry of Education & Education Authorities',
    shortName: 'Education Authorities',
    description:
      'Public authorities responsible for primary, secondary, and higher education governance, school supervision, and academic standards.',
    mandate:
      'Addressing school management concerns, teacher absenteeism, unauthorized fees, missing resources, and examination issues.',
    categoryIds: ['cat-education'],
    website: 'https://www.education.gov.mw',
    websiteVerified: false,
    reportingChannels: [
      'District Education Manager (DEM) office',
      'Division Education Office',
      'Ministry of Education public feedback desk (placeholder)',
    ],
    contactPlaceholder: 'Verified district office contacts pending integration.',
    instructions: [
      'Provide the school name, district, academic term, and description of the concern.',
      'Where possible, note whether the issue was previously raised with the school committee or headteacher.',
      'Submit through the relevant District or Division Education Office for formal review.',
    ],
    active: true,
  },
  {
    id: 'inst-local',
    name: 'Local Authorities (City & District Councils)',
    shortName: 'Local Councils',
    description:
      'City, municipal, town, and district councils responsible for local infrastructure, sanitation, markets, licensing, and community services.',
    mandate:
      'Handling complaints regarding refuse collection, drainage, feeder roads, market fees, local permits, and council-managed facilities.',
    categoryIds: ['cat-local-gov'],
    website: 'https://www.localgovernment.gov.mw',
    websiteVerified: false,
    reportingChannels: [
      'Relevant City, Municipal, or District Council Public Relations Desk',
      'Ward Councillor / Area Development Committee channel',
      'Ministry of Local Government feedback office (placeholder)',
    ],
    contactPlaceholder: 'Verified council contact directory to be added during rollout.',
    instructions: [
      'Specify the exact council, ward, street, or market location affected.',
      'Attach non-sensitive photos of infrastructure or sanitation issues if helpful.',
      'Submit the report to your council’s official customer service desk.',
    ],
    active: true,
  },
];
