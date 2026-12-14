import React from 'react';
import { Code2, Shield, Cpu } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { PageHeader } from '../components/PageHeader';
import { Skills } from '../components/Skills';
import { Reveal } from '../components/SectionHeader';
import {
  getContainerClass,
  getSectionPaddingClass,
  getRadiusClass,
  getCardStyleClass,
} from '../lib/appearance';

export const SkillsPage: React.FC = () => {
  const { profile, cmsConfig } = usePortfolio();
  const containerClass = getContainerClass(cmsConfig.appearance.containerWidth);
  const paddingClass = getSectionPaddingClass(cmsConfig.appearance.sectionSpacing);
  const radiusClass = getRadiusClass(cmsConfig.appearance.borderRadius);
  const cardStyleClass = getCardStyleClass(cmsConfig.appearance.cardStyle);

  const interests = profile.interests || [];
  const coursework = profile.relevantCoursework || [];

  return (
    <>
      <PageHeader
        eyebrow="Technical Arsenal"
        title="Skills & Technologies"
        description="Programming languages, web development, backend & databases, developer tools, AI APIs, and cybersecurity domains."
        currentLabel="Skills"
        icon={<Code2 className="w-3.5 h-3.5" />}
      />

      <Skills />

      {/* Cybersecurity, AI & CS Domain Focus */}
      <section className={paddingClass}>
        <div className={containerClass}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Reveal>
              <div className={`h-full ${radiusClass} ${cardStyleClass} portfolio-card-hover p-6 sm:p-7 space-y-4`}>
                <div className="flex items-center gap-2.5">
                  <div className="p-2.5 rounded-xl bg-blue-600/10 dark:bg-cyan-500/10 border border-blue-500/20 dark:border-cyan-400/25 text-blue-600 dark:text-cyan-400">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                      Cybersecurity &amp; Emerging Tech Focus
                    </h2>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      Core specialization tracks &amp; active learning areas
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {interests.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-cyan-500/10 border border-blue-200 dark:border-cyan-500/25 text-xs font-mono font-medium text-blue-700 dark:text-cyan-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className={`h-full ${radiusClass} ${cardStyleClass} portfolio-card-hover p-6 sm:p-7 space-y-4`}>
                <div className="flex items-center gap-2.5">
                  <div className="p-2.5 rounded-xl bg-blue-600/10 dark:bg-cyan-500/10 border border-blue-500/20 dark:border-cyan-400/25 text-blue-600 dark:text-cyan-400">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                      Academic CS Foundations
                    </h2>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      B.Tech Computer Engineering curriculum subjects
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {coursework.map((subject) => (
                    <span
                      key={subject}
                      className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-950/85 border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200"
                    >
                      {subject}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
};
