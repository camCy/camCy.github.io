import { PERSON_META, PORTFOLIO, type Locale } from "../data/portfolio";

export function buildJsonLdGraph(locale: Locale) {
  const content = PORTFOLIO[locale];
  const pageUrl = `${PERSON_META.siteUrl}${content.canonicalPath}`;

  const knowsAbout = Array.from(
    new Set(content.experienceSection.skills.flatMap((group) => group.items))
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${PERSON_META.siteUrl}/#website`,
        url: PERSON_META.siteUrl,
        name: `${PERSON_META.name} — Portfolio`,
        inLanguage: ["en", "es"],
      },
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#profilepage`,
        url: pageUrl,
        name: content.seo.title,
        description: content.seo.description,
        inLanguage: locale,
        isPartOf: { "@id": `${PERSON_META.siteUrl}/#website` },
        mainEntity: { "@id": `${PERSON_META.siteUrl}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${PERSON_META.siteUrl}/#person`,
        name: PERSON_META.name,
        url: PERSON_META.siteUrl,
        email: `mailto:${PERSON_META.email}`,
        telephone: PERSON_META.phone,
        jobTitle:
          locale === "es"
            ? "Ingeniero de Sistemas y Telecomunicaciones | App Lead Developer"
            : "Systems & Telecommunications Engineer | App Lead Developer",
        description: content.hero.thesis,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Pereira",
          addressRegion: "Risaralda",
          addressCountry: "CO",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Universidad Católica de Pereira",
        },
        worksFor: {
          "@type": "Organization",
          name: "Prosavis",
          url: PERSON_META.prosavisUrl,
        },
        knowsLanguage: ["Spanish", "English"],
        knowsAbout,
        sameAs: [PERSON_META.githubUrl, PERSON_META.linkedinUrl],
      },
      {
        "@type": "SoftwareApplication",
        name: "Prosavis",
        applicationCategory: "LifestyleApplication",
        operatingSystem: "Android, iOS, Web",
        url: PERSON_META.prosavisUrl,
        description: content.prosavis.subtitle,
        contributor: { "@id": `${PERSON_META.siteUrl}/#person` },
      },
      {
        "@type": "SoftwareApplication",
        name: "MIB — Local-First Personal Finance App",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Android, iOS, Web, Windows, macOS",
        description: content.mib.subtitle,
        author: { "@id": `${PERSON_META.siteUrl}/#person` },
      },
      {
        "@type": "SoftwareSourceCode",
        name: "ASR GUI — Spanish Speech-to-Text Pipeline",
        codeRepository: "https://github.com/camCy/asr_gui_project",
        programmingLanguage: "Python",
        description: content.projectsSection.items[2].summary,
        author: { "@id": `${PERSON_META.siteUrl}/#person` },
      },
    ],
  };
}
