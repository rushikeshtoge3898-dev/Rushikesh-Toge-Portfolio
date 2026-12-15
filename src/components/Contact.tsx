import React, { useState, useId } from 'react';
import {
  Mail,
  Linkedin,
  Github,
  Phone,
  MapPin,
  Send,
  Copy,
  Check,
  MessageSquare,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { submitContactMessage } from '../lib/portfolioService';
import {
  getContainerClass,
  getSectionPaddingClass,
  getRadiusClass,
  getCardStyleClass,
} from '../lib/appearance';
import { SectionHeader, Reveal } from './SectionHeader';
import { WHATSAPP_CHAT_URL, WhatsAppIcon } from './WhatsAppButton';
import { renderSocialLinkIcon } from './SocialBrandIcons';

export const Contact: React.FC = () => {
  const { profile, cmsConfig } = usePortfolio();
  const igGradId = useId();
  const cCfg = cmsConfig.contact;
  const secCfg = cmsConfig.layout.sections.find((s) => s.id === 'contact');

  const containerClass = getContainerClass(cmsConfig.appearance.containerWidth);
  const paddingClass = getSectionPaddingClass(cmsConfig.appearance.sectionSpacing, secCfg?.spacing);
  const radiusClass = getRadiusClass(cmsConfig.appearance.borderRadius);
  const cardStyleClass = getCardStyleClass(cmsConfig.appearance.cardStyle);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2200);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(false);
    setSubmitting(true);
    try {
      await submitContactMessage(formData);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Unable to send message right now.');
    } finally {
      setSubmitting(false);
    }
  };

  const formVisible = cCfg.formVisible !== false;

  return (
    <section id="contact" className={paddingClass}>
      <div className={containerClass}>
        <Reveal>
          <SectionHeader
            icon={<Mail className="w-5 h-5" />}
            eyebrow="Get In Touch"
            title={secCfg?.title || cCfg.heading || 'Contact Me'}
            subtitle={
              secCfg?.subtitle ||
              cCfg.subtitle ||
              'Open to Internships, Security & Engineering Collaboration'
            }
            rightSlot={
              <div className="inline-flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3 py-2 rounded-xl text-xs">
                <span className="font-mono text-slate-600 dark:text-slate-300 truncate max-w-[220px]">
                  {profile.email}
                </span>
                <button
                  type="button"
                  onClick={() => copyToClipboard(profile.email, 'emailTop')}
                  className="px-2.5 py-1 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 hover:opacity-95 text-white font-mono text-[11px] inline-flex items-center gap-1 cursor-pointer shrink-0"
                >
                  {copiedField === 'emailTop' ? (
                    <>
                      <Check className="w-3 h-3" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            }
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details */}
          <Reveal
            delay={0.04}
            className={formVisible ? 'lg:col-span-5' : 'lg:col-span-12'}
          >
            <div className={`${radiusClass} ${cardStyleClass} portfolio-card-hover p-6 space-y-5`}>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-1.5">
                  {cCfg.directInfoHeading || 'Direct Information'}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {cCfg.directInfoIntro ||
                    'Send a message using the form or reach out directly via email, phone, GitHub, or LinkedIn.'}
                </p>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/90 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/40 transition-colors flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2 rounded-lg bg-blue-600/10 dark:bg-cyan-500/10 text-blue-600 dark:text-cyan-400 shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[11px] font-mono text-slate-500">Email</span>
                      <a
                        href={`mailto:${profile.email}`}
                        className="text-xs font-mono font-medium text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-cyan-400 truncate block"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(profile.email, 'cardEmail')}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-cyan-300 cursor-pointer"
                    aria-label="Copy email"
                  >
                    {copiedField === 'cardEmail' ? (
                      <Check className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {profile.phone && (
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/90 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/40 transition-colors flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <span className="block text-[11px] font-mono text-slate-500">Phone</span>
                        <a
                          href={`tel:${profile.phone}`}
                          className="text-xs font-mono font-medium text-slate-800 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 truncate block"
                        >
                          +91 {profile.phone}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(profile.phone, 'cardPhone')}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-cyan-300 cursor-pointer"
                      aria-label="Copy phone"
                    >
                      {copiedField === 'cardPhone' ? (
                        <Check className="w-4 h-4 text-emerald-500" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                )}

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/90 border border-slate-200 dark:border-slate-800 flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-slate-200/70 dark:bg-slate-800/90 text-slate-600 dark:text-slate-300 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[11px] font-mono text-slate-500">Location</span>
                    <span className="text-xs font-mono font-medium text-slate-800 dark:text-slate-200">
                      {profile.location}
                    </span>
                  </div>
                </div>

                {/* WhatsApp Direct Connect */}
                <a
                  href={WHATSAPP_CHAT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/wa p-3.5 rounded-xl bg-[#25D366]/10 dark:bg-[#25D366]/10 border border-[#25D366]/35 hover:border-[#25D366]/70 hover:shadow-[0_0_20px_rgba(37,211,102,0.2)] transition-all duration-200 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2 rounded-lg bg-[#25D366]/20 text-[#128C7E] dark:text-[#25D366] shrink-0 transition-transform duration-200 group-hover/wa:scale-110">
                      <WhatsAppIcon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[11px] font-mono text-[#128C7E] dark:text-[#25D366] font-semibold">
                        WhatsApp
                      </span>
                      <span className="text-xs font-mono font-medium text-slate-800 dark:text-slate-100 truncate block">
                        Chat with me on WhatsApp (+91 8788597783)
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#128C7E] dark:text-[#25D366] shrink-0 transition-transform duration-200 group-hover/wa:translate-x-0.5" />
                </a>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/social p-3 rounded-xl bg-slate-50 dark:bg-slate-950/90 border border-slate-200 dark:border-slate-800 hover:border-cyan-400/60 hover:shadow-[0_0_14px_rgba(34,211,238,0.16)] flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-all hover:-translate-y-0.5"
                >
                  <Linkedin className="w-4 h-4 text-blue-600 dark:text-sky-400 shrink-0" />
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3 text-slate-400 ml-auto" />
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/social p-3 rounded-xl bg-slate-50 dark:bg-slate-950/90 border border-slate-200 dark:border-slate-800 hover:border-cyan-400/60 hover:shadow-[0_0_14px_rgba(34,211,238,0.16)] flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-all hover:-translate-y-0.5"
                >
                  <Github className="w-4 h-4 text-slate-700 dark:text-slate-200 shrink-0" />
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3 text-slate-400 ml-auto" />
                </a>

                {(profile.portfolioLinks || []).map((link, idx) => (
                  <a
                    key={`${link.label}-${idx}`}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/social p-3 rounded-xl bg-slate-50 dark:bg-slate-950/90 border border-slate-200 dark:border-slate-800 hover:border-cyan-400/60 hover:shadow-[0_0_14px_rgba(34,211,238,0.16)] flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-all hover:-translate-y-0.5"
                  >
                    {renderSocialLinkIcon(link.label, link.url, `${igGradId}-${idx}`)}
                    <span className="truncate">{link.label}</span>
                    <ExternalLink className="w-3 h-3 text-slate-400 ml-auto shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Backend-Persisted Contact Form */}
          {formVisible && (
            <Reveal delay={0.08} className="lg:col-span-7">
              <div className={`${radiusClass} ${cardStyleClass} p-6 sm:p-8 space-y-5 relative overflow-hidden`}>
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-blue-600 via-cyan-400 to-transparent"
                />

                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                      <MessageSquare className="w-5 h-5 text-blue-600 dark:text-cyan-400" />
                      <span>{cCfg.formHeading || 'Send a Message'}</span>
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {cCfg.formSubtext || "Messages are saved securely to Rushikesh's portfolio inbox."}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[10px] font-mono text-emerald-700 dark:text-emerald-300">
                    <ShieldCheck className="w-3 h-3" />
                    <span>Firestore Inbox</span>
                  </span>
                </div>

                {submitSuccess && (
                  <div
                    role="status"
                    className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-200 text-xs flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>
                      Your message has been saved to the portfolio inbox. For immediate replies, connect via WhatsApp or email.
                    </span>
                  </div>
                )}

                {submitError && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-500/30 text-red-700 dark:text-red-200 text-xs flex items-center gap-2"
                  >
                    <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-mono text-slate-700 dark:text-slate-300 mb-1.5"
                      >
                        {cCfg.nameLabel || 'Name *'}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        minLength={2}
                        maxLength={120}
                        placeholder="Your name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-mono text-slate-700 dark:text-slate-300 mb-1.5"
                      >
                        {cCfg.emailLabel || 'Email *'}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        maxLength={160}
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-mono text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      {cCfg.subjectLabel || 'Subject *'}
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      minLength={2}
                      maxLength={200}
                      placeholder="Internship inquiry, collaboration, or question"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-mono text-slate-700 dark:text-slate-300"
                      >
                        {cCfg.messageLabel || 'Message *'}
                      </label>
                      <span className="text-[10px] font-mono tabular-nums text-slate-400">
                        {formData.message.length}/4000
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      minLength={5}
                      maxLength={4000}
                      placeholder="Write your message here..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:opacity-95 disabled:opacity-60 text-white font-semibold text-sm shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? 'Sending...' : cCfg.submitLabel || 'Send Message'}</span>
                  </button>
                </form>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
};
