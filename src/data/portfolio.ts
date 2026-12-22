export type Locale = "en" | "es";

export interface ProsavisLayer {
  id: "mobile" | "backend" | "panel" | "web";
  name: string;
  tag: string;
  summary: string;
  stack: string[];
  highlights: string[];
}

export interface ProsavisScreen {
  id: string;
  label: string;
  caption: string;
  lightSrc: string;
  darkSrc: string;
}

export interface CuratedProject {
  id: "groq-dictation" | "pdm-manager" | "asr-gui";
  name: string;
  category: string;
  period: string;
  visibility: "public" | "private" | "research";
  visibilityLabel: string;
  repoUrl?: string;
  summary: string;
  engineeringHighlights: string[];
  stack: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  startDate: string;
  endDate?: string;
  location: string;
  bullets: string[];
  stack: string[];
}

export interface PortfolioContent {
  locale: Locale;
  canonicalPath: string;
  alternatePath: string;
  alternateLabel: string;
  cvPdfPath: string;
  seo: {
    title: string;
    description: string;
  };
  nav: {
    work: string;
    prosavis: string;
    mib: string;
    projects: string;
    experience: string;
    contact: string;
    cv: string;
    skipToContent: string;
    themeToggleLabel: string;
  };
  hero: {
    availability: string;
    degreeBadge: string;
    name: string;
    headline: string;
    thesis: string;
    primaryCta: string;
    secondaryCta: string;
    metrics: Array<{ value: string; label: string }>;
    pillarTitle: string;
    pillars: Array<{
      id: string;
      label: string;
      title: string;
      detail: string;
      stack: string[];
    }>;
  };
  prosavis: {
    eyebrow: string;
    title: string;
    subtitle: string;
    rolePeriod: string;
    liveUrl: string;
    liveLabel: string;
    storesNote: string;
    metrics: Array<{ value: string; label: string }>;
    explorerHeading: string;
    screensHeading: string;
    layers: ProsavisLayer[];
    screens: ProsavisScreen[];
  };
  mib: {
    eyebrow: string;
    title: string;
    subtitle: string;
    demoBadge: string;
    privacyNote: string;
    stack: string[];
    architectureBullets: string[];
    voicePromptLabel: string;
    fallbackToggleLabel: string;
    resetLabel: string;
    tabs: {
      home: string;
      accounts: string;
      loans: string;
      voice: string;
    };
  };
  projectsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    groqGalleryCaption: {
      terminal: string;
      daylight: string;
    };
    pdmFlowTitle: string;
    asrOutputTitle: string;
    items: CuratedProject[];
  };
  experienceSection: {
    eyebrow: string;
    title: string;
    educationTitle: string;
    certificationsTitle: string;
    skillsTitle: string;
    languagesTitle: string;
    items: ExperienceItem[];
    education: {
      degree: string;
      institution: string;
      period: string;
      location: string;
      highlights: string[];
    };
    certifications: string[];
    skills: Array<{ category: string; items: string[] }>;
    languages: string[];
  };
  contactSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    copyEmail: string;
    copiedEmail: string;
    downloadEn: string;
    downloadEs: string;
    aiReadableNote: string;
    footerCopyright: string;
  };
}

export const PERSON_META = {
  name: "Camilo Castañeda Yepes",
  email: "camilocastanedayepes@gmail.com",
  phone: "+57 301 229 1448",
  location: "Pereira, Risaralda, Colombia",
  siteUrl: "https://camcy.github.io",
  githubUrl: "https://github.com/camCy",
  linkedinUrl: "https://www.linkedin.com/in/camilo-castaneda-yepes",
  prosavisUrl: "https://www.prosavis.com",
} as const;

