# Brotobros — company website

Next.js 16 (App Router, TypeScript) · Tailwind CSS v4 · GSAP 3 (ScrollTrigger, SplitText) · Motion (Framer Motion) · Lenis · React Bits · MDX · Resend

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in the Resend values
npm run dev
```

`npm run build && npm start` for a production check. Deploys to Vercel with no extra config — add the env vars in the project settings.

## Pages

| Route | What's there |
| --- | --- |
| `/` | Hero (code galaxy), intro, featured work, services bento, toolkit, about, process, CTA |
| `/about` | Story, stats + accordion, values, process, toolkit |
| `/services` | Detail for each service (`/services#full-stack-development` etc.), process, FAQ |
| `/works` | All projects (generated card art) |
| `/works/[slug]` | Project page with real screenshots |
| `/contact` | Contact channels, project form, FAQ |
| `/blog`, `/blog/[slug]` | MDX articles (footer link) |
| `/careers` | Perks, open roles, application form (footer link) |

Internal links go through `AppLink`, which plays the curtain page transition, resets Lenis scroll and handles `/page#section` links.

## Environment

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key |
| `CONTACT_TO_EMAIL` | Where enquiries and applications go (comma-separated for several) |
| `CONTACT_FROM_EMAIL` | Sender on a Resend-verified domain, e.g. `Brotobros <hello@brotobros.com>` |

All three are required; there are no hard-coded fallbacks. If any is missing, forms show a friendly error with the email address and log the reason on the server.

## Editing content

- **Copy, links, projects, services, FAQ, values, careers perks and open roles** → `src/lib/site.ts`
- **Phone numbers and offices** → `offices` in `src/lib/site.ts`. Each number is used for calls and WhatsApp; every WhatsApp button opens a small menu listing all of them (`WhatsAppPicker`)
- **Open a role** → add it to `openRoles` in `site.ts`; it appears on `/careers` and in the application form's role list
- **Blog post** → add `my-post.mdx` in `src/content/blog/`, its metadata in `posts.ts`, and its loader in `index.ts`
- **Projects** → add an entry to `projects` in `src/lib/site.ts`; its page at `/works/<slug>`, sitemap entry and 404 check follow automatically. Screenshots go in `public/work/` and are listed in `shots` (the first is the cover, with its width and height)
- **Colours, type scale, easing** → `@theme` in `src/app/globals.css`

## React Bits

Components from [React Bits](https://reactbits.dev) live in `src/components/reactbits/` with their licence (keep `LICENSE.md` alongside them).

Each page opens with its own interactive hero (`src/components/heroes/`):

| Page | Hero |
| --- | --- |
| Home | Code-glyph galaxy (custom canvas) with RotatingText and Magnet |
| About | SoftAurora background + VariableProximity headline (letters thicken near the cursor) |
| Services | LightRays + a draggable Stack of service cards |
| Works | InfiniteMenu — a draggable sphere of project screenshots; the arrow opens the project page |
| Project page | Grainient in the project's colours behind the framed cover screenshot, which opens to full screen as you scroll (ScrollExpand) |
| Contact | Orb + TextType cycling the hook questions |
| Blog | FaultyTerminal background + DecryptedText title |
| Blog post | Threads background |
| Careers | Ballpit (balls follow the cursor) + HoloCard crew pass |
| 404 | FuzzyText |

Elsewhere:

| Component | Used in |
| --- | --- |
| FlexCarousel | Home "From the blog" — bendy WebGL carousel of post covers; a click opens the post |
| ScrollReveal | Intro statement (blur-in words on scroll) |
| ScrollVelocity | Kinetic text band under the intro |
| SpotlightCard | Service bento, values, careers perks, blog cards |
| LogoLoop | Toolkit marquee |
| DotGrid | Interactive dot field behind "Who we are" |
| CountUp | Rolling stats in "Who we are" |
| Magnet | Primary "Build your project" buttons |

Local edits to the vendored files are listed in `src/components/reactbits/README.md`.

## Home page sections

Hero → Intro → kinetic band → **What we've done** (pinned on desktop: scrolling moves the project cards sideways; a swipeable row on phones; cards open `/works/<slug>`) → Services → Toolkit → Who we are → **Where we work** (Dubai and Kochi, with links into services and projects) → Process → **From the blog** (FlexCarousel of post covers) → contact banner.

## Blog

Posts are MDX files in `src/content/blog/`. To publish one: add the `.mdx`, an entry in `posts.ts` (newest first) and its loader in `index.ts`. Each post needs a 1600×1000 cover in `public/images/blog/`; it's used by the Home carousel and as the link-preview image. The post page, sitemap entry, 404 check and BlogPosting data follow automatically.

## Page transitions

`src/components/providers/PageTransition.tsx` — the current page blurs, lifts and dissolves into a soft brand glow while a gradient progress bar runs along the top; the next page settles in from the blur. Only the `data-page` wrapper (main + footer) animates, so the header and WhatsApp button stay put. Internal links use `AppLink`, which routes through it.

## Project images

Real screenshots of each live site live in `public/work/` (1374 px wide JPGs). They appear on the project pages, the Works sphere and the Home carousel. The cards on `/works` always use the generated artwork (`ProjectArt`), coloured by each project's `accent` pair.

## Brand assets

The logo is a vector trace of the official artwork (`public/brand/brotobros-logo-white.png`):

- `src/components/ui/logo-paths.ts` — SVG paths used by `<Logo>` (`variant="wordmark"` or `"full"`) and `<BrandMark>`
- `public/brand/` — white and dark SVG lockups, square icon SVG and a 512px PNG
- `src/app/icon.svg`, `src/app/apple-icon.png` — favicon and Apple touch icon built from the "b"

If you get an official SVG later, replace the paths in `logo-paths.ts`.

## Notes

- `src/proxy.ts` returns a real 404 status for unknown blog slugs (with Cache Components, streamed not-found pages would otherwise respond 200 + noindex).
- Everything respects `prefers-reduced-motion`: no preloader or page curtain, no smooth scroll, static galaxy.
- Fonts are self-hosted from `src/fonts` (SIL OFL): Comfortaa (brand, landing hero), Bricolage Grotesque (headings), Figtree (body). Builds don't depend on Google Fonts.
- Header: transparent full-width bar with the full logo at the top; condenses into a blurred pill with the "b" mark on scroll, hides on scroll down, returns on scroll up. Mobile uses a left sidebar.
