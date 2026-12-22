# Camilo Castañeda Yepes — Engineering Portfolio (`camcy.github.io`)

Bilingual (**EN** `/` · **ES** `/es/`), static-first, AI-readable engineering portfolio built with **Astro 5 + React 19 Islands + TypeScript + Tailwind CSS v4**.

## Architecture Highlights
- **Zero-JS Initial Paint:** Static semantic HTML5 pre-rendered at build time; React hydrates only when the interactive islands (`ProsavisExplorer`, `MibInteractiveDemo`) scroll into view (`client:visible`).
- **AI-Readable (GEO / AEO):** Schema.org JSON-LD graph (`Person`, `ProfilePage`, `SoftwareApplication`, `SoftwareSourceCode`), plus build-generated `/llms.txt` and `/llms-full.txt`.
- **Adaptive Theme:** Respects OS `prefers-color-scheme` by default without flash (inline pre-paint script) with manual Light/Dark toggle.
- **Direct ATS CV Downloads:** Serves verified 1-page ATS PDFs in English and Spanish (`/cv/`).

## Commands
```bash
npm ci
npm run dev      # local development server
npm run test     # Vitest unit tests
npm run check    # Astro + TypeScript strict diagnostics
npm run build    # Static build to dist/
npm run verify   # test + check + build
```
