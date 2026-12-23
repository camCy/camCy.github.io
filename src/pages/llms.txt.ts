import type { APIRoute } from "astro";
import { PERSON_META, PORTFOLIO } from "../data/portfolio";

export const GET: APIRoute = () => {
  const en = PORTFOLIO.en;
  const body = `# ${PERSON_META.name}

> Systems & Telecommunications Engineer (Mid-level) building mobile, web, data, and AI software. App Lead Developer at Prosavis (1,500+ users).

## Pages
- [Portfolio (English)](${PERSON_META.siteUrl}/)
- [Portafolio (Español)](${PERSON_META.siteUrl}/es/)
- [Full Dossier](${PERSON_META.siteUrl}/llms-full.txt)
- [ATS Resume EN (PDF)](${PERSON_META.siteUrl}${en.cvPdfPath})
- [ATS Resume ES (PDF)](${PERSON_META.siteUrl}${PORTFOLIO.es.cvPdfPath})

## Selected Work
- **Prosavis** (${PERSON_META.prosavisUrl}): Production marketplace (1,500+ users: 900+ providers, 600+ clients) across Flutter, React 18/TS admin panel, Firebase Cloud Functions v2, and Gemini AI.
- **MIB v3** (latest branch \`mib-v3\`): Private mobile-first personal finance PWA built with Expo 57 (React Native Web), iOS Liquid Glass, Supabase Auth + MFA TOTP + Postgres RLS, offline queue, credit cards (installments/cashback), Apple Shortcuts, and voice entry.
- **Groq-Dictation** (latest branch \`rust\`): Native desktop voice dictation rebuilt from Electron into Tauri 2 + Rust (\`dictation-core\` crate), 200x200 transparent glass bubble, F9 global hotkey, and Kroko-ASR live local preview before Groq Whisper Large v3.
- **PdM-Manager**: Inter-institutional ML predictive maintenance research (UCP & UAO) — relational DB, Python software, synthetic datasets.
- **ASR GUI** (https://github.com/camCy/asr_gui_project): Public local Spanish audio/video transcription pipeline (Python, Streamlit, faster-whisper, CTranslate2, FFmpeg).

## Contact
- Email: ${PERSON_META.email}
- GitHub: ${PERSON_META.githubUrl}
- LinkedIn: ${PERSON_META.linkedinUrl}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
