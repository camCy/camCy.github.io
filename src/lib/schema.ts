import { PERSON_META, PORTFOLIO, type Locale } from "../data/portfolio";

export function buildJsonLdGraph(locale: Locale) {
  const content = PORTFOLIO[locale];
  const pageUrl = `${PERSON_META.siteUrl}${content.canonicalPath}`;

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
        description: content.hero.bio,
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
        knowsAbout: [
          "TypeScript",
          "Rust",
          "Tauri 2",
          "Python",
          "Dart",
          "Flutter",
          "React",
          "Expo",
          "Supabase",
          "Firebase",
          "Google Cloud Platform",
          "AWS",
          "Microsoft SQL Server",
          "ETL",
          "Machine Learning",
          "ISO 27001",
        ],
        sameAs: [PERSON_META.githubUrl, PERSON_META.linkedinUrl],
      },
      {
        "@type": "SoftwareApplication",
        name: "Prosavis",
        applicationCategory: "LifestyleApplication",
        operatingSystem: "Android, iOS, Web",
        url: PERSON_META.prosavisUrl,
        description: content.prosavis.summary,
        contributor: { "@id": `${PERSON_META.siteUrl}/#person` },
      },
      {
        "@type": "SoftwareApplication",
        name: "MIB v3",
        applicationCategory: "FinanceApplication",
        operatingSystem: "iOS, Android, Web PWA",
        description: content.mib.summary,
        author: { "@id": `${PERSON_META.siteUrl}/#person` },
      },
      {
        "@type": "SoftwareApplication",
        name: "Groq-Dictation (Rust + Tauri 2)",
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Windows, Linux",
        description: content.groq.summary,
        author: { "@id": `${PERSON_META.siteUrl}/#person` },
      },
      {
        "@type": "SoftwareSourceCode",
        name: "ASR GUI",
        codeRepository: "https://github.com/camCy/asr_gui_project",
        programmingLanguage: "Python",
        description: content.otherWork.asr.summary,
        author: { "@id": `${PERSON_META.siteUrl}/#person` },
      },
    ],
  };
}
