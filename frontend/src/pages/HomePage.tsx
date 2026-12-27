import React, { useEffect, useRef, useState } from 'react';
import { getProfile } from '../services/profileApi';
import {
  CERTIFICATIONS,
  ENGINEERING_PRINCIPLES,
  EXPERIENCE_ROLES,
  HERO_METRICS,
  INITIAL_RECOMMENDATIONS,
  PROFILE as staticProfile,
  PROJECTS,
  PageRoute,
  ProjectItem,
  SKILL_GROUPS,
} from '../data/portfolioData';
import { getAbout, AboutSectionData } from '../services/aboutApi';
import { sendContactMessage, ContactApiError, ContactFieldErrors } from '../services/contactApi';
interface HomePageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
  onOpenCaseStudy: (project: ProjectItem) => void;
  onOpenRecModal: () => void;
}

export function HomePage({ onNavigate, onOpenCaseStudy, onOpenRecModal }: HomePageProps) {
  const [profile, setProfile] = useState(staticProfile);
  const [about, setAbout] = useState<AboutSectionData>({
    heading: 'About & Engineering Approach',
    summaryPrimary: ENGINEERING_PRINCIPLES.find(p => p.title === 'Correctness Under Load')?.description || '',
    summarySecondary: ENGINEERING_PRINCIPLES.find(p => p.title === 'Observability-First')?.description || '',
    principles: ENGINEERING_PRINCIPLES,
    skillGroups: SKILL_GROUPS
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactFieldErrors, setContactFieldErrors] = useState<ContactFieldErrors>({});
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('Project');
  const [contactMessage, setContactMessage] = useState('');

  const timeoutRef = useRef<NodeJS.Timeout>();
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const apiProfile = await getProfile();
        if (apiProfile) {
          setProfile(apiProfile);
        }
      } catch (err) {
        setError('Failed to fetch profile data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    const fetchAbout = async () => {
      try {
        const apiAbout = await getAbout();
        if (apiAbout) {
          setAbout(apiAbout);
        }
      } catch (err) {
        console.error('Failed to fetch about section:', err);
      }
    };

    fetchProfile();
    fetchAbout();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-dark-surface-container-low">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-dark-primary"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-10 bg-dark-surface-container-low">
        <p className="text-dark-on-surface-variant">{error}</p>
        <p className="text-dark-on-surface-variant">Using static profile data</p>
      </div>
    );
  }

  const featuredProjects = PROJECTS.filter((p) => p.featuredOnHome);
  const primaryRole = EXPERIENCE_ROLES[0];
  const highlightCerts = CERTIFICATIONS.slice(0, 2);



  const handleCopyEmail = async () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      timeoutRef.current = setTimeout(() => setCopiedEmail(false), 2000);
    } catch (err) {
      try {
        const textarea = document.createElement('textarea');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        textarea.value = profile.email;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        setCopiedEmail(true);
        timeoutRef.current = setTimeout(() => setCopiedEmail(false), 2000);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setContactError(null);

    try {
      await sendContactMessage({
        sender_name: contactName.trim(),
        sender_email: contactEmail.trim(),
        subject: inquiryType,
        message: contactMessage.trim(),
      });

      setContactSubmitted(true);
      setContactError(null);
    } catch (error) {
      if (error instanceof ContactApiError) {
          setContactError(error.message);
          setContactFieldErrors(error.fieldErrors);
        } else {
          setContactError(error instanceof Error ? error.message : 'Failed to send message.');
        }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleContactReset = () => {
    setContactName('');
    setContactEmail('');
    setInquiryType('Project');
    setContactMessage('');
    setContactSubmitted(false);
    setContactError(null);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main id="top" className="flex-1">
      {/* Hero Section */}
      <section className="border-b border-dark-outline-variant bg-dark-surface-container-low">
        <div className="max-w-[1200px] mx-auto px-page-margin md:px-gutter-xl py-section-sm lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-2 md:gap-gutter-sm w-fit px-3 py-1 rounded-full bg-dark-success-container text-dark-on-success-container">
              <span className="w-2 h-2 rounded-full bg-dark-success" aria-hidden="true" />
              <span className="font-mono text-mono-sm hidden sm:inline">
                {profile.availabilityDesktop}
              </span>
              <span className="font-mono text-mono-sm sm:hidden">
                {profile.availabilityMobile}
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance">
              {profile.heroTitle}
            </h1>

            <p className="font-body text-body-md md:text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
              I&apos;m <strong className="font-semibold text-dark-on-surface">{profile.name}</strong>,{' '}
              {profile.heroSubtitle}
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 md:gap-gutter-md pt-gutter-xs">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('projects');
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 md:py-2.5 rounded-lg bg-dark-primary text-dark-on-primary hover:bg-dark-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary transition-colors duration-state-change ease-state-change whitespace-nowrap"
              >
                <span className="font-label text-label-lg">View Projects</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_downward
                </span>
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 md:py-2.5 rounded-lg bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant hover:border-dark-outline hover:bg-dark-surface-container-high focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary transition-colors duration-state-change ease-state-change whitespace-nowrap"
              >
                <span className="font-label text-label-lg">Contact Me</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md md:gap-gutter-lg pt-3 md:pt-gutter-sm border-t border-dark-outline-variant">
              <a
                href={profile.githubUrl}
                target="_blank"
rel="noopener noreferrer"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 md:gap-2 font-label text-label-lg text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change ease-state-change"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  code
                </span>
                <span>GitHub</span>
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
rel="noopener noreferrer"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 md:gap-2 font-label text-label-lg text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change ease-state-change"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  work
                </span>
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 md:gap-2 font-mono text-mono-sm md:text-mono-md text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change ease-state-change"
              >
                <span className="material-symbols-outlined text-[16px] md:text-[18px]" aria-hidden="true">
                  mail
                </span>
                <span>{profile.email}</span>
              </a>
            </div>
          </div>

          {/* Asymmetric Right Summary Card */}
          <div className="lg:col-span-5">
            <aside className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-4 sm:p-6 flex flex-col gap-3 sm:gap-gutter-lg">
              <div className="hidden sm:flex items-center justify-between border-b border-dark-outline-variant pb-4">
                <span className="font-mono text-mono-md text-dark-on-surface">SYSTEMS SNAPSHOT</span>
                <span className="font-mono text-mono-sm text-dark-primary">PROD METRICS</span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-gutter-md">
                {HERO_METRICS.map((metric, idx) => (
                  <div
                    key={metric.label}
                    className={`bg-dark-surface-container border border-dark-outline-variant rounded-lg p-3 sm:p-4 flex flex-col gap-0.5 sm:gap-1 ${
                      idx >= 2 ? 'hidden sm:flex' : ''
                    }`}
                  >
                    <span className="font-headline text-title-lg sm:text-headline-md text-dark-on-surface tabular-nums">
                      {metric.value}
                    </span>
                    <span className="font-body text-body-sm text-dark-on-surface-variant sm:hidden">
                      {metric.mobileLabel}
                    </span>
                    <span className="font-body text-body-sm text-dark-on-surface-variant hidden sm:inline">
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="hidden sm:flex flex-col gap-2 pt-2">
                <span className="font-label text-label-sm text-dark-on-surface-variant">
                  CORE FOCUS
                </span>
                <p className="font-body text-body-sm text-dark-on-surface-variant text-pretty">
                  {profile.coreFocus}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* About & Core Skills Section */}
      <section id="about" className="py-section-sm lg:py-section-lg border-b border-dark-outline-variant">
        <div className="max-w-[1200px] mx-auto px-page-margin md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl">
          <div className="lg:col-span-5 flex flex-col gap-2 md:gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
              About &amp; Engineering Approach
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
              {about.summaryPrimary}
            </p>
            <p className="hidden md:block font-body text-body-md text-dark-on-surface-variant text-pretty">
              {about.summarySecondary}
            </p>
            <div className="hidden md:flex pt-gutter-sm flex-col gap-3">
              {about.principles.map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-[20px] text-dark-primary mt-0.5"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <div>
                    <h3 className="font-title text-title-md text-dark-on-surface">{item.title}</h3>
                    <p className="font-body text-body-sm text-dark-on-surface-variant">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-gutter-lg">
            {about.skillGroups.map((group) => (
              <div
                key={group.id}
                className="bg-dark-surface-container border border-dark-outline-variant rounded-xl p-5 md:p-6 flex flex-col gap-3 md:gap-gutter-md"
              >
                <div className="flex items-center gap-2 md:gap-2.5">
                  <span
                    className="material-symbols-outlined text-[18px] md:text-[20px] text-dark-primary"
                    aria-hidden="true"
                  >
                    {group.icon}
                  </span>
                  <h3 className="font-title text-title-md text-dark-on-surface">{group.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md bg-dark-surface-container-low border border-dark-outline-variant font-mono text-mono-sm text-dark-on-surface"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Preview */}
      <section
        id="projects"
        className="py-section-sm lg:py-section-lg border-b border-dark-outline-variant bg-dark-surface-container-low"
      >
        <div className="max-w-[1200px] mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-gutter-lg lg:gap-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-2 max-w-2xl">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
                Featured Projects Preview
              </h2>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                Selected production systems and infrastructure tools, documented by problem
                constraints and architectural trade-offs.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="hidden md:inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant hover:border-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
            >
              <span className="font-label text-label-lg">View All Projects →</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-gutter-lg items-stretch">
            {featuredProjects.map((project) => (
              <article
                key={project.id}
                className="h-full bg-dark-surface-container border border-dark-outline-variant rounded-xl p-5 md:p-6 flex flex-col justify-between gap-4 md:gap-6 hover:border-dark-outline transition-colors duration-state-change ease-state-change shadow-sm"
              >
                <header className="flex flex-col gap-2 md:gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-mono-sm text-dark-primary">
                      {project.featuredLabel}
                    </span>
                    <span className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">
                      {project.metricSummary}
                    </span>
                  </div>
                  <h3 className="font-headline text-title-lg text-dark-on-surface">
                    {project.title}
                  </h3>
                  <p className="font-body text-body-sm text-dark-on-surface-variant">
                    <strong className="font-semibold text-dark-on-surface">Problem:</strong>{' '}
                    {project.problem}
                  </p>
                </header>

                <div className="flex flex-col gap-4">
                  <p className="font-body text-body-md text-dark-on-surface text-pretty">
                    <strong className="font-semibold">Architecture:</strong> {project.architecture}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-dark-surface-container-low border border-dark-outline-variant font-mono text-mono-sm text-dark-on-surface-variant"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <footer className="pt-3 md:pt-4 border-t border-dark-outline-variant flex flex-wrap items-center gap-4 md:gap-5">
                  <button
                    type="button"
                    onClick={() => onOpenCaseStudy(project)}
                    className="inline-flex items-center gap-1.5 font-label text-label-lg text-dark-primary hover:underline"
                  >
                    <span>Case Study</span>
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                  <a
rel="noopener noreferrer"
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-label text-label-lg text-dark-on-surface-variant hover:text-dark-on-surface transition-colors"
                  >
                    <span>GitHub Repo</span>
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      open_in_new
                    </span>
                  </a>
                </footer>
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="md:hidden w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant hover:bg-dark-surface-container-high transition-colors duration-state-change ease-state-change"
          >
            <span className="font-label text-label-lg">View All Projects →</span>
          </button>
        </div>
      </section>

      {/* Recent Experience & Certifications Highlight */}
      <section className="py-section-sm lg:py-section-lg border-b border-dark-outline-variant bg-dark-surface">
        <div className="max-w-[1200px] mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-gutter-lg lg:gap-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-2 max-w-2xl">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
                Experience &amp; Certifications
              </h2>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                Recent production leadership roles and verified cloud &amp; distributed systems
                credentials.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('experience')}
              className="hidden md:inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant hover:border-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
            >
              <span className="font-label text-label-lg">
                View Full Experience &amp; Certifications →
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-gutter-lg items-stretch">
            <article className="h-full bg-dark-surface-container border border-dark-outline-variant rounded-xl p-5 md:p-6 flex flex-col justify-between gap-2 md:gap-4 shadow-sm">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-mono-sm text-dark-primary tabular-nums">
                  2023 – PRESENT
                </span>
                <h3 className="font-headline text-title-lg text-dark-on-surface">
                  {primaryRole.role}
                </h3>
                <p className="font-body text-body-sm text-dark-on-surface-variant">
                  PayFlow Financial Systems · Core Ledger
                </p>
              </div>
              <p className="hidden md:block font-body text-body-md text-dark-on-surface-variant text-pretty">
                Led the multi-region settlement pipeline migration in Go &amp; Kafka, cutting p99
                latency by 90%.
              </p>
            </article>

            {highlightCerts.map((cert) => (
              <article
                key={cert.id}
                className="h-full bg-dark-surface-container border border-dark-outline-variant rounded-xl p-5 md:p-6 flex flex-col justify-between gap-2 md:gap-4 shadow-sm"
              >
                <div className="flex flex-col gap-2">
                  <span className="font-mono text-mono-sm text-dark-primary tabular-nums uppercase">
                    ISSUED {cert.date}
                  </span>
                  <h3 className="font-headline text-title-lg text-dark-on-surface">{cert.title}</h3>
                  <p className="font-body text-body-sm text-dark-on-surface-variant">
                    {cert.issuer}
                  </p>
                </div>
                <span className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">
                  ID: {cert.credentialId}
                </span>
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('experience')}
            className="md:hidden w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant hover:bg-dark-surface-container-high transition-colors duration-state-change ease-state-change"
          >
            <span className="font-label text-label-lg">
              View Full Experience &amp; Certifications →
            </span>
          </button>
        </div>
      </section>

      {/* Colleague & Lead Recommendations Section */}
      <section
        id="recommendations"
        className="py-section-sm lg:py-section-lg border-b border-dark-outline-variant"
      >
        <div className="max-w-[1200px] mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-gutter-lg lg:gap-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-2 max-w-2xl">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
                Colleague &amp; Lead Recommendations
              </h2>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                Endorsements from engineering leads and teammates I have shipped production systems
                with.
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenRecModal}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 md:py-2.5 rounded-lg bg-dark-primary text-dark-on-primary hover:bg-dark-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                rate_review
              </span>
              <span className="font-label text-label-lg">Add a Recommendation</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-gutter-lg items-stretch">
            {INITIAL_RECOMMENDATIONS.map((rec) => (
              <article
                key={rec.id}
                className="h-full bg-dark-surface-container border border-dark-outline-variant rounded-xl p-5 md:p-6 flex flex-col justify-between gap-3 md:gap-4 shadow-sm"
              >
                <header className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-title text-title-md text-dark-on-surface">{rec.name}</h3>
                    <p className="font-body text-body-sm text-dark-on-surface-variant">{rec.role}</p>
                  </div>
                  <span className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums shrink-0">
                    {rec.date}
                  </span>
                </header>
                <div>
                  <p className="font-body text-body-md text-dark-on-surface text-pretty">
                    &ldquo;{rec.quote}&rdquo;
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-section-sm lg:py-section-lg bg-dark-surface-container-low">
        <div className="max-w-[1200px] mx-auto px-page-margin md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl">
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
                Get in Touch
              </h2>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                Have a backend architecture challenge, a senior engineering role, or a technical
                question? Send a message directly—notifications route straight to my inbox.
              </p>
            </div>

            {/* Direct Email Copy Card */}
            <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-4 md:p-5 flex flex-col gap-3">
              <span className="font-label text-label-sm text-dark-on-surface-variant">
                DIRECT EMAIL
              </span>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="font-mono text-mono-sm md:text-mono-md text-dark-on-surface hover:text-dark-primary transition-colors duration-state-change ease-state-change"
                >
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-surface-container border border-dark-outline-variant font-label text-label-sm text-dark-on-surface hover:border-dark-outline transition-colors duration-state-change ease-state-change shrink-0 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    {copiedEmail ? 'check' : 'content_copy'}
                  </span>
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <span className="font-label text-label-sm text-dark-on-surface-variant">
                SOCIAL PROFILES
              </span>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-dark-outline-variant bg-dark-surface-container font-label text-label-lg text-dark-on-surface hover:border-dark-primary transition-colors duration-state-change ease-state-change"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    code
                  </span>
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-dark-outline-variant bg-dark-surface-container font-label text-label-lg text-dark-on-surface hover:border-dark-primary transition-colors duration-state-change ease-state-change"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    work
                  </span>
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-dark-surface-container border border-dark-outline-variant rounded-xl p-5 md:p-8 shadow-sm">
              {!contactSubmitted ? (
                <form onSubmit={handleContactSubmit} className="flex flex-col gap-4 md:gap-gutter-lg">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-gutter-md">
                    <label className="flex flex-col gap-1.5 w-full">
                      <span className="font-label text-label-lg text-dark-on-surface">Name</span>
                      <input
                        name="name"
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Your full name"
                        aria-invalid={Boolean(contactFieldErrors.sender_name?.[0])}
                        className={`w-full rounded-lg border bg-dark-surface-container-low px-3.5 py-2.5 font-body text-body-md text-dark-on-surface placeholder:text-dark-outline focus:outline-none focus:ring-1 ${
                          contactFieldErrors.sender_name?.[0]
                            ? 'border-red-500/60 focus:border-red-400 focus:ring-red-400/50'
                            : 'border-dark-surface-container-highest focus:border-dark-primary focus:ring-dark-primary'
                        }`}
                      />
                      {contactFieldErrors.sender_name?.[0] && (
                        <p className="inline-flex items-center gap-1.5 mt-0.5 text-body-sm text-red-400">
                          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                            error
                          </span>
                          <span>{contactFieldErrors.sender_name[0]}</span>
                        </p>
                      )}
                    </label>

                    <label className="flex flex-col gap-1.5 w-full">
                      <span className="font-label text-label-lg text-dark-on-surface">Email</span>
                      <div className="relative flex items-center">
                        <span
                          className="material-symbols-outlined text-[18px] text-dark-on-surface-variant absolute left-3.5 pointer-events-none"
                          aria-hidden="true"
                        >
                          mail
                        </span>
                        <input
                          name="email"
                          type="email"
                          required
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          placeholder="you@company.com"
                          inputMode="email"
                          aria-invalid={Boolean(contactFieldErrors.sender_email?.[0])}
                          className={`w-full rounded-lg border bg-dark-surface-container-low pl-10 pr-3.5 py-2.5 font-body text-body-md text-dark-on-surface placeholder:text-dark-outline focus:outline-none focus:ring-1 ${
                            contactFieldErrors.sender_email?.[0]
                              ? 'border-red-500/60 focus:border-red-400 focus:ring-red-400/50'
                              : 'border-dark-surface-container-highest focus:border-dark-primary focus:ring-dark-primary'
                          }`}
                        />
                      </div>
                      {contactFieldErrors.sender_email?.[0] && (
                        <p className="inline-flex items-center gap-1.5 mt-0.5 text-body-sm text-red-400">
                          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                            error
                          </span>
                          <span>{contactFieldErrors.sender_email[0]}</span>
                        </p>
                      )}
                    </label>
                  </div>

                  <label className="flex flex-col gap-1.5 w-full">
                    <span className="font-label text-label-lg text-dark-on-surface">
                      Inquiry Type
                    </span>
                    <select
                      name="inquiryType"
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value)}
                      aria-invalid={Boolean(contactFieldErrors.subject?.[0])}
                      className={`w-full rounded-lg border bg-dark-surface-container-low px-3.5 py-2.5 font-body text-body-md text-dark-on-surface focus:outline-none focus:ring-1 ${
                        contactFieldErrors.subject?.[0]
                          ? 'border-red-500/60 focus:border-red-400 focus:ring-red-400/50'
                          : 'border-dark-surface-container-highest focus:border-dark-primary focus:ring-dark-primary'
                      }`}
                    >
                      <option value="Project">Project</option>
                      <option value="Job Opportunity">Job Opportunity</option>
                      <option value="General Question">General Question</option>
                    </select>
                    {contactFieldErrors.subject?.[0] && (
                      <p className="inline-flex items-center gap-1.5 mt-0.5 text-body-sm text-red-400">
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                          error
                        </span>
                        <span>{contactFieldErrors.subject[0]}</span>
                      </p>
                    )}
                  </label>

                  <label className="flex flex-col gap-1.5 w-full">
                    <span className="font-label text-label-lg text-dark-on-surface">Message</span>
                    <textarea
                      name="message"
                      rows={4}
                      required
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Share context, timeline, or technical details..."
                      aria-invalid={Boolean(contactFieldErrors.message?.[0])}
                      className={`w-full rounded-lg border bg-dark-surface-container-low px-3.5 py-2.5 font-body text-body-md text-dark-on-surface placeholder:text-dark-outline focus:outline-none focus:ring-1 ${
                        contactFieldErrors.message?.[0]
                          ? 'border-red-500/60 focus:border-red-400 focus:ring-red-400/50'
                          : 'border-dark-surface-container-highest focus:border-dark-primary focus:ring-dark-primary'
                      }`}
                    />
                    {contactFieldErrors.message?.[0] && (
                      <p className="inline-flex items-center gap-1.5 mt-0.5 text-body-sm text-red-400">
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                          error
                        </span>
                        <span>{contactFieldErrors.message[0]}</span>
                      </p>
                    )}
                  </label>

                  {contactError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-body-sm text-red-300"
                    >
                      <span
                        className="material-symbols-outlined text-[18px] shrink-0 text-red-400 mt-0.5"
                        aria-hidden="true"
                      >
                        error
                      </span>
                      <span>{contactError}</span>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <span className="font-body text-body-sm text-dark-on-surface-variant">
                      Email notification sent immediately on submit.
                    </span>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 md:py-2.5 rounded-lg bg-dark-primary text-dark-on-primary hover:bg-dark-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <span className="font-label text-label-lg">
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                      </span>
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        send
                      </span>
                    </button>
                  </div>
                </form>
              ) : (
                <div className="flex flex-col items-start gap-4 py-4 md:py-6">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-dark-success-container text-dark-on-success-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-[20px] md:text-[24px]" aria-hidden="true">
                      check_circle
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-headline text-title-md md:text-title-lg text-dark-on-surface">
                      Message sent to Eslam
                    </h3>
                    <p className="font-body text-body-sm md:text-body-md text-dark-on-surface-variant">
                      Your inquiry ({inquiryType}) has been delivered via email notification. Expect a
                      response within one business day.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleContactReset}
                    className="px-4 py-2 rounded-lg border border-dark-outline-variant font-label text-label-lg text-dark-on-surface hover:bg-dark-surface-container-high transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
