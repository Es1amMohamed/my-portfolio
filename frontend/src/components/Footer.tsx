import { PageRoute } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-dark-outline-variant bg-dark-surface">
      {/* Desktop Footer */}
      <div className="hidden md:flex max-w-[1200px] mx-auto px-gutter-xl py-8 flex-wrap items-center justify-between gap-4">
        <p className="font-body text-body-sm text-dark-on-surface-variant">
          © 2026 Eslam Mohamed. Backend Software Engineer.
        </p>
        <div className="flex flex-wrap items-center gap-6">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-on-surface transition-colors duration-state-change"
          >
            Home
          </a>
          <a
            href="/projects"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('projects');
            }}
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-on-surface transition-colors duration-state-change"
          >
            Projects
          </a>
          <a
            href="/experience"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('experience');
            }}
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-on-surface transition-colors duration-state-change"
          >
            Experience &amp; Certifications
          </a>
          <a
            href="#recommendations"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', 'recommendations');
            }}
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-on-surface transition-colors duration-state-change"
          >
            Recommendations
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', 'contact');
            }}
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-on-surface transition-colors duration-state-change"
          >
            Contact
          </a>
        </div>
      </div>

      {/* Mobile Footer */}
      <div className="flex md:hidden px-page-margin py-6 flex-col gap-3">
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="font-label text-label-lg text-dark-on-surface-variant hover:text-dark-on-surface"
          >
            Home
          </a>
          <a
            href="/projects"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('projects');
            }}
            className="font-label text-label-lg text-dark-on-surface-variant hover:text-dark-on-surface"
          >
            Projects
          </a>
          <a
            href="/experience"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('experience');
            }}
            className="font-label text-label-lg text-dark-on-surface-variant hover:text-dark-on-surface"
          >
            Experience
          </a>
          <a
            href="#recommendations"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', 'recommendations');
            }}
            className="font-label text-label-lg text-dark-on-surface-variant hover:text-dark-on-surface"
          >
            Recommendations
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', 'contact');
            }}
            className="font-label text-label-lg text-dark-on-surface-variant hover:text-dark-on-surface"
          >
            Contact
          </a>
        </div>
        <p className="font-body text-body-sm text-dark-on-surface-variant">© 2026 Eslam Mohamed</p>
      </div>
    </footer>
  );
}
