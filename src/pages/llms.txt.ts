import type { APIRoute } from "astro";
import { PERSON_META, PORTFOLIO } from "../data/portfolio";

export const GET: APIRoute = () => {
  const en = PORTFOLIO.en;
  const body = `# ${PERSON_META.name}

> ${en.hero.degreeBadge} (Mid-level) — ${en.hero.headline}. App Lead Developer at Prosavis (1,500+ users), full-stack TypeScript/React/Flutter, Firebase/GCP, AWS/SQL Server ETL under ISO 27001, and applied AI pipelines.

## Canonical Pages
- [English Portfolio (Default)](${PERSON_META.siteUrl}/): Main portfolio, Prosavis interactive architecture, MIB live simulator, and projects.
- [Spanish Portfolio (Español)](${PERSON_META.siteUrl}/es/): Full Spanish version for LATAM and Colombia hiring teams.
- [Full Machine-Readable Dossier](${PERSON_META.siteUrl}/llms-full.txt): Complete career history, verified metrics, project architectures, and skills in plain Markdown.

## ATS Resumes (1-Page PDF)
- [English ATS CV (PDF)](${PERSON_META.siteUrl}${en.cvPdfPath})
- [Spanish ATS CV (PDF)](${PERSON_META.siteUrl}${PORTFOLIO.es.cvPdfPath})

## Curated Projects (5)
- **Prosavis** (${PERSON_META.prosavisUrl}): Production marketplace (1,500+ users: 900+ providers, 600+ clients) across Flutter (Clean Architecture, BLoC), React 18/TypeScript admin panel, Firebase Cloud Functions v2 (Node.js 20), and Gemini AI.
- **MIB**: Cross-platform local-first personal finance app in Flutter + SQLite v4, biometric lock, Google Drive backup, and Spanish voice-to-transaction parsing (Groq primary + Gemini 2.0 Flash fallback).
- **Groq-Dictation**: Cross-platform desktop voice dictation app (Electron 42, React 19, TypeScript, Whisper STT, Groq LLM, llmlingua-2 token optimizer) packaged for Windows (.exe) and Linux (AppImage, .pacman).
- **PdM-Manager**: Inter-institutional ML predictive maintenance research software (Universidad Católica de Pereira & Universidad Autónoma de Occidente) — relational DB design, Python software, synthetic industrial datasets.
- **ASR GUI** (https://github.com/camCy/asr_gui_project): Public local Spanish audio/video transcription pipeline (Python, Streamlit, faster-whisper, CTranslate2, FFmpeg) outputting TXT and JSON latency/RTF metrics.

## Profiles & Contact
- GitHub: ${PERSON_META.githubUrl}
- LinkedIn: ${PERSON_META.linkedinUrl}
- Email: ${PERSON_META.email}
- Location: ${PERSON_META.location} (Open to Remote & Hybrid)
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
