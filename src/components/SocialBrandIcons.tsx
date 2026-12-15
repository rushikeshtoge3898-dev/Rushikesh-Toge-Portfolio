import React from 'react';
import { Globe } from 'lucide-react';

export const InstagramBrandIcon: React.FC<{ gradId: string; className?: string }> = ({
  gradId,
  className = 'w-4 h-4 shrink-0 transition-transform duration-200 group-hover/social:scale-110',
}) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
    <defs>
      <linearGradient id={gradId} x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#f58529" />
        <stop offset="45%" stopColor="#dd2a7b" />
        <stop offset="80%" stopColor="#8134af" />
        <stop offset="100%" stopColor="#515bd4" />
      </linearGradient>
    </defs>
    <rect
      x="2.2"
      y="2.2"
      width="19.6"
      height="19.6"
      rx="5.5"
      ry="5.5"
      stroke={`url(#${gradId})`}
      strokeWidth="2.1"
    />
    <circle cx="12" cy="12" r="4.3" stroke={`url(#${gradId})`} strokeWidth="2.1" />
    <circle cx="17.3" cy="6.7" r="1.25" fill={`url(#${gradId})`} />
  </svg>
);

export const XBrandIcon: React.FC<{ className?: string }> = ({
  className = 'w-3.5 h-3.5 shrink-0 text-slate-900 dark:text-slate-100 group-hover/social:text-cyan-500 dark:group-hover/social:text-cyan-300 transition-all duration-200 group-hover/social:scale-110',
}) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export function renderSocialLinkIcon(label: string, url: string, igGradId: string) {
  const combined = `${label} ${url}`.toLowerCase();
  if (combined.includes('instagram')) {
    return <InstagramBrandIcon gradId={igGradId} />;
  }
  if (
    /\btwitter\b/.test(combined) ||
    /(?:^|\b)x(?:\b|$)/.test(label.trim().toLowerCase()) ||
    /\/\/(?:www\.)?(?:twitter|x)\.com/i.test(url)
  ) {
    return <XBrandIcon />;
  }
  return <Globe className="w-3.5 h-3.5 shrink-0 text-blue-600 dark:text-cyan-400" />;
}
