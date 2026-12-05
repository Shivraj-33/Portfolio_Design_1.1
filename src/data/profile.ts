export interface HighlightItem {
  label: string;
  value: string;
  detail: string;
}

export interface ContactChannel {
  label: string;
  value: string;
  href?: string;
}

export interface ProfileData {
  monogram: string;
  shortName: string;
  fullName: string;
  kicker: string;
  primaryDesignation: string;
  secondaryDesignation: string;
  primaryInstitution: string;
  institutionLocation: string;
  heroSummary: string;
  portraitUrl: string;
  portraitAlt: string;
  portraitCaption: string;
  aboutHeading: string;
  aboutSummary: string[];
  teachingPhilosophy: {
    title: string;
    quote: string;
    body: string;
  };
  leadershipPhilosophy: {
    title: string;
    quote: string;
    body: string;
  };
  highlights: HighlightItem[];
  researchDomains: {
    title: string;
    summary: string;
    focusAreas: string[];
  }[];
  contact: {
    institutionalAddress: string;
    officialEmail: ContactChannel;
    officePhone: ContactChannel;
    linkedIn: ContactChannel;
    academicProfiles: ContactChannel[];
  };
  footerStatement: string;
}

export const profileData: ProfileData = {
  monogram: 'AS',
  shortName: 'Prof. (Dr.) A. K. Sharma',
  fullName: 'Prof. (Dr.) Arvind K. Sharma',
  kicker: 'Academic Leadership · Research · Higher Education',
  primaryDesignation: 'Director & Chairperson, Institutional Quality Council',
  secondaryDesignation: 'Approved Ph.D. Research Guide — Faculty of Commerce & Management',
  primaryInstitution: 'National Institute of Management & Governance (NIMG)',
  institutionLocation: 'Pune, Maharashtra, India',
  heroSummary:
    'Senior academician, institutional director, and doctoral research mentor advancing banking, corporate finance, institutional accreditation, and executive management education.',
  portraitUrl: '/src/assets/images/demo_professor_hero_portrait_1796143269229.jpg',
  portraitAlt: 'Studio editorial portrait of Prof. (Dr.) Arvind K. Sharma in his academic study',
  portraitCaption: 'Prof. (Dr.) Arvind K. Sharma — Director & Senior Professor of Finance',
  aboutHeading: 'A Quarter Century of Academic Leadership & Scholarship',
  aboutSummary: [
    'Prof. (Dr.) Arvind K. Sharma is a distinguished management educator, institutional director, and financial researcher with over 24 years of teaching, doctoral supervision, and university governance experience. Holding a Ph.D. in Banking and Finance alongside M.Phil., M.B.A., M.Com., and B.Com. qualifications, his work connects analytical finance with real-world institutional stewardship.',
    'As Director and Chairperson of the Institutional Quality Council at the National Institute of Management & Governance (NIMG), Pune, he oversees postgraduate management curricula, national accreditation benchmarks, and faculty research initiatives. He serves as an Approved Ph.D. Research Guide and chairperson across university doctoral selection and evaluation committees.',
    'An author of eight peer-reviewed textbooks and thirty-five scholarly papers in corporate governance, direct taxation, and capital markets, Prof. Sharma mentors doctoral scholars and postgraduate leaders toward intellectual rigor and ethical financial stewardship.',
  ],
  teachingPhilosophy: {
    title: 'Pedagogy & Mentorship',
    quote:
      'Management education must pair analytical precision in finance with ethical judgement and real-world institutional context.',
    body: 'Grounded in structured case analysis, statutory clarity in taxation and accounting, and collaborative inquiry, Prof. Sharma’s classroom philosophy bridges financial theory with contemporary banking, regulatory, and corporate decision-making.',
  },
  leadershipPhilosophy: {
    title: 'Academic Governance',
    quote:
      'Enduring academic institutions are built through transparent quality benchmarks, empowered faculty, and research-led curricula.',
    body: 'Through accreditation leadership and university-level academic administration, his governance model prioritizes measurable quality assurance, faculty development programs, and an environment where doctoral research thrives.',
  },
  highlights: [
    {
      label: 'Academic Tenure',
      value: '24+ Years',
      detail: 'B.Com · M.Com · MBA · M.Phil · Ph.D.',
    },
    {
      label: 'Institutional Leadership',
      value: '14+ Years',
      detail: 'Director & Quality Council Chair',
    },
    {
      label: 'Doctoral Supervision',
      value: '12 Ph.D. Scholars',
      detail: '8 Awarded · 4 Ongoing Research',
    },
    {
      label: 'Scholarly Output',
      value: '8 Books · 35+ Papers',
      detail: 'National & International Journals',
    },
  ],
  researchDomains: [
    {
      title: 'Banking, Finance & Capital Markets',
      summary:
        'Examining banking liquidity governance, corporate capital structures, fixed-income markets, and institutional regulatory compliance.',
      focusAreas: ['Corporate Finance', 'Bond Market Liquidity', 'Banking Governance'],
    },
    {
      title: 'Direct Taxation & Financial Accounting',
      summary:
        'Statutory tax frameworks, corporate tax strategy, and managerial accounting methodologies supporting executive decisions.',
      focusAreas: ['Direct Taxation', 'Executive Accounting', 'Enterprise Performance'],
    },
    {
      title: 'Financial Literacy & Wealth-Tech Adoption',
      summary:
        'Investigating household savings patterns, retirement preparedness among young professionals, and digital wealth-management adoption.',
      focusAreas: ['Financial Literacy', 'Retirement Planning', 'Wealth-Tech Adoption'],
    },
    {
      title: 'Foreign Trade & Strategic Governance',
      summary:
        'Cross-border commerce policy, management information systems, and institutional quality benchmarking for higher education.',
      focusAreas: ['Foreign Trade', 'Information Systems', 'Accreditation Strategy'],
    },
  ],
  contact: {
    institutionalAddress:
      'Academic Block A, National Institute of Management & Governance (NIMG), Shivajinagar, Pune 411005, India',
    officialEmail: {
      label: 'Official Email',
      value: 'office@arvindsharma-academic.example',
      href: 'mailto:office@arvindsharma-academic.example',
    },
    officePhone: {
      label: 'Office Telephone',
      value: '+91 (020) 5550-0148',
      href: 'tel:+912055500148',
    },
    linkedIn: {
      label: 'LinkedIn',
      value: 'linkedin.com/in/arvind-k-sharma-academic',
      href: 'https://www.linkedin.com',
    },
    academicProfiles: [
      {
        label: 'Google Scholar',
        value: 'scholar.google.com/citations?user=sample-profile',
        href: 'https://scholar.google.com',
      },
      {
        label: 'ORCID Registry',
        value: '0000-0002-1825-0097 (Sample Academic ID)',
        href: 'https://orcid.org',
      },
    ],
  },
  footerStatement:
    'Senior Academician, Institutional Director, Approved Ph.D. Research Guide, and Author in Commerce, Banking, and Financial Management.',
};
