# Portfolio — Product Designer

A premium, editorial personal portfolio built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customize your content

Everything text-based — your name, bio, projects, experience, testimonials, skills — lives in **one file**:

```
lib/data.ts
```

Edit that file and the whole site updates. No need to touch component code for content changes.

### Swap the portrait & project images

Placeholder images come from Unsplash. Replace `profile.portraitUrl` and each project's `cover` in `lib/data.ts` with your own image URLs, or drop files into `public/images/` and reference them as `/images/yourfile.jpg`.

### Add your resume

Place your resume PDF at `public/resume.pdf` (the "Download resume" button already points here), or update `profile.resumeUrl` in `lib/data.ts`.

### Change the accent color

The accent (indigo/violet) is defined once in `tailwind.config.ts` under `theme.extend.colors.accent`. Change the four `accent.*` hex values there to re-theme the whole site.

### Update metadata & SEO

Edit `app/layout.tsx` — the `metadata` export controls the page title, description, Open Graph tags, and site URL (update `SITE_URL` to your real domain).

## Project structure

```
app/
  layout.tsx        Root layout, fonts, SEO metadata
  page.tsx           Composes all sections
  globals.css         Design tokens, base styles, reduced-motion support
components/
  nav.tsx             Sticky glass nav
  hero.tsx            Hero with signature gradient-mesh aura
  about.tsx           Bio, stats, expertise grid
  work.tsx / project-card.tsx   Selected work case studies
  process.tsx         Discover → Define → Design → Validate → Deliver
  skills.tsx          Design skills & tools
  experience.tsx      Career timeline
  testimonials.tsx    Testimonial carousel
  contact.tsx         Closing CTA
  footer.tsx
  magnetic-button.tsx  Spring-based magnetic hover button
  gradient-mesh.tsx    Signature ambient aura
  reveal.tsx           Scroll-reveal animation primitives
lib/
  data.ts             ← All editable content lives here
  utils.ts            Tailwind class merge helper
```

## Notes

- Animations respect `prefers-reduced-motion` throughout.
- All interactive elements have visible keyboard focus states.
- Built mobile-first; verified breakpoints at 640px / 1024px / 1440px.
