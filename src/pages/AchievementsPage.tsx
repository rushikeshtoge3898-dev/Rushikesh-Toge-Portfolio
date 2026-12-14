import React from 'react';
import { Award, GraduationCap, TrendingUp, ShieldCheck } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { PageHeader } from '../components/PageHeader';
import { Certifications } from '../components/Certifications';
import { Activities } from '../components/Activities';
import { SectionHeader, Reveal } from '../components/SectionHeader';
import {
  getContainerClass,
  getSectionPaddingClass,
  getRadiusClass,
  getCardStyleClass,
} from '../lib/appearance';

export const AchievementsPage: React.FC = () => {
  const { profile, education, certifications, cmsConfig } = usePortfolio();
  const containerClass = getContainerClass(cmsConfig.appearance.containerWidth);
  const paddingClass = getSectionPaddingClass(cmsConfig.appearance.sectionSpacing);
  const radiusClass = getRadiusClass(cmsConfig.appearance.borderRadius);
  const cardStyleClass = getCardStyleClass(cmsConfig.appearance.cardStyle);

  const cgpa = (profile.educationSummary?.cgpa ?? 9.39).toFixed(2);
  const sem1 = (profile.educationSummary?.sem1SGPA ?? 9.18).toFixed(2);
  const sem2 = (profile.educationSummary?.sem2SGPA ?? 9.59).toFixed(2);
  const ssc = education.find((e) => e.id === 'ssc');

  const academicMilestones = [
    {
      label: 'First Year CGPA',
      value: cgpa,
      sub: profile.educationSummary?.degree || 'B.Tech Computer Engineering',
    },
    {
      label: 'Semester 2 SGPA',
      value: sem2,
      sub: 'Savitribai Phule Pune University (SPPU)',
    },
    {
      label: 'Semester 1 SGPA',
      value: sem1,
      sub: 'Dr. D. Y. Patil College of Engineering & Innovation',
    },
    {
      label: ssc?.level || 'Secondary School (10th)',
      value: ssc?.scoreValue || '86.60%',
      sub: ssc?.boardOrUniversity || 'Maharashtra State Board',
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Credentials & Honors"
        title="Achievements & Certifications"
        description="Academic performance milestones, verified technical certifications, and hands-on workshops & activities."
        currentLabel="Achievements"
        icon={<Award className="w-3.5 h-3.5" />}
        rightSlot={
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-600 dark:text-slate-300">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>{certifications.length} Verified Certifications</span>
          </span>
        }
      />

      {/* Academic Achievements */}
      <section className={`${paddingClass} border-b border-slate-200 dark:border-slate-800/70`}>
        <div className={containerClass}>
          <Reveal>
            <SectionHeader
              icon={<GraduationCap className="w-5 h-5" />}
              eyebrow="Academic Excellence"
              title="Academic Achievements"
              subtitle="Consistent university merit and verified academic scores"
            />
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {academicMilestones.map((item, idx) => (
              <Reveal key={item.label} delay={idx * 0.04}>
                <div
                  className={`h-full ${radiusClass} ${cardStyleClass} portfolio-card-hover p-5 flex flex-col justify-between space-y-3`}
                >
                  <div className="flex items-center justify-between">
                    <span className="p-2 rounded-lg bg-blue-600/10 dark:bg-cyan-500/10 border border-blue-500/20 dark:border-cyan-400/25 text-blue-600 dark:text-cyan-400">
                      <TrendingUp className="w-4 h-4" />
                    </span>
                    <span className="text-2xl font-extrabold font-mono tabular-nums text-blue-600 dark:text-cyan-400">
                      {item.value}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {item.label}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                      {item.sub}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Certifications />

      <Activities />
    </>
  );
};
