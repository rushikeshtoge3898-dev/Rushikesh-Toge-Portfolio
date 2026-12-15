import React, { Suspense, lazy, useState } from 'react';
import { Bot, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { usePortfolio } from '../context/PortfolioContext';

const LazyAiChatWindow = lazy(() => import('./AiChatWindow'));

interface AiPortfolioAssistantProps {
  onOpenResume: () => void;
}

export const AiPortfolioAssistant: React.FC<AiPortfolioAssistantProps> = ({ onOpenResume }) => {
  const { cmsConfig } = usePortfolio();
  const prefersReduced = useReducedMotion();
  const animationsEnabled = cmsConfig.appearance.animationsEnabled !== false && !prefersReduced;

  const [hasOpened, setHasOpened] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  const handleToggleOpen = () => {
    if (!hasOpened) setHasOpened(true);
    if (isOpen && !isMinimized) {
      setIsMinimized(true);
    } else {
      setIsOpen(true);
      setIsMinimized(false);
    }
  };

  return (
    <>
      {/* Floating AI Assistant Button — positioned directly ABOVE WhatsApp */}
      <motion.div
        initial={animationsEnabled ? { opacity: 0, scale: 0.85, y: 12 } : false}
        animate={
          animationsEnabled
            ? { opacity: 1, scale: 1, y: [0, -4, 0] }
            : { opacity: 1, scale: 1, y: 0 }
        }
        transition={
          animationsEnabled
            ? {
                opacity: { duration: 0.3 },
                scale: { duration: 0.3 },
                y: { duration: 3.8, repeat: Infinity, ease: 'easeInOut' },
              }
            : { duration: 0 }
        }
        className="fixed bottom-[5.5rem] right-5 sm:bottom-[6rem] sm:right-6 z-40"
      >
        <button
          type="button"
          onClick={handleToggleOpen}
          aria-label="Ask AI About Me"
          aria-expanded={isOpen && !isMinimized}
          className="group relative w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#070e24]/95 backdrop-blur-md text-cyan-300 border border-cyan-400/55 shadow-[0_8px_28px_rgba(6,182,212,0.34)] hover:shadow-[0_10px_34px_rgba(34,211,238,0.55)] hover:border-cyan-300 hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-600/20 via-cyan-400/15 to-transparent pointer-events-none"
          />
          <Bot className="relative w-6 h-6 sm:w-6.5 sm:h-6.5" />
          <span
            aria-hidden="true"
            className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 text-white flex items-center justify-center shadow"
          >
            <Sparkles className="w-2.5 h-2.5" />
          </span>

          {/* Tooltip */}
          <span
            role="tooltip"
            className="pointer-events-none hidden sm:inline-flex items-center gap-1.5 absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3.5 py-2 rounded-xl bg-slate-900/95 dark:bg-[#070d1f]/95 backdrop-blur-md border border-cyan-500/35 text-xs font-medium text-slate-100 whitespace-nowrap shadow-xl opacity-0 translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-200"
          >
            <Sparkles className="w-3 h-3 text-cyan-400" />
            <span>Ask AI About Me</span>
          </span>
        </button>
      </motion.div>

      {/* Lazy-loaded Chat Window (only mounted once user opens it; preserves history while minimized) */}
      {hasOpened && (
        <Suspense
          fallback={
            isOpen && !isMinimized ? (
              <div className="fixed right-5 sm:right-6 bottom-[5.5rem] sm:bottom-[6rem] z-50 px-4 py-3 rounded-2xl bg-[#070d1f]/95 border border-cyan-500/35 text-xs font-mono text-cyan-300 shadow-2xl">
                Loading Rushikesh&apos;s AI Assistant...
              </div>
            ) : null
          }
        >
          {isOpen && (
            <LazyAiChatWindow
              isMinimized={isMinimized}
              onMinimize={() => setIsMinimized(true)}
              onClose={() => {
                setIsOpen(false);
                setIsMinimized(false);
              }}
              onOpenResume={onOpenResume}
            />
          )}
        </Suspense>
      )}
    </>
  );
};
