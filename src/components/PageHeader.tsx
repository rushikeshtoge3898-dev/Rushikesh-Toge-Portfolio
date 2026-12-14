import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { usePortfolio } from '../context/PortfolioContext';
import { getContainerClass } from '../lib/appearance';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  currentLabel: string;
  icon?: React.ReactNode;
  rightSlot?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  description,
  currentLabel,
  icon,
  rightSlot,
}) => {
  const { cmsConfig } = usePortfolio();
  const prefersReduced = useReducedMotion();
  const animationsEnabled = cmsConfig.appearance.animationsEnabled !== false && !prefersReduced;
  const containerClass = getContainerClass(cmsConfig.appearance.containerWidth);

  return (
    <section className="pt-28 pb-8 md:pt-32 md:pb-10 border-b border-slate-200 dark:border-slate-800/70">
      <div className={containerClass}>
        <motion.div
          initial={animationsEnabled ? { opacity: 0, y: 12 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: animationsEnabled ? 0.35 : 0, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-4"
        >
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
            <Link
              to="/"
              className="inline-flex items-center gap-1 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            <span className="text-blue-600 dark:text-cyan-400 font-semibold">{currentLabel}</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/10 dark:bg-cyan-500/10 border border-blue-500/25 dark:border-cyan-400/30 text-[11px] font-mono uppercase tracking-[0.14em] text-blue-700 dark:text-cyan-300 font-semibold">
                {icon}
                <span>{eyebrow}</span>
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-950 dark:text-white">
                {title}
              </h1>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                {description}
              </p>
            </div>

            {rightSlot && <div className="shrink-0">{rightSlot}</div>}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
