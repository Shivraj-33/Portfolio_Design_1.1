import { ReactNode, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';

interface MainLayoutProps {
  children: ReactNode;
}

const routeMetadata: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Prof. (Dr.) Arvind K. Sharma | Academic Leadership Portfolio',
    description:
      'Academic leadership portfolio of Prof. (Dr.) Arvind K. Sharma — Director & Chairperson, Institutional Quality Council at NIMG Pune, and Approved Ph.D. Research Guide.',
  },
  '/about': {
    title: 'About | Prof. (Dr.) Arvind K. Sharma',
    description:
      'Professional biography, teaching philosophy, and academic leadership approach of Prof. (Dr.) Arvind K. Sharma.',
  },
  '/academic-journey': {
    title: 'Academic Journey | Prof. (Dr.) Arvind K. Sharma',
    description:
      'Chronological academic qualifications (Ph.D., M.Phil., MBA, M.Com., B.Com.) and university governance contributions.',
  },
  '/leadership': {
    title: 'Institutional Leadership | Prof. (Dr.) Arvind K. Sharma',
    description:
      'Institute Directorship, Institutional Quality Council stewardship, and doctoral selection committee governance.',
  },
  '/research': {
    title: 'Research & Ph.D. Guidance | Prof. (Dr.) Arvind K. Sharma',
    description:
      'Research domains in Banking, Finance, Taxation, Wealth-Tech, and doctoral research supervision.',
  },
  '/publications': {
    title: 'Publications Archive | Prof. (Dr.) Arvind K. Sharma',
    description:
      'Searchable catalog of published academic textbooks, peer-reviewed journal articles, and conference papers.',
  },
  '/achievements': {
    title: 'Achievements & Recognitions | Prof. (Dr.) Arvind K. Sharma',
    description:
      'Academic awards, university mandates, textbook authorship, and professional association fellowships.',
  },
  '/gallery': {
    title: 'Academic Gallery | Prof. (Dr.) Arvind K. Sharma',
    description:
      'Editorial archive of academic conferences, seminars, workshops, and institutional events.',
  },
  '/contact': {
    title: 'Contact | Prof. (Dr.) Arvind K. Sharma',
    description:
      'Institutional affiliation, verified academic links, and inquiry submission.',
  },
};

export function MainLayout({ children }: MainLayoutProps) {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const meta = routeMetadata[location.pathname] ?? routeMetadata['/'];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F5F0] text-[#25282D]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#263F35] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-[#F7F5F0]"
      >
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