export const PORTFOLIO: Record<Locale, PortfolioContent> = {
  en: {
    locale: "en",
    canonicalPath: "/",
    alternatePath: "/es/",
    alternateLabel: "ES",
    cvPdfPath: "/cv/Camilo_Castaneda_Yepes_CV_EN.pdf",
    seo: {
      title:
        "Camilo Castañeda Yepes — Systems & Telecommunications Engineer | Full Stack, Software & Data",
      description:
        "Portfolio of Camilo Castañeda Yepes, Systems & Telecommunications Engineer (Mid-level). App Lead Developer at Prosavis (1,500+ users), full-stack TypeScript/React/Flutter, Firebase/GCP, AWS/SQL Server ETL, and applied AI engineering.",
    },
    nav: {
      work: "Selected Work",
      prosavis: "Prosavis",
      mib: "MIB Demo",
      projects: "Projects",
      experience: "Experience",
      contact: "Contact",
      cv: "ATS CV",
      skipToContent: "Skip to main content",
      themeToggleLabel: "Toggle light or dark theme",
    },
    hero: {
      availability: "Open to Remote & Hybrid · Mid-level",
      degreeBadge: "Systems & Telecommunications Engineer",
      name: "Camilo Castañeda Yepes",
      headline: "Software, Full Stack & Data/Cloud Engineering",
      thesis:
        "I design and ship production mobile/web applications, cloud backends, and ETL data pipelines. Currently App Lead Developer at Prosavis (1,500+ users across Android & iOS), with prior remote experience delivering SQL Server/AWS systems under ISO 27001.",
      primaryCta: "Download ATS CV (EN)",
      secondaryCta: "Inspect Architecture",
      metrics: [
        { value: "2.5+ yrs", label: "Industry & Applied Research" },
        { value: "1,500+", label: "Active Users at Prosavis" },
        { value: "ISO 27001", label: "Security & Cloud Ops" },
      ],
      pillarTitle: "Core Engineering Scope",
      pillars: [
        {
          id: "fullstack",
          label: "01 · Mobile & Web",
          title: "Production Full-Stack Delivery",
          detail:
            "Flutter (Clean Architecture, BLoC, GoRouter), React 18/19, TypeScript, Next.js, and Electron apps engineered for maintainability.",
          stack: ["TypeScript", "React", "Flutter", "Dart", "Tailwind CSS"],
        },
        {
          id: "cloud",
          label: "02 · Cloud & Data",
          title: "Serverless Backends & ETL Pipelines",
          detail:
            "Firebase Cloud Functions v2 (Node.js/Express), Firestore Security Rules, GCP, AWS, and multi-source Microsoft SQL Server ETL.",
          stack: ["Node.js", "Firebase/GCP", "AWS", "SQL Server", "SQLite"],
        },
        {
          id: "ai",
          label: "03 · Applied AI",
          title: "Practical LLM & Speech Pipelines",
          detail:
            "Production Gemini AI integrations, Groq + Gemini fallback orchestration, offline faster-whisper ASR, and ML predictive maintenance.",
          stack: ["Python", "Gemini", "Groq", "Whisper", "FastAPI"],
        },
      ],
    },
    prosavis: {
      eyebrow: "Flagship Production System",
      title: "Prosavis — Multi-Platform Local Services Marketplace",
      subtitle:
        "End-to-end engineering ownership as App Lead Developer across the Flutter mobile app, Firebase/GCP serverless backend, React TypeScript admin dashboard, and web storefront.",
      rolePeriod: "App Lead Developer · Oct 2025 – Present",
      liveUrl: "https://www.prosavis.com",
      liveLabel: "Visit prosavis.com",
      storesNote: "Published on Google Play & Apple App Store (Colombia)",
      metrics: [
        { value: "1,500+", label: "Total Users" },
        { value: "900+", label: "Service Providers" },
        { value: "600+", label: "Clients" },
        { value: "97", label: "Providers in Cartago Expansion" },
      ],
      explorerHeading: "Interactive 4-Layer System Architecture",
      screensHeading: "Public App Storefront & Flow Previews",
      layers: [
        {
          id: "mobile",
          name: "Flutter Mobile App",
          tag: "Android & iOS · Clean Architecture",
          summary:
            "Three-layer Clean Architecture (Presentation, Domain, Data) with BLoC state management, GoRouter navigation, and GetIt dependency injection.",
          stack: [
            "Flutter / Dart",
            "flutter_bloc",
            "GoRouter",
            "GetIt",
            "Gemini AI",
            "Remote Config",
          ],
          highlights: [
            "Remote-controlled forced and optional app version updates via Firebase Remote Config.",
            "Google & Apple Sign-In, geolocation/geocoding, Crashlytics, App Check, and Performance telemetry.",
            "Integrated Gemini AI conversational assistance directly into the client workflow.",
          ],
        },
        {
          id: "backend",
          name: "Centralized Firebase / GCP Backend",
          tag: "Cloud Functions v2 · Node.js 20",
          summary:
            "Shared serverless backend serving both the Flutter app and React admin dashboard with strict Firestore/Storage security rules and automated tests.",
          stack: [
            "TypeScript",
            "Node.js 20",
            "Cloud Functions v2",
            "Express",
            "Firestore",
            "Jest",
          ],
          highlights: [
            "Modular functions for auth sync, referral counters, service quality scoring, verification workflows, and scheduled housekeeping.",
            "Hardened HTTP middleware using Helmet, CORS, rate limiting, and validator guards.",
            "Jest unit test suites covering scoring logic and security guards.",
          ],
        },
        {
          id: "panel",
          name: "React Admin Dashboard",
          tag: "React 18 + TypeScript · Vite",
          summary:
            "Operational control center for managing user accounts, provider verifications, service moderation, and platform growth analytics.",
          stack: [
            "React 18",
            "TypeScript",
            "Vite",
            "Material-UI 5",
            "Recharts",
            "React Query",
          ],
          highlights: [
            "Data-dense administrative views with MUI X Data Grid, Recharts, and virtualized lists.",
            "Schema-validated moderation forms (React Hook Form + Yup) backed by Firebase Admin.",
            "Strict CI hygiene with ESLint, Prettier, TypeScript checks, and Husky hooks.",
          ],
        },
        {
          id: "web",
          name: "Public Web & Prosavito AI",
          tag: "prosavis.com · Firebase Hosting",
          summary:
            "Fast public landing experience introducing verified local services, legal/account-deletion compliance flows, and the Prosavito Gemini assistant.",
          stack: [
            "HTML5 / CSS3",
            "JavaScript",
            "Firebase Hosting",
            "Firebase Auth",
            "Gemini API",
            "reCAPTCHA v3",
          ],
          highlights: [
            "Light & dark WebP marketing assets optimized for high-speed mobile landing.",
            "App Store & Google Play compliant self-service account deletion workflow.",
            "Integrated Prosavito AI chatbot answering customer and provider onboarding questions.",
          ],
        },
      ],
      screens: [
        {
          id: "home",
          label: "Discovery",
          caption: "Home marketplace discovery & verified provider showcase",
          lightSrc: "/images/prosavis/1-Inicio.webp",
          darkSrc: "/images/prosavis/1-Dark.webp",
        },
        {
          id: "categories",
          label: "Categories",
          caption: "Structured local service categories & quick search",
          lightSrc: "/images/prosavis/3-Categoria.webp",
          darkSrc: "/images/prosavis/3-dark.webp",
        },
        {
          id: "verification",
          label: "Verification",
          caption: "Identity & trust verification flow for service providers",
          lightSrc: "/images/prosavis/7-verificacion.webp",
          darkSrc: "/images/prosavis/7-dark.webp",
        },
      ],
    },
    mib: {
      eyebrow: "Interactive Product Demo",
      title: "MIB — Local-First Personal Finance App",
      subtitle:
        "Cross-platform Flutter personal finance manager designed for privacy: 100% local SQLite persistence, biometric lock, manual Google Drive backup, and Spanish voice-to-transaction parsing.",
      demoBadge: "Interactive Demo · 100% Fictional Data",
      privacyNote:
        "Zero real account balances: all demo figures below are synthetic COP sample records.",
      stack: [
        "Flutter / Dart",
        "SQLite (sqflite v4)",
        "Groq + Gemini 2.0 Flash",
        "Speech-to-Text (es_CO)",
        "Google Drive API",
        "local_auth Biometrics",
        "fl_chart",
      ],
      architectureBullets: [
        "Offline-first SQLite relational database with versioned schema migrations (v1 → v4) modeling accounts, transactions, transfers, loans, and partial loan payments.",
        "Dual-LLM voice parser: converts natural Colombian Spanish speech into structured JSON transactions via Groq primary inference with automatic Gemini 2.0 Flash fallback.",
        "Privacy-by-design: balance masking toggle, device biometric authentication, custom Cobalt/Plum light & dark themes, and user-triggered Google Drive backups.",
      ],
      voicePromptLabel: "Try a simulated Spanish voice command:",
      fallbackToggleLabel: "Simulate Groq rate-limit → Gemini 2.0 Flash fallback",
      resetLabel: "Reset demo data",
      tabs: {
        home: "Home",
        accounts: "Accounts",
        loans: "Loans",
        voice: "Voice AI",
      },
    },
    projectsSection: {
      eyebrow: "Additional Curated Engineering",
      title: "Desktop AI, Applied ML Research & Audio Pipelines",
      subtitle:
        "Focused engineering projects demonstrating systems thinking, local-first AI execution, and clean data workflows.",
      groqGalleryCaption: {
        terminal: "Floating glass overlay (Terminal theme) — Whisper STT + token optimization",
        daylight: "Expanded editor & snippet history (Daylight theme) — Groq punctuation & accent repair",
      },
      pdmFlowTitle: "PdM-Manager Predictive Maintenance Pipeline",
      asrOutputTitle: "Structured JSON + Latency / RTF Output",
      items: [
        {
          id: "groq-dictation",
          name: "Groq-Dictation",
          category: "Desktop AI App · Cross-Platform",
          period: "2026",
          visibility: "private",
          visibilityLabel: "Private Repo",
          summary:
            "Always-on-top desktop voice dictation utility tailored for Colombian Spanish. Records microphone audio, transcribes with Whisper, repairs punctuation/accents via Groq LLMs, and ships as self-contained native binaries.",
          engineeringHighlights: [
            "Built with Electron 42, React 19, TypeScript, and Tailwind CSS v4 featuring a floating glass lens overlay, radial quick menu, and 6 built-in WCAG-checked themes.",
            "Includes a dedicated token optimizer pipeline (@atjsh/llmlingua-2 + js-tiktoken) and background worker compression.",
            "Packaged for zero-dependency distribution on Windows (.exe portable & installer) and Linux (AppImage & native Arch .pacman).",
          ],
          stack: [
            "Electron 42",
            "React 19",
            "TypeScript",
            "Tailwind CSS v4",
            "Groq SDK",
            "Whisper",
            "llmlingua-2",
          ],
        },
        {
          id: "pdm-manager",
          name: "PdM-Manager",
          category: "Applied ML Research · UCP & UAO",
          period: "Apr 2024 – Dec 2025",
          visibility: "research",
          visibilityLabel: "Inter-Institutional Research",
          summary:
            "Predictive maintenance platform co-developed between Universidad Católica de Pereira and Universidad Autónoma de Occidente to monitor industrial equipment health and anticipate failures with Machine Learning.",
          engineeringHighlights: [
            "Designed the relational database schema and contributed actively to core Python software construction and data visualization.",
            "Engineered synthetic industrial telemetry datasets across multiple generation methodologies to validate and benchmark initial ML failure-prediction models.",
          ],
          stack: [
            "Python",
            "Machine Learning",
            "Relational DB Design",
            "Synthetic Data",
            "Data Visualization",
          ],
        },
        {
          id: "asr-gui",
          name: "ASR GUI — Spanish Speech-to-Text Pipeline",
          category: "Data & Local Audio AI",
          period: "Aug 2025",
          visibility: "public",
          visibilityLabel: "Public Repo",
          repoUrl: "https://github.com/camCy/asr_gui_project",
          summary:
            "100% offline Spanish audio and video transcription pipeline supporting WAV, MP3, MP4, FLAC, and MKV containers with deterministic audio normalization and structured telemetry outputs.",
          engineeringHighlights: [
            "Normalizes heterogeneous media inputs to 16 kHz mono FLAC via FFmpeg before local CTranslate2 / faster-whisper inference (CPU or CUDA/MPS).",
            "Exports clean transcripts (.txt) alongside structured JSON reports capturing model latency and real-time factor (RTF) benchmarks.",
          ],
          stack: [
            "Python",
            "Streamlit",
            "faster-whisper",
            "CTranslate2",
            "FFmpeg",
            "NumPy",
          ],
        },
      ],
    },
    experienceSection: {
      eyebrow: "Background & Credentials",
      title: "Experience, Education & Technical Stack",
      educationTitle: "Education & Distinctions",
      certificationsTitle: "Certifications",
      skillsTitle: "Verified Technical Stack",
      languagesTitle: "Languages",
      items: [
        {
          company: "Prosavis",
          role: "App Lead Developer",
          period: "Oct 2025 – Present",
          startDate: "2025-10",
          location: "Colombia · On-site",
          bullets: [
            "Led end-to-end Flutter app development (Clean Architecture, BLoC, GoRouter, GetIt), scaling to 1,500+ users (900+ providers, 600+ clients) across Colombia's Coffee Region and Cartago (97 providers).",
            "Built and maintained the React 18 + TypeScript admin dashboard (Vite, Material-UI, Recharts, React Query) for provider verification and analytics.",
            "Engineered centralized Firebase/GCP backend services (Cloud Functions v2, Node.js 20, Express, Firestore, Remote Config, App Check, Crashlytics) with security rules and Jest unit tests.",
          ],
          stack: ["Flutter", "React", "TypeScript", "Firebase / GCP", "Node.js", "Gemini AI"],
        },
        {
          company: "Total Report (JW Project House)",
          role: "Software & Data Implementation Engineer",
          period: "May 2024 – Sep 2025",
          startDate: "2024-05",
          endDate: "2025-09",
          location: "Bogotá, Colombia · Remote",
          bullets: [
            "Led multi-source ETL implementations with Microsoft SQL Server and cloud infrastructure to deliver reliable analytical datasets for enterprise clients.",
            "Administered AWS and Windows/Linux server environments covering deployments, updates, network security, and uptime.",
            "Authored technical process documentation and contributed directly to ISO 27001 compliance alongside client onboarding and technical training.",
          ],
          stack: ["SQL Server", "ETL", "AWS", "Windows / Linux Server", "ISO 27001"],
        },
        {
          company: "Universidad Católica de Pereira",
          role: "Machine Learning Research Resident",
          period: "Apr 2024 – Dec 2025",
          startDate: "2024-04",
          endDate: "2025-12",
          location: "Pereira, Colombia",
          bullets: [
            "Co-developed PdM-Manager (UCP & UAO), contributing relational database design and Python software engineering.",
            "Generated synthetic industrial datasets using multiple methodologies to validate initial ML predictive maintenance models.",
          ],
          stack: ["Python", "Machine Learning", "SQL", "Synthetic Data"],
        },
      ],
      education: {
        degree: "B.S. in Systems and Telecommunications Engineering",
        institution: "Universidad Católica de Pereira",
        period: "Jan 2021 – Nov 2025",
        location: "Pereira, Colombia",
        highlights: [
          "Two-time Academic Tutor in Programming Methodology.",
          "Represented UCP in two National Competitive Programming Marathons (XXXVII & XXXVIII ACIS/REDIS) with the Coders team.",
          "Developed an NLP sentiment analysis academic project.",
        ],
      },
      certifications: [
        "Career Essentials in System Administration — Microsoft & LinkedIn (Jun 2024)",
        "SCRUM Foundation Professional Certification — CertiProf",
        "Introduction to Professional Skills in Data Analysis — LinkedIn Learning",
        "Introduction to Network Design — SENA",
      ],
      skills: [
        {
          category: "Languages",
          items: ["TypeScript", "JavaScript", "Python", "Dart", "SQL", "Java", "C++", "Bash"],
        },
        {
          category: "Frontend & Mobile",
          items: ["React", "Next.js", "Astro", "Angular", "Flutter", "Electron", "Tailwind CSS", "Material-UI"],
        },
        {
          category: "Backend & Cloud",
          items: ["Node.js", "Express", "FastAPI", "Firebase (Functions v2, Firestore)", "Google Cloud (GCP)", "AWS", "REST APIs"],
        },
        {
          category: "Data & AI / ML",
          items: ["ETL Pipelines", "SQL Server", "MySQL", "SQLite", "Supabase", "Power BI", "Machine Learning", "NLP", "Gemini / Groq / Whisper"],
        },
        {
          category: "DevOps & Quality",
          items: ["Linux / Windows Server", "Git / GitHub Actions", "Jest", "Vitest", "Clean Architecture", "Scrum", "ISO 27001"],
        },
      ],
      languages: ["Spanish — Native", "English — B2 (Upper Intermediate)"],
    },
    contactSection: {
      eyebrow: "Get in Touch",
      title: "Ready for Mid-Level Full Stack, Software or Data Engineering Roles",
      subtitle:
        "Available for remote opportunities across LATAM and US/Global teams, or hybrid roles in Colombia.",
      copyEmail: "Copy Email",
      copiedEmail: "Email Copied",
      downloadEn: "ATS CV (English PDF)",
      downloadEs: "ATS CV (Spanish PDF)",
      aiReadableNote: "AI-readable dossier available at",
      footerCopyright: "Camilo Castañeda Yepes · Built with Astro 5 + React Islands",
    },
  },

  es: {
    locale: "es",
    canonicalPath: "/es/",
    alternatePath: "/",
    alternateLabel: "EN",
    cvPdfPath: "/cv/Camilo_Castaneda_Yepes_CV_ES.pdf",
    seo: {
      title:
        "Camilo Castañeda Yepes — Ingeniero de Sistemas y Telecomunicaciones | Software, Full Stack y Datos",
      description:
        "Portafolio de Camilo Castañeda Yepes, Ingeniero de Sistemas y Telecomunicaciones (Mid-level). App Lead Developer en Prosavis (1,500+ usuarios), desarrollo Full Stack TypeScript/React/Flutter, Firebase/GCP, ETL con SQL Server/AWS e IA aplicada.",
    },
    nav: {
      work: "Proyectos",
      prosavis: "Prosavis",
      mib: "Demo MIB",
      projects: "Ingeniería",
      experience: "Experiencia",
      contact: "Contacto",
      cv: "CV ATS",
      skipToContent: "Saltar al contenido principal",
      themeToggleLabel: "Cambiar entre tema claro y oscuro",
    },
    hero: {
      availability: "Disponible Remoto e Híbrido · Mid-level",
      degreeBadge: "Ingeniero de Sistemas y Telecomunicaciones",
      name: "Camilo Castañeda Yepes",
      headline: "Ingeniería de Software, Full Stack y Datos / Cloud",
      thesis:
        "Diseño y llevo a producción aplicaciones móviles y web, backends en la nube y pipelines ETL. Actualmente lidero el desarrollo en Prosavis (1,500+ usuarios en Android e iOS), con experiencia previa remota implementando sistemas SQL Server y AWS bajo ISO 27001.",
      primaryCta: "Descargar CV ATS (ES)",
      secondaryCta: "Ver Arquitectura",
      metrics: [
        { value: "2.5+ años", label: "Industria e Investigación" },
        { value: "1,500+", label: "Usuarios en Prosavis" },
        { value: "ISO 27001", label: "Seguridad y Operación Cloud" },
      ],
      pillarTitle: "Foco Técnico Principal",
      pillars: [
        {
          id: "fullstack",
          label: "01 · Móvil y Web",
          title: "Entrega Full Stack en Producción",
          detail:
            "Flutter (Clean Architecture, BLoC, GoRouter), React 18/19, TypeScript, Next.js y aplicaciones de escritorio con Electron.",
          stack: ["TypeScript", "React", "Flutter", "Dart", "Tailwind CSS"],
        },
        {
          id: "cloud",
          label: "02 · Cloud y Datos",
          title: "Backends Serverless y Pipelines ETL",
          detail:
            "Firebase Cloud Functions v2 (Node.js/Express), reglas de seguridad Firestore, GCP, AWS y ETL multifuente con SQL Server.",
          stack: ["Node.js", "Firebase/GCP", "AWS", "SQL Server", "SQLite"],
        },
        {
          id: "ai",
          label: "03 · IA Aplicada",
          title: "Flujos LLM y Voz Prácticos",
          detail:
            "Integración de Gemini AI en producción, orquestación Groq + fallback Gemini, ASR local con faster-whisper y ML predictivo.",
          stack: ["Python", "Gemini", "Groq", "Whisper", "FastAPI"],
        },
      ],
    },
    prosavis: {
      eyebrow: "Sistema en Producción — Caso Destacado",
      title: "Prosavis — Plataforma Multiplataforma de Servicios Locales",
      subtitle:
        "Liderazgo técnico de punta a punta como App Lead Developer en la app móvil Flutter, backend serverless en Firebase/GCP, panel administrativo en React + TypeScript y portal web.",
      rolePeriod: "App Lead Developer · Oct 2025 – Actualidad",
      liveUrl: "https://www.prosavis.com",
      liveLabel: "Visitar prosavis.com",
      storesNote: "Publicada en Google Play y Apple App Store (Colombia)",
      metrics: [
        { value: "1,500+", label: "Usuarios Totales" },
        { value: "900+", label: "Prestadores" },
        { value: "600+", label: "Clientes" },
        { value: "97", label: "Prestadores en Cartago" },
      ],
      explorerHeading: "Explorador Interactivo de Arquitectura (4 Capas)",
      screensHeading: "Vistas Públicas de la App en Producción",
      layers: [
        {
          id: "mobile",
          name: "App Móvil Flutter",
          tag: "Android e iOS · Clean Architecture",
          summary:
            "Clean Architecture en tres capas (Presentation, Domain, Data) con manejo de estado BLoC, navegación con GoRouter e inyección de dependencias con GetIt.",
          stack: [
            "Flutter / Dart",
            "flutter_bloc",
            "GoRouter",
            "GetIt",
            "Gemini AI",
            "Remote Config",
          ],
          highlights: [
            "Sistema remoto de actualizaciones obligatorias y opcionales gobernado desde Firebase Remote Config.",
            "Inicio de sesión con Google y Apple, geolocalización, Crashlytics, App Check y telemetría de rendimiento.",
            "Asistencia conversacional integrada con Gemini AI para orientar a clientes dentro de la app.",
          ],
        },
        {
          id: "backend",
          name: "Backend Centralizado Firebase / GCP",
          tag: "Cloud Functions v2 · Node.js 20",
          summary:
            "Backend serverless compartido entre la app Flutter y el panel React, respaldado por reglas estrictas en Firestore/Storage y pruebas unitarias.",
          stack: [
            "TypeScript",
            "Node.js 20",
            "Cloud Functions v2",
            "Express",
            "Firestore",
            "Jest",
          ],
          highlights: [
            "Funciones modulares para sincronización de usuarios, referidos, cálculo de puntajes de calidad, verificaciones y limpieza programada.",
            "Capa HTTP reforzada con Helmet, CORS, rate-limit y validaciones de entrada.",
            "Pruebas unitarias en Jest para lógica de calificación y guardas de seguridad.",
          ],
        },
        {
          id: "panel",
          name: "Panel Administrativo React",
          tag: "React 18 + TypeScript · Vite",
          summary:
            "Centro operativo para administración de usuarios, validación documental de prestadores, moderación de servicios y analítica de crecimiento.",
          stack: [
            "React 18",
            "TypeScript",
            "Vite",
            "Material-UI 5",
            "Recharts",
            "React Query",
          ],
          highlights: [
            "Tablas y gráficos operativos con MUI X Data Grid, Recharts y listas virtualizadas.",
            "Formularios validados (React Hook Form + Yup) integrados con Firebase Admin.",
            "Control de calidad continuo con ESLint, Prettier, TypeScript estricto y Husky.",
          ],
        },
        {
          id: "web",
          name: "Web Pública y Prosavito AI",
          tag: "prosavis.com · Firebase Hosting",
          summary:
            "Landing pública optimizada para conversión de clientes y prestadores, cumplimiento de políticas de tiendas y chatbot Prosavito con Gemini.",
          stack: [
            "HTML5 / CSS3",
            "JavaScript",
            "Firebase Hosting",
            "Firebase Auth",
            "Gemini API",
            "reCAPTCHA v3",
          ],
          highlights: [
            "Recursos WebP optimizados en modo claro y oscuro para carga instantánea en móviles.",
            "Flujo autenticado de eliminación de cuenta conforme a requisitos de Apple y Google Play.",
            "Chatbot Prosavito con Gemini API para resolver dudas de registro y uso.",
          ],
        },
      ],
      screens: [
        {
          id: "home",
          label: "Inicio",
          caption: "Descubrimiento de servicios locales y profesionales verificados",
          lightSrc: "/images/prosavis/1-Inicio.webp",
          darkSrc: "/images/prosavis/1-Dark.webp",
        },
        {
          id: "categories",
          label: "Categorías",
          caption: "Exploración estructurada por categoría y búsqueda ágil",
          lightSrc: "/images/prosavis/3-Categoria.webp",
          darkSrc: "/images/prosavis/3-dark.webp",
        },
        {
          id: "verification",
          label: "Verificación",
          caption: "Flujo de validación de identidad y confianza para prestadores",
          lightSrc: "/images/prosavis/7-verificacion.webp",
          darkSrc: "/images/prosavis/7-dark.webp",
        },
      ],
    },
    mib: {
      eyebrow: "Demo Interactiva de Producto",
      title: "MIB — App de Finanzas Personales (Local-First)",
      subtitle:
        "Aplicación multiplataforma en Flutter diseñada para privacidad real: persistencia local en SQLite, bloqueo biométrico, respaldo manual en Google Drive y registro de gastos por voz en español.",
      demoBadge: "Demo Interactiva · Datos 100% Ficticios",
      privacyNote:
        "Sin datos financieros reales: todas las cifras de esta simulación son ejemplos sintéticos en COP.",
      stack: [
        "Flutter / Dart",
        "SQLite (sqflite v4)",
        "Groq + Gemini 2.0 Flash",
        "Speech-to-Text (es_CO)",
        "Google Drive API",
        "Biometría (local_auth)",
        "fl_chart",
      ],
      architectureBullets: [
        "Base de datos SQLite local-first con migraciones versionadas (v1 → v4) que modelan cuentas, ingresos, egresos, transferencias, préstamos y abonos.",
        "Parser de voz con doble LLM: transforma comandos hablados en español colombiano a JSON estructurado usando Groq como motor principal con fallback automático a Gemini 2.0 Flash.",
        "Privacidad desde el diseño: ocultamiento rápido de saldos, autenticación biométrica, temas claro/oscuro (Cobalto / Ciruela) y respaldos controlados por el usuario en Google Drive.",
      ],
      voicePromptLabel: "Prueba un comando de voz simulado en español:",
      fallbackToggleLabel: "Simular límite de Groq → fallback a Gemini 2.0 Flash",
      resetLabel: "Reiniciar demo",
      tabs: {
        home: "Inicio",
        accounts: "Cuentas",
        loans: "Préstamos",
        voice: "Voz IA",
      },
    },
    projectsSection: {
      eyebrow: "Otros Proyectos Seleccionados",
      title: "IA de Escritorio, Investigación en ML y Pipelines de Audio",
      subtitle:
        "Proyectos enfocados en arquitectura limpia, ejecución local de IA y procesamiento estructurado de datos.",
      groqGalleryCaption: {
        terminal: "Overlay flotante cristalino (tema Terminal) — Whisper STT y optimización de tokens",
        daylight: "Editor expandido e historial de snippets (tema Daylight) — corrección de tildes y puntuación con Groq",
      },
      pdmFlowTitle: "Flujo de Mantenimiento Predictivo — PdM-Manager",
      asrOutputTitle: "Salida JSON Estructurada + Métricas de Latencia / RTF",
      items: [
        {
          id: "groq-dictation",
          name: "Groq-Dictation",
          category: "App de Escritorio con IA · Multiplataforma",
          period: "2026",
          visibility: "private",
          visibilityLabel: "Repo Privado",
          summary:
            "Aplicación de escritorio siempre encima para dictado por voz en español colombiano. Graba desde el micrófono, transcribe con Whisper, corrige puntuación y tildes con LLM en Groq y se distribuye en binarios nativos.",
          engineeringHighlights: [
            "Construida con Electron 42, React 19, TypeScript y Tailwind CSS v4 con overlay glass, menú radial rápido y 6 temas con validación de contraste.",
            "Incorpora optimizador de tokens (@atjsh/llmlingua-2 + js-tiktoken) y compresión en worker dedicado.",
            "Empaquetada sin dependencias externas para Windows (.exe portable e instalador) y Linux (AppImage y paquete nativo .pacman).",
          ],
          stack: [
            "Electron 42",
            "React 19",
            "TypeScript",
            "Tailwind CSS v4",
            "Groq SDK",
            "Whisper",
            "llmlingua-2",
          ],
        },
        {
          id: "pdm-manager",
          name: "PdM-Manager",
          category: "Investigación en ML · UCP y UAO",
          period: "Abr 2024 – Dic 2025",
          visibility: "research",
          visibilityLabel: "Investigación Interinstitucional",
          summary:
            "Plataforma de mantenimiento predictivo codesarrollada entre la Universidad Católica de Pereira y la Universidad Autónoma de Occidente para anticipar fallas industriales mediante Machine Learning.",
          engineeringHighlights: [
            "Participé en el diseño de la base de datos relacional y en la construcción del software en Python para análisis y visualización.",
            "Generé conjuntos de datos sintéticos industriales con distintas metodologías para validar y comparar los modelos iniciales de ML.",
          ],
          stack: [
            "Python",
            "Machine Learning",
            "Diseño de BD Relacional",
            "Datos Sintéticos",
            "Visualización de Datos",
          ],
        },
        {
          id: "asr-gui",
          name: "ASR GUI — Pipeline de Transcripción Audio a Texto",
          category: "Datos e IA Local de Audio",
          period: "Ago 2025",
          visibility: "public",
          visibilityLabel: "Repo Público",
          repoUrl: "https://github.com/camCy/asr_gui_project",
          summary:
            "Pipeline 100% local para transcripción de audio y video en español compatible con WAV, MP3, MP4, FLAC y MKV, con normalización determinista y métricas de rendimiento.",
          engineeringHighlights: [
            "Normaliza entradas heterogéneas a FLAC mono 16 kHz mediante FFmpeg antes de ejecutar faster-whisper / CTranslate2 en CPU o GPU.",
            "Exporta texto limpio (.txt) junto con JSON estructurado que registra latencia y factor en tiempo real (RTF).",
          ],
          stack: [
            "Python",
            "Streamlit",
            "faster-whisper",
            "CTranslate2",
            "FFmpeg",
            "NumPy",
          ],
        },
      ],
    },
    experienceSection: {
      eyebrow: "Trayectoria y Credenciales",
      title: "Experiencia, Educación y Stack Técnico",
      educationTitle: "Formación y Reconocimientos",
      certificationsTitle: "Certificaciones",
      skillsTitle: "Stack Técnico Verificado",
      languagesTitle: "Idiomas",
      items: [
        {
          company: "Prosavis",
          role: "App Lead Developer",
          period: "Oct 2025 – Actualidad",
          startDate: "2025-10",
          location: "Colombia · Presencial",
          bullets: [
            "Lideré el desarrollo y despliegue de la app móvil Flutter (Clean Architecture, BLoC, GoRouter, GetIt), escalando a 1,500+ usuarios (900+ prestadores y 600+ clientes) en el Eje Cafetero y Cartago (97 prestadores).",
            "Construí y mantuve el panel administrativo en React 18 + TypeScript (Vite, Material-UI, Recharts, React Query) para verificación de prestadores y analítica.",
            "Implementé servicios backend en Firebase/GCP (Cloud Functions v2, Node.js 20, Express, Firestore, Remote Config, App Check, Crashlytics) con reglas de seguridad y pruebas en Jest.",
          ],
          stack: ["Flutter", "React", "TypeScript", "Firebase / GCP", "Node.js", "Gemini AI"],
        },
        {
          company: "Total Report (JW Project House)",
          role: "Desarrollador e Ingeniero Implementador",
          period: "May 2024 – Sep 2025",
          startDate: "2024-05",
          endDate: "2025-09",
          location: "Bogotá, Colombia · Remoto",
          bullets: [
            "Lideré implementaciones ETL multifuente con Microsoft SQL Server e infraestructura cloud, entregando conjuntos analíticos confiables a clientes empresariales.",
            "Administré servidores AWS y entornos Windows/Linux gestionando despliegues, actualizaciones, seguridad de red y continuidad operativa.",
            "Documenté procesos técnicos, contribuí al cumplimiento ISO 27001 y lideré capacitación y mesa de ayuda técnica a clientes.",
          ],
          stack: ["SQL Server", "ETL", "AWS", "Servidores Windows / Linux", "ISO 27001"],
        },
        {
          company: "Universidad Católica de Pereira",
          role: "Residente en Línea de Investigación (Machine Learning)",
          period: "Abr 2024 – Dic 2025",
          startDate: "2024-04",
          endDate: "2025-12",
          location: "Pereira, Colombia",
          bullets: [
            "Codesarrollé PdM-Manager (UCP y UAO), aportando en el diseño de bases de datos relacionales y construcción del software en Python.",
            "Generé datos sintéticos industriales con diversas metodologías para validar modelos iniciales de mantenimiento predictivo con ML.",
          ],
          stack: ["Python", "Machine Learning", "SQL", "Datos Sintéticos"],
        },
      ],
      education: {
        degree: "Ingeniero de Sistemas y Telecomunicaciones",
        institution: "Universidad Católica de Pereira",
        period: "Ene 2021 – Nov 2025",
        location: "Pereira, Colombia",
        highlights: [
          "Monitor académico en dos ocasiones de Metodología de la Programación.",
          "Representante de la UCP en dos Maratones Nacionales de Programación Competitiva (XXXVII y XXXVIII ACIS/REDIS) con el semillero Coders.",
          "Proyecto académico de análisis de sentimientos con Procesamiento de Lenguaje Natural (NLP).",
        ],
      },
      certifications: [
        "Fundamentos de la carrera de Administración de Sistemas — Microsoft y LinkedIn (Jun 2024)",
        "SCRUM Foundation Professional Certification — CertiProf",
        "Introduction to Professional Skills in Data Analysis — LinkedIn Learning",
        "Introducción al Diseño de Redes — SENA",
      ],
      skills: [
        {
          category: "Lenguajes",
          items: ["TypeScript", "JavaScript", "Python", "Dart", "SQL", "Java", "C++", "Bash"],
        },
        {
          category: "Frontend y Móvil",
          items: ["React", "Next.js", "Astro", "Angular", "Flutter", "Electron", "Tailwind CSS", "Material-UI"],
        },
        {
          category: "Backend y Cloud",
          items: ["Node.js", "Express", "FastAPI", "Firebase (Functions v2, Firestore)", "Google Cloud (GCP)", "AWS", "REST APIs"],
        },
        {
          category: "Datos e IA / ML",
          items: ["Pipelines ETL", "SQL Server", "MySQL", "SQLite", "Supabase", "Power BI", "Machine Learning", "NLP", "Gemini / Groq / Whisper"],
        },
        {
          category: "DevOps y Calidad",
          items: ["Servidores Linux / Windows", "Git / GitHub Actions", "Jest", "Vitest", "Clean Architecture", "Scrum", "ISO 27001"],
        },
      ],
      languages: ["Español — Nativo", "Inglés — B2 (Intermedio Alto)"],
    },
    contactSection: {
      eyebrow: "Contacto",
      title: "Disponible para Roles Mid-Level en Full Stack, Software o Ingeniería de Datos",
      subtitle:
        "Abierto a oportunidades remotas para equipos en LATAM y EE. UU./Global, o modalidad híbrida en Colombia.",
      copyEmail: "Copiar Correo",
      copiedEmail: "Correo Copiado",
      downloadEn: "CV ATS (Inglés PDF)",
      downloadEs: "CV ATS (Español PDF)",
      aiReadableNote: "Dossier optimizado para IAs disponible en",
      footerCopyright: "Camilo Castañeda Yepes · Construido con Astro 5 + React Islands",
    },
  },
};
