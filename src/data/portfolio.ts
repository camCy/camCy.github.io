export type Locale = "en" | "es";

export interface ProsavisLayer {
  id: "mobile" | "backend" | "panel" | "web";
  name: string;
  note: string;
  stack: string;
}

export interface ExperienceRow {
  period: string;
  startDate: string;
  role: string;
  company: string;
  location: string;
  summary: string;
}

export interface PortfolioContent {
  locale: Locale;
  canonicalPath: string;
  alternatePath: string;
  alternateLabel: string;
  cvPdfPath: string;
  seo: { title: string; description: string };
  nav: {
    work: string;
    about: string;
    contact: string;
    resume: string;
    skipToContent: string;
    themeToggleLabel: string;
  };
  hero: {
    greeting: string;
    name: string;
    role: string;
    bio: string;
    ctaResume: string;
    ctaWork: string;
  };
  workLabel: string;
  prosavis: {
    title: string;
    meta: string;
    summary: string;
    stats: string;
    liveUrl: string;
    liveLabel: string;
    layers: ProsavisLayer[];
    screens: Array<{
      id: string;
      alt: string;
      lightSrc: string;
      darkSrc: string;
    }>;
  };
  mib: {
    title: string;
    meta: string;
    summary: string;
    stack: string;
    demoNote: string;
    voiceLabel: string;
    resetLabel: string;
    tabs: {
      home: string;
      accounts: string;
      cards: string;
      voice: string;
    };
  };
  groq: {
    title: string;
    meta: string;
    summary: string;
    stack: string;
    branchNote: string;
    modes: {
      idle: string;
      recording: string;
      processing: string;
      menu: string;
    };
    captionTitle: string;
    captionText: string;
  };
  otherWork: {
    pdm: {
      title: string;
      meta: string;
      summary: string;
      stack: string;
    };
    asr: {
      title: string;
      meta: string;
      summary: string;
      stack: string;
      repoUrl: string;
      repoLabel: string;
    };
  };
  experienceSection: {
    label: string;
    rows: ExperienceRow[];
    education: {
      degree: string;
      school: string;
      period: string;
      note: string;
    };
    certifications: string[];
    stackLine: string;
    languages: string;
  };
  footer: {
    heading: string;
    copyEmail: string;
    copiedEmail: string;
    cvEn: string;
    cvEs: string;
    meta: string;
  };
}

