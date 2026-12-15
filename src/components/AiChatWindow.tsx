import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Bot,
  Send,
  X,
  Minus,
  RotateCcw,
  Trash2,
  Sparkles,
  ExternalLink,
  ArrowRight,
  Copy,
  Check,
  Briefcase,
  MessageSquare,
  FileText,
  Download,
  Github,
  Globe,
  Mic,
  MicOff,
  GraduationCap,
  Code2,
  Award,
  CheckCircle2,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { usePortfolio } from '../context/PortfolioContext';
import { Project } from '../types';
import {
  ASSISTANT_WELCOME_MESSAGE,
  SUGGESTED_QUESTIONS,
  ChatTurn,
  AssistantNavLink,
  SupportedLanguage,
  generateStructuredPortfolioReply,
  safePublicUrl,
} from '../data/portfolioKnowledge';

interface ChatMessage extends ChatTurn {
  id: string;
  matchedProjects?: Project[];
  navLinks?: AssistantNavLink[];
  showResumeActions?: boolean;
}

interface AiChatWindowProps {
  isMinimized: boolean;
  onMinimize: () => void;
  onClose: () => void;
  onOpenResume: () => void;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((ev: SpeechRecognitionEventLike) => void) | null;
  onerror: ((ev: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

const VOICE_LANG_MAP: Record<SupportedLanguage, { code: string; label: string }> = {
  en: { code: 'en-IN', label: 'EN' },
  hi: { code: 'hi-IN', label: 'HI' },
  mr: { code: 'mr-IN', label: 'MR' },
};

const INTERNAL_ROUTES = new Set([
  '/about',
  '/skills',
  '/projects',
  '/experience',
  '/achievements',
  '/contact',
]);

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

function renderMessageText(text: string, onNavigate?: () => void) {
  const lines = text.split('\n');
  const tokenRegex =
    /(\*\*[^*]+\*\*|https?:\/\/[^\s)]+|\/(?:about|skills|projects|experience|achievements|contact)\b)/g;

  return lines.map((line, lineIdx) => {
    const parts = line.split(tokenRegex);
    return (
      <p key={lineIdx} className={lineIdx > 0 ? 'mt-1.5' : undefined}>
        {parts.map((part, pIdx) => {
          if (!part) return null;
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong key={pIdx} className="font-semibold text-white">
                {part.slice(2, -2)}
              </strong>
            );
          }
          if (/^https?:\/\//i.test(part)) {
            const cleanUrl = part.replace(/[.,;!?]+$/, '');
            const trailing = part.slice(cleanUrl.length);
            return (
              <React.Fragment key={pIdx}>
                <a
                  href={cleanUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 text-cyan-300 hover:text-cyan-200 underline underline-offset-2 break-all"
                >
                  <span>{cleanUrl}</span>
                  <ExternalLink className="w-3 h-3 inline shrink-0" />
                </a>
                {trailing}
              </React.Fragment>
            );
          }
          if (INTERNAL_ROUTES.has(part)) {
            return (
              <Link
                key={pIdx}
                to={part}
                onClick={onNavigate}
                className="inline-flex items-center gap-1 mx-0.5 px-2 py-0.5 rounded-md bg-cyan-500/15 border border-cyan-400/35 text-cyan-300 hover:bg-cyan-500/25 text-[11px] font-mono font-semibold align-baseline transition-colors"
              >
                <span>{part}</span>
                <ArrowRight className="w-2.5 h-2.5" />
              </Link>
            );
          }
          return <React.Fragment key={pIdx}>{part}</React.Fragment>;
        })}
      </p>
    );
  });
}

const ChatProjectPreviewCard: React.FC<{
  project: Project;
  thumbnailSrc?: string;
}> = ({ project, thumbnailSrc }) => {
  const demoUrl = safePublicUrl(project.liveDemoUrl);

  return (
    <div className="rounded-xl overflow-hidden bg-[#060c1c] border border-cyan-500/25 shadow-md space-y-2.5 p-3">
      {thumbnailSrc ? (
        <div className="rounded-lg overflow-hidden border border-slate-800 h-28 bg-slate-950">
          <img
            src={thumbnailSrc}
            alt={`${project.title} screenshot`}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      ) : (
        <div className="rounded-lg border border-slate-800 bg-gradient-to-br from-slate-900 via-[#0a142d] to-[#050916] px-3 py-2.5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-cyan-300 font-semibold truncate">
            <Globe className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{project.role || 'Featured Build'}</span>
          </span>
          {project.projectStatus && (
            <span className="text-[10px] font-mono text-emerald-300 shrink-0">
              {project.projectStatus}
            </span>
          )}
        </div>
      )}

      <div>
        <h4 className="text-xs sm:text-sm font-bold text-white leading-snug">{project.title}</h4>
        <p className="text-[11px] text-slate-300 mt-1 leading-relaxed line-clamp-3">
          {project.shortDescription}
        </p>
      </div>

      {project.keyFeatures?.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {project.keyFeatures.slice(0, 4).map((feat) => (
            <span
              key={feat}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-[10px] text-emerald-300"
            >
              <CheckCircle2 className="w-2.5 h-2.5 shrink-0" />
              <span>{feat}</span>
            </span>
          ))}
        </div>
      )}

      {project.technologies?.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {project.technologies.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded bg-blue-600/15 border border-cyan-500/25 text-[10px] font-mono text-cyan-200"
            >
              {tech}
            </span>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-800/80">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-mono font-semibold text-white transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>
        )}
        {demoUrl && (
          <a
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 hover:opacity-95 text-[11px] font-mono font-semibold text-white transition-opacity"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Live Demo</span>
          </a>
        )}
      </div>
    </div>
  );
};

