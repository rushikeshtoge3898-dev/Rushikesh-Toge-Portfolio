import {
  PersonalInfo,
  EducationItem,
  SkillCategory,
  Project,
  Certification,
  ExperienceItem,
} from '../types';
import {
  personalInfo as defaultProfile,
  educationList as defaultEducation,
  skillCategories as defaultSkills,
  projectsList as defaultProjects,
  certificationsList as defaultCertifications,
  initialExperienceList as defaultExperiences,
} from './portfolioData';

export const ASSISTANT_WELCOME_MESSAGE = `Hey there! 👋 Welcome to my portfolio.

I'm Rushikesh's personal portfolio assistant. I can help you explore his education, technical skills, projects, experience, achievements, and professional background.

What would you like to know?`;

export const SUGGESTED_QUESTIONS: string[] = [
  'Who is Rushikesh?',
  'What are his technical skills?',
  'Tell me about his projects.',
  'What is his educational background?',
  'Tell me about his internship experience.',
  'What certifications and workshops has he completed?',
  'What are his career interests?',
  'How can I contact him?',
];

export type SupportedLanguage = 'en' | 'hi' | 'mr';

export type AssistantTopic =
  | 'greeting'
  | 'about'
  | 'education'
  | 'skills'
  | 'cybersecurity'
  | 'languages'
  | 'projects'
  | 'experience'
  | 'certifications'
  | 'interests'
  | 'contact'
  | 'resume'
  | 'unknown';

export interface PortfolioKnowledgeSnapshot {
  profile: PersonalInfo;
  education: EducationItem[];
  skillCategories: SkillCategory[];
  projects: Project[];
  certifications: Certification[];
  experiences: ExperienceItem[];
}

export interface ChatTurn {
  role: 'user' | 'assistant';
  text: string;
}

export interface AssistantNavLink {
  label: string;
  to: string;
}

export interface StructuredAssistantResponse {
  text: string;
  topic: AssistantTopic;
  language: SupportedLanguage;
  matchedProjects?: Project[];
  navLinks?: AssistantNavLink[];
  showResumeActions?: boolean;
}

export const ASSISTANT_SYSTEM_PROMPT = `You are the official AI Portfolio Assistant for Rushikesh Toge. Your responsibility is to help recruiters, companies, clients, and visitors understand Rushikesh's professional background, technical abilities, education, projects, and experience.

Be friendly, professional, concise, and helpful.

STRICT GROUNDING RULES:
1. Answer questions using the VERIFIED PORTFOLIO KNOWLEDGE BASE provided below ONLY.
2. Never invent qualifications, academic results, internship details, certifications, project features, dates, achievements, employment history, URLs, or technical expertise.
3. If a question asks for information not present in the verified portfolio knowledge base, you MUST clearly say:
   "I don't have verified information about that in Rushikesh's portfolio."
   Do not guess or present assumptions as facts.
4. Respond in the visitor's language (English, Hindi, or Marathi) when possible, keeping technical terms accurate.
5. When visitors show interest in collaboration, hiring, internships, or professional opportunities, direct them to the Contact page (/contact), email (rushikeshtoge3898@gmail.com), or WhatsApp (+91 8788597783).
6. Provide relevant website links when useful using exact route paths: /about, /skills, /projects, /experience, /achievements, /contact.`;

function getDefaultSnapshot(): PortfolioKnowledgeSnapshot {
  return {
    profile: defaultProfile,
    education: defaultEducation.filter((e) => e.status !== 'draft'),
    skillCategories: defaultSkills.filter((s) => s.status !== 'draft'),
    projects: defaultProjects.filter((p) => p.status !== 'draft'),
    certifications: defaultCertifications.filter((c) => c.status !== 'draft'),
    experiences: defaultExperiences.filter((x) => x.status !== 'draft'),
  };
}

export function safePublicUrl(raw?: string): string {
  if (!raw || !raw.startsWith('http')) return '';
  return raw.split('#')[0];
}

