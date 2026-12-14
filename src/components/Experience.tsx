import React, { useState, useEffect } from 'react';
import {
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Code2,
  FileCheck2,
  ExternalLink,
  Eye,
  X,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import {
  getContainerClass,
  getSectionPaddingClass,
  getRadiusClass,
  getCardStyleClass,
} from '../lib/appearance';
import { SectionHeader, Reveal } from './SectionHeader';

export const Experience: React.FC = () => {
  const { experiences, profile, cmsConfig, resolveUrl } = usePortfolio();
  const [certPreview, setCertPreview] = useState<{ title: string; url: string } | null>(null);

  useEffect(() => {
    if (!certPreview) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCertPreview(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [certPreview]);

  if (
    profile.showExperienceSection === false ||
    cmsConfig.settings.showExperienceSection === false
  ) {
    return null;
  }

  const workItems = experiences.filter(
    (item) => item.kind === 'internship' || item.kind === 'professional_experience'
  );
  if (workItems.length === 0) return null;

  const secCfg = cmsConfig.layout.sections.find((s) => s.id === 'experience');
  const containerClass = getContainerClass(cmsConfig.appearance.containerWidth);
  const paddingClass = getSectionPaddingClass(cmsConfig.appearance.sectionSpacing, secCfg?.spacing);
  const radiusClass = getRadiusClass(cmsConfig.appearance.borderRadius);
  const cardStyleClass = getCardStyleClass(cmsConfig.appearance.cardStyle);

  return (
    <section
      id="experience"
      className={`${paddingClass} border-b border-slate-200 dark:border-slate-800/70`}
    >
      <div className={containerClass}>
        <Reveal>
          <SectionHeader
            icon={<Briefcase className="w-5 h-5" />}
            eyebrow="Industry Exposure"
            title={secCfg?.title || 'Internship Experience'}
            subtitle={secCfg?.subtitle || 'Industry Mentorship & Practical Software Engineering'}
          />
        </Reveal>

        <div className="relative space-y-6 pl-0 md:pl-7">
          {/* Vertical Timeline Rail */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-2 top-3 bottom-3 w-px bg-gradient-to-b from-blue-600 via-cyan-400/60 to-transparent"
          />

          {workItems.map((item, idx) => {
            const logoSrc = resolveUrl(item.organizationLogo);
            const certSrc = resolveUrl(item.certificateImage);
            const periodLabel =
              item.startDate || item.endDate
                ? `${item.startDate || ''} – ${item.endDate || 'Present'} (${item.duration})`
                : item.duration;
            const techTags = [...(item.technologies || []), ...(item.skillsLearned || [])];

            return (
              <Reveal key={item.id} delay={Math.min(idx * 0.06, 0.2)}>
                <div className="relative">
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className={`hidden md:flex absolute -left-[25px] top-8 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-[#060913] ${
                      item.isCurrent ? 'bg-cyan-400 ring-4 ring-cyan-500/20' : 'bg-blue-600'
                    }`}
                  />

                  <div
                    className={`${radiusClass} ${cardStyleClass} portfolio-card-hover p-6 sm:p-8 space-y-5 relative overflow-hidden`}
                  >
                    {item.isCurrent && (
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-blue-600 via-cyan-400 to-transparent"
                      />
                    )}

                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800/80 pb-5">
                      <div className="flex items-start gap-3.5">
                        {logoSrc && (
                          <img
                            src={logoSrc}
                            alt={item.organization}
                            loading="lazy"
                            decoding="async"
                            className="w-12 h-12 rounded-xl object-contain border border-slate-200 dark:border-slate-800 bg-white p-1 shrink-0"
                          />
                        )}
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-semibold ${
                                item.isCurrent
                                  ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                                  : 'bg-blue-600/10 dark:bg-cyan-500/10 border border-blue-500/25 dark:border-cyan-400/25 text-blue-700 dark:text-cyan-300'
                              }`}
                            >
                              {item.isCurrent && (
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                              )}
                              <span>
                                {item.kind === 'professional_experience'
                                  ? item.isCurrent
                                    ? 'Current Role'
                                    : 'Professional Experience'
                                  : item.isCurrent
                                  ? 'Current Internship'
                                  : 'Internship'}
                              </span>
                            </span>

                            {item.domain && (
                              <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                                {item.domain}
                              </span>
                            )}
                            {item.workMode && (
                              <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                                {item.workMode}
                              </span>
                            )}
                            {item.credentialId && (
                              <span className="text-slate-500 dark:text-slate-400">
                                ID: {item.credentialId}
                              </span>
                            )}
                          </div>

                          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                            {item.role || item.title}
                          </h3>

                          <div className="flex items-center gap-2 text-sm text-blue-600 dark:text-cyan-400 font-semibold">
                            <Building2 className="w-4 h-4 shrink-0" />
                            <span>{item.organization}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col md:items-end gap-1.5 shrink-0 text-xs font-mono text-slate-500 dark:text-slate-400">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 font-medium">
                          <Calendar className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
                          {periodLabel}
                        </span>
                        {item.commencementDate && (
                          <span>Commenced: {item.commencementDate}</span>
                        )}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                        {item.description}
                      </p>

                      {item.highlights && item.highlights.length > 0 && (
                        <div>
                          <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 flex items-center gap-1.5">
                            <FileCheck2 className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
                            <span>Key Responsibilities</span>
                          </h4>
                          <ul className="space-y-2">
                            {item.highlights.map((resp, hIdx) => (
                              <li
                                key={hIdx}
                                className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300"
                              >
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                                <span className="leading-relaxed">{resp}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {(techTags.length > 0 || certSrc || item.verificationUrl) && (
                        <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                          {techTags.length > 0 ? (
                            <div className="flex flex-wrap items-center gap-1.5">
                              <Code2 className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400 shrink-0 mr-1" />
                              {techTags.map((tag) => (
                                <span
                                  key={tag}
                                  className="px-2.5 py-0.5 rounded-md bg-blue-50 dark:bg-cyan-500/10 border border-blue-200 dark:border-cyan-500/20 text-[11px] font-mono text-blue-700 dark:text-cyan-300"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          ) : (
                            <span />
                          )}

                          <div className="flex items-center gap-3 text-xs font-mono">
                            {certSrc && (
                              <button
                                type="button"
                                onClick={() => setCertPreview({ title: item.title, url: certSrc })}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-blue-600 dark:text-cyan-400 hover:bg-blue-600 hover:text-white transition-colors cursor-pointer"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                <span>View Letter / Certificate</span>
                              </button>
                            )}
                            {item.verificationUrl && (
                              <a
                                href={item.verificationUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-blue-600 dark:text-cyan-400 hover:underline font-semibold"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                                <span>Verify</span>
                              </a>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {certPreview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={certPreview.title}
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setCertPreview(null)}
        >
          <div
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-4xl w-full p-4 space-y-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-sm font-bold truncate">{certPreview.title}</h3>
              <button
                type="button"
                onClick={() => setCertPreview(null)}
                className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 cursor-pointer"
                aria-label="Close document preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {certPreview.url.toLowerCase().includes('pdf') ? (
              <iframe
                src={certPreview.url}
                title={certPreview.title}
                className="w-full h-[70vh] rounded-xl border border-slate-200 dark:border-slate-800"
              />
            ) : (
              <img
                src={certPreview.url}
                alt={certPreview.title}
                className="w-full max-h-[75vh] object-contain rounded-xl"
              />
            )}
          </div>
        </div>
      )}
    </section>
  );
};
