import { CredentialModalData } from '../data/portfolioData';
import { Modal } from './Modal';

interface CredentialModalProps {
  credential: CredentialModalData | null;
  onClose: () => void;
}

export function CredentialModal({ credential, onClose }: CredentialModalProps) {
  return (
    <Modal
      isOpen={Boolean(credential)}
      onClose={onClose}
      titleId="cred-modal-title"
      maxWidthClass="max-w-lg"
    >
      {credential && (
        <>
          <header className="flex items-start justify-between gap-4 pb-4 border-b border-dark-outline-variant">
            <div>
              <span className="font-mono text-mono-sm text-dark-primary">{credential.issuer}</span>
              <h2
                id="cred-modal-title"
                className="font-headline text-title-lg text-dark-on-surface mt-1"
              >
                {credential.title}
              </h2>
            </div>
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

          <div className="py-5 flex flex-col gap-4">
            <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="material-symbols-outlined text-[28px] text-dark-primary" aria-hidden="true">
                  verified
                </span>
                <span className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">
                  Issued {credential.date}
                </span>
              </div>
              <p className="font-body text-body-md text-dark-on-surface text-pretty">
                {credential.description}
              </p>
              <span className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">
                Credential ID: {credential.credentialId}
              </span>
            </div>
          </div>

          <footer className="pt-4 border-t border-dark-outline-variant flex items-center justify-end gap-3">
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
