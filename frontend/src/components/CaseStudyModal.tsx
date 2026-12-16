import { ProjectItem } from '../data/portfolioData';
import { Modal } from './Modal';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  return (
    <Modal
      isOpen={Boolean(project)}
      onClose={onClose}
      titleId="case-modal-title"
      maxWidthClass="max-w-2xl"
    >
      {project && (
        <>
          <header className="flex items-start justify-between gap-4 pb-4 border-b border-dark-outline-variant">
            <div>
              <span className="font-mono text-mono-sm text-dark-primary tabular-nums">
                {project.modalMetric}
              </span>
              <h2
                id="case-modal-title"
                className="font-headline text-title-lg sm:text-headline-md text-dark-on-surface mt-1"
              >
                {project.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-dark-on-surface-variant hover:bg-dark-surface-container-high hover:text-dark-on-surface transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                close
              </span>
            </button>
          </header>

          <div className="py-5 flex flex-col gap-5">
            <div>
              <h3 className="font-title text-title-md text-dark-on-surface mb-1">
                Problem Statement
              </h3>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                {project.modalProblem}
              </p>
            </div>
            <div>
              <h3 className="font-title text-title-md text-dark-on-surface mb-1">
                Architecture &amp; Implementation
              </h3>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                {project.modalSolution}
              </p>
            </div>
            <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-lg p-4">
              <h3 className="font-title text-title-md text-dark-on-surface mb-1">Key Trade-Offs</h3>
              <p className="font-body text-body-sm text-dark-on-surface-variant text-pretty">
                {project.modalTradeoffs}
              </p>
            </div>
          </div>

          <footer className="pt-4 border-t border-dark-outline-variant flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-4">
              <a
                href={project.githubUrl}
                target="_blank"
rel="noopener noreferrer"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-label text-label-lg text-dark-on-surface-variant hover:text-dark-on-surface transition-colors"
              >
                <span>GitHub</span>
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  open_in_new
                </span>
              </a>
              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
rel="noopener noreferrer"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-label text-label-lg text-dark-on-surface-variant hover:text-dark-on-surface transition-colors"
                >
                  <span>Live Demo</span>
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    deployed_code
                  </span>
                </a>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-lg bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-primary-container transition-colors"
            >
              Close
            </button>
          </footer>
        </>
      )}
    </Modal>
  );
}
