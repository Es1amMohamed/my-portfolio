import React, { useState } from 'react';
import { Modal } from './Modal';

interface RecommendationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function RecommendationModal({ isOpen, onClose }: RecommendationModalProps) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [email, setEmail] = useState('');
  const [quote, setQuote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleClose = () => {
    setSubmitted(false);
    setName('');
    setRole('');
    setEmail('');
    setQuote('');
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      titleId="rec-modal-title"
      descriptionId="rec-modal-desc"
      maxWidthClass="max-w-lg"
    >
      <header className="flex items-start justify-between gap-4 pb-4 border-b border-dark-outline-variant">
        <div>
          <h2 id="rec-modal-title" className="font-headline text-title-lg text-dark-on-surface">
            Add a Recommendation
          </h2>
          <p id="rec-modal-desc" className="font-body text-body-sm text-dark-on-surface-variant mt-1">
            To prevent spam, submissions are emailed to Eslam for review before going live.
          </p>
        </div>
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close dialog"
          className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-dark-on-surface-variant hover:bg-dark-surface-container-high hover:text-dark-on-surface transition-colors"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            close
          </span>
        </button>
      </header>

      {!submitted ? (
        <form onSubmit={handleSubmit} className="py-5 flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 w-full">
            <span className="font-label text-label-lg text-dark-on-surface">Your Name</span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Karim Abdelrahman"
              className="w-full rounded-lg border border-dark-surface-container-highest bg-dark-surface-container-low px-3.5 py-2.5 font-body text-body-md text-dark-on-surface placeholder:text-dark-outline focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary"
            />
          </label>

          <label className="flex flex-col gap-1.5 w-full">
            <span className="font-label text-label-lg text-dark-on-surface">
              Role &amp; Working Relationship
            </span>
            <input
              type="text"
              required
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="e.g. Senior Backend Engineer · Worked together at PayFlow"
              className="w-full rounded-lg border border-dark-surface-container-highest bg-dark-surface-container-low px-3.5 py-2.5 font-body text-body-md text-dark-on-surface placeholder:text-dark-outline focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary"
            />
          </label>

          <label className="flex flex-col gap-1.5 w-full">
            <span className="font-label text-label-lg text-dark-on-surface">
              Work Email (for verification)
            </span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full rounded-lg border border-dark-surface-container-highest bg-dark-surface-container-low px-3.5 py-2.5 font-body text-body-md text-dark-on-surface placeholder:text-dark-outline focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary"
            />
          </label>

          <label className="flex flex-col gap-1.5 w-full">
            <span className="font-label text-label-lg text-dark-on-surface">Recommendation</span>
            <textarea
              rows={4}
              required
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              placeholder="Share what it was like collaborating with Eslam..."
              className="w-full rounded-lg border border-dark-surface-container-highest bg-dark-surface-container-low px-3.5 py-2.5 font-body text-body-md text-dark-on-surface placeholder:text-dark-outline focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary"
            />
          </label>

          <footer className="pt-4 border-t border-dark-outline-variant flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 rounded-lg border border-dark-outline-variant font-label text-label-lg text-dark-on-surface hover:bg-dark-surface-container-high transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-primary-container transition-colors"
            >
              Submit for Review
            </button>
          </footer>
        </form>
      ) : (
        <div className="py-6 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[24px] text-dark-success" aria-hidden="true">
              mark_email_read
            </span>
            <h3 className="font-headline text-title-md text-dark-on-surface">
              Submitted for moderation
            </h3>
          </div>
          <p className="font-body text-body-md text-dark-on-surface-variant">
            Thank you{name ? `, ${name}` : ''}! Your recommendation has been emailed to Eslam for
            review and will appear on the portfolio once approved.
          </p>
          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="px-5 py-2 rounded-lg bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-primary-container transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}
