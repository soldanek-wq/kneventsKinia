# Kinga Nagiewicz — Events Atelier

A luxury event-planning site built for a personal brand, not a template. Next.js 14 (App
Router), React 18, TypeScript, Tailwind CSS, and Framer Motion.

## Stack

- **Next.js 14.2.18** (App Router, `next/image`, `next/font`)
- **React 18.3.1** + **TypeScript**
- **Tailwind CSS** — brand tokens live in `tailwind.config.ts`
- **Framer Motion 11** — every animation draws from `lib/motion.ts` via the shared `<Reveal>`
  wrapper, so timing is consistent and never duplicated component-to-component
- **lucide-react** — icons

## Design system

| Token | Value | Use |
|---|---|---|
| `ink` | `#0F0F0F` | text, dark sections, buttons |
| `ivory` | `#F7F5F2` | background, light sections |
| `gold` | `#C6A56B` (+ `gold-light` / `gold-dark`) | accents only — never a fill color |
| `white` | `#FFFFFF` | card surfaces on ivory |

- **Display face:** Playfair Display, used sparingly and often in italic for warmth.
- **Body / menu:** Inter — Regular for copy, Medium for navigation, SemiBold for buttons.
- **Signature mark:** `components/SealMonogram.tsx` — a circular "KN" monogram styled after a
  wax seal on a wedding invitation, built as inline SVG (crisp at any size, no logo file to
  manage). Used as the nav mark, a watermark in the hero, and beside the contact heading.
- **Secondary motif:** `components/AtelierLabel.tsx` — a small rotated swing-tag (after a
  couture garment label) that appears on hover over portfolio images, carrying the event
  category.

## Project structure

```
kinga-nagiewicz-events-atelier/
├── app/
│   ├── layout.tsx        # fonts, SEO metadata, JSON-LD
│   ├── page.tsx           # section order: Hero → About → Services → Portfolio →
│   │                       # Process → Reviews → Contact
│   └── globals.css        # Tailwind + button/field/motion primitives
├── components/
│   ├── Navbar.tsx           # scroll-aware, semi-transparent → blurred on scroll
│   ├── Hero.tsx              # full-bleed photography, minimal copy, load-in sequence
│   ├── About.tsx              # portrait + short bio
│   ├── Services.tsx            # 4 services, dark section for rhythm
│   ├── Portfolio.tsx            # asymmetric "magazine" grid + lightbox
│   ├── Process.tsx               # 01–05, a real sequence
│   ├── Reviews.tsx                # star-rated review cards
│   ├── Contact.tsx                 # inquiry form + phone/email/Instagram/map
│   ├── Footer.tsx
│   ├── SealMonogram.tsx             # signature logo mark (SVG)
│   ├── AtelierLabel.tsx              # secondary hover motif
│   ├── StructuredData.tsx            # JSON-LD (schema.org ProfessionalService)
│   └── Reveal.tsx                     # shared scroll-reveal wrapper
├── lib/
│   ├── data.ts     # services, portfolio, process steps, reviews, nav
│   ├── motion.ts   # shared Framer Motion variants (fadeUp, fadeIn, scaleIn, stagger)
│   └── types.ts
└── public/
    ├── images/     # placeholder photography (see below)
    └── robots.txt
```

## Logo

`public/logo/` holds the studio's real monogram, supplied as a render and processed into the
variants the site actually needs (contrast requires a different fill depending on what's
behind it — a raster file can't do that with CSS the way the earlier placeholder SVG could):

| File | Fill | Used on |
|---|---|---|
| `mark-on-dark.png` | ivory | dark surfaces (Navbar over the hero photo) |
| `mark-on-light.png` | ink | light surfaces (Navbar once scrolled) |
| `mark-gold.png` | gold | accent placements (Footer, Contact) |
| `lockup-on-dark.png` | ivory + gold | full monogram + wordmark + tagline — the Hero watermark |
| `lockup-on-light.png` | ink + gold | same lockup, for light backgrounds if needed elsewhere |

`components/Logo.tsx` wraps all of this — `<Logo variant="on-dark" />`, `<Logo variant="gold" />`,
or `<LogoLockup variant="on-dark" />`. The Navbar crossfades between the dark and light mark on
scroll rather than swapping instantly. If a new export of the logo arrives, re-run the same
crop/recolor step (isolate the monogram and wordmark bands, recolor the neutral pixels per
background, keep the gold tagline as-is) or simply replace the five files above at the same
paths — no component code needs to change.

## Photography — placeholder assets

No real photography was supplied with this brief, so `public/images/` contains generated
abstract placeholders in the brand palette (elegant gradients with film grain — not flat
CSS boxes) sized correctly for each slot, so `next/image` works immediately with no code
changes required later:

| File | Used in | Recommended size |
|---|---|---|
| `hero.jpg` | Hero, full-bleed | ≥ 2400×1400, landscape |
| `about-kinga.jpg` | About, portrait of Kinga | ≥ 1400×1750, 4:5 |
| `portfolio-1.jpg` … `portfolio-6.jpg` | Portfolio grid | see `aspect` field per item in `lib/data.ts` |

**To swap in real photography:** replace the file at the same path and filename — no
component code needs to change. If you rename files or add more, update the `image` field
on the relevant entry in `lib/data.ts`.

## Local development

Requires Node.js 18.18+.

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Production build

```bash
npm run build
npm run start
```

## Deploying to Vercel

1. Push this project to a GitHub/GitLab/Bitbucket repository.
2. In [vercel.com](https://vercel.com), **Add New Project** → import the repository. Vercel
   detects Next.js automatically; no configuration is required.
3. Click **Deploy**.

Dependencies are pinned to exact, mutually compatible versions (Next 14.2.18 / React 18.3.1)
with an `overrides` block and a `.npmrc` safety net (`legacy-peer-deps=true`), so `npm install`
resolves cleanly on Vercel with no `ERESOLVE` errors.

## Contact form

`components/Contact.tsx` is a controlled form with a front-end-only demo submission. Before
going live, connect `handleSubmit` to either:

- a Next.js Route Handler (`app/api/inquiry/route.ts`) sending mail via Resend or Nodemailer, or
- a hosted form backend (Formspree, Getform) via `fetch`.

## SEO

- `app/layout.tsx` exports full `Metadata` — title template, description, keywords, Open
  Graph, and Twitter card.
- `components/StructuredData.tsx` injects `schema.org/ProfessionalService` JSON-LD (name,
  address, phone, services offered, Instagram) for rich search results. Update the address,
  phone, and `sameAs` fields with the studio's real details before launch.
- `public/robots.txt` allows full indexing.

## Accessibility

- Visible `:focus-visible` outlines on every interactive element.
- `prefers-reduced-motion` is respected globally — all Framer Motion reveals collapse to an
  instant state.
- Semantic landmarks (`header`, `nav`, `main`, `footer`), `aria-label`s on icon-only buttons,
  and a real `<form>` with associated `<label>`s throughout Contact.
- Fonts are self-hosted via `next/font` — no third-party font requests at runtime, zero
  layout shift.