export function detectLanguage(text: string): SupportedLanguage {
  const s = text.trim();
  const hasDevanagari = /[\u0900-\u097F]/.test(s);

  if (hasDevanagari) {
    // Distinct Marathi markers vs Hindi markers
    if (/(कोण|आहे|आहेत|सांगा|प्रकल्प|शिक्षण|कौशल्य|माहिती|त्याचे|त्याची|कसे|काय|कोठे|संपर्क|कुठे)/.test(s)) {
      return 'mr';
    }
    return 'hi';
  }

  const lower = s.toLowerCase();
  if (/\b(kon|aahe|sanga|mahiti|tyache|tyachi|kasa|kay|kuthe|shikshan|kaushalya)\b/.test(lower)) {
    return 'mr';
  }
  if (/\b(kaun|kya|kaise|batao|bataiye|hai|hain|jankari|padhai|kaushal|sampark|kahan)\b/.test(lower)) {
    return 'hi';
  }
  return 'en';
}

export function buildPortfolioKnowledgeText(
  custom?: Partial<PortfolioKnowledgeSnapshot>
): string {
  const base = getDefaultSnapshot();
  const profile = custom?.profile || base.profile;
  const education = (custom?.education || base.education).filter((e) => e.status !== 'draft');
  const skills = (custom?.skillCategories || base.skillCategories).filter(
    (s) => s.status !== 'draft'
  );
  const projects = (custom?.projects || base.projects).filter((p) => p.status !== 'draft');
  const certs = (custom?.certifications || base.certifications).filter(
    (c) => c.status !== 'draft'
  );
  const exps = (custom?.experiences || base.experiences).filter((x) => x.status !== 'draft');

  const socialLinks = [
    `GitHub: ${profile.github}`,
    `LinkedIn: ${profile.linkedin}`,
    ...(profile.portfolioLinks || []).map((l) => `${l.label}: ${l.url}`),
  ];

  const lines: string[] = [
    `NAME: ${profile.name}`,
    `HEADLINE: ${profile.headline}`,
    `SUBHEADLINE: ${profile.subheadline}`,
    `LOCATION: ${profile.location}`,
    `INTRODUCTION: ${profile.intro}`,
    `BIOGRAPHY:\n${profile.aboutText}`,
    `CAREER INTERESTS: ${(profile.interests || []).join(', ')}`,
    `SPOKEN LANGUAGES: ${(profile.spokenLanguages || []).join(', ')}`,
    `RELEVANT COURSEWORK: ${(profile.relevantCoursework || []).join(', ')}`,
    '',
    'CONTACT & LINKS:',
    `- Email: ${profile.email}`,
    `- Phone / WhatsApp: +91 ${profile.phone} (https://wa.me/918788597783)`,
    ...socialLinks.map((s) => `- ${s}`),
    '- Resume: Visitors can view/download his resume from the "Download Resume" button in the top navigation bar or on the Home page (/).',
    '- Website Pages: Home (/), About (/about), Skills (/skills), Projects (/projects), Experience (/experience), Achievements (/achievements), Contact (/contact)',
    '',
    'EDUCATION:',
    ...education.map(
      (e) =>
        `- ${e.level} at ${e.institution} (${e.boardOrUniversity || ''}, ${e.year}) — ${e.scoreLabel}: ${e.scoreValue}${
          e.details?.length ? ` [${e.details.join('; ')}]` : ''
        }`
    ),
    '',
    'TECHNICAL SKILLS:',
    ...skills.map((cat) => `- ${cat.title}: ${cat.skills.join(', ')}`),
    '',
    'PROJECTS:',
    ...projects.map((p) => {
      const demo = safePublicUrl(p.liveDemoUrl);
      return [
        `- ${p.title}${p.role ? ` (Role: ${p.role})` : ''}${p.projectStatus ? ` [${p.projectStatus}]` : ''}`,
        `  Summary: ${p.shortDescription}`,
        `  Description: ${p.fullDescription}`,
        `  Key Features: ${p.keyFeatures.join(', ')}`,
        `  Technologies: ${p.technologies.join(', ')}`,
        `  Personal Contribution: ${p.personalContribution}`,
        `  GitHub: ${p.githubUrl}${demo ? ` | Live Demo: ${demo}` : ''}`,
      ].join('\n');
    }),
    '',
    'EXPERIENCE & WORKSHOPS:',
    ...exps.map(
      (x) =>
        `- [${x.kind}] ${x.title} at ${x.organization} (${x.duration})${
          x.workMode ? ` [${x.workMode}]` : ''
        }${x.credentialId ? ` [ID: ${x.credentialId}]` : ''}\n  ${x.description}${
          x.highlights?.length ? `\n  Highlights: ${x.highlights.join(' | ')}` : ''
        }${x.technologies?.length ? `\n  Technologies: ${x.technologies.join(', ')}` : ''}`
    ),
    '',
    'CERTIFICATIONS:',
    ...certs.map(
      (c) =>
        `- ${c.title} — ${c.issuer} (${c.date})${c.gradeOrScore ? ` | ${c.gradeOrScore}` : ''}${
          c.credentialId ? ` | ID: ${c.credentialId}` : ''
        }`
    ),
  ];

  return lines.join('\n');
}

