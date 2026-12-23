import type { APIRoute } from "astro";
import { PERSON_META, PORTFOLIO } from "../data/portfolio";

export const GET: APIRoute = () => {
  const en = PORTFOLIO.en;

  const body = `# ${PERSON_META.name} — Full Dossier

- Role: Systems & Telecommunications Engineer (Mid-level)
- Location: ${PERSON_META.location} (Open to Remote & Hybrid)
- Email: ${PERSON_META.email}
- Phone: ${PERSON_META.phone}
- Languages: ${en.experienceSection.languages}
- Portfolio (EN): ${PERSON_META.siteUrl}/
- Portfolio (ES): ${PERSON_META.siteUrl}/es/
- GitHub: ${PERSON_META.githubUrl}
- LinkedIn: ${PERSON_META.linkedinUrl}
- ATS Resume EN: ${PERSON_META.siteUrl}${en.cvPdfPath}
- ATS Resume ES: ${PERSON_META.siteUrl}${PORTFOLIO.es.cvPdfPath}

## Summary
${en.hero.bio}

## Selected Projects
### Prosavis (${PERSON_META.prosavisUrl})
${en.prosavis.meta}
${en.prosavis.summary}
Verified scale: ${en.prosavis.stats}.
${en.prosavis.layers.map((l) => `- **${l.name}:** ${l.note} (${l.stack})`).join("\n")}

### MIB v3 (branch: mib-v3)
${en.mib.meta}
${en.mib.summary}
Stack: ${en.mib.stack}

### Groq-Dictation (branch: rust)
${en.groq.meta}
${en.groq.summary}
Stack: ${en.groq.stack}

### PdM-Manager
${en.otherWork.pdm.meta}
${en.otherWork.pdm.summary}
Stack: ${en.otherWork.pdm.stack}

### ASR GUI (${en.otherWork.asr.repoUrl})
${en.otherWork.asr.meta}
${en.otherWork.asr.summary}
Stack: ${en.otherWork.asr.stack}

## Experience
${en.experienceSection.rows.map((r) => `- **${r.role} — ${r.company}** (${r.period}, ${r.location}): ${r.summary}`).join("\n")}

## Education & Certifications
- ${en.experienceSection.education.degree} — ${en.experienceSection.education.school} (${en.experienceSection.education.period})
- ${en.experienceSection.education.note}
${en.experienceSection.certifications.map((c) => `- ${c}`).join("\n")}

## Stack
${en.experienceSection.stackLine}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
