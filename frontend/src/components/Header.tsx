import { PROFILE, PageRoute } from '../data/portfolioData';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, hash?: string) => void;
  onOpenMobileMenu: () => void;
}

export function Header({ currentRoute, onNavigate, onOpenMobileMenu }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-dark-surface-container-low border-b border-dark-outline-variant">
      {/* Desktop Header */}
      <div className="max-w-[1200px] mx-auto px-page-margin md:px-gutter-xl h-14 md:h-16 flex items-center justify-between gap-3 md:gap-gutter-lg">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="flex items-center gap-2 md:gap-gutter-sm group shrink-0"
        >
          <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-dark-primary" aria-hidden="true" />
          <span className="font-headline text-title-md text-dark-on-surface whitespace-nowrap">
            {PROFILE.name}
          </span>
          <span className="font-mono text-mono-sm text-dark-on-surface-variant hidden md:inline whitespace-nowrap">
            {PROFILE.roleSuffix}
          </span>
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-gutter-lg">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className={`font-label text-label-lg transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 ${
              currentRoute === 'home'
                ? 'text-dark-primary'
                : 'text-dark-on-surface-variant hover:text-dark-on-surface'
            }`}
          >
            Home
          </a>
          <a
            href="/projects"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('projects');
            }}
            className={`font-label text-label-lg transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 ${
              currentRoute === 'projects'
                ? 'text-dark-primary'
                : 'text-dark-on-surface-variant hover:text-dark-on-surface'
            }`}
          >
            Projects
          </a>
          <a
            href="/experience"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('experience');
            }}
            className={`font-label text-label-lg transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 ${
              currentRoute === 'experience'
                ? 'text-dark-primary'
                : 'text-dark-on-surface-variant hover:text-dark-on-surface'
            }`}
          >
            Experience &amp; Certifications
          </a>
          <a
            href="#recommendations"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', 'recommendations');
            }}
            className="font-label text-label-lg text-dark-on-surface-variant hover:text-dark-on-surface transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
          >
            Recommendations
          </a>
        </nav>

        <div className="hidden md:flex items-center gap-gutter-sm shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', 'contact');
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-dark-primary text-dark-on-primary hover:bg-dark-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
          >
            <span className="font-label text-label-lg">Contact</span>
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant hover:bg-dark-surface-container-high transition-colors duration-state-change ease-state-change"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            menu
          </span>
        </button>
      </div>
    </header>
  );
}