interface IntentPattern {
  topic: AssistantTopic;
  weight: number;
  patterns: RegExp[];
}

const INTENT_PATTERNS: IntentPattern[] = [
  {
    topic: 'contact',
    weight: 4,
    patterns: [
      /\b(contact|reach|email|mail|phone|whatsapp|linkedin|github|instagram|twitter|hire|hiring|collaborat|opportunit|internship provider|recruiter|message|connect|call|dm)\b/i,
      /(संपर्क|ईमेल|व्हॉट्सअॅप|व्हाट्सएप|जुड़|बोल|संदेश)/,
      /\b(sampark|sandesh|bata|call)\b/i,
    ],
  },
  {
    topic: 'resume',
    weight: 4,
    patterns: [
      /\b(resume|cv|curriculum vitae|download resume|biodata)\b/i,
      /(रेझ्युमे|बायोडाटा|रिज्यूमे|डाउनलोड)/,
    ],
  },
  {
    topic: 'projects',
    weight: 4,
    patterns: [
      /\b(project|projects|careernest|built|build|portfolio work|demo|live demo|repo|repository|feature|features|application|platform)\b/i,
      /(प्रोजेक्ट|प्रकल्प|परियोजना|काम)/,
    ],
  },
  {
    topic: 'experience',
    weight: 4,
    patterns: [
      /\b(intern|internship|thiranex|experience|work history|mentorship|practical experience)\b/i,
      /(अनुभव|इंटर्नशिप|प्रशिक्षण)/,
    ],
  },
  {
    topic: 'certifications',
    weight: 4,
    patterns: [
      /\b(certif|certificate|certifications|workshop|workshops|training|achiev|achievement|achievements|award|awards|nptel|nasa|arset|ibm|imarticus|robotics|iiot|pms)\b/i,
      /(प्रमाणपत्र|पुरस्कार|कार्यशाळा|यश|सर्टिफिकेट)/,
    ],
  },
  {
    topic: 'education',
    weight: 4,
    patterns: [
      /\b(educat|education|educational|college|university|sppu|dypcoei|patil|degree|b\.?tech|cgpa|sgpa|score|marks|percentage|10th|12th|hsc|ssc|coursework|school|semester|study|academic)\b/i,
      /(शिक्षण|पढ़ाई|महाविद्यालय|कॉलेज|डिग्री|गुण|मार्क्स)/,
      /\b(shikshan|padhai)\b/i,
    ],
  },
  {
    topic: 'cybersecurity',
    weight: 4,
    patterns: [
      /\b(cybersecurity|cyber security|ethical hacking|network security|digital forensics|security interest|infosec|hacking)\b/i,
      /(सायबर|सुरक्षा)/,
    ],
  },
  {
    topic: 'skills',
    weight: 3,
    patterns: [
      /\b(skill|skills|tech|technology|technologies|stack|program|programming|language|languages|c\+\+|python|flask|mysql|html|css|javascript|git|database|databases|frontend|backend|tools|platforms|ai apis)\b/i,
      /(कौशल्य|कौशल|तकनीक|तंत्रज्ञान|प्रोग्रामिंग|भाषा)/,
      /\b(kaushal|kaushalya)\b/i,
    ],
  },
  {
    topic: 'languages',
    weight: 5,
    patterns: [
      /\b(spoken language|spoken languages|speak|speaks|japanese|marathi|hindi|english)\b/i,
      /(बोल|भाषाएं|भाषा बोल)/,
    ],
  },
  {
    topic: 'interests',
    weight: 3,
    patterns: [
      /\b(interest|interests|goal|goals|passion|focus|career|future|aim|objective|aspire)\b/i,
      /(ध्येय|रुचि|करियर|लक्ष्य|आवड)/,
    ],
  },
  {
    topic: 'about',
    weight: 2,
    patterns: [
      /\b(who is|about rushikesh|tell me about|introduce|introduction|background|bio|biography|profile|rushikesh)\b/i,
      /(कोण|कौन|परिचय|माहिती|बारे में)/,
      /\b(kaun|kon|mahiti|jankari|sanga|batao|bataiye)\b/i,
    ],
  },
];

