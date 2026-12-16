import { useState } from 'react';
import {
  CERTIFICATIONS,
  CertCategory,
  CredentialModalData,
  EXPERIENCE_ROLES,
} from '../data/portfolioData';

interface ExperiencePageProps {
  onOpenCredential: (credential: CredentialModalData) => void;
}

type CertFilter = 'all' | CertCategory;

const CERT_FILTERS: { value: CertFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'cloud', label: 'Cloud & DevOps' },
  { value: 'systems', label: 'Distributed Systems' },
  { value: 'databases', label: 'Databases' },
];

export function ExperiencePage({ onOpenCredential }: ExperiencePageProps) {
  const [filter, setFilter] = useState<CertFilter>('all');

  const filteredCerts =
    filter === 'all'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((cert) => cert.category === filter);

  return (
    <main className="flex-1">
      {/* Page Header */}
      <section className="border-b border-dark-outline-variant bg-dark-surface-container-low">
        <div className="max-w-[1200px] mx-auto px-page-margin md:px-gutter-xl py-section-sm flex flex-col gap-2">
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
            Experience &amp; Certifications
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-dark-on-surface-variant max-w-2xl text-pretty">
            Production engineering timeline, company recognitions, and verified technical
            credentials.
          </p>
        </div>
      </section>

      {/* Work Experience & Company Recognitions */}
      <section className="py-section-sm lg:py-section-lg border-b border-dark-outline-variant bg-dark-surface">
        <div className="max-w-[1200px] mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-4 md:gap-gutter-xl">
          <h2 className="font-headline text-headline-md text-dark-on-surface">
            Work Experience &amp; Company Recognitions
          </h2>

          <div className="flex flex-col gap-4 md:gap-gutter-lg">
            {EXPERIENCE_ROLES.map((role) => (
              <article
                key={role.id}
                className="bg-dark-surface-container border border-dark-outline-variant rounded-xl p-5 md:p-6 flex flex-col gap-3 md:gap-4 shadow-sm"
              >
                <header className="flex flex-wrap items-start justify-between gap-3 md:gap-4 border-b border-dark-outline-variant pb-3 md:pb-4">
                  <div>
                    <h3 className="font-headline text-title-lg text-dark-on-surface">{role.role}</h3>
                    <p className="font-body text-body-sm md:text-body-md text-dark-on-surface-variant">
                      {role.company}
                    </p>
                  </div>
                  <span className="font-mono text-mono-sm text-dark-primary tabular-nums">
                    {role.period}
                  </span>
                </header>

                <ul className="hidden md:flex flex-col gap-2 font-body text-body-md text-dark-on-surface-variant list-disc pl-5">
                  {role.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>

                <p className="md:hidden font-body text-body-sm text-dark-on-surface-variant text-pretty">
                  {role.mobileSummary}
                </p>

                <footer className="pt-1 md:pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenCredential(role.certificate)}
                    className="inline-flex items-center gap-1.5 font-label text-label-lg text-dark-primary hover:underline"
                  >
                    <span
                      className="material-symbols-outlined text-[16px] md:text-[18px]"
                      aria-hidden="true"
                    >
                      workspace_premium
                    </span>
                    <span className="hidden sm:inline">{role.certificateLabel}</span>
                    <span className="sm:hidden">{role.certificateMobileLabel}</span>
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Courses & Technical Certifications Grid */}
      <section className="py-section-sm lg:py-section-lg bg-dark-surface-container-low">
        <div className="max-w-[1200px] mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-4 md:gap-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-4 md:gap-gutter-lg">
            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-headline-md text-dark-on-surface">
                Courses &amp; Technical Certifications
              </h2>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                Verified industry certifications and specialized systems engineering coursework.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter certifications">
              {CERT_FILTERS.map((item) => {
                const isActive = filter === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setFilter(item.value)}
                    className={`px-3.5 py-1.5 md:px-4 md:py-2 rounded-full font-label text-label-sm md:text-label-lg transition-colors duration-state-change ease-state-change whitespace-nowrap ${
                      isActive
                        ? 'bg-dark-primary text-dark-on-primary'
                        : 'bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-on-surface'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-gutter-lg items-stretch">
            {filteredCerts.map((cert) => (
              <article
                key={cert.id}
                className="h-full bg-dark-surface-container border border-dark-outline-variant rounded-xl p-5 md:p-6 flex flex-col justify-between gap-3 md:gap-4 shadow-sm"
              >
                <header className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-mono-sm text-dark-primary">
                      {cert.categoryLabel}
                    </span>
                    <h3 className="font-headline text-title-lg text-dark-on-surface mt-1">
                      {cert.title}
                    </h3>
                    <p className="font-body text-body-sm text-dark-on-surface-variant mt-1">
                      {cert.issuer}
                    </p>
                  </div>
                  <span className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums shrink-0">
                    {cert.date}
                  </span>
                </header>

                <div className="flex items-center justify-between gap-4 pt-3 md:pt-4 border-t border-dark-outline-variant">
                  <span className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">
                    ID: {cert.credentialId}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenCredential({
                        title: cert.title,
                        issuer: cert.issuer,
                        date: cert.date,
                        credentialId: cert.credentialId,
                        description: cert.description,
                      })
                    }
                    className="inline-flex items-center gap-1.5 font-label text-label-lg text-dark-primary hover:underline"
                  >
                    <span>View Credential</span>
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      open_in_new
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