export const AiChatWindow: React.FC<AiChatWindowProps> = ({
  isMinimized,
  onMinimize,
  onClose,
  onOpenResume,
}) => {
  const {
    profile,
    education,
    skillCategories,
    projects,
    certifications,
    experiences,
    cmsConfig,
    resolveUrl,
  } = usePortfolio();
  const prefersReduced = useReducedMotion();
  const animationsEnabled = cmsConfig.appearance.animationsEnabled !== false && !prefersReduced;

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: ASSISTANT_WELCOME_MESSAGE,
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [recruiterMode, setRecruiterMode] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [backendAiReady, setBackendAiReady] = useState(false);

  // Optional voice input state
  const speechCtor = getSpeechRecognitionCtor();
  const [isListening, setIsListening] = useState(false);
  const [voiceLang, setVoiceLang] = useState<SupportedLanguage>('en');
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  const bottomRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const resumeHref = resolveUrl(profile.resumeUrl);

  // Silent availability check for server-side Gemini endpoint
  useEffect(() => {
    let active = true;
    fetch('/api/ai/status')
      .then(async (res) => {
        if (!res.ok) return;
        const data = (await res.json()) as { configured?: boolean };
        if (active && data.configured) {
          setBackendAiReady(true);
        }
      })
      .catch(() => {
        // Silently stay on verified local knowledge engine
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (recruiterMode || isMinimized) return;
    bottomRef.current?.scrollIntoView({
      behavior: animationsEnabled ? 'smooth' : 'auto',
      block: 'end',
    });
  }, [messages, loading, recruiterMode, isMinimized, animationsEnabled]);

  useEffect(() => {
    if (isMinimized) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }
    inputRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onMinimize();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isMinimized, onMinimize]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  const knowledgeSnapshot = {
    profile,
    education,
    skillCategories,
    projects,
    certifications,
    experiences,
  };

  const copyMessage = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
  };

  const toggleVoiceInput = () => {
    if (!speechCtor) return;
    setVoiceNotice(null);

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    try {
      const recognition = new speechCtor();
      recognition.lang = VOICE_LANG_MAP[voiceLang].code;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      recognition.onresult = (event) => {
        let transcript = '';
        for (let i = 0; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        setInput(transcript.trimStart());
      };

      recognition.onerror = (ev) => {
        setIsListening(false);
        if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') {
          setVoiceNotice('Microphone permission was declined. You can type your question below.');
        } else if (ev.error !== 'aborted') {
          setVoiceNotice('Voice recognition stopped. Please try again or type your message.');
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        inputRef.current?.focus();
      };

      recognitionRef.current = recognition;
      recognition.start();
      setIsListening(true);
    } catch {
      setIsListening(false);
      setVoiceNotice('Voice input is unavailable in this browser. Please type your question.');
    }
  };

  const sendQuestion = async (rawQuestion: string) => {
    const trimmed = rawQuestion.trim();
    if (!trimmed || loading) return;

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    }
    setVoiceNotice(null);
    setRecruiterMode(false);

    const historyForApi: ChatTurn[] = messages
      .filter((m) => m.id !== 'welcome')
      .slice(-10)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [
      ...prev,
      { id: `user-${Date.now()}`, role: 'user', text: trimmed },
    ]);
    setInput('');
    setShowSuggestions(false);
    setLoading(true);

    const structuredLocal = generateStructuredPortfolioReply(
      trimmed,
      historyForApi,
      knowledgeSnapshot
    );

    if (backendAiReady) {
      try {
        const controller = new AbortController();
        const timeoutId = window.setTimeout(() => controller.abort(), 14000);

        const res = await fetch('/api/ai/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: trimmed, history: historyForApi }),
          signal: controller.signal,
        });
        window.clearTimeout(timeoutId);

        if (res.ok) {
          const payload = (await res.json()) as { reply?: string };
          if (payload?.reply) {
            setMessages((prev) => [
              ...prev,
              {
                id: `bot-${Date.now()}`,
                role: 'assistant',
                text: payload.reply!,
                matchedProjects: structuredLocal.matchedProjects,
                navLinks: structuredLocal.navLinks,
                showResumeActions: structuredLocal.showResumeActions,
              },
            ]);
            setLoading(false);
            return;
          }
        }
      } catch {
        // Fall through cleanly to verified local knowledge response
      }
    }

    await new Promise((r) => setTimeout(r, 240));
    setMessages((prev) => [
      ...prev,
      {
        id: `bot-${Date.now()}`,
        role: 'assistant',
        text: structuredLocal.text,
        matchedProjects: structuredLocal.matchedProjects,
        navLinks: structuredLocal.navLinks,
        showResumeActions: structuredLocal.showResumeActions,
      },
    ]);
    setLoading(false);
  };

  const handleNewConversation = () => {
    setRecruiterMode(false);
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        text: ASSISTANT_WELCOME_MESSAGE,
      },
    ]);
    setShowSuggestions(true);
    setVoiceNotice(null);
  };

  const handleClearConversation = () => {
    setRecruiterMode(false);
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        text: ASSISTANT_WELCOME_MESSAGE,
      },
    ]);
    setShowSuggestions(true);
  };

  if (isMinimized) return null;

  const internships = experiences.filter(
    (e) => e.kind === 'internship' || e.kind === 'professional_experience'
  );
  const featuredProj = projects.find((p) => p.isFeatured) || projects[0];
  const featuredDemoUrl = safePublicUrl(featuredProj?.liveDemoUrl);

  return (
    <motion.section
      role="dialog"
      aria-label="Rushikesh's AI Assistant"
      initial={animationsEnabled ? { opacity: 0, y: 18, scale: 0.96 } : false}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: animationsEnabled ? 0.22 : 0, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-3 bottom-[5.5rem] sm:inset-x-auto sm:right-6 sm:bottom-[6rem] sm:w-[410px] z-50 flex flex-col rounded-2xl bg-[#070d1f]/95 backdrop-blur-xl border border-cyan-500/35 shadow-[0_20px_60px_-15px_rgba(6,182,212,0.35)] text-slate-100 overflow-hidden max-h-[min(76dvh,590px)]"
    >
      {/* Top Accent Line */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-500 shrink-0"
      />

      {/* Clean Professional Header */}
      <div className="px-4 py-3 border-b border-slate-800/90 bg-[#050916]/95 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600/30 to-cyan-500/25 border border-cyan-400/45 flex items-center justify-center text-cyan-300 shrink-0 shadow-sm shadow-cyan-500/20">
            <Bot className="w-5 h-5" />
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-[#050916] bg-emerald-400" />
          </div>
          <div className="min-w-0">
            <h2 className="text-sm font-bold text-white truncate">
              Rushikesh&apos;s AI Assistant
            </h2>
            <p className="text-[11px] font-mono text-slate-400 truncate flex items-center gap-1.5">
              <span>Personal Portfolio Assistant</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Ready
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={handleNewConversation}
            title="New conversation"
            aria-label="New conversation"
            className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-300 hover:bg-slate-800/80 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleClearConversation}
            title="Clear conversation"
            aria-label="Clear conversation"
            className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-300 hover:bg-slate-800/80 transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onMinimize}
            title="Minimize"
            aria-label="Minimize chat"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors cursor-pointer"
          >
            <Minus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            title="Close"
            aria-label="Close chat"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mode Switcher Bar: Chat vs Recruiter Mode */}
      <div className="px-3.5 py-2 border-b border-slate-800/80 bg-[#060b19]/90 flex items-center justify-between gap-2 shrink-0">
        <div className="inline-flex items-center gap-1 p-0.5 rounded-xl bg-slate-900 border border-slate-800">
          <button
            type="button"
            onClick={() => setRecruiterMode(false)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold transition-colors cursor-pointer ${
              !recruiterMode
                ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <MessageSquare className="w-3 h-3" />
            <span>Assistant Chat</span>
          </button>
          <button
            type="button"
            onClick={() => setRecruiterMode(true)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold transition-colors cursor-pointer ${
              recruiterMode
                ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Briefcase className="w-3 h-3" />
            <span>Recruiter Mode</span>
          </button>
        </div>

        <span className="text-[10px] font-mono text-slate-500 hidden sm:inline">
          EN · HI · MR
        </span>
      </div>

      {/* Body: Recruiter Mode OR Chat Conversation */}
      {recruiterMode ? (
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 text-xs leading-relaxed">
          <div className="p-3.5 rounded-xl bg-slate-900/90 border border-cyan-500/25 space-y-1.5">
            <p className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-semibold">
              Candidate Overview
            </p>
            <p className="text-sm font-bold text-white">{profile.name}</p>
            <p className="text-slate-300">{profile.headline}</p>
            <p className="text-[11px] font-mono text-slate-400">{profile.location}</p>
          </div>

          {/* Education */}
          <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
            <h3 className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-semibold flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Education</span>
            </h3>
            <ul className="space-y-1.5 text-slate-200">
              {education.map((edu) => (
                <li key={edu.id} className="text-xs">
                  <strong className="text-white">{edu.level}</strong> — {edu.institution} (
                  {edu.year}) ·{' '}
                  <span className="text-cyan-300 font-mono">
                    {edu.scoreLabel}: {edu.scoreValue}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technical Skills */}
          <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
            <h3 className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-semibold flex items-center gap-1.5">
              <Code2 className="w-3.5 h-3.5" />
              <span>Technical Skills</span>
            </h3>
            <div className="space-y-1.5">
              {skillCategories.map((cat) => (
                <div key={cat.id} className="text-[11px]">
                  <span className="text-slate-400 font-mono">{cat.title}: </span>
                  <span className="text-slate-200">{cat.skills.join(', ')}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          {featuredProj && (
            <div className="space-y-2">
              <h3 className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-semibold">
                Featured Project
              </h3>
              <ChatProjectPreviewCard
                project={featuredProj}
                thumbnailSrc={resolveUrl(featuredProj.thumbnailUrl)}
              />
              {featuredDemoUrl && (
                <p className="text-[10px] font-mono text-slate-400">
                  Live deployment &amp; source links verified above.
                </p>
              )}
            </div>
          )}

          {/* Internship Experience */}
          {internships.length > 0 && (
            <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
              <h3 className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-semibold flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Internship Experience</span>
              </h3>
              {internships.map((intern) => (
                <div key={intern.id} className="space-y-1">
                  <p className="font-semibold text-white">
                    {intern.title} — {intern.organization}
                  </p>
                  <p className="text-[11px] font-mono text-cyan-300">{intern.duration}</p>
                  <p className="text-slate-300">{intern.description}</p>
                </div>
              ))}
            </div>
          )}

          {/* Certifications */}
          <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
            <h3 className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-semibold flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5" />
              <span>Certifications ({certifications.length})</span>
            </h3>
            <ul className="space-y-1 text-[11px] text-slate-200">
              {certifications.map((cert) => (
                <li key={cert.id}>
                  • <strong className="text-white">{cert.title}</strong> — {cert.issuer} ({cert.date})
                </li>
              ))}
            </ul>
          </div>

          {/* Recruiter Actions */}
          <div className="flex flex-wrap items-center gap-2 pt-1 pb-2">
            <button
              type="button"
              onClick={() => {
                onMinimize();
                onOpenResume();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:opacity-95 text-white text-xs font-semibold cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>View Resume</span>
            </button>

            {resumeHref && (
              <a
                href={resumeHref}
                target="_blank"
                rel="noopener noreferrer"
                download={profile.resumeFileName || 'Rushikesh_Toge_Resume.pdf'}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-semibold"
              >
                <Download className="w-3.5 h-3.5 text-cyan-400" />
                <span>Download Resume</span>
              </a>
            )}

            <Link
              to="/contact"
              onClick={onMinimize}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-cyan-500/35 text-cyan-300 text-xs font-semibold"
            >
              <span>Contact Me</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      ) : (
        <>
          {/* Message Feed */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 text-xs sm:text-[13px] leading-relaxed">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'} gap-2`}
              >
                <div
                  className={`group/msg relative max-w-[90%] rounded-2xl px-3.5 py-2.5 ${
                    msg.role === 'user'
                      ? 'rounded-tr-sm bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md shadow-blue-600/20'
                      : 'rounded-tl-sm bg-slate-900/95 border border-slate-800 text-slate-200'
                  }`}
                >
                  {renderMessageText(msg.text, onMinimize)}

                  {msg.role === 'assistant' && msg.id !== 'welcome' && (
                    <div className="mt-2 pt-1.5 border-t border-slate-800/80 flex items-center justify-end">
                      <button
                        type="button"
                        onClick={() => copyMessage(msg.id, msg.text)}
                        className="inline-flex items-center gap-1 text-[10px] font-mono text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
                        aria-label="Copy response"
                      >
                        {copiedId === msg.id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400" />
                            <span className="text-emerald-400">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>

                {/* Interactive Project Showcase Cards inside Chat */}
                {msg.matchedProjects && msg.matchedProjects.length > 0 && (
                  <div className="w-full max-w-[94%] space-y-2">
                    {msg.matchedProjects.map((proj) => (
                      <ChatProjectPreviewCard
                        key={proj.id}
                        project={proj}
                        thumbnailSrc={resolveUrl(proj.thumbnailUrl)}
                      />
                    ))}
                  </div>
                )}

                {/* Smart Navigation & Resume Action Pills */}
                {((msg.navLinks && msg.navLinks.length > 0) || msg.showResumeActions) && (
                  <div className="flex flex-wrap items-center gap-1.5 max-w-[92%]">
                    {msg.showResumeActions && (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            onMinimize();
                            onOpenResume();
                          }}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-[11px] font-mono font-semibold cursor-pointer"
                        >
                          <FileText className="w-3 h-3" />
                          <span>View Resume</span>
                        </button>
                        {resumeHref && (
                          <a
                            href={resumeHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            download={profile.resumeFileName || 'Rushikesh_Toge_Resume.pdf'}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 border border-cyan-500/35 text-cyan-300 hover:bg-cyan-500/15 text-[11px] font-mono font-semibold"
                          >
                            <Download className="w-3 h-3" />
                            <span>Download PDF</span>
                          </a>
                        )}
                      </>
                    )}
                    {(msg.navLinks || []).map((nav) => (
                      <Link
                        key={nav.to}
                        to={nav.to}
                        onClick={onMinimize}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-400/35 text-[11px] font-mono font-semibold text-cyan-300 transition-colors"
                      >
                        <span>{nav.label}</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Typing Indicator */}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-tl-sm bg-slate-900/95 border border-slate-800 px-4 py-3 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" />
                </div>
              </div>
            )}

            {/* Suggested Questions */}
            {showSuggestions && !loading && (
              <div className="pt-1 space-y-2">
                <p className="text-[11px] font-mono uppercase tracking-wider text-cyan-400/90 flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3" />
                  <span>Suggested Questions</span>
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {SUGGESTED_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => sendQuestion(q)}
                      className="text-left px-2.5 py-1.5 rounded-xl bg-slate-900/90 hover:bg-cyan-500/15 border border-slate-800 hover:border-cyan-400/50 text-[11px] text-slate-200 hover:text-cyan-200 transition-colors cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {voiceNotice && (
            <div className="px-3.5 py-1.5 bg-slate-900/95 border-t border-slate-800 text-[11px] text-slate-300 flex items-center justify-between gap-2 shrink-0">
              <span>{voiceNotice}</span>
              <button
                type="button"
                onClick={() => setVoiceNotice(null)}
                className="text-slate-400 hover:text-white cursor-pointer"
                aria-label="Dismiss voice notice"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendQuestion(input);
            }}
            className="p-3 border-t border-slate-800/90 bg-[#050916]/95 flex items-center gap-1.5 shrink-0"
          >
            {!showSuggestions && (
              <button
                type="button"
                onClick={() => setShowSuggestions(true)}
                title="Show suggested questions"
                aria-label="Show suggested questions"
                className="p-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-400/50 text-cyan-400 transition-colors cursor-pointer shrink-0"
              >
                <Sparkles className="w-4 h-4" />
              </button>
            )}

            <input
              ref={inputRef}
              type="text"
              value={input}
              maxLength={600}
              disabled={loading}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                isListening
                  ? `Listening (${VOICE_LANG_MAP[voiceLang].label})...`
                  : 'Ask in English, Hindi, or Marathi...'
              }
              aria-label="Ask a question about Rushikesh"
              className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-slate-900/90 border border-slate-800 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 disabled:opacity-60"
            />

            {speechCtor && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setVoiceLang((prev) =>
                      prev === 'en' ? 'hi' : prev === 'hi' ? 'mr' : 'en'
                    )
                  }
                  title="Switch voice recognition language (EN / HI / MR)"
                  aria-label={`Voice language ${VOICE_LANG_MAP[voiceLang].label}`}
                  className="px-2 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-400/40 text-[10px] font-mono font-bold text-cyan-300 cursor-pointer shrink-0"
                >
                  {VOICE_LANG_MAP[voiceLang].label}
                </button>
                <button
                  type="button"
                  onClick={toggleVoiceInput}
                  title={isListening ? 'Stop voice input' : 'Voice input'}
                  aria-label={isListening ? 'Stop voice input' : 'Start voice input'}
                  className={`p-2 rounded-xl border transition-colors cursor-pointer shrink-0 ${
                    isListening
                      ? 'bg-rose-500/20 border-rose-400 text-rose-300 animate-pulse'
                      : 'bg-slate-900 border-slate-800 hover:border-cyan-400/50 text-slate-300 hover:text-cyan-300'
                  }`}
                >
                  {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                </button>
              </>
            )}

            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="p-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:opacity-95 disabled:opacity-45 text-white shadow-md shadow-blue-600/20 transition-all cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </>
      )}
    </motion.section>
  );
};
export default AiChatWindow;
