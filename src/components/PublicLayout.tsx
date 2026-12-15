import React, { useState, useEffect, useRef } from 'react';
import { useOutlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useTheme } from '../context/ThemeContext';
import { usePortfolio } from '../context/PortfolioContext';
import { applyAppearanceVariables } from '../lib/appearance';
import { applySeoToDocument } from '../lib/seo';
import { ROUTE_SEO_META } from '../lib/routes';
import { AnimatedBackground } from './AnimatedBackground';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ResumeModal } from './ResumeModal';
import { WhatsAppButton } from './WhatsAppButton';
import { AiPortfolioAssistant } from './AiPortfolioAssistant';

export interface PublicLayoutContext {
  openResume: () => void;
}

export const PublicLayout: React.FC = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const { pathname } = useLocation();
  const currentOutlet = useOutlet({
    openResume: () => setIsResumeOpen(true),
  } satisfies PublicLayoutContext);
  const { cmsConfig, profile, publicLoading, resolveUrl } = usePortfolio();
  const { theme, setTheme } = useTheme();
  const prefersReduced = useReducedMotion();
  const didSyncDefaultTheme = useRef(false);

  const animationsEnabled = cmsConfig.appearance.animationsEnabled !== false && !prefersReduced;

  useEffect(() => {
    if (publicLoading || didSyncDefaultTheme.current) return;
    didSyncDefaultTheme.current = true;
    try {
      const saved = localStorage.getItem('portfolio_theme');
      if (!saved && cmsConfig.appearance.defaultTheme) {
        setTheme(cmsConfig.appearance.defaultTheme);
      }
    } catch {
      // Ignore storage errors
    }
  }, [publicLoading, cmsConfig.appearance.defaultTheme, setTheme]);

  // Scroll to top when navigating between pages
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  // Dynamic route-aware SEO metadata
  useEffect(() => {
    const routeMeta = ROUTE_SEO_META[pathname] || ROUTE_SEO_META['/'];
    const effectiveSeo =
      pathname === '/'
        ? cmsConfig.seo
        : {
            ...cmsConfig.seo,
            title: routeMeta.title,
            ogTitle: routeMeta.title,
            description: routeMeta.description,
            ogDescription: routeMeta.description,
          };

    applySeoToDocument(
      effectiveSeo,
      profile,
      resolveUrl(cmsConfig.seo.ogImage),
      resolveUrl(cmsConfig.seo.faviconUrl),
      pathname
    );
  }, [pathname, cmsConfig.seo, profile, resolveUrl]);

  return (
    <div
      style={applyAppearanceVariables(cmsConfig.appearance, theme === 'dark')}
      className="cms-public-root relative min-h-screen bg-slate-50 dark:bg-[#050814] text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-900 dark:selection:text-cyan-200 transition-colors overflow-x-clip"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-blue-600 focus:text-white focus:text-xs focus:font-semibold focus:shadow-lg"
      >
        Skip to main content
      </a>

      <AnimatedBackground />

      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      {cmsConfig.settings.maintenanceNotice?.enabled &&
        cmsConfig.settings.maintenanceNotice.message && (
          <div className="relative z-10 mt-16 bg-amber-500/15 border-b border-amber-500/30 px-4 py-2 text-center text-xs font-mono text-amber-800 dark:text-amber-200">
            {cmsConfig.settings.maintenanceNotice.message}
          </div>
        )}

      <div id="main-content" className="relative z-10 flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          <motion.main
            key={pathname}
            initial={animationsEnabled ? { opacity: 0, y: 10 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={animationsEnabled ? { opacity: 0, y: -6 } : undefined}
            transition={{ duration: animationsEnabled ? 0.18 : 0, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1"
          >
            {currentOutlet}
          </motion.main>
        </AnimatePresence>
      </div>

      <Footer />

      <AiPortfolioAssistant onOpenResume={() => setIsResumeOpen(true)} />
      <WhatsAppButton />

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </div>
  );
};
