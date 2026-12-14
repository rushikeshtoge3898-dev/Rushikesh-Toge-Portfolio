import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  FileText,
  Mail,
  Github,
  Linkedin,
  Phone,
  ArrowRight,
  Shield,
  GraduationCap,
  Download,
  X,
  Globe,
  ZoomIn,
  Terminal,
  Sparkles,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { usePortfolio } from '../context/PortfolioContext';
import { useTheme } from '../context/ThemeContext';
import {
  ACCENT_PALETTES,
  getContainerClass,
  getRadiusClass,
  getCardStyleClass,
} from '../lib/appearance';
import { normalizePortfolioHref } from '../lib/routes';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const { profile, cmsConfig, resolvedProfilePhotoUrl, resolveUrl } = usePortfolio();
  const { theme } = useTheme();
  const prefersReduced = useReducedMotion();
  const [isPhotoOpen, setIsPhotoOpen] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);

  const hero = cmsConfig.hero;
  const phrases = hero.animatedPhrases || [];
  const animationsEnabled = cmsConfig.appearance.animationsEnabled !== false && !prefersReduced;

  useEffect(() => {
    if (phrases.length <= 1 || !animationsEnabled) return;
    const timer = window.setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [phrases.length, animationsEnabled]);

  useEffect(() => {
    if (!isPhotoOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsPhotoOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isPhotoOpen]);

  if (hero.visible === false) return null;

  const isDark = theme === 'dark';
  const accent = ACCENT_PALETTES[cmsConfig.appearance.accentPrimary] || ACCENT_PALETTES.blue;
  const containerClass = getContainerClass(cmsConfig.appearance.containerWidth);
  const radiusClass = getRadiusClass(cmsConfig.appearance.borderRadius);
  const cardStyleClass = getCardStyleClass(cmsConfig.appearance.cardStyle);

  const displayName = hero.headingName || profile.name;
  const displayHeadline = hero.subtitle || profile.headline;
  const displayTagline = hero.backgroundTagline || profile.subheadline;
  const displayIntro = hero.introText || profile.intro;
  const heroPhoto = resolveUrl(hero.photoOverrideUrl) || resolvedProfilePhotoUrl;
  const resumeHref = resolveUrl(profile.resumeUrl);
  const resumeBtnText =
    cmsConfig.resume.buttonText || hero.resumeButtonLabel || 'Download Resume';

  const cgpaValue = profile.educationSummary?.cgpa ?? 9.39;
  const interests = profile.interests?.length
    ? profile.interests
    : [
        'Cybersecurity',
        'Ethical Hacking',
        'Network Security',
        'Digital Forensics',
        'Artificial Intelligence',
        'Full-Stack Web Development',
      ];

  const primaryBtnStyle: React.CSSProperties =
    cmsConfig.appearance.buttonStyle === 'outline'
      ? {
          borderColor: accent.hex,
          color: isDark ? accent.textDark : accent.textLight,
          borderWidth: '1.5px',
          backgroundColor: 'transparent',
        }
      : cmsConfig.appearance.buttonStyle === 'soft'
      ? {
          backgroundColor: accent.softBg,
          color: isDark ? accent.textDark : accent.textLight,
          borderColor: accent.border,
          borderWidth: '1px',
        }
      : {
          backgroundImage: `linear-gradient(135deg, ${accent.hex}, #0891b2)`,
          color: '#ffffff',
        };

  const initials = (displayName || 'RT')
    .split(/\s+/)
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const primaryHref = normalizePortfolioHref(hero.primaryCtaHref || '/projects');
  const secondaryHref = normalizePortfolioHref(hero.secondaryCtaHref || '/contact');
  const isPrimaryExternal = /^https?:\/\//i.test(primaryHref);
  const isSecondaryExternal = /^https?:\/\//i.test(secondaryHref);

  return (
    <section
      id="home"
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden border-b border-slate-200 dark:border-slate-800/70"
    >
      <div className={containerClass}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Typographic Column */}
          <motion.div
            initial={animationsEnabled ? { opacity: 0, y: 18 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: animationsEnabled ? 0.5 : 0, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-600/10 dark:bg-cyan-500/10 border border-blue-500/25 dark:border-cyan-400/30 text-blue-700 dark:text-cyan-300 font-semibold">
                <Shield className="w-3.5 h-3.5" />
                <span>{hero.kicker || 'Security & Engineering'}</span>
              </span>

              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                <MapPin className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
                <span>{profile.location}</span>
              </span>

              {hero.availabilityText && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>{hero.availabilityText}</span>
                </span>
              )}
            </div>

            <div className="space-y-3.5">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-950 dark:text-white uppercase leading-[1.05]">
                {displayName}
              </h1>

              <p className="text-lg sm:text-xl font-bold bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500 dark:from-cyan-300 dark:via-sky-400 dark:to-blue-400 bg-clip-text text-transparent">
                {displayHeadline}
                {phrases.length > 0 && (
                  <span className="ml-2 text-sm font-mono text-slate-600 dark:text-cyan-300/90">
                    — {phrases[phraseIndex % phrases.length]}
                  </span>
                )}
              </p>

              {displayTagline && (
                <p className="text-xs sm:text-sm font-mono text-slate-500 dark:text-slate-400 flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400 shrink-0" />
                  <span>{displayTagline}</span>
                </p>
              )}

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                {displayIntro}
              </p>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {isPrimaryExternal ? (
                <a
                  href={primaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={primaryBtnStyle}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm shadow-lg shadow-blue-600/20 dark:shadow-cyan-500/15 hover:opacity-95 hover:-translate-y-0.5 transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <span>{hero.primaryCtaLabel || 'Explore Projects'}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              ) : (
                <Link
                  to={primaryHref}
                  style={primaryBtnStyle}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm shadow-lg shadow-blue-600/20 dark:shadow-cyan-500/15 hover:opacity-95 hover:-translate-y-0.5 transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <span>{hero.primaryCtaLabel || 'Explore Projects'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}

              {isSecondaryExternal ? (
                <a
                  href={secondaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-slate-900/90 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-900 dark:text-slate-100 font-semibold text-sm border border-slate-300 dark:border-slate-700 hover:border-cyan-500/50 transition-all hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Mail className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
                  <span>{hero.secondaryCtaLabel || 'Contact Me'}</span>
                </a>
              ) : (
                <Link
                  to={secondaryHref}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-slate-900/90 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-900 dark:text-slate-100 font-semibold text-sm border border-slate-300 dark:border-slate-700 hover:border-cyan-500/50 transition-all hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Mail className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
                  <span>{hero.secondaryCtaLabel || 'Contact Me'}</span>
                </Link>
              )}

              {profile.showResumeDownload !== false &&
                cmsConfig.settings.showResumeDownload !== false &&
                (resumeHref ? (
                  <a
                    href={resumeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    download={profile.resumeFileName || 'Rushikesh_Toge_Resume.pdf'}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-100 dark:bg-slate-900/70 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold text-sm border border-slate-200 dark:border-slate-800 hover:border-blue-500/40 transition-all hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <Download className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
                    <span>{resumeBtnText}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-100 dark:bg-slate-900/70 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold text-sm border border-slate-200 dark:border-slate-800 hover:border-blue-500/40 transition-all hover:-translate-y-0.5 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <FileText className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
                    <span>{resumeBtnText}</span>
                  </button>
                ))}
            </div>

            {/* Social & Direct Contact Strip */}
            <div className="pt-5 border-t border-slate-200 dark:border-slate-800/80 flex flex-wrap items-center gap-2.5 text-xs sm:text-sm">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 font-medium text-slate-700 dark:text-slate-200 hover:border-cyan-500/40 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 font-medium text-slate-700 dark:text-slate-200 hover:border-cyan-500/40 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
              >
                <Linkedin className="w-4 h-4 text-blue-600 dark:text-sky-400" />
                <span>LinkedIn</span>
              </a>

              {(profile.portfolioLinks || []).map((link, idx) => (
                <a
                  key={`${link.label}-${idx}`}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 font-medium text-slate-700 dark:text-slate-200 hover:border-cyan-500/40 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
                >
                  <Globe className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
                  <span>{link.label}</span>
                </a>
              ))}

              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-xs text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
                <span>{profile.email}</span>
              </a>

              {profile.phone && (
                <a
                  href={`tel:${profile.phone}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-xs text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>+91 {profile.phone}</span>
                </a>
              )}
            </div>
          </motion.div>

          {/* Right Profile Showcase Card */}
          <motion.div
            initial={animationsEnabled ? { opacity: 0, y: 20 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: animationsEnabled ? 0.5 : 0,
              delay: animationsEnabled ? 0.08 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5"
          >
            <div
              className={`relative ${radiusClass} ${cardStyleClass} p-6 sm:p-8 shadow-xl dark:shadow-black/50 space-y-6 overflow-hidden`}
            >
              {/* Top Cyan/Electric-Blue Accent Bar */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-500"
              />

              <div className="flex flex-col items-center text-center space-y-4">
                {/* Studio-Framed Profile Photograph Container */}
                <div className="relative group">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-1 rounded-full bg-gradient-to-tr from-blue-600 via-cyan-400 to-sky-500 opacity-75 blur-[2px] group-hover:opacity-100 transition-opacity duration-300"
                  />
                  <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full p-1 bg-white dark:bg-[#060913]">
                    <div className="w-full h-full rounded-full bg-slate-100 dark:bg-slate-950 overflow-hidden flex items-center justify-center relative">
                      {heroPhoto ? (
                        <button
                          type="button"
                          onClick={() => setIsPhotoOpen(true)}
                          className="w-full h-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-full group/photo relative"
                          aria-label="Preview profile photograph"
                        >
                          <img
                            src={heroPhoto}
                            alt={displayName}
                            fetchPriority="high"
                            decoding="async"
                            className="w-full h-full object-cover group-hover/photo:scale-105 transition-transform duration-300"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-slate-950/50 opacity-0 group-hover/photo:opacity-100 transition-opacity flex items-center justify-center">
                            <ZoomIn className="w-6 h-6 text-cyan-300" />
                          </div>
                        </button>
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-[#0a142c] to-slate-950 text-white relative">
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(34,211,238,0.22),transparent_60%)]"
                          />
                          <span className="relative font-extrabold text-3xl sm:text-4xl tracking-tight bg-gradient-to-r from-white via-cyan-200 to-blue-300 bg-clip-text text-transparent">
                            {initials}
                          </span>
                          <span className="relative mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-400/30 font-mono text-[10px] text-cyan-300 tracking-wider">
                            <Sparkles className="w-2.5 h-2.5" />
                            <span>DEV · SEC</span>
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-blue-600 dark:text-cyan-400">
                    <GraduationCap className="w-4 h-4 shrink-0" />
                    <span>{profile.educationSummary?.degree || 'B.Tech Computer Engineering'}</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 max-w-xs mx-auto leading-relaxed">
                    {profile.educationSummary?.college}
                  </p>
                </div>
              </div>

              {/* Verified Academic Metrics */}
              <div className="grid grid-cols-3 gap-2.5 pt-4 border-t border-slate-200 dark:border-slate-800/80 text-center">
                <div className="p-2.5 rounded-xl bg-blue-50/70 dark:bg-cyan-500/5 border border-blue-200/70 dark:border-cyan-500/20">
                  <span className="block text-xl font-extrabold font-mono tabular-nums text-blue-600 dark:text-cyan-400">
                    {cgpaValue.toFixed(2)}
                  </span>
                  <span className="block text-[10px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                    1st Year CGPA
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800/80">
                  <span className="block text-xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100">
                    {(profile.educationSummary?.sem1SGPA ?? 9.18).toFixed(2)}
                  </span>
                  <span className="block text-[10px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                    Sem 1 SGPA
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800/80">
                  <span className="block text-xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100">
                    {(profile.educationSummary?.sem2SGPA ?? 9.59).toFixed(2)}
                  </span>
                  <span className="block text-[10px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                    Sem 2 SGPA
                  </span>
                </div>
              </div>

              {/* Focus Domains */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800/80">
                <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                  Focus Areas
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {interests.slice(0, 6).map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium bg-slate-100 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Photo Preview Lightbox */}
      {isPhotoOpen && heroPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Profile photograph preview"
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setIsPhotoOpen(false)}
        >
          <div
            className="relative max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsPhotoOpen(false)}
              className="absolute top-3 right-3 p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              aria-label="Close preview"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={heroPhoto}
              alt={displayName}
              className="w-full aspect-square object-cover rounded-xl"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      )}
    </section>
  );
};
