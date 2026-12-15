import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { usePortfolio } from '../context/PortfolioContext';

export const WHATSAPP_NUMBER = '918788597783';
export const WHATSAPP_PREFILLED_MESSAGE =
  'Hello Rushikesh! I visited your portfolio and would like to connect with you regarding an opportunity or collaboration.';
export const WHATSAPP_CHAT_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_PREFILLED_MESSAGE
)}`;

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5.016l-1.406 5.156 5.281-1.375c1.484.813 3.141 1.234 4.75 1.234 5.516 0 9.969-4.453 9.969-9.969s-4.453-10.031-9.969-10.031zm5.813 14.125c-.25.703-1.422 1.313-1.969 1.391-.5.078-1.156.109-1.859-.109-.438-.141-1-.328-1.719-.641-3-1.297-4.969-4.328-5.125-4.531-.156-.203-1.234-1.641-1.234-3.125 0-1.484.781-2.219 1.063-2.516.281-.297.609-.375.813-.375.203 0 .406 0 .594.016.188.016.438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.531-.156.141-.313.297-.141.609.172.313.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.391 1.469.313.156.5.125.688-.078.188-.203.781-.906.984-1.219.203-.313.406-.266.688-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
  </svg>
);

export const WhatsAppButton: React.FC = () => {
  const { cmsConfig } = usePortfolio();
  const prefersReduced = useReducedMotion();
  const animationsEnabled = cmsConfig.appearance.animationsEnabled !== false && !prefersReduced;

  return (
    <motion.div
      initial={animationsEnabled ? { opacity: 0, scale: 0.85, y: 12 } : false}
      animate={
        animationsEnabled
          ? { opacity: 1, scale: 1, y: [0, -5, 0] }
          : { opacity: 1, scale: 1, y: 0 }
      }
      transition={
        animationsEnabled
          ? {
              opacity: { duration: 0.3 },
              scale: { duration: 0.3 },
              y: { duration: 3.4, repeat: Infinity, ease: 'easeInOut' },
            }
          : { duration: 0 }
      }
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40"
    >
      <a
        href={WHATSAPP_CHAT_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with me on WhatsApp"
        className="group relative w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white flex items-center justify-center shadow-[0_8px_28px_rgba(37,211,102,0.42)] hover:shadow-[0_10px_34px_rgba(37,211,102,0.62)] ring-2 ring-white/25 dark:ring-[#25D366]/35 hover:scale-105 active:scale-95 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
      >
        <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7" />

        {/* Hover / Focus Tooltip */}
        <span
          role="tooltip"
          className="pointer-events-none hidden sm:inline-flex items-center gap-1.5 absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3.5 py-2 rounded-xl bg-slate-900/95 dark:bg-[#070d1f]/95 backdrop-blur-md border border-cyan-500/30 text-xs font-medium text-slate-100 whitespace-nowrap shadow-xl opacity-0 translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-200"
        >
          <span className="w-2 h-2 rounded-full bg-[#25D366]" />
          <span>Chat with me on WhatsApp</span>
        </span>
      </a>
    </motion.div>
  );
};
