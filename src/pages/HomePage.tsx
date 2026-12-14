import React from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import {
  ArrowRight,
  Code2,
  FolderGit2,
  ExternalLink,
  Github,
  Shield,
  Briefcase,
  Award,
  User,
  CheckCircle2,
  Sparkles,
  Globe,
  Users,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { Hero } from '../components/Hero';
import { PublicLayoutContext } from '../components/PublicLayout';
import { SectionHeader, Reveal } from '../components/SectionHeader';
import {
  getContainerClass,
  getSectionPaddingClass,
  getRadiusClass,
  getCardStyleClass,
} from '../lib/appearance';

export const HomePage: React.FC = () => {
  const { openResume } = useOutletContext<PublicLayoutContext>();
  const { projects, skillCategories, certifications, experiences, profile, cmsConfig, resolveUrl } =
    usePortfolio();

  const containerClass = getContainerClass(cmsConfig.appearance.containerWidth);
  const paddingClass = getSectionPaddingClass(cmsConfig.appearance.sectionSpacing);
  const radiusClass = getRadiusClass(cmsConfig.appearance.borderRadius);
  const cardStyleClass = getCardStyleClass(cmsConfig.appearance.cardStyle);

  const featuredProjects = projects.filter((p) => p.isFeatured);
  const showcaseProjects =
    featuredProjects.length > 0 ? featuredProjects : projects.slice(0, 1);

  const topCategories = skillCategories.slice(0, 4);
  const interests = profile.interests || [];

  const exploreCards = [
    {
      to: '/about',
      icon: <User className="w-5 h-5 text-blue-600 dark:text-cyan-400" />,
      title: 'About & Education',
      metric: `${(profile.educationSummary?.cgpa ?? 9.39).toFixed(2)} CGPA`,
      description:
        'Academic journey at DYPCOEI Pune, core CS coursework, spoken languages, and career direction.',
    },
    {
      to: '/experience',
      icon: <Briefcase className="w-5 h-5 text-blue-600 dark:text-cyan-400" />,
      title: 'Experience & Training',
      metric: `${experiences.length} Records`,
      description:
        'C++ programming internship at Thiranex, project leadership on CareerNest, and industrial training.',
    },
    {
      to: '/achievements',
      icon: <Award className="w-5 h-5 text-blue-600 dark:text-cyan-400" />,
      title: 'Achievements & Certs',
      metric: `${certifications.length} Verified`,
      description:
        'Credentials from IBM, NPTEL (IIT Madras), NASA ARSET, and Imarticus Learning plus workshops.',
    },
  ];

  return (
    <>
      <Hero onOpenResume={openResume} />

      {/* Featured Projects Preview */}
      {showcaseProjects.length > 0 && (
        <section className={`${paddingClass} border-b border-slate-200 dark:border-slate-800/70`}>
          <div className={containerClass}>
            <Reveal>
              <SectionHeader
                icon={<FolderGit2 className="w-5 h-5" />}
                eyebrow="Featured Work"
                title="Featured Projects"
                subtitle="Production-oriented engineering platforms and software builds"
                rightSlot={
                  <Link
                    to="/projects"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/50 text-xs font-mono font-semibold text-blue-600 dark:text-cyan-400 transition-all hover:-translate-y-0.5"
                  >
                    <span>Explore All Projects ({projects.length})</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                }
              />
            </Reveal>

            <div className="space-y-6">
              {showcaseProjects.map((proj, idx) => {
                const thumbSrc = resolveUrl(proj.thumbnailUrl);
                let hostLabel = proj.id;
                if (proj.liveDemoUrl?.startsWith('http')) {
                  try {
                    hostLabel = new URL(proj.liveDemoUrl).hostname;
                  } catch {
                    hostLabel = proj.id;
                  }
                }

                return (
                  <Reveal key={proj.id} delay={idx * 0.06}>
                    <div
                      className={`${radiusClass} ${cardStyleClass} portfolio-card-hover p-6 sm:p-8 relative overflow-hidden`}
                    >
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-500"
                      />

                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                        {/* Visual Frame */}
                        <div className="lg:col-span-5">
                          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#070b18]">
                            <div className="px-3 py-2 bg-slate-200/80 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
                              <div className="flex items-center gap-1.5" aria-hidden="true">
                                <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                              </div>
                              <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate flex items-center gap-1">
                                <Globe className="w-2.5 h-2.5 text-cyan-400" />
                                {hostLabel}
                              </span>
                            </div>

                            {thumbSrc ? (
                              <img
                                src={thumbSrc}
                                alt={proj.title}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-56 object-cover"
                                referrerPolicy="no-referrer"
                              />
                            ) : (
                              <div className="p-6 min-h-[14rem] bg-gradient-to-br from-slate-900 via-[#0a1329] to-[#060913] text-white flex flex-col justify-between">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-[11px] font-mono text-cyan-300">
                                    <Sparkles className="w-3 h-3" />
                                    <span>{proj.role || 'Featured Build'}</span>
                                  </span>
                                  {proj.projectStatus && (
                                    <span className="text-[11px] font-mono text-emerald-300">
                                      {proj.projectStatus}
                                    </span>
                                  )}
                                </div>
                                <div className="my-3">
                                  <p className="text-lg font-extrabold tracking-tight">
                                    {proj.title}
                                  </p>
                                  <p className="text-xs text-slate-300 mt-1 line-clamp-2">
                                    {proj.shortDescription}
                                  </p>
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                  {proj.keyFeatures.slice(0, 4).map((f) => (
                                    <span
                                      key={f}
                                      className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-cyan-200"
                                    >
                                      {f}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Project Details */}
                        <div className="lg:col-span-7 space-y-4">
                          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                            <span className="px-2.5 py-0.5 rounded-full bg-blue-600/10 dark:bg-cyan-500/15 border border-blue-500/25 dark:border-cyan-400/30 text-blue-700 dark:text-cyan-300 font-semibold">
                              Featured Project
                            </span>
                            {proj.role && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                                <Users className="w-3 h-3 text-cyan-400" />
                                {proj.role}
                              </span>
                            )}
                          </div>

                          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                            {proj.title}
                          </h3>

                          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                            {proj.fullDescription || proj.shortDescription}
                          </p>

                          <div className="flex flex-wrap gap-1.5">
                            {proj.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-cyan-500/10 border border-blue-200 dark:border-cyan-500/25 text-xs font-mono text-blue-700 dark:text-cyan-300"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          <div className="flex flex-wrap items-center gap-3 pt-2">
                            {proj.liveDemoUrl && proj.liveDemoUrl.startsWith('http') && (
                              <a
                                href={proj.liveDemoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-xs sm:text-sm font-semibold hover:opacity-95 transition-opacity"
                              >
                                <ExternalLink className="w-4 h-4" />
                                <span>Live Demo</span>
                              </a>
                            )}

                            {proj.githubUrl && (
                              <a
                                href={proj.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 text-xs sm:text-sm font-semibold hover:border-cyan-500/40 transition-colors"
                              >
                                <Github className="w-4 h-4" />
                                <span>GitHub</span>
                              </a>
                            )}

                            <Link
                              to="/projects"
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-blue-600 dark:text-cyan-400 hover:underline ml-auto"
                            >
                              <span>Full Details</span>
                              <ArrowRight className="w-4 h-4" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Technical Expertise Introduction */}
      <section className={`${paddingClass} border-b border-slate-200 dark:border-slate-800/70`}>
        <div className={containerClass}>
          <Reveal>
            <SectionHeader
              icon={<Code2 className="w-5 h-5" />}
              eyebrow="Core Capabilities"
              title="Technical Expertise"
              subtitle="Full-stack software foundations paired with cybersecurity and AI integration"
              rightSlot={
                <Link
                  to="/skills"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/50 text-xs font-mono font-semibold text-blue-600 dark:text-cyan-400 transition-all hover:-translate-y-0.5"
                >
                  <span>View All {skillCategories.length} Categories</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              }
            />
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
            <Reveal delay={0.04} className="lg:col-span-5">
              <div className={`h-full ${radiusClass} ${cardStyleClass} portfolio-card-hover p-6 sm:p-7 flex flex-col justify-between space-y-5`}>
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-blue-600 dark:text-cyan-400">
                    <Shield className="w-4 h-4" />
                    <span>Engineering &amp; Security Mindset</span>
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    Building reliable software with security-first foundations
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {profile.intro}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {interests.slice(0, 6).map((domain) => (
                    <span
                      key={domain}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-950/90 border border-slate-200 dark:border-slate-800 text-[11px] font-mono text-slate-700 dark:text-slate-300"
                    >
                      {domain}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {topCategories.map((cat, idx) => (
                <Reveal key={cat.id} delay={Math.min((idx + 1) * 0.05, 0.2)}>
                  <div className={`h-full ${radiusClass} ${cardStyleClass} portfolio-card-hover p-5 flex flex-col justify-between space-y-4`}>
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                          {cat.title}
                        </h4>
                        <span className="px-2 py-0.5 rounded-md bg-blue-600/10 dark:bg-cyan-500/10 text-[11px] font-mono text-blue-600 dark:text-cyan-300">
                          {cat.skills.length}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {cat.skills.map((sk) => (
                          <span
                            key={sk}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-slate-950/85 border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-700 dark:text-slate-200"
                          >
                            <CheckCircle2 className="w-3 h-3 text-blue-600 dark:text-cyan-400 shrink-0" />
                            <span>{sk}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Quick Explore Cards to Multi-Page Sections */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {exploreCards.map((card, idx) => (
              <Reveal key={card.to} delay={Math.min(idx * 0.05, 0.2)}>
                <Link
                  to={card.to}
                  className={`block h-full ${radiusClass} ${cardStyleClass} portfolio-card-hover p-6 group`}
                >
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="p-2.5 rounded-xl bg-blue-600/10 dark:bg-cyan-500/10 border border-blue-500/20 dark:border-cyan-400/25">
                      {card.icon}
                    </div>
                    <span className="text-xs font-mono font-bold text-blue-600 dark:text-cyan-400">
                      {card.metric}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors flex items-center justify-between">
                    <span>{card.title}</span>
                    <ArrowRight className="w-4 h-4 opacity-70 group-hover:translate-x-1 transition-transform" />
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    {card.description}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
