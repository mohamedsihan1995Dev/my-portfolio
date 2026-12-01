# Version 12 — Cinematic scroll motion

- Desktop: scroll-linked hero portrait zoom/parallax and copy dissolve, with a natural transition into About. Reverse scrolling restores the hero.
- About heading, description and RAG/DevOps illustrations reveal independently; other sections and cards reveal in small staggered groups. Mobile uses shorter vertical motion rather than desktop parallax.
- Native scrolling, passive listeners and requestAnimationFrame outside Angular; no additional dependencies. Honors reduced-motion settings and keyboard focus.
- All content and assets are retained from V11. The source can also be updated by copying `src/app/app.component.ts`, `src/app/portfolio-motion.ts` and `src/styles.css` over V11.

# Version 11 — About section visuals

- Replaces the two About portraits with original, illustrative RAG and DevOps architecture diagrams. These are conceptual graphics, not verified project screenshots.
- Responsive image cards preserve the full illustrations; mobile cards stack at 560px and below. Hero portrait, other sections and functionality unchanged.

# Version 10 — Full-screen portfolio update

- Fluid desktop layout, viewport-height hero with a full-bleed portrait, wider navbar and aligned sections.
- Staggered entrance and scroll reveals; optional CSS scroll-linked portrait motion; reduced-motion support.
- Original Angular 20 dependencies, corrected ElementRef typing, project content, assets and contact implementation are unchanged.
- Layout checked in a static Chromium preview at 1920, 1440, 1024, 768, 390 and 320px widths. TypeScript syntax and CSS parsed successfully. Full Angular compilation still requires npm dependencies.

# M Sihan — Angular Portfolio V9

Angular 20 standalone components, converted from Executive Noir V8. Original black-and-gold identity, content, CV, all 11 project showcases, image assets, external links and DevOps case study retained. Navbar, active section tracking, scroll progress, project filters, dialog preview and contact form are Angular-driven.

## Run locally

Use Node.js 22.12+ (22 LTS recommended) and npm.

```bash
npm install
npm start
```

Open http://localhost:4200. Do not open `src/index.html` directly. To compile a production build:

```bash
npm run build
```

Output: `dist/portfolio/browser`.

## Deploy to Vercel

Push the contents of this folder to your repository. Import it into Vercel using the Angular preset; the included `vercel.json` sets the install/build/output settings. If you use an existing repo, preserve its Git history and replace the legacy HTML/CSS/JS with this Angular project. The default base URL is `/`.

## Contact form

Name, email, subject category, and message are validated. By default, the form opens a pre-filled email draft addressed to the existing portfolio email; the visitor must send it in their own email app. The email address is also directly clickable and copyable. No mail provider or API key is required for this mode.

Optional **direct sending on Vercel**: create a Resend account, verify a sending domain, and set `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` (e.g. `Portfolio <contact@your-verified-domain.example>`) as server-side Vercel environment variables, then redeploy. The Angular component checks `/api/contact`; when configured it enables direct sending. If sending fails the form preserves the draft and offers email composition. Server checks enforce basic field lengths, allowed topics and a honeypot. Before exposing direct sending publicly, configure rate limiting/bot protection using the hosting platform to prevent email abuse; no persistent rate limiter is included. Local `ng serve` uses email composition; for direct API testing use a configured Vercel environment. No credentials are included.

## Before publishing

- Check that portfolio owner consents to publishing the CV, including any third-party references and contact details.
- Test project links and both CV downloads; external links were retained, not independently verified.
- For social sharing, replace relative `og:image` in `src/index.html` with the deployed absolute HTTPS asset URL.
- npm dependency installation/build was not verified in the creation environment because registry DNS was unavailable. Run `npm install` and `npm run build` locally. No lockfile was generated.
