import type { APIRoute } from "astro";
import { PERSON_META, PORTFOLIO } from "../data/portfolio";

export const GET: APIRoute = () => {
  const en = PORTFOLIO.en;

  const experienceBlock = en.experienceSection.items
    .map(
      (item) =>
        `### ${item.role} — ${item.company} (${item.period} | ${item.location})\n` +
        item.bullets.map((b) => `- ${b}`).join("\n") +
        `\n- Stack: ${item.stack.join(", ")}`
    )
    .join("\n\n");

  const prosavisLayers = en.prosavis.layers
    .map(
      (l) =>
        `#### ${l.name} (${l.tag})\n${l.summary}\n` +
        l.highlights.map((h) => `- ${h}`).join("\n") +
        `\n- Stack: ${l.stack.join(", ")}`
    )
    .join("\n\n");

  const otherProjects = en.projectsSection.items
    .map(
      (p) =>
        `### ${p.name} (${p.category} · ${p.period} · ${p.visibilityLabel})\n` +
        (p.repoUrl ? `Repository: ${p.repoUrl}\n` : "") +
        `${p.summary}\n` +
        p.engineeringHighlights.map((h) => `- ${h}`).join("\n") +
        `\n- Stack: ${p.stack.join(", ")}`
    )
    .join("\n\n");

  const skillsBlock = en.experienceSection.skills
    .map((s) => `- **${s.category}:** ${s.items.join(", ")}`)
    .join("\n");

  const body = `# ${PERSON_META.name} — Complete Technical Dossier (llms-full.txt)

- Degree: ${en.experienceSection.education.degree}, ${en.experienceSection.education.institution} (${en.experienceSection.education.period})
- Positioning: Mid-level Systems & Telecommunications Engineer | Full Stack, Software & Data/Cloud Engineering
- Location: ${PERSON_META.location} (Open to Remote LATAM / US / Global & Hybrid Colombia)
- Languages: ${en.experienceSection.languages.join(" | ")}
- Portfolio (EN): ${PERSON_META.siteUrl}/
- Portfolio (ES): ${PERSON_META.siteUrl}/es/
- GitHub: ${PERSON_META.githubUrl}
- LinkedIn: ${PERSON_META.linkedinUrl}
- Email: ${PERSON_META.email}
- Phone: ${PERSON_META.phone}
- ATS CV (EN PDF): ${PERSON_META.siteUrl}${en.cvPdfPath}
- ATS CV (ES PDF): ${PERSON_META.siteUrl}${PORTFOLIO.es.cvPdfPath}

## Professional Summary
${en.hero.thesis}

## Work Experience
${experienceBlock}

## Flagship Architecture: Prosavis (${PERSON_META.prosavisUrl})
Verified scale: ${en.prosavis.metrics.map((m) => `${m.value} ${m.label}`).join(" · ")}.

${prosavisLayers}

## Interactive Showcase: MIB — Local-First Personal Finance App
${en.mib.subtitle}
${en.mib.architectureBullets.map((b) => `- ${b}`).join("\n")}
- Stack: ${en.mib.stack.join(", ")}

## Selected Engineering Projects
${otherProjects}

## Verified Technical Skills
${skillsBlock}

## Education & Academic Distinctions
- ${en.experienceSection.education.degree} — ${en.experienceSection.education.institution} (${en.experienceSection.education.period})
${en.experienceSection.education.highlights.map((h) => `- ${h}`).join("\n")}

## Certifications
${en.experienceSection.certifications.map((c) => `- ${c}`).join("\n")}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
