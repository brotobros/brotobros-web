# React Bits components

Copied from [React Bits](https://reactbits.dev) (TypeScript + Tailwind variants, github.com/DavidHDev/react-bits).
Used under the MIT + Commons Clause licence in `LICENSE.md`, which must stay with these files.

Local changes:
- `ScrollReveal.tsx` — renders a `<p>` by default (`as` prop) and drops the built-in font size/weight so the site's type scale applies.
- `ScrollVelocity.tsx` — root element is a `<div>` instead of a nested `<section>`; default font classes removed.

Everything else is unmodified. To update a component, re-copy it from the repo and re-apply the notes above.
- All files — Tailwind classes rewritten to their canonical v4 forms (e.g. `z-[1]` → `z-1`, `flex-shrink-0` → `shrink-0`) so IntelliSense shows no suggestions. No visual change.
- `RotatingText.tsx` — the random stagger order is only built when `staggerFrom="random"`, so prerendering with Cache Components never calls `Math.random()` (don't use the random option in server-prerendered pages).
- `VariableProximity.tsx` — no Google Fonts `@import` and no hard-coded font family; it uses the site's self-hosted variable font via `className`.
- `ScrollExpand.tsx` — `title` accepts any React node; new `background` slot (fills the sticky stage behind the media); `smallStartWidth` / `smallStartHeight` / `smallBreakpoint` for a different start frame on phones; the overlay is `inert` and ignores clicks until it has faded in; the image loads with high fetch priority.

Components in this folder: Ballpit, CountUp, DecryptedText, DotGrid, FaultyTerminal, FlexCarousel (needs `ogl`), FuzzyText, Grainient, HoloCard, InfiniteMenu, LightRays, LogoLoop, Magnet, Orb, RotatingText, ScrollExpand, ScrollReveal, ScrollVelocity, SoftAurora, SpotlightCard, Stack, TextType, Threads, VariableProximity.
