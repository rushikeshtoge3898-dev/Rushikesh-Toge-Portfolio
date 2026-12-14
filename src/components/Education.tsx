import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  Award,
  BookCheck,
  Calendar,
  Building2,
  TrendingUp,
  FileText,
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

export const Education: React.FC = () => {
  const { education, profile, cmsConfig, resolveUrl } = usePortfolio();
  const [docPreview, setDocPreview] = useState<{ title: string; url: string } | null>(null);
  const coursework = profile.relevantCoursework || [];

  const secCfg = cmsConfig.layout.sections.find((s) => s.id === 'education');
  const containerClass = getContainerClass(cmsConfig.appearance.containerWidth);
  const paddingClass = getSectionPaddingClass(cmsConfig.appearance.sectionSpacing, secCfg?.spacing);
  const radiusClass = getRadiusClass(cmsConfig.appearance.borderRadius);
  const cardStyleClass = getCardStyleClass(cmsConfig.appearance.cardStyle);

  useEffect(() => {
    if (!docPreview) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDocPreview(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [docPreview]);

  return (
    <section
      id="education"
      className={`${paddingClass} border-b border-slate-200 dark:border-slate-800/70`}
    >
      <div className={containerClass}>
        <Reveal>
          <SectionHeader
            icon={<GraduationCap className="w-5 h-5" />}
            eyebrow="Academic Foundation"
            title={secCfg?.title || 'Education'}
            subtitle={secCfg?.subtitle || 'Academic Background, Scores & Core CS Coursework'}
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 relative space-y-5 pl-0 sm:pl-6">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-2 top-4 bottom-4 w-px bg-gradient-to-b from-blue-600 via-cyan-400/50 to-slate-300 dark:to-slate-800"
            />

            {education.map((item, idx) => {
              const logoSrc = resolveUrl(item.institutionLogo);
              const docSrc = resolveUrl(item.supportingDocUrl);
              const periodLabel =
                item.startYear || item.endYear
                  ? `${item.startYear || ''} – ${item.endYear || item.year}`
                  : item.year;

              return (
                <Reveal key={item.id} delay={Math.min(idx * 0.05, 0.2)}>
                  <div className="relative">
                    <span
                      aria-hidden="true"
                      className={`hidden sm:flex absolute -left-[22px] top-7 w-3 h-3 rounded-full border-2 border-white dark:border-[#060913] ${
                        item.isCurrent
                          ? 'bg-cyan-400 ring-4 ring-cyan-500/20'
                          : 'bg-slate-400 dark:bg-slate-600'
                      }`}
                    />

                    <div
                      className={`${radiusClass} portfolio-card-hover p-6 ${
                        item.isCurrent
                          ? 'bg-white dark:bg-slate-900/95 border border-blue-500/45 dark:border-cyan-500/35 shadow-md dark:shadow-black/30'
                          : `${cardStyleClass}`
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          {logoSrc && (
                            <img
                              src={logoSrc}
                              alt={item.institution}
                              loading="lazy"
                              decoding="async"
                              className="w-11 h-11 rounded-xl object-contain border border-slate-200 dark:border-slate-800 bg-white p-1 shrink-0"
                            />
                          )}
                          <div>
                            {item.isCurrent && (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-600/10 dark:bg-cyan-500/15 border border-blue-500/25 dark:border-cyan-400/30 text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-300 mb-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                                Current Degree
                              </span>
                            )}
                            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                              {item.level}
                              {item.fieldOfStudy ? ` — ${item.fieldOfStudy}` : ''}
                            </h3>
                            <div className="text-sm font-medium text-blue-600 dark:text-cyan-400 mt-1 flex items-center gap-1.5">
                              <Building2 className="w-4 h-4 shrink-0 text-slate-400" />
                              <span>{item.institution}</span>
                            </div>
                            {item.boardOrUniversity && (
                              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                {item.boardOrUniversity}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-2 shrink-0">
                          <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-600 dark:text-slate-400">
                            <Calendar className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
                            {periodLabel}
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-xs font-bold font-mono tabular-nums text-emerald-700 dark:text-emerald-300">
                            <Award className="w-3.5 h-3.5" />
                            {item.scoreLabel}: {item.scoreValue}
                          </span>
                        </div>
                      </div>

                      {item.description && (
                        <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {item.description}
                        </p>
                      )}

                      {item.details && item.details.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-2">
                          {item.details.map((detail, dIdx) => (
                            <div
                              key={dIdx}
                              className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/75 border border-slate-200 dark:border-slate-800/80 text-xs font-mono tabular-nums text-slate-700 dark:text-slate-200 text-center flex items-center justify-center gap-1.5"
                            >
                              <TrendingUp className="w-3 h-3 text-blue-600 dark:text-cyan-400 shrink-0" />
                              <span>{detail}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {docSrc && (
                        <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800/70">
                          <button
                            type="button"
                            onClick={() => setDocPreview({ title: item.level, url: docSrc })}
                            className="inline-flex items-center gap-1.5 text-xs font-mono text-blue-600 dark:text-cyan-400 hover:underline cursor-pointer"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>View Supporting Document</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className={`${radiusClass} ${cardStyleClass} portfolio-card-hover p-6 h-fit`}>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <BookCheck className="w-5 h-5 text-blue-600 dark:text-cyan-400" />
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    Relevant Coursework
                  </h3>
                </div>
                <span className="px-2 py-0.5 rounded-md bg-blue-600/10 dark:bg-cyan-500/10 text-[11px] font-mono text-blue-600 dark:text-cyan-300">
                  {coursework.length} Subjects
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 leading-relaxed">
                Academic subjects completed and studied in the B.Tech Computer Engineering curriculum:
              </p>

              <ul className="flex flex-wrap gap-2">
                {coursework.map((subject) => (
                  <li
                    key={subject}
                    className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/45 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors"
                  >
                    {subject}
                  </li>
                ))}
              </ul>

              <p className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 font-mono">
                Savitribai Phule Pune University (SPPU) Curriculum
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      {docPreview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${docPreview.title} supporting document`}
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setDocPreview(null)}
        >
          <div
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-4xl w-full p-4 space-y-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-sm font-bold truncate">{docPreview.title} — Document</h3>
              <button
                type="button"
                onClick={() => setDocPreview(null)}
                className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 cursor-pointer"
                aria-label="Close document preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {docPreview.url.toLowerCase().includes('pdf') ? (
              <iframe
                src={docPreview.url}
                title={docPreview.title}
                className="w-full h-[70vh] rounded-xl border border-slate-200 dark:border-slate-800"
              />
            ) : (
              <img
                src={docPreview.url}
                alt={docPreview.title}
                className="w-full max-h-[75vh] object-contain rounded-xl"
              />
            )}
          </div>
        </div>
      )}
    </section>
  );
};
