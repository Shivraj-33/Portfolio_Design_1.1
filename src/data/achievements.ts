export interface AchievementItem {
  id: string;
  title: string;
  institution: string;
  year: string;
  category: 'Recognition' | 'Governance' | 'Membership' | 'Certification';
  description: string;
}

export const achievementsList: AchievementItem[] = [
  {
    id: 'distinguished-educator-2024',
    title: 'Distinguished Academic Leader & Educator Award',
    institution: 'National Council for Management Education',
    year: '2024',
    category: 'Recognition',
    description:
      'Conferred in recognition of over two decades of contributions to postgraduate finance education, institutional governance, and scholarly publishing.',
  },
  {
    id: 'quality-chair-2022',
    title: 'Accreditation Excellence & Quality Stewardship Citation',
    institution: 'Higher Education Quality Forum, Maharashtra',
    year: '2022',
    category: 'Governance',
    description:
      'Honored for leading institutional quality assurance reforms, outcome-based curriculum mapping, and successful national accreditation renewal.',
  },
  {
    id: 'phd-guide-recognition',
    title: 'Approved Ph.D. Research Guide & Doctoral Committee Chair',
    institution: 'University Faculty of Commerce & Management',
    year: '2011 – Present',
    category: 'Governance',
    description:
      'University-authorized doctoral research supervisor across Banking & Finance, Accountancy, Financial Management, and Foreign Trade.',
  },
  {
    id: 'best-research-paper-2021',
    title: 'Best Research Paper — Corporate Debt & Capital Markets',
    institution: 'All-India Commerce & Finance Symposium',
    year: '2021',
    category: 'Recognition',
    description:
      'Awarded for empirical analysis of secondary market liquidity and institutional risk pricing in emerging corporate bond ecosystems.',
  },
  {
    id: 'editorial-board-fellow',
    title: 'Senior Editorial Advisory Board Member',
    institution: 'Journal of Asian Banking & Financial Studies',
    year: '2019 – Present',
    category: 'Membership',
    description:
      'Serving as peer-review editor and thematic advisor for double-blind reviewed manuscripts in banking regulation and corporate finance.',
  },
  {
    id: 'life-member-commerce',
    title: 'Life Fellow — Indian Commerce & Management Association',
    institution: 'National Academic Fellowship Registry',
    year: '2014 – Present',
    category: 'Membership',
    description:
      'Active life fellow contributing to national curriculum modernization panels and annual commerce conferences.',
  },
];