export const PERSON_META = {
  name: "Camilo Castañeda Yepes",
  email: "camilocastanedayepes@gmail.com",
  phone: "+57 301 229 1448",
  location: "Pereira, Colombia",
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
      title: "Camilo Castañeda Yepes — Systems & Telecommunications Engineer",
      description:
        "Systems & Telecommunications Engineer building mobile apps, web systems, cloud backends, and Rust/Python AI tools. App Lead Developer at Prosavis.",
    },
    nav: {
      work: "Work",
      about: "Experience",
      contact: "Contact",
      resume: "CV",
      skipToContent: "Skip to content",
      themeToggleLabel: "Toggle light or dark mode",
    },
    hero: {
      greeting: "Pereira, Colombia · Open to remote",
      name: "Camilo Castañeda Yepes",
      role: "Systems & Telecommunications Engineer — shipping mobile, web, data, and AI software.",
      bio: "App Lead Developer at Prosavis (1,500+ users). Previously built SQL Server ETL pipelines and AWS operations under ISO 27001. Comfortable moving between Flutter, React/TypeScript, Firebase/GCP, Rust, and Python.",
      ctaResume: "Resume (PDF)",
      ctaWork: "Selected work",
    },
    workLabel: "Selected Work",
    prosavis: {
      title: "Prosavis",
      meta: "App Lead Developer · Oct 2025 – Present · Production",
      summary:
        "Local services marketplace across Android, iOS, and Web. I lead the Flutter app, React admin dashboard, Firebase Cloud Functions v2 backend, and Gemini AI integration.",
      stats: "1,500+ users · 900+ providers · 600+ clients · 97 in Cartago",
      liveUrl: "https://www.prosavis.com",
      liveLabel: "prosavis.com ↗",
      layers: [
        {
          id: "mobile",
          name: "Flutter App",
          note: "Clean Architecture, BLoC, GoRouter, GetIt, Google/Apple Sign-In, Remote Config updates, and Gemini AI chat.",
          stack: "Flutter · Dart · BLoC · Firebase",
        },
        {
          id: "backend",
          name: "Cloud Functions v2",
          note: "Shared Node.js 20 + Express API handling auth sync, referrals, quality scoring, verifications, security rules, and Jest tests.",
          stack: "TypeScript · Node.js 20 · Firestore · Jest",
        },
        {
          id: "panel",
          name: "Admin Panel",
          note: "Operations dashboard to verify providers, moderate listings, and track growth metrics with React Query and Recharts.",
          stack: "React 18 · TypeScript · Vite · MUI",
        },
        {
          id: "web",
          name: "Web & Prosavito",
          note: "Fast public landing site on Firebase Hosting with account-deletion compliance and the Prosavito Gemini assistant.",
          stack: "HTML/CSS · JS · Firebase Hosting · Gemini",
        },
      ],
      screens: [
        {
          id: "home",
          alt: "Prosavis app home screen",
          lightSrc: "/images/prosavis/1-Inicio.webp",
          darkSrc: "/images/prosavis/1-Dark.webp",
        },
        {
          id: "categories",
          alt: "Prosavis app categories screen",
          lightSrc: "/images/prosavis/3-Categoria.webp",
          darkSrc: "/images/prosavis/3-dark.webp",
        },
        {
          id: "verification",
          alt: "Prosavis verification flow",
          lightSrc: "/images/prosavis/7-verificacion.webp",
          darkSrc: "/images/prosavis/7-dark.webp",
        },
      ],
    },
    mib: {
      title: "MIB v3",
      meta: "Personal Finance PWA · Expo 57 + Supabase · Latest branch (mib-v3)",
      summary:
        "Private mobile-first finance app designed around iOS Liquid Glass, Supabase Auth + MFA TOTP with Postgres RLS, offline pending queue, loans, credit card installments/cashback, Apple Shortcuts, and voice entry.",
      stack:
        "Expo 57 · React Native Web · Supabase (MFA/RLS) · Zustand · TanStack Query · Workbox",
      demoNote: "Interactive preview with fictional generic data",
      voiceLabel: "Try a voice entry",
      resetLabel: "Reset",
      tabs: {
        home: "Home",
        accounts: "Accounts",
        cards: "Card",
        voice: "Voice",
      },
    },
    groq: {
      title: "Groq-Dictation",
      meta: "Desktop AI App · Rust + Tauri 2 · Latest branch (rust)",
      summary:
        "Rebuilt the Electron shell into a native Tauri 2 + Rust workspace. Ships a 200×200 transparent floating bubble with desktop refraction, global F9 hotkey, pure-Rust filtering crate (hallucinations, disfluencies, WCAG contrast), and optional local live preview via Kroko-ASR + GTCRN before Groq Whisper Large v3 finishes.",
      stack:
        "Rust (Tauri 2) · dictation-core crate · React 19 · Motion · Kroko-ASR · Whisper · Arch PKGBUILD / NSIS",
      branchNote: "Click the bubble to cycle states or open its 6-action radial menu.",
      modes: {
        idle: "Idle",
        recording: "Recording",
        processing: "Polishing",
        menu: "Radial menu",
      },
      captionTitle: "Live local preview (Kroko-ASR)",
      captionText: "Listo el despliegue nativo en Rust con Tauri y atajo global F9.",
    },
    otherWork: {
      pdm: {
        title: "PdM-Manager",
        meta: "ML Research · UCP & UAO · 2024 – 2025",
        summary:
          "Inter-institutional predictive maintenance tool anticipating industrial equipment failures. I designed the relational database, built Python software, and generated synthetic datasets to test early ML models.",
        stack: "Python · Machine Learning · SQL · Synthetic Data",
      },
      asr: {
        title: "ASR GUI",
        meta: "Local Audio Pipeline · Aug 2025 · Public",
        summary:
          "Offline Spanish audio/video transcriber (WAV, MP3, MP4, FLAC, MKV). Normalizes media to 16 kHz mono FLAC via FFmpeg and exports TXT plus structured JSON with latency and RTF metrics.",
        stack: "Python · Streamlit · faster-whisper · CTranslate2 · FFmpeg",
        repoUrl: "https://github.com/camCy/asr_gui_project",
        repoLabel: "View on GitHub ↗",
      },
    },
    experienceSection: {
      label: "Experience",
      rows: [
        {
          period: "Oct 2025 — Now",
          startDate: "2025-10",
          role: "App Lead Developer",
          company: "Prosavis",
          location: "Colombia",
          summary:
            "Own mobile (Flutter), admin dashboard (React/TS), and Firebase/GCP backend for a marketplace serving 1,500+ users.",
        },
        {
          period: "May 2024 — Sep 2025",
          startDate: "2024-05",
          role: "Software & Data Implementation Engineer",
          company: "Total Report (JW Project House)",
          location: "Bogotá · Remote",
          summary:
            "Led multi-source Microsoft SQL Server ETL pipelines, administered AWS and Windows/Linux servers, trained clients, and supported ISO 27001 docs.",
        },
        {
          period: "Apr 2024 — Dec 2025",
          startDate: "2024-04",
          role: "ML Research Resident",
          company: "Universidad Católica de Pereira",
          location: "Pereira",
          summary:
            "Co-built PdM-Manager (UCP & UAO): relational schema design, Python tooling, and synthetic datasets for predictive maintenance models.",
        },
      ],
      education: {
        degree: "B.S. in Systems and Telecommunications Engineering",
        school: "Universidad Católica de Pereira",
        period: "2021 — 2025",
        note: "2× Academic Tutor (Programming Methodology) · 2× National Competitive Programming Marathon competitor (ACIS/REDIS, Coders team).",
      },
      certifications: [
        "Career Essentials in System Administration — Microsoft & LinkedIn (2024)",
        "SCRUM Foundation Professional Certification — CertiProf",
        "Introduction to Professional Skills in Data Analysis — LinkedIn Learning",
        "Introduction to Network Design — SENA",
      ],
      stackLine:
        "TypeScript · Rust · Python · Dart · SQL · React · Expo · Flutter · Tauri 2 · Astro · Node.js · Firebase/GCP · Supabase · AWS · SQL Server · Linux",
      languages: "Spanish (Native) · English (B2)",
    },
    footer: {
      heading: "Let's talk.",
      copyEmail: "Copy email",
      copiedEmail: "Copied",
      cvEn: "CV (EN)",
      cvEs: "CV (ES)",
      meta: "Camilo Castañeda Yepes · Built with Astro 5",
    },
  },

  es: {
    locale: "es",
    canonicalPath: "/es/",
    alternatePath: "/",
    alternateLabel: "EN",
    cvPdfPath: "/cv/Camilo_Castaneda_Yepes_CV_ES.pdf",
    seo: {
      title: "Camilo Castañeda Yepes — Ingeniero de Sistemas y Telecomunicaciones",
      description:
        "Ingeniero de Sistemas y Telecomunicaciones construyendo apps móviles, web, backends en la nube y herramientas de IA en Rust y Python. App Lead Developer en Prosavis.",
    },
    nav: {
      work: "Proyectos",
      about: "Experiencia",
      contact: "Contacto",
      resume: "CV",
      skipToContent: "Saltar al contenido",
      themeToggleLabel: "Cambiar entre modo claro y oscuro",
    },
    hero: {
      greeting: "Pereira, Colombia · Remoto / Híbrido",
      name: "Camilo Castañeda Yepes",
      role: "Ingeniero de Sistemas y Telecomunicaciones — construyo software móvil, web, datos e IA.",
      bio: "App Lead Developer en Prosavis (1,500+ usuarios). Antes lideré pipelines ETL en SQL Server y operación AWS bajo ISO 27001. Trabajo cómodo entre Flutter, React/TypeScript, Firebase/GCP, Rust y Python.",
      ctaResume: "CV (PDF)",
      ctaWork: "Ver proyectos",
    },
    workLabel: "Proyectos",
    prosavis: {
      title: "Prosavis",
      meta: "App Lead Developer · Oct 2025 – Actualidad · Producción",
      summary:
        "Plataforma de servicios locales en Android, iOS y Web. Lidero la app en Flutter, el panel administrativo en React, el backend en Firebase Cloud Functions v2 y la integración con Gemini AI.",
      stats: "1,500+ usuarios · 900+ prestadores · 600+ clientes · 97 en Cartago",
      liveUrl: "https://www.prosavis.com",
      liveLabel: "prosavis.com ↗",
      layers: [
        {
          id: "mobile",
          name: "App Flutter",
          note: "Clean Architecture, BLoC, GoRouter, GetIt, Google/Apple Sign-In, actualizaciones vía Remote Config y chat con Gemini AI.",
          stack: "Flutter · Dart · BLoC · Firebase",
        },
        {
          id: "backend",
          name: "Cloud Functions v2",
          note: "API compartida en Node.js 20 + Express para auth, referidos, puntajes de calidad, verificaciones, reglas de seguridad y pruebas Jest.",
          stack: "TypeScript · Node.js 20 · Firestore · Jest",
        },
        {
          id: "panel",
          name: "Panel Admin",
          note: "Consola operativa para verificar prestadores, moderar servicios y seguir métricas con React Query y Recharts.",
          stack: "React 18 · TypeScript · Vite · MUI",
        },
        {
          id: "web",
          name: "Web y Prosavito",
          note: "Landing pública en Firebase Hosting con flujo de eliminación de cuenta y el asistente Prosavito con Gemini.",
          stack: "HTML/CSS · JS · Firebase Hosting · Gemini",
        },
      ],
      screens: [
        {
          id: "home",
          alt: "Pantalla principal de Prosavis",
          lightSrc: "/images/prosavis/1-Inicio.webp",
          darkSrc: "/images/prosavis/1-Dark.webp",
        },
        {
          id: "categories",
          alt: "Categorías de servicios en Prosavis",
          lightSrc: "/images/prosavis/3-Categoria.webp",
          darkSrc: "/images/prosavis/3-dark.webp",
        },
        {
          id: "verification",
          alt: "Flujo de verificación de Prosavis",
          lightSrc: "/images/prosavis/7-verificacion.webp",
          darkSrc: "/images/prosavis/7-dark.webp",
        },
      ],
    },
    mib: {
      title: "MIB v3",
      meta: "PWA de Finanzas Personales · Expo 57 + Supabase · Última rama (mib-v3)",
      summary:
        "App privada mobile-first con estética Liquid Glass, Supabase Auth + MFA TOTP con Postgres RLS, cola offline de sincronización, préstamos, módulo de tarjetas de crédito (cuotas y cashback), Apple Shortcuts y registro por voz.",
      stack:
        "Expo 57 · React Native Web · Supabase (MFA/RLS) · Zustand · TanStack Query · Workbox",
      demoNote: "Vista previa interactiva con datos genéricos ficticios",
      voiceLabel: "Probar registro por voz",
      resetLabel: "Reiniciar",
      tabs: {
        home: "Inicio",
        accounts: "Cuentas",
        cards: "Tarjeta",
        voice: "Voz",
      },
    },
    groq: {
      title: "Groq-Dictation",
      meta: "App de Escritorio IA · Rust + Tauri 2 · Última rama (rust)",
      summary:
        "Migrada de Electron a un workspace nativo en Tauri 2 + Rust. Incluye una burbuja flotante transparente de 200×200 con refracción de escritorio, atajo global F9, crate puro en Rust (filtro de alucinaciones, muletillas y contraste WCAG) y vista previa local en vivo con Kroko-ASR + GTCRN antes del pulido final con Whisper Large v3.",
      stack:
        "Rust (Tauri 2) · crate dictation-core · React 19 · Motion · Kroko-ASR · Whisper · Arch PKGBUILD / NSIS",
      branchNote: "Haz clic en la burbuja para cambiar de estado o abrir su menú radial de 6 acciones.",
      modes: {
        idle: "Reposo",
        recording: "Grabando",
        processing: "Puliendo",
        menu: "Menú radial",
      },
      captionTitle: "Vista previa local (Kroko-ASR)",
      captionText: "Listo el despliegue nativo en Rust con Tauri y atajo global F9.",
    },
    otherWork: {
      pdm: {
        title: "PdM-Manager",
        meta: "Investigación ML · UCP y UAO · 2024 – 2025",
        summary:
          "Herramienta interinstitucional de mantenimiento predictivo para anticipar fallas industriales. Diseñé la base de datos relacional, construí software en Python y generé datos sintéticos para validar modelos iniciales de ML.",
        stack: "Python · Machine Learning · SQL · Datos Sintéticos",
      },
      asr: {
        title: "ASR GUI",
        meta: "Pipeline Local de Audio · Ago 2025 · Público",
        summary:
          "Transcriptor local en español para audio y video (WAV, MP3, MP4, FLAC, MKV). Normaliza a FLAC mono 16 kHz con FFmpeg y exporta TXT más JSON estructurado con latencia y RTF.",
        stack: "Python · Streamlit · faster-whisper · CTranslate2 · FFmpeg",
        repoUrl: "https://github.com/camCy/asr_gui_project",
        repoLabel: "Ver en GitHub ↗",
      },
    },
    experienceSection: {
      label: "Experiencia",
      rows: [
        {
          period: "Oct 2025 — Hoy",
          startDate: "2025-10",
          role: "App Lead Developer",
          company: "Prosavis",
          location: "Colombia",
          summary:
            "Lidero la app móvil (Flutter), panel administrativo (React/TS) y backend Firebase/GCP para 1,500+ usuarios.",
        },
        {
          period: "May 2024 — Sep 2025",
          startDate: "2024-05",
          role: "Desarrollador e Ingeniero Implementador",
          company: "Total Report (JW Project House)",
          location: "Bogotá · Remoto",
          summary:
            "Lideré pipelines ETL multifuente con Microsoft SQL Server, administré servidores AWS y Windows/Linux, capacité clientes y apoyé ISO 27001.",
        },
        {
          period: "Abr 2024 — Dic 2025",
          startDate: "2024-04",
          role: "Residente de Investigación ML",
          company: "Universidad Católica de Pereira",
          location: "Pereira",
          summary:
            "Codesarrollé PdM-Manager (UCP y UAO): diseño relacional, software en Python y datos sintéticos para mantenimiento predictivo.",
        },
      ],
      education: {
        degree: "Ingeniero de Sistemas y Telecomunicaciones",
        school: "Universidad Católica de Pereira",
        period: "2021 — 2025",
        note: "2× Monitor académico (Metodología de la Programación) · 2× Maratón Nacional de Programación Competitiva (ACIS/REDIS, semillero Coders).",
      },
      certifications: [
        "Fundamentos de Administración de Sistemas — Microsoft y LinkedIn (2024)",
        "SCRUM Foundation Professional Certification — CertiProf",
        "Introduction to Professional Skills in Data Analysis — LinkedIn Learning",
        "Introducción al Diseño de Redes — SENA",
      ],
      stackLine:
        "TypeScript · Rust · Python · Dart · SQL · React · Expo · Flutter · Tauri 2 · Astro · Node.js · Firebase/GCP · Supabase · AWS · SQL Server · Linux",
      languages: "Español (Nativo) · Inglés (B2)",
    },
    footer: {
      heading: "Hablemos.",
      copyEmail: "Copiar correo",
      copiedEmail: "Copiado",
      cvEn: "CV (EN)",
      cvEs: "CV (ES)",
      meta: "Camilo Castañeda Yepes · Construido con Astro 5",
    },
  },
};
