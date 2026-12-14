import React from 'react';
import {
  User,
  BookOpen,
  Target,
  Languages,
  Compass,
  Award,
  FolderGit2,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import {
  getContainerClass,
  getSectionPaddingClass,
  getRadiusClass,
  getCardStyleClass,
} from '../lib/appearance';
import { SectionHeader, Reveal } from './SectionHeader';

export const About: React.FC = () => {
  const { profile, cmsConfig, certifications, projects, resolveUrl } = usePortfolio();
  const about = cmsConfig.about;
  const secCfg = cmsConfig.layout.sections.find((s) => s.id === 'about');

  if (about.visible === false) return null;

  const containerClass = getContainerClass(cmsConfig.appearance.containerWidth);
  const paddingClass = getSectionPaddingClass(cmsConfig.appearance.sectionSpacing, secCfg?.spacing);
  const radiusClass = getRadiusClass(cmsConfig.appearance.borderRadius);
  const cardStyleClass = getCardStyleClass(cmsConfig.appearance.cardStyle);

  const rawBiography = about.biography || profile.aboutText || '';
  const paragraphs = rawBiography
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const interests = profile.interests?.length
    ? profile.interests
    : [
        'Cybersecurity',
        'Ethical Hacking',
        'Network Security',
        'Digital Forensics',
        'Artificial Intelligence',
        'Software Development',
        'Full-Stack Web Development',
        'Emerging Technologies',
      ];

  const spokenLanguages = profile.spokenLanguages?.length
    ? profile.spokenLanguages
    : ['English', 'Hindi', 'Marathi', 'Japanese'];

  const heading = secCfg?.title || about.heading || 'About Me';
  const subtitle =
    secCfg?.subtitle || about.subtitle || 'Background, Technical Focus & Career Goals';

  const cgpa = (profile.educationSummary?.cgpa ?? 9.39).toFixed(2);
  const sem2 = (profile.educationSummary?.sem2SGPA ?? 9.59).toFixed(2);

  const quickHighlights = [
    {
      icon: <GraduationCap className="w-4 h-4 text-blue-600 dark:text-cyan-400" />,
      value: cgpa,
      label: 'First Year CGPA',
      sub: `Sem 2 SGPA: ${sem2}`,
    },
    {
      icon: <Award className="w-4 h-4 text-blue-600 dark:text-cyan-400" />,
      value: `${certifications.length}`,
      label: 'Verified Certifications',
      sub: 'IBM · NPTEL · NASA · Imarticus',
    },
    {
      icon: <FolderGit2 className="w-4 h-4 text-blue-600 dark:text-cyan-400" />,
      value: `${projects.length}`,
      label: 'Published Projects',
      sub: projects[0]?.title.split('—')[0]?.trim() || 'Engineering Builds',
    },
    {
      icon: <Languages className="w-4 h-4 text-blue-600 dark:text-cyan-400" />,
      value: `${spokenLanguages.length}`,
      label: 'Spoken Languages',
      sub: spokenLanguages.join(' · '),
    },
  ];

  return (
    <section
      id="about"
      className={`${paddingClass} border-b border-slate-200 dark:border-slate-800/70`}
    >
      <div className={containerClass}>
        <Reveal>
          <SectionHeader
            icon={<User className="w-5 h-5" />}
            eyebrow="Profile & Focus"
            title={heading}
            subtitle={subtitle}
          />
        </Reveal>

        {/* Highlight Stat Strip */}
        <Reveal delay={0.04}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {quickHighlights.map((item) => (
              <div
                key={item.label}
                className={`${radiusClass} ${cardStyleClass} portfolio-card-hover p-4 sm:p-5 flex flex-col justify-between gap-2`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="p-2 rounded-lg bg-blue-600/10 dark:bg-cyan-500/10 border border-blue-500/20 dark:border-cyan-400/25">
                    {item.icon}
                  </span>
                  <span className="text-2xl font-extrabold font-mono tabular-nums text-slate-900 dark:text-white">
                    {item.value}
                  </span>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-100">
                    {item.label}
                  </p>
                  <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate mt-0.5">
                    {item.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Narrative Card */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className={`${radiusClass} ${cardStyleClass} p-6 sm:p-8 space-y-5`}>
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800/80">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2.5">
                  <BookOpen className="w-5 h-5 text-blue-600 dark:text-cyan-400 shrink-0" />
                  <span>{about.bioCardTitle || 'Computer Engineering Undergraduate'}</span>
                </h3>
                <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 dark:bg-cyan-500/10 border border-blue-200 dark:border-cyan-500/25 text-[11px] font-mono text-blue-700 dark:text-cyan-300">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{profile.educationSummary?.year || 'B.Tech'}</span>
                </span>
              </div>

              {about.introParagraph && (
                <p className="text-slate-800 dark:text-slate-100 font-medium text-sm sm:text-base leading-relaxed">
                  {about.introParagraph}
                </p>
              )}

              <div className="space-y-3.5">
                {paragraphs.map((para, index) => (
                  <p
                    key={index}
                    className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed"
                  >
                    {para}
                  </p>
                ))}
              </div>

              {about.careerObjectives && (
                <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                  <h4 className="text-xs font-mono uppercase text-blue-600 dark:text-cyan-400 tracking-wider font-semibold mb-1.5">
                    Career Objectives
                  </h4>
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                    {about.careerObjectives}
                  </p>
                </div>
              )}

              {about.professionalJourney && (
                <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                  <h4 className="text-xs font-mono uppercase text-blue-600 dark:text-cyan-400 tracking-wider font-semibold mb-1.5">
                    Professional Journey
                  </h4>
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                    {about.professionalJourney}
                  </p>
                </div>
              )}

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                <h4 className="text-xs font-mono uppercase text-slate-500 dark:text-slate-400 tracking-wider mb-3">
                  Areas of Technical Interest
                </h4>
                <div className="flex flex-wrap gap-2">
                  {interests.map((interest) => (
                    <span
                      key={interest}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/45 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-cyan-400 shrink-0" />
                      <span>{interest}</span>
                    </span>
                  ))}
                </div>
              </div>

              {about.aboutImages && about.aboutImages.length > 0 && (
                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {about.aboutImages.map((imgUrl, i) => {
                    const resolved = resolveUrl(imgUrl);
                    if (!resolved) return null;
                    return (
                      <img
                        key={`${imgUrl}-${i}`}
                        src={resolved}
                        alt={`About gallery ${i + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="h-28 w-full object-cover rounded-xl border border-slate-200 dark:border-slate-800"
                        referrerPolicy="no-referrer"
                      />
                    );
                  })}
                </div>
              )}
            </div>
          </Reveal>

          {/* Right Snapshot Column */}
          <Reveal delay={0.12} className="lg:col-span-5 space-y-6">
            <div className={`${radiusClass} ${cardStyleClass} portfolio-card-hover p-6`}>
              <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-200 uppercase font-mono tracking-wider mb-4 flex items-center gap-2">
                <Target className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
                <span>Academic Snapshot</span>
              </h3>
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between gap-4 border-b border-slate-100 dark:border-slate-800/80 pb-2.5">
                  <dt className="text-slate-500 dark:text-slate-400">Degree</dt>
                  <dd className="font-semibold text-slate-900 dark:text-slate-100 text-right">
                    {profile.educationSummary?.degree}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-slate-100 dark:border-slate-800/80 pb-2.5">
                  <dt className="text-slate-500 dark:text-slate-400">Institution</dt>
                  <dd className="font-semibold text-slate-900 dark:text-slate-100 text-right">
                    DYPCOEI, Varale, Pune
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-slate-100 dark:border-slate-800/80 pb-2.5">
                  <dt className="text-slate-500 dark:text-slate-400">Timeline</dt>
                  <dd className="font-mono text-xs text-slate-700 dark:text-slate-300 text-right">
                    {profile.educationSummary?.year}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500 dark:text-slate-400">First Year CGPA</dt>
                  <dd className="font-mono font-extrabold tabular-nums text-blue-600 dark:text-cyan-400">
                    {cgpa}
                  </dd>
                </div>
              </dl>
            </div>

            <div className={`${radiusClass} ${cardStyleClass} portfolio-card-hover p-6`}>
              <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-200 uppercase font-mono tracking-wider mb-3.5 flex items-center gap-2">
                <Languages className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
                <span>Spoken Languages</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {spokenLanguages.map((lang) => (
                  <span
                    key={lang}
                    className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            <div
              className={`p-5 ${radiusClass} bg-gradient-to-br from-blue-50/90 to-cyan-50/70 dark:from-blue-950/35 dark:to-cyan-950/20 border border-blue-200 dark:border-cyan-500/25 text-xs text-slate-700 dark:text-blue-100 leading-relaxed flex gap-3.5 items-start`}
            >
              <div className="p-2 rounded-lg bg-blue-600/10 dark:bg-cyan-500/15 text-blue-600 dark:text-cyan-400 shrink-0">
                <Compass className="w-4 h-4" />
              </div>
              <div>
                <strong className="block text-slate-900 dark:text-white font-semibold mb-1">
                  {profile.educationSummary?.college ||
                    'Dr. D. Y. Patil College of Engineering and Innovation, Varale, Pune'}
                </strong>
                <span className="text-slate-600 dark:text-slate-300">
                  {profile.location} · Continuous practical engineering &amp; security learning.
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
