import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Users, ArrowRight, CheckCircle2, Code2 } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { PageHeader } from '../components/PageHeader';
import { Experience } from '../components/Experience';
import { Activities } from '../components/Activities';
import { SectionHeader, Reveal } from '../components/SectionHeader';
import {
  getContainerClass,
  getSectionPaddingClass,
  getRadiusClass,
  getCardStyleClass,
} from '../lib/appearance';

export const ExperiencePage: React.FC = () => {
  const { projects, cmsConfig } = usePortfolio();
  const containerClass = getContainerClass(cmsConfig.appearance.containerWidth);
  const paddingClass = getSectionPaddingClass(cmsConfig.appearance.sectionSpacing);
  const radiusClass = getRadiusClass(cmsConfig.appearance.borderRadius);
  const cardStyleClass = getCardStyleClass(cmsConfig.appearance.cardStyle);

  const practicalBuilds = projects.filter(
    (p) => Boolean(p.personalContribution) || Boolean(p.role)
  );

  return (
    <>
      <PageHeader
        eyebrow="Internships & Training"
        title="Experience"
        description="Industry internship mentorship, practical software development leadership, and hands-on technical training."
        currentLabel="Experience"
        icon={<Briefcase className="w-3.5 h-3.5" />}
      />

      <Experience />

      {/* Practical Development Experience (from published project roles) */}
      {practicalBuilds.length > 0 && (
        <section className={`${paddingClass} border-b border-slate-200 dark:border-slate-800/70`}>
          <div className={containerClass}>
            <Reveal>
              <SectionHeader
                icon={<Code2 className="w-5 h-5" />}
                eyebrow="Applied Engineering"
                title="Practical Development Experience"
                subtitle="Hands-on system design, team leadership, and full-stack delivery"
              />
            </Reveal>

            <div className="space-y-6">
              {practicalBuilds.map((proj, idx) => (
                <Reveal key={proj.id} delay={idx * 0.05}>
                  <div
                    className={`${radiusClass} ${cardStyleClass} portfolio-card-hover p-6 sm:p-8 space-y-4`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800/80 pb-4">
                      <div>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-600/10 dark:bg-cyan-500/10 border border-blue-500/20 dark:border-cyan-400/25 text-[11px] font-mono font-semibold text-blue-700 dark:text-cyan-300 mb-2">
                          <Users className="w-3 h-3" />
                          <span>{proj.role || 'Developer'}</span>
                        </span>
                        <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                          {proj.title}
                        </h3>
                      </div>

                      <Link
                        to="/projects"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/45 text-xs font-mono font-semibold text-blue-600 dark:text-cyan-400 transition-colors"
                      >
                        <span>Inspect Project</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>

                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                      {proj.personalContribution || proj.fullDescription}
                    </p>

                    {proj.keyFeatures.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 pt-1">
                        {proj.keyFeatures.slice(0, 4).map((feat) => (
                          <div
                            key={feat}
                            className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/75 border border-slate-200 dark:border-slate-800 flex items-center gap-2 text-xs text-slate-700 dark:text-slate-200"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {proj.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-md bg-blue-50 dark:bg-cyan-500/10 border border-blue-200 dark:border-cyan-500/20 text-[11px] font-mono text-blue-700 dark:text-cyan-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Workshops & Technical Learning */}
      <Activities />
    </>
  );
};
