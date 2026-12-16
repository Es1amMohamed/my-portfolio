import { useEffect } from 'react';
import { PageRoute } from '../data/portfolioData';

interface MobileNavDrawerProps {
  isOpen: boolean;
  currentRoute: PageRoute;
  onClose: () => void;
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function MobileNavDrawer({
  isOpen,
  currentRoute,
  onClose,
  onNavigate,
}: MobileNavDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleLinkClick = (route: PageRoute, hash?: string) => {
    onClose();
    onNavigate(route, hash);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="mobile-nav-drawer-title"
      className="fixed inset-0 z-50 flex justify-end md:hidden"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-dark-scrim/60 transition-opacity duration-surface-enter"
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="relative z-10 w-72 max-w-full min-h-screen bg-dark-surface-container border-l border-dark-outline-variant p-6 shadow-xl flex flex-col">
        <header className="flex items-center justify-between pb-4 border-b border-dark-outline-variant">
          <h2 id="mobile-nav-drawer-title" className="font-headline text-title-lg text-dark-on-surface">
            Navigation
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-dark-on-surface-variant hover:bg-dark-surface-container-high transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        <nav aria-label="Mobile Navigation" className="py-5 flex flex-col gap-4">
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className={`text-left font-title text-title-md transition-colors ${
              currentRoute === 'home'
                ? 'text-dark-primary'
                : 'text-dark-on-surface hover:text-dark-primary'
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('projects')}
            className={`text-left font-title text-title-md transition-colors ${
              currentRoute === 'projects'
                ? 'text-dark-primary'
                : 'text-dark-on-surface hover:text-dark-primary'
            }`}
          >
            Projects
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('experience')}
            className={`text-left font-title text-title-md transition-colors ${
              currentRoute === 'experience'
                ? 'text-dark-primary'
                : 'text-dark-on-surface hover:text-dark-primary'
            }`}
          >
            Experience &amp; Certifications
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'recommendations')}
            className="text-left font-title text-title-md text-dark-on-surface hover:text-dark-primary transition-colors"
          >
            Recommendations
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'contact')}
            className="mt-2 w-full inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-dark-primary text-dark-on-primary hover:bg-dark-primary-container font-label text-label-lg transition-colors"
          >
            Contact
          </button>
        </nav>
      </div>
    </div>
  );
}
