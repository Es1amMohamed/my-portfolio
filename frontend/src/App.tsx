import { useEffect, useState } from 'react';
import { CaseStudyModal } from './components/CaseStudyModal';
import { CredentialModal } from './components/CredentialModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MobileNavDrawer } from './components/MobileNavDrawer';
import { RecommendationModal } from './components/RecommendationModal';
import { CredentialModalData, PageRoute, ProjectItem } from './data/portfolioData';
import { ExperiencePage } from './pages/ExperiencePage';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';

function getInitialRoute(): PageRoute {
  const path = window.location.pathname;
  if (path === '/projects') return 'projects';
  if (path === '/experience') return 'experience';
  return 'home';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(getInitialRoute);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [recModalOpen, setRecModalOpen] = useState(false);
  const [activeCaseStudy, setActiveCaseStudy] = useState<ProjectItem | null>(null);
  const [activeCredential, setActiveCredential] = useState<CredentialModalData | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(getInitialRoute());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (route === 'home') {
      document.title = 'Eslam Mohamed — Backend Software Engineer';
    } else if (route === 'projects') {
      document.title = 'Projects — Eslam Mohamed';
    } else {
      document.title = 'Experience & Certifications — Eslam Mohamed';
    }
  }, [route]);

  const navigate = (nextRoute: PageRoute, hash?: string) => {
    const targetPath =
      nextRoute === 'home' ? '/' : nextRoute === 'projects' ? '/projects' : '/experience';
    const fullUrl = hash ? `${targetPath}#${hash}` : targetPath;
    if (window.location.pathname + window.location.hash !== fullUrl) {
      window.history.pushState({}, '', fullUrl);
    }
    setRoute(nextRoute);

    if (hash) {
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenCaseStudyFromHome = (project: ProjectItem) => {
    navigate('projects');
    setActiveCaseStudy(project);
  };

  return (
    <div className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface font-body antialiased">
      <Header
        currentRoute={route}
        onNavigate={navigate}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />

      {route === 'home' && (
        <HomePage
          onNavigate={navigate}
          onOpenCaseStudy={handleOpenCaseStudyFromHome}
          onOpenRecModal={() => setRecModalOpen(true)}
        />
      )}

      {route === 'projects' && (
        <ProjectsPage onOpenCaseStudy={(project) => setActiveCaseStudy(project)} />
      )}

      {route === 'experience' && (
        <ExperiencePage onOpenCredential={(cred) => setActiveCredential(cred)} />
      )}

      <Footer onNavigate={navigate} />

      <MobileNavDrawer
        isOpen={mobileMenuOpen}
        currentRoute={route}
        onClose={() => setMobileMenuOpen(false)}
        onNavigate={navigate}
      />

      <RecommendationModal isOpen={recModalOpen} onClose={() => setRecModalOpen(false)} />

      <CaseStudyModal project={activeCaseStudy} onClose={() => setActiveCaseStudy(null)} />

      <CredentialModal
        credential={activeCredential}
        onClose={() => setActiveCredential(null)}
      />
    </div>
  );
}
