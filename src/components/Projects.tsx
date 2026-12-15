import React, { useState, useEffect } from 'react';
import {
  FolderGit2,
  ExternalLink,
  Github,
  CheckCircle2,
  Users,
  Layers,
  Code2,
  X,
  Info,
  ZoomIn,
  Globe,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { Project } from '../types';
import {
  getContainerClass,
  getSectionPaddingClass,
  getRadiusClass,
  getCardStyleClass,
} from '../lib/appearance';
import { SectionHeader, Reveal } from './SectionHeader';

interface GalleryModalState {
  title: string;
  images: string[];
  index: number;
}

const ProjectBrowserFrame: React.FC<{
  project: Project;
  thumbnailSrc?: string;
  onZoom?: (url: string) => void;
  compact?: boolean;
}> = ({ project, thumbnailSrc, onZoom, compact = false }) => {
  const domainLabel = (() => {
    if (project.liveDemoUrl?.startsWith('http')) {
      try {
        return new URL(project.liveDemoUrl).hostname;
      } catch {
        return 'live-preview';
      }
    }
    return project.id || 'project-preview';
  })();

  return (
    <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#070b18] shadow-sm">
      {/* Window Chrome */}
      <div className="px-3.5 py-2 bg-slate-200/80 dark:bg-slate-900/95 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <div className="flex-1 max-w-xs mx-auto px-2.5 py-0.5 rounded-md bg-white/80 dark:bg-slate-950/90 border border-slate-300/70 dark:border-slate-800 text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate flex items-center justify-center gap-1">
          <Globe className="w-2.5 h-2.5 text-blue-600 dark:text-cyan-400 shrink-0" />
          <span className="truncate">{domainLabel}</span>
        </div>
        <span className="text-[10px] font-mono text-blue-600 dark:text-cyan-400 shrink-0">
          {project.projectStatus || 'Live'}
        </span>
      </div>

      {/* Content */}
      {thumbnailSrc ? (
        <button
          type="button"
          onClick={() => onZoom?.(thumbnailSrc)}
          className={`group/thumb relative w-full ${
            compact ? 'h-44' : 'h-64 sm:h-80'
          } block overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400`}
          aria-label={`Zoom ${project.title} screenshot`}
        >
          <img
            src={thumbnailSrc}
            alt={`${project.title} screenshot`}
            loading="lazy"
            decoding="async"
            sizes={compact ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 1024px) 100vw, 1024px'}
            className="w-full h-full object-cover group-hover/thumb:scale-[1.03] transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-slate-950/50 opacity-0 group-hover/thumb:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white text-xs font-mono">
            <ZoomIn className="w-4 h-4 text-cyan-300" />
            <span>Inspect Screenshot</span>
          </div>
        </button>
      ) : (
        <div
          className={`relative ${
            compact ? 'p-5 min-h-[11rem]' : 'p-6 sm:p-8 min-h-[14rem]'
          } bg-gradient-to-br from-slate-900 via-[#0a1329] to-[#060913] text-white flex flex-col justify-between overflow-hidden`}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-navy-grid opacity-50 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-cyan-500/15 blur-3xl pointer-events-none"
          />
          <div className="relative flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-[11px] font-mono text-cyan-300">
              <Sparkles className="w-3 h-3" />
              <span>{project.role || project.category || 'Platform Architecture'}</span>
            </span>
            <span className="text-[11px] font-mono text-slate-400">
              {project.technologies.slice(0, 4).join(' · ')}
            </span>
          </div>

          <div className="relative my-4 space-y-2">
            <p className="text-lg sm:text-xl font-extrabold tracking-tight text-white">
              {project.title}
            </p>
            <p className="text-xs text-slate-300 max-w-2xl line-clamp-2">
              {project.shortDescription}
            </p>
          </div>

          {project.keyFeatures?.length > 0 && (
            <div className="relative flex flex-wrap gap-1.5">
              {project.keyFeatures.slice(0, compact ? 3 : 5).map((feat) => (
                <span
                  key={feat}
                  className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] font-mono text-cyan-200"
                >
                  {feat}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export const Projects: React.FC = () => {
  const { projects, cmsConfig, resolveUrl } = usePortfolio();
  const [liveDemoNoticeTitle, setLiveDemoNoticeTitle] = useState<string | null>(null);
  const [galleryModal, setGalleryModal] = useState<GalleryModalState | null>(null);

  const secCfg = cmsConfig.layout.sections.find((s) => s.id === 'projects');
  const containerClass = getContainerClass(cmsConfig.appearance.containerWidth);
  const paddingClass = getSectionPaddingClass(cmsConfig.appearance.sectionSpacing, secCfg?.spacing);
  const radiusClass = getRadiusClass(cmsConfig.appearance.borderRadius);
  const cardStyleClass = getCardStyleClass(cmsConfig.appearance.cardStyle);

  useEffect(() => {
    if (!liveDemoNoticeTitle && !galleryModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLiveDemoNoticeTitle(null);
        setGalleryModal(null);
      } else if (galleryModal && galleryModal.images.length > 1) {
        if (e.key === 'ArrowRight') {
          setGalleryModal((prev) =>
            prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null
          );
        } else if (e.key === 'ArrowLeft') {
          setGalleryModal((prev) =>
            prev
              ? { ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length }
              : null
          );
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [liveDemoNoticeTitle, galleryModal]);

  const featuredProject = projects.find((p) => p.isFeatured) || projects[0];
  const otherProjects = projects.filter((p) => featuredProject && p.id !== featuredProject.id);

  const openGallery = (project: Project, startUrl?: string) => {
    const all = [
      ...(project.thumbnailUrl ? [resolveUrl(project.thumbnailUrl)] : []),
      ...(project.galleryImages || []).map((g) => resolveUrl(g)),
    ].filter(Boolean);
    if (all.length === 0) return;
    const idx = startUrl ? Math.max(0, all.indexOf(startUrl)) : 0;
    setGalleryModal({ title: project.title, images: all, index: idx });
  };

  return (
    <section
      id="projects"
      className={`${paddingClass} border-b border-slate-200 dark:border-slate-800/70`}
    >
      <div className={containerClass}>
        <Reveal>
          <SectionHeader
            icon={<FolderGit2 className="w-5 h-5" />}
            eyebrow="Engineering Builds"
            title={secCfg?.title || 'Projects'}
            subtitle={secCfg?.subtitle || 'Featured Platform & Software Engineering Work'}
          />
        </Reveal>

        {projects.length === 0 ? (
          <div className={`${radiusClass} ${cardStyleClass} p-10 text-center`}>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              No published projects available right now.
            </p>
          </div>
        ) : (
          <>
            {/* Featured Project */}
            {featuredProject && (
              <Reveal delay={0.05}>
                <div
                  className={`mb-10 bg-white dark:bg-slate-900/90 border border-blue-500/35 dark:border-cyan-500/30 ${radiusClass} p-6 sm:p-8 shadow-lg dark:shadow-black/40 space-y-6 relative overflow-hidden`}
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-500"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                    <div className="flex flex-wrap items-center gap-2 text-blue-600 dark:text-cyan-400 font-semibold">
                      <span className="px-2.5 py-0.5 rounded-full bg-blue-600/10 dark:bg-cyan-500/15 border border-blue-500/25 dark:border-cyan-400/30">
                        Featured Project
                      </span>
                      {featuredProject.category && (
                        <span className="text-slate-600 dark:text-slate-300">
                          · {featuredProject.category}
                        </span>
                      )}
                      {featuredProject.projectStatus && (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300">
                          {featuredProject.projectStatus}
                        </span>
                      )}
                    </div>
                    {featuredProject.role && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                        <Users className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
                        <span>
                          Role:{' '}
                          <strong className="text-slate-900 dark:text-white">
                            {featuredProject.role}
                          </strong>
                        </span>
                      </span>
                    )}
                  </div>

                  {/* Screenshot / Visual Preview Frame */}
                  <ProjectBrowserFrame
                    project={featuredProject}
                    thumbnailSrc={resolveUrl(featuredProject.thumbnailUrl)}
                    onZoom={(url) => openGallery(featuredProject, url)}
                  />

                  <div className="space-y-3">
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                      {featuredProject.title}
                    </h3>
                    {featuredProject.shortDescription &&
                    featuredProject.fullDescription &&
                    featuredProject.shortDescription !== featuredProject.fullDescription ? (
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-1">
                        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/75 border border-slate-200 dark:border-slate-800">
                          <h4 className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold mb-1.5">
                            Overview &amp; Problem Focus
                          </h4>
                          <p className="text-slate-700 dark:text-slate-200 text-sm leading-relaxed">
                            {featuredProject.shortDescription}
                          </p>
                        </div>
                        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/75 border border-slate-200 dark:border-slate-800">
                          <h4 className="text-[11px] font-mono uppercase tracking-wider text-blue-600 dark:text-cyan-400 font-bold mb-1.5">
                            Solution Implemented
                          </h4>
                          <p className="text-slate-700 dark:text-slate-200 text-sm leading-relaxed">
                            {featuredProject.fullDescription}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                        {featuredProject.fullDescription || featuredProject.shortDescription}
                      </p>
                    )}
                  </div>

                  {featuredProject.galleryImages && featuredProject.galleryImages.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {featuredProject.galleryImages.map((imgUrl, idx) => {
                        const resolved = resolveUrl(imgUrl);
                        if (!resolved) return null;
                        return (
                          <button
                            key={`${imgUrl}-${idx}`}
                            type="button"
                            onClick={() => openGallery(featuredProject, resolved)}
                            className="group/gal relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 h-24 bg-slate-100 dark:bg-slate-950 cursor-pointer hover:border-cyan-500/60 transition-colors"
                          >
                            <img
                              src={resolved}
                              alt={`${featuredProject.title} screenshot ${idx + 1}`}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover group-hover/gal:scale-105 transition-transform duration-300"
                              referrerPolicy="no-referrer"
                            />
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {featuredProject.keyFeatures?.length > 0 && (
                    <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                      <h4 className="text-xs font-mono uppercase text-blue-600 dark:text-cyan-400 font-bold tracking-wider mb-3 flex items-center gap-1.5">
                        <Layers className="w-4 h-4" /> Key Features
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                        {featuredProject.keyFeatures.map((feature, idx) => (
                          <div
                            key={idx}
                            className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/75 border border-slate-200 dark:border-slate-800/80 flex items-center gap-2 text-xs text-slate-700 dark:text-slate-200 font-medium"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {featuredProject.technologies?.length > 0 && (
                    <div>
                      <h4 className="text-xs font-mono uppercase text-slate-500 dark:text-slate-400 font-bold tracking-wider mb-2.5">
                        Technologies Used
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {featuredProject.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 rounded-lg bg-blue-50 dark:bg-cyan-500/10 border border-blue-200 dark:border-cyan-500/25 text-xs font-mono font-medium text-blue-700 dark:text-cyan-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {featuredProject.personalContribution && (
                    <div className="p-4 rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-cyan-500/25 border-l-4 border-l-blue-600 dark:border-l-cyan-400 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      <strong className="block text-blue-600 dark:text-cyan-400 font-semibold mb-1 uppercase font-mono tracking-wider">
                        Personal Contribution
                      </strong>
                      {featuredProject.personalContribution}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-slate-200 dark:border-slate-800/80">
                    {featuredProject.liveDemoUrl &&
                    featuredProject.liveDemoUrl.startsWith('http') ? (
                      <a
                        href={featuredProject.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:opacity-95 text-white font-semibold text-xs sm:text-sm shadow-md shadow-blue-600/20 transition-all hover:-translate-y-0.5 whitespace-nowrap"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Launch Live Demo</span>
                      </a>
                    ) : featuredProject.liveDemoUrl ? (
                      <button
                        type="button"
                        onClick={() => setLiveDemoNoticeTitle(featuredProject.title)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:opacity-95 text-white font-semibold text-xs sm:text-sm transition-all cursor-pointer"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Live Demo</span>
                      </button>
                    ) : null}

                    {featuredProject.githubUrl && (
                      <a
                        href={featuredProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/90 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-semibold text-xs sm:text-sm border border-slate-300 dark:border-slate-700 hover:border-cyan-500/40 transition-all hover:-translate-y-0.5 whitespace-nowrap"
                      >
                        <Github className="w-4 h-4" />
                        <span>GitHub Repository</span>
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            )}

            {/* Additional Published Projects */}
            {otherProjects.length > 0 && (
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-200 mb-5 flex items-center gap-2">
                  <Code2 className="w-5 h-5 text-blue-600 dark:text-cyan-400" />
                  <span>More Projects</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {otherProjects.map((proj, idx) => (
                    <Reveal key={proj.id} delay={Math.min(idx * 0.05, 0.2)}>
                      <div
                        className={`h-full ${radiusClass} ${cardStyleClass} portfolio-card-hover p-6 flex flex-col justify-between space-y-4`}
                      >
                        <div className="space-y-4">
                          <ProjectBrowserFrame
                            project={proj}
                            thumbnailSrc={resolveUrl(proj.thumbnailUrl)}
                            onZoom={(url) => openGallery(proj, url)}
                            compact
                          />

                          <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                            <span className="text-blue-600 dark:text-cyan-400 font-semibold">
                              {proj.category || proj.role || 'Developer'}
                            </span>
                            {proj.projectStatus && (
                              <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px]">
                                {proj.projectStatus}
                              </span>
                            )}
                          </div>

                          <h4 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                            {proj.title}
                          </h4>

                          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {proj.fullDescription || proj.shortDescription}
                          </p>

                          {proj.keyFeatures && proj.keyFeatures.length > 0 && (
                            <div className="flex flex-wrap gap-1.5">
                              {proj.keyFeatures.slice(0, 4).map((feat) => (
                                <span
                                  key={feat}
                                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-[11px] text-emerald-700 dark:text-emerald-300"
                                >
                                  <CheckCircle2 className="w-3 h-3 shrink-0" />
                                  <span>{feat}</span>
                                </span>
                              ))}
                            </div>
                          )}

                          {proj.galleryImages && proj.galleryImages.length > 0 && (
                            <div className="flex gap-2 overflow-x-auto pt-1">
                              {proj.galleryImages.map((imgUrl, gIdx) => {
                                const resolved = resolveUrl(imgUrl);
                                if (!resolved) return null;
                                return (
                                  <button
                                    key={`${imgUrl}-${gIdx}`}
                                    type="button"
                                    onClick={() => openGallery(proj, resolved)}
                                    className="w-16 h-12 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 shrink-0 cursor-pointer hover:border-cyan-500/60"
                                  >
                                    <img
                                      src={resolved}
                                      alt={`${proj.title} preview ${gIdx + 1}`}
                                      loading="lazy"
                                      decoding="async"
                                      className="w-full h-full object-cover"
                                    />
                                  </button>
                                );
                              })}
                            </div>
                          )}

                          {proj.technologies?.length > 0 && (
                            <div className="flex flex-wrap gap-1.5">
                              {proj.technologies.map((tech) => (
                                <span
                                  key={tech}
                                  className="px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[11px] font-mono text-slate-600 dark:text-slate-300"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-4 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs font-mono">
                          {proj.liveDemoUrl && proj.liveDemoUrl.startsWith('http') && (
                            <a
                              href={proj.liveDemoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 dark:text-cyan-400 hover:underline font-semibold inline-flex items-center gap-1"
                            >
                              <ExternalLink className="w-3.5 h-3.5" /> Live Demo
                            </a>
                          )}
                          {proj.githubUrl && (
                            <a
                              href={proj.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white inline-flex items-center gap-1 ml-auto"
                            >
                              <Github className="w-3.5 h-3.5" /> GitHub
                            </a>
                          )}
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {liveDemoNoticeTitle && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Live demo notice"
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLiveDemoNoticeTitle(null)}
          >
            <div
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-blue-600 dark:text-cyan-400">
                  <Info className="w-5 h-5" />
                  <h3 className="font-bold text-slate-900 dark:text-slate-100">Live Demo</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLiveDemoNoticeTitle(null)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
                  aria-label="Close live demo notice"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                A live deployment URL has not been added for <strong>{liveDemoNoticeTitle}</strong> yet.
              </p>
            </div>
          </div>
        )}

        {galleryModal && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${galleryModal.title} screenshot gallery`}
            className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setGalleryModal(null)}
          >
            <div
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-4xl w-full p-4 space-y-3 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-bold font-mono truncate">
                  {galleryModal.title} — Screenshot {galleryModal.index + 1} of{' '}
                  {galleryModal.images.length}
                </h3>
                <button
                  type="button"
                  onClick={() => setGalleryModal(null)}
                  className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 cursor-pointer"
                  aria-label="Close screenshot preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative flex items-center justify-center bg-slate-950 rounded-xl overflow-hidden">
                <img
                  src={galleryModal.images[galleryModal.index]}
                  alt={`${galleryModal.title} screenshot ${galleryModal.index + 1}`}
                  className="w-full max-h-[75vh] object-contain"
                />
                {galleryModal.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setGalleryModal((prev) =>
                          prev
                            ? {
                                ...prev,
                                index:
                                  (prev.index - 1 + prev.images.length) % prev.images.length,
                              }
                            : null
                        )
                      }
                      className="absolute left-3 p-2 rounded-full bg-slate-900/80 text-white hover:bg-blue-600 transition-colors cursor-pointer"
                      aria-label="Previous screenshot"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setGalleryModal((prev) =>
                          prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null
                        )
                      }
                      className="absolute right-3 p-2 rounded-full bg-slate-900/80 text-white hover:bg-blue-600 transition-colors cursor-pointer"
                      aria-label="Next screenshot"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