function inferTopicFromHistory(history: ChatTurn[]): AssistantTopic | null {
  for (let i = history.length - 1; i >= 0; i--) {
    const t = history[i].text.toLowerCase();
    if (t.includes('careernest') || t.includes('/projects')) return 'projects';
    if (t.includes('thiranex') || t.includes('/experience')) return 'experience';
    if (t.includes('nptel') || t.includes('nasa') || t.includes('/achievements')) {
      return 'certifications';
    }
    if (t.includes('cgpa') || t.includes('dypcoei') || t.includes('sppu')) return 'education';
    if (t.includes('/skills') || t.includes('flask')) return 'skills';
    if (t.includes('/contact') || t.includes('whatsapp')) return 'contact';
    if (t.includes('resume')) return 'resume';
    if (t.includes('cybersecurity')) return 'cybersecurity';
  }
  return null;
}

function classifyTopic(query: string, history: ChatTurn[]): AssistantTopic {
  const q = query.trim();
  const lower = q.toLowerCase();

  if (
    /^(hi|hello|hey|namaste|नमस्ते|नमस्कार|good\s+(morning|afternoon|evening)|greetings)\b/i.test(
      lower
    ) &&
    q.length < 32
  ) {
    return 'greeting';
  }

  let bestTopic: AssistantTopic = 'unknown';
  let bestScore = 0;

  for (const intent of INTENT_PATTERNS) {
    let score = 0;
    for (const rx of intent.patterns) {
      if (rx.test(q)) {
        score += intent.weight;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestTopic = intent.topic;
    }
  }

  // Follow-up resolution if no strong new intent matched
  const isFollowUp =
    /^(tell me more|more details|more|elaborate|what else|anything else|more about that|which technologies|what tech|links|how about|aur batao|अजून|और बताओ|पुढे)/i.test(
      lower
    ) ||
    (q.length < 24 && /\b(more|details|tech|link|when|where|features|demo)\b/i.test(lower));

  if (bestScore === 0 && isFollowUp) {
    return inferTopicFromHistory(history) || 'about';
  }

  return bestTopic;
}

export function generateStructuredPortfolioReply(
  rawInput: string,
  history: ChatTurn[] = [],
  custom?: Partial<PortfolioKnowledgeSnapshot>
): StructuredAssistantResponse {
  const base = getDefaultSnapshot();
  const profile = custom?.profile || base.profile;
  const education = (custom?.education || base.education).filter((e) => e.status !== 'draft');
  const skills = (custom?.skillCategories || base.skillCategories).filter(
    (s) => s.status !== 'draft'
  );
  const projects = (custom?.projects || base.projects).filter((p) => p.status !== 'draft');
  const certs = (custom?.certifications || base.certifications).filter(
    (c) => c.status !== 'draft'
  );
  const exps = (custom?.experiences || base.experiences).filter((x) => x.status !== 'draft');

  const lang = detectLanguage(rawInput);
  const topic = classifyTopic(rawInput, history);

  if (!rawInput.trim()) {
    return {
      topic: 'greeting',
      language: lang,
      text: 'Please enter a question about Rushikesh Toge’s skills, projects, education, experience, or contact details.',
    };
  }

  if (topic === 'greeting') {
    if (lang === 'hi') {
      return {
        topic,
        language: lang,
        text: `नमस्ते! मैं ${profile.name} का पर्सनल पोर्टफोलियो असिस्टेंट हूँ। आप मुझसे उनकी शिक्षा, तकनीकी कौशल, CareerNest प्रोजेक्ट, इंटर्नशिप, सर्टिफिकेशन या संपर्क विवरण के बारे में पूछ सकते हैं।`,
      };
    }
    if (lang === 'mr') {
      return {
        topic,
        language: lang,
        text: `नमस्कार! मी ${profile.name} यांचा पर्सनल पोर्टफोलिओ असिस्टंट आहे. तुम्ही त्यांच्या शिक्षण, तांत्रिक कौशल्ये, CareerNest प्रकल्प, इंटर्नशिप, प्रमाणपत्रे किंवा संपर्क माहितीबद्दल विचारू शकता.`,
      };
    }
    return {
      topic,
      language: lang,
      text: `Hello! I can help you explore ${profile.name}'s Computer Engineering background, technical skills, CareerNest project, C++ internship, certifications, and contact information. What would you like to know?`,
    };
  }

  if (topic === 'contact') {
    const extraSocials = (profile.portfolioLinks || [])
      .map((l) => `• ${l.label}: ${l.url}`)
      .join('\n');
    const heading =
      lang === 'hi'
        ? `${profile.name} से जुड़ने के सत्यापित माध्यम:`
        : lang === 'mr'
        ? `${profile.name} यांच्याशी संपर्क साधण्याचे अधिकृत मार्ग:`
        : `You can connect with ${profile.name} through these verified channels:`;
    return {
      topic,
      language: lang,
      text: `${heading}\n• Email: ${profile.email}\n• WhatsApp: +91 ${profile.phone} (https://wa.me/918788597783)\n• LinkedIn: ${profile.linkedin}\n• GitHub: ${profile.github}${
        extraSocials ? `\n${extraSocials}` : ''
      }\n\nHe is open to internships, software development, and cybersecurity opportunities.`,
      navLinks: [{ label: 'Open Contact Page', to: '/contact' }],
    };
  }

  if (topic === 'resume') {
    const text =
      lang === 'hi'
        ? `आप नीचे दिए गए बटन से ${profile.name} का रेज़्यूमे देख या डाउनलोड कर सकते हैं। इसमें उनकी शिक्षा, कौशल, CareerNest प्रोजेक्ट, Thiranex इंटर्नशिप और प्रमाणपत्र शामिल हैं।`
        : lang === 'mr'
        ? `तुम्ही खालील बटणावरून ${profile.name} यांचा रेझ्युमे पाहू किंवा डाउनलोड करू शकता. यामध्ये त्यांचे शिक्षण, कौशल्ये, CareerNest प्रकल्प, Thiranex इंटर्नशिप आणि प्रमाणपत्रांचा समावेश आहे.`
        : `You can view ${profile.name}'s resume using the actions below or the Download Resume button in the navigation bar. It covers his education, skills, CareerNest project, internship, and certifications.`;
    return {
      topic,
      language: lang,
      text,
      showResumeActions: true,
      navLinks: [{ label: 'Open Contact Page', to: '/contact' }],
    };
  }

  if (topic === 'projects') {
    if (projects.length === 0) {
      return {
        topic: 'unknown',
        language: lang,
        text: "I don't have verified information about that in Rushikesh's portfolio.",
      };
    }
    const primary = projects.find((p) => p.isFeatured) || projects[0];
    const intro =
      lang === 'hi'
        ? `${profile.name} का प्रमुख प्रोजेक्ट **${primary.title}**${
            primary.role ? ` (भूमिका: ${primary.role})` : ''
          } है:\n• विवरण: ${primary.shortDescription}\n• तकनीक: ${primary.technologies.join(', ')}\n• योगदान: ${primary.personalContribution}`
        : lang === 'mr'
        ? `${profile.name} यांचा प्रमुख प्रकल्प **${primary.title}**${
            primary.role ? ` (भूमिका: ${primary.role})` : ''
          } आहे:\n• माहिती: ${primary.shortDescription}\n• तंत्रज्ञान: ${primary.technologies.join(', ')}\n• योगदान: ${primary.personalContribution}`
        : `${profile.name}'s featured project is **${primary.title}**${
            primary.role ? ` (Role: ${primary.role})` : ''
          }:\n• Overview: ${primary.shortDescription}\n• Technologies: ${primary.technologies.join(', ')}\n• Contribution: ${primary.personalContribution}`;

    return {
      topic,
      language: lang,
      text: intro,
      matchedProjects: projects,
      navLinks: [{ label: 'Open Projects Page', to: '/projects' }],
    };
  }

  if (topic === 'experience') {
    const internships = exps.filter(
      (e) => e.kind === 'internship' || e.kind === 'professional_experience'
    );
    if (internships.length === 0) {
      return {
        topic: 'unknown',
        language: lang,
        text: "I don't have verified information about that in Rushikesh's portfolio.",
      };
    }
    const items = internships
      .map(
        (i) =>
          `• **${i.title}** — ${i.organization} (${i.duration}${
            i.workMode ? `, ${i.workMode}` : ''
          })\n  ${i.description}${
            i.technologies?.length ? `\n  Technologies: ${i.technologies.join(', ')}` : ''
          }`
      )
      .join('\n');
    const prefix =
      lang === 'hi'
        ? `${profile.name} का इंटर्नशिप अनुभव:`
        : lang === 'mr'
        ? `${profile.name} यांचा इंटर्नशिप अनुभव:`
        : `${profile.name}'s verified internship experience:`;
    return {
      topic,
      language: lang,
      text: `${prefix}\n${items}`,
      navLinks: [{ label: 'Open Experience Page', to: '/experience' }],
    };
  }

  if (topic === 'certifications') {
    const workshops = exps.filter(
      (e) =>
        e.kind === 'workshop' ||
        e.kind === 'industrial_training' ||
        e.kind === 'achievement' ||
        e.kind === 'event'
    );
    const certLines = certs
      .map(
        (c) =>
          `• **${c.title}** — ${c.issuer} (${c.date})${c.gradeOrScore ? ` [${c.gradeOrScore}]` : ''}`
      )
      .join('\n');
    const workshopLines = workshops
      .map((w) => `• **${w.title}** — ${w.organization} (${w.duration})`)
      .join('\n');
    const prefix =
      lang === 'hi'
        ? `सत्यापित सर्टिफिकेशन (${certs.length}):`
        : lang === 'mr'
        ? `प्रमाणित सर्टिफिकेशन्स (${certs.length}):`
        : `Verified Certifications (${certs.length}):`;
    return {
      topic,
      language: lang,
      text: `${prefix}\n${certLines}${
        workshopLines ? `\n\nWorkshops & Industrial Training:\n${workshopLines}` : ''
      }`,
      navLinks: [
        { label: 'Open Achievements Page', to: '/achievements' },
        { label: 'Open Experience Page', to: '/experience' },
      ],
    };
  }

  if (topic === 'education') {
    const eduLines = education
      .map(
        (e) =>
          `• **${e.level}** — ${e.institution} (${e.year}) | ${e.scoreLabel}: ${e.scoreValue}${
            e.details?.length ? ` (${e.details.join(', ')})` : ''
          }`
      )
      .join('\n');
    const prefix =
      lang === 'hi'
        ? `${profile.name} की शैक्षणिक पृष्ठभूमि:`
        : lang === 'mr'
        ? `${profile.name} यांची शैक्षणिक पार्श्वभूमी:`
        : `${profile.name}'s educational background:`;
    return {
      topic,
      language: lang,
      text: `${prefix}\n${eduLines}\n\nRelevant Coursework: ${(
        profile.relevantCoursework || []
      ).join(', ')}.`,
      navLinks: [{ label: 'Open About Page', to: '/about' }],
    };
  }

  if (topic === 'cybersecurity') {
    const secAreas = (profile.interests || []).filter((i) =>
      /(cyber|hack|network|forensic|security|ai|software)/i.test(i)
    );
    const prefix =
      lang === 'hi'
        ? `${profile.name} की साइबर सुरक्षा और टेक्नोलॉजी में मुख्य रुचियाँ:`
        : lang === 'mr'
        ? `${profile.name} यांची सायबरसुरक्षा आणि तंत्रज्ञानातील मुख्य आवड:`
        : `${profile.name}'s cybersecurity & engineering focus areas:`;
    return {
      topic,
      language: lang,
      text: `${prefix} ${secAreas.join(', ')}.\n\nHe is studying Computer Networks and Operating Systems as part of his B.Tech Computer Engineering curriculum at ${
        profile.educationSummary?.college
      }.`,
      navLinks: [
        { label: 'Open Skills Page', to: '/skills' },
        { label: 'Open About Page', to: '/about' },
      ],
    };
  }

  if (topic === 'languages') {
    return {
      topic,
      language: lang,
      text: `${profile.name} speaks: ${(profile.spokenLanguages || []).join(', ')}.`,
      navLinks: [{ label: 'Open About Page', to: '/about' }],
    };
  }

  if (topic === 'skills') {
    const catLines = skills.map((c) => `• **${c.title}**: ${c.skills.join(', ')}`).join('\n');
    const prefix =
      lang === 'hi'
        ? `${profile.name} के सत्यापित तकनीकी कौशल (${skills.length} श्रेणियाँ):`
        : lang === 'mr'
        ? `${profile.name} यांची प्रमाणित तांत्रिक कौशल्ये (${skills.length} विभाग):`
        : `${profile.name}'s verified technical skills across ${skills.length} categories:`;
    return {
      topic,
      language: lang,
      text: `${prefix}\n${catLines}`,
      navLinks: [{ label: 'Open Skills Page', to: '/skills' }],
    };
  }

  if (topic === 'interests') {
    const prefix =
      lang === 'hi'
        ? `${profile.name} की करियर रुचियाँ और लक्ष्य:`
        : lang === 'mr'
        ? `${profile.name} यांची करिअर उद्दिष्टे आणि आवडीचे क्षेत्र:`
        : `${profile.name}'s career interests and engineering goals:`;
    return {
      topic,
      language: lang,
      text: `${prefix}\n• Focus Areas: ${(profile.interests || []).join(', ')}\n• Current Path: Pursuing ${
        profile.educationSummary?.degree || 'B.Tech in Computer Engineering'
      } at ${profile.educationSummary?.college} while building practical software and strengthening cybersecurity foundations.`,
      navLinks: [{ label: 'Open About Page', to: '/about' }],
    };
  }

  if (topic === 'about') {
    const introText =
      lang === 'hi'
        ? `${profile.name} (${profile.headline}) ${profile.location} से हैं। वे ${profile.educationSummary?.college} से ${profile.educationSummary?.degree} (First Year CGPA: ${(
            profile.educationSummary?.cgpa ?? 9.39
          ).toFixed(2)}) कर रहे हैं।\n\n${profile.intro}`
        : lang === 'mr'
        ? `${profile.name} (${profile.headline}) हे ${profile.location} येथील आहेत. ते ${profile.educationSummary?.college} मधून ${profile.educationSummary?.degree} (First Year CGPA: ${(
            profile.educationSummary?.cgpa ?? 9.39
          ).toFixed(2)}) करत आहेत.\n\n${profile.intro}`
        : `${profile.name} is a ${profile.headline} based in ${profile.location}, currently pursuing ${profile.educationSummary?.degree} at ${profile.educationSummary?.college} (First Year CGPA: ${(
            profile.educationSummary?.cgpa ?? 9.39
          ).toFixed(2)}).\n\n${profile.intro}`;
    return {
      topic,
      language: lang,
      text: introText,
      navLinks: [
        { label: 'Open About Page', to: '/about' },
        { label: 'Open Projects Page', to: '/projects' },
      ],
    };
  }

  return {
    topic: 'unknown',
    language: lang,
    text: "I don't have verified information about that in Rushikesh's portfolio.",
  };
}

export function generatePortfolioFallbackReply(
  rawInput: string,
  history: ChatTurn[] = [],
  custom?: Partial<PortfolioKnowledgeSnapshot>
): string {
  return generateStructuredPortfolioReply(rawInput, history, custom).text;
}
