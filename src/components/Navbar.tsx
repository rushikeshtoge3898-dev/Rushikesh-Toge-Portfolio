import React, { useState, useEffect, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, FileText, ExternalLink } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { usePortfolio } from '../context/PortfolioContext';
import { getContainerClass, ACCENT_PALETTES } from '../lib/appearance';
import { normalizePortfolioHref } from '../lib/routes';

interface NavbarProps {
  onOpenResume: () => void;
  embeddedPreview?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume, embeddedPreview = false }) => {
  const { theme, toggleTheme } = useTheme();
  const { profile, cmsConfig, resolvedProfilePhotoUrl, resolveUrl } = usePortfolio();
  const { pathname } = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = useMemo(
    () =>
      [...cmsConfig.navigation.items]
        .filter((i) => i.visible !== false)
        .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
        .map((item) => ({
          ...item,
          resolvedHref: normalizePortfolioHref(item.href, item.isExternal),
        })),
    [cmsConfig.navigation.items]
  );

  const mobileNavItems = useMemo(
    () => navItems.filter((i) => i.showOnMobile !== false),
    [navItems]
  );

  const containerClass = getContainerClass(cmsConfig.appearance.containerWidth);
  const accent = ACCENT_PALETTES[cmsConfig.appearance.accentPrimary] || ACCENT_PALETTES.blue;
  const brandAvatar = resolveUrl(cmsConfig.hero.photoOverrideUrl) || resolvedProfilePhotoUrl;

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (embeddedPreview) return;
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [embeddedPreview]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const brandText = cmsConfig.navigation.brandText || 'RT';
  const resumeLabel = cmsConfig.resume.buttonText
    ? cmsConfig.resume.buttonText.split(' ')[0] === 'Download'
      ? 'Resume'
      : cmsConfig.resume.buttonText
    : 'Resume';

  const isRouteActive = (target: string, isExternal?: boolean) => {
    if (isExternal) return false;
    if (target === '/') return pathname === '/';
    return pathname === target || pathname.startsWith(`${target}/`);
  };

  return (
    <header
      className={`${
        embeddedPreview ? 'sticky top-0' : 'fixed top-0 left-0 right-0'
      } z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-white/90 dark:bg-[#050814]/90 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800/80 shadow-sm dark:shadow-cyan-950/25 py-2.5'
          : 'bg-white/75 dark:bg-[#050814]/75 backdrop-blur-md border-b border-slate-200/60 dark:border-slate-900/80 py-3.5'
      }`}
    >
      <div className={`${containerClass} flex items-center justify-between gap-4 sm:gap-6`}>
        {/* Brand Zone */}
        <Link
          to={embeddedPreview ? pathname : '/'}
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-xl group"
        >
          <span
            style={{
              backgroundColor: accent.softBg,
              borderColor: accent.border,
              color: theme === 'dark' ? accent.textDark : accent.textLight,
            }}
            className="w-9 h-9 rounded-xl border flex items-center justify-center font-extrabold font-mono text-sm overflow-hidden shrink-0 transition-transform duration-200 group-hover:scale-105 shadow-sm shadow-cyan-500/10"
          >
            {brandAvatar ? (
              <img
                src={brandAvatar}
                alt={profile.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            ) : (
              brandText.slice(0, 3)
            )}
          </span>
          <span className="font-extrabold text-slate-900 dark:text-white tracking-tight text-base whitespace-nowrap group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
            {brandText}
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1 xl:gap-1.5">
          {navItems.map((link) => {
            const isActive = isRouteActive(link.resolvedHref, link.isExternal);
            const commonClass = `relative px-3 py-1.5 text-sm font-medium rounded-xl transition-all whitespace-nowrap shrink-0 inline-flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
              isActive
                ? 'font-semibold text-blue-700 dark:text-cyan-300 bg-blue-50 dark:bg-cyan-500/12 border border-blue-200 dark:border-cyan-400/35 shadow-sm shadow-cyan-500/10'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-cyan-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 border border-transparent'
            }`;

            if (link.isExternal || /^https?:\/\//i.test(link.resolvedHref)) {
              return (
                <a
                  key={link.id}
                  href={link.resolvedHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={commonClass}
                >
                  <span>{link.label}</span>
                  <ExternalLink className="w-3 h-3 opacity-70" />
                </a>
              );
            }

            return (
              <Link
                key={link.id}
                to={embeddedPreview ? pathname : link.resolvedHref}
                aria-current={isActive ? 'page' : undefined}
                className={commonClass}
              >
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-400 hover:border-cyan-500/40 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {profile.showResumeDownload !== false &&
            cmsConfig.settings.showResumeDownload !== false && (
              <button
                type="button"
                onClick={onOpenResume}
                style={{
                  backgroundImage: `linear-gradient(135deg, ${accent.hex}, #0891b2)`,
                }}
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold hover:opacity-95 text-white shadow-sm shadow-blue-600/25 transition-all hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>{resumeLabel}</span>
              </button>
            )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/95 dark:bg-[#050814]/95 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 px-4 py-4 space-y-3 shadow-2xl">
          <div className="grid grid-cols-2 gap-1.5">
            {mobileNavItems.map((link) => {
              const isActive = isRouteActive(link.resolvedHref, link.isExternal);
              const itemClass = `px-3 py-2.5 rounded-xl text-sm font-medium transition-colors flex items-center gap-1 ${
                isActive
                  ? 'text-blue-700 dark:text-cyan-300 bg-blue-50 dark:bg-cyan-500/12 border border-blue-200 dark:border-cyan-400/30 font-semibold'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 border border-transparent'
              }`;

              if (link.isExternal || /^https?:\/\//i.test(link.resolvedHref)) {
                return (
                  <a
                    key={link.id}
                    href={link.resolvedHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileMenuOpen(false)}
                    className={itemClass}
                  >
                    <span>{link.label}</span>
                    <ExternalLink className="w-3 h-3 opacity-70" />
                  </a>
                );
              }

              return (
                <Link
                  key={link.id}
                  to={link.resolvedHref}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={itemClass}
                >
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>

          {profile.showResumeDownload !== false &&
            cmsConfig.settings.showResumeDownload !== false && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                style={{
                  backgroundImage: `linear-gradient(135deg, ${accent.hex}, #0891b2)`,
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>{cmsConfig.resume.buttonText || 'View & Download Resume'}</span>
              </button>
            )}
        </div>
      )}
    </header>
  );
};
