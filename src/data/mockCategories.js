export const INITIAL_CATEGORIES = [
  {
    id: 'cat-corruption',
    name: 'Suspected Corruption',
    slug: 'corruption',
    description:
      'Allegations involving bribery, demands for informal payments, extortion, abuse of office, fraud, or misuse of public resources.',
    defaultInstitutionId: 'inst-acb',
    active: true,
    slaNote: 'Sample routing priority: High (demonstration only)',
  },
  {
    id: 'cat-maladministration',
    name: 'Maladministration',
    slug: 'maladministration',
    description:
      'Unreasonable delays, unfair decisions, improper administrative conduct, failure to act, or lack of procedural fairness by public bodies.',
    defaultInstitutionId: 'inst-ombudsman',
    active: true,
    slaNote: 'Sample routing priority: Standard (demonstration only)',
  },
  {
    id: 'cat-human-rights',
    name: 'Human Rights Violations',
    slug: 'human-rights',
    description:
      'Alleged infringement of fundamental rights, unlawful detention, discrimination, abuse, or denial of dignity and access to justice.',
    defaultInstitutionId: 'inst-mhrc',
    active: true,
    slaNote: 'Sample routing priority: High (demonstration only)',
  },
  {
    id: 'cat-criminal',
    name: 'Criminal Offences',
    slug: 'criminal',
    description:
      'Reports involving theft, assault, violence, threats, fraud, or other offences requiring criminal investigation and law enforcement.',
    defaultInstitutionId: 'inst-police',
    active: true,
    slaNote: 'Sample routing priority: Urgent (demonstration only)',
  },
  {
    id: 'cat-healthcare',
    name: 'Healthcare Service Delivery',
    slug: 'healthcare',
    description:
      'Issues in public hospitals or clinics including medicine shortages, neglected patients, staff misconduct, or poor facility conditions.',
    defaultInstitutionId: 'inst-moh',
    active: true,
    slaNote: 'Sample routing priority: High (demonstration only)',
  },
  {
    id: 'cat-education',
    name: 'Education Service Delivery',
    slug: 'education',
    description:
      'Challenges in public schools or institutions such as unauthorized fees, teacher absenteeism, missing learning materials, or unfair grading.',
    defaultInstitutionId: 'inst-education',
    active: true,
    slaNote: 'Sample routing priority: Standard (demonstration only)',
  },
  {
    id: 'cat-local-gov',
    name: 'Local Government Service Delivery',
    slug: 'local-government',
    description:
      'Community service issues handled by city, municipal, or district councils including waste collection, roads, markets, and local permits.',
    defaultInstitutionId: 'inst-local',
    active: true,
    slaNote: 'Sample routing priority: Standard (demonstration only)',
  },
  {
    id: 'cat-other',
    name: 'Other Public Service Issue',
    slug: 'other',
    description:
      'General public service concerns that do not clearly match a primary category and require human review before referral.',
    defaultInstitutionId: 'inst-ombudsman',
    active: true,
    slaNote: 'Sample routing priority: Review Required (demonstration only)',
  },
];

export const SERVICE_SECTORS = [
  'Healthcare',
  'Education',
  'Local Government',
  'Security and Law Enforcement',
  'Public Administration',
  'Other',
];
