# Technical Architecture

## Technology stack

| Layer | Choice | Role |
| --- | --- | --- |
| Framework | Next.js 16, App Router | server-first React application and routing |
| UI | React 19 + TypeScript (strict) | type-safe rendering |
| Styling | Tailwind CSS 4 + global CSS variables | utilities, tokens, global accessibility rules |
| Motion | Motion 15 (`motion/react`) | gestures, spring physics, interactive client components |
| Linting | ESLint 9 + `eslint-config-next` 16 | framework and TypeScript code quality |
| Package manager | npm | dependency lockfile and scripts |

Exact resolved versions are recorded in `package-lock.json`. No GSAP, Matter.js, Three.js, CMS, database, authentication, or additional animation library is included in Phase 0.

## Directory responsibilities

```text
src/
├── app/          # route entries, metadata, generated icons/social image, crawler files, global CSS
├── components/
│   ├── layout/   # shared page layout, including the site footer
│   ├── sections/ # small page-level content assemblies
│   ├── ui/       # presentational, reusable interface pieces
│   └── motion/   # opt-in client-side Motion primitives
├── data/         # typed portfolio content; no presentation logic
├── hooks/        # focused client hooks for progressive enhancement
├── lib/          # framework-agnostic helpers and motion tokens
└── types/        # cross-cutting TypeScript data contracts
```

`public/images` separates profile, project, and decoration assets. `public/icons` and `public/fonts` reserve their respective asset locations. Empty asset directories use `.gitkeep` so the intended structure is explicit without fabricated assets.

## Component architecture

- Routes and ordinary content components are React Server Components by default.
- A component gets `"use client"` only when it needs hooks, browser APIs, gesture handling, or live Motion behavior.
- Section modules assemble content; they should not become monolithic page files.
- UI modules stay content-agnostic and reusable.
- Motion modules encapsulate animation behavior so sections do not duplicate timing or accessibility logic.

The homepage renders focused assemblies for `HeroSection`, `HeroToAboutTransition`, `AboutSection`, `SkillsSection`, `ProjectsSection`, `ExperienceSection`, `PlaygroundSection`, and `ContactSection`. `ProjectShowcase` owns project selection and mounts the full-screen case study through a portal so the homepage's clipping styles cannot hide it. `ExperienceSection`, `PlaygroundSection`, and `ContactSection` remain Server Components and delegate browser interaction to focused client components. Unused Phase 0 reference components were removed after the final section architecture was established.

## Data architecture

`src/types/portfolio.ts` defines `Profile`, `Skill`, `Project`, `Experience`, and link contracts. Files in `src/data/` export typed values independently of components.

- RW KITA and StagePass include only the context supplied for those projects.
- Unverified implementation, contribution, feature, stack, process, and link details remain explicit pending copy. The case-study galleries use supplied screenshots; separate abstract artwork on project cards is not presented as product evidence.
- `public/images/projects/rw-kita/` and `public/images/projects/stagepass/` each contain three supplied PNG screenshots used in their respective galleries.
- Skills list only technologies verified in this portfolio. Experience contains four conceptual milestones: SMK Taruna Bhakti/RPL, PKL at Kominfo, RW KITA, and StagePass. Unknown dates, PKL duties, and individual project contributions are marked pending rather than inferred.
- Components must consume these data modules rather than embed unverified personal claims.

## Animation architecture

- `src/lib/motion.ts` owns shared variants and transitions.
- `Reveal.tsx` is an opt-in viewport primitive that respects `useReducedMotion`.
- `HeroPlayground` composes client-only hero behavior without turning the route into a Client Component.
- `DraggableSticker`, `TiltSurface`, `MagneticAnchor`, `RoleTicker`, `Marquee`, and `AboutReveal` keep gesture, pointer, and state logic individually testable.
- The global stylesheet includes a reduced-motion safety net for CSS animations and transitions.
- `usePointerModality` identifies a fine pointer only to enhance an experience; touch and keyboard remain first-class input methods.
- `ProjectShowcase` supplies Motion's `domAnimation` features to the project cards and portal-rendered dialog. `ProjectModal` owns Escape handling, focus containment/restoration, and body-scroll locking; `ProjectGallery` keeps frame selection local and keyboard-operable.
- Motion components read the system preference through `useStableReducedMotion`, applying it after the first client render so reduced-motion settings do not cause server/client markup mismatches.
- `ExperienceJourney` owns active milestone state and focus restoration locally. `JourneyPath` observes its map with IntersectionObserver and draws the route once; static path and server-rendered milestone content remain available when motion is reduced or observers are unavailable.
- Detailed pattern decisions are maintained in `ANIMATION_MAP.md` before implementation.

## State management

There is no global client state in Phase 0. Future state should follow this escalation path:

1. server-rendered data for static portfolio content;
2. component-local React state for isolated interaction;
3. URL state for shareable navigation/filter state;
4. introduce a client state library only if a documented cross-route requirement cannot be met by the preceding options.

This keeps the current dependency surface intentionally small.

Phase 1 follows that approach: the typed role, orbit message, About expansion, and keyboard sticker offset use component-local state only. No global client store was introduced.

Phase 2 keeps skill selection and hover preview local to `SkillConstellation`. `SkillObject` owns its drag and keyboard position; the display metadata remains in `src/data/skills.ts`. `ViewportEntrance` progressively enhances visible server content using IntersectionObserver and does not make the route a Client Component.

Phase 3 keeps the active project and gallery frame in local component state. Project changes run through `AnimatePresence`; closing the dialog restores focus to its opener after the exit transition.

Phase 4 keeps the selected experience milestone in `ExperienceJourney`. Previous/next controls update the progress indicator, Escape or the detail close button returns focus to the selected node, and the route reveal is a one-time IntersectionObserver enhancement.

Phase 5 keeps the static section assembly on the server and scopes motion state to `PlaygroundExperiments` and its experiment components. The client boundary uses Motion's `domAnimation` bundle; the kinetic token handles bounded pointer dragging without a physics engine. Ambient shapes remain CSS-only and can be paused without affecting interactive controls. No additional dependency is required.

Phase 6 keeps the Contact section and footer as Server Components. `ContactActions` is the only client boundary for spring feedback and clipboard status; mail and social actions are derived from `src/data/profile.ts`, and no placeholder URL becomes clickable. `SocialLinks` is shared by the closing section and footer. The footer's responsive anchor navigation covers all homepage sections.

## Metadata and deployment

- The root layout supplies English page metadata, Open Graph and Twitter card fields, and a generated Open Graph image without inventing personal identity or contact details.
- `SITE_URL` is optional during local development. Set it to the final HTTP(S) origin in Vercel's Production environment to enable the canonical URL and homepage sitemap entry. Social image URLs use this origin when set, otherwise they use Vercel's production project URL or a local-only fallback.
- `robots.ts` allows indexing only when Vercel's `VERCEL_ENV` is `production`; local and preview builds are noindex and disallowed. Enable Vercel system environment variables for this policy to distinguish deployment environments.
- The custom 404 stays server-rendered, inherits the site design, and returns visitors to the real homepage.
- Vercel deployment is documented in `docs/DEPLOYMENT_GUIDE.md`; no project, domain, account, or deployment has been connected from this workspace.

## Coding conventions

- TypeScript strict mode; avoid `any` and type all public component props.
- Use `@/*` imports for modules inside `src/`.
- Use PascalCase for React component files, camelCase for utilities and data files, and named exports for reusable modules.
- Keep content, visual presentation, and interaction behavior in separate modules.
- Prefer semantic HTML, visible keyboard focus, and reduced-motion-aware behavior.
- Do not add `"use client"` to routes or layout files without a browser-only requirement.

## Configuration

| File | Responsibility |
| --- | --- |
| `next.config.ts` | Typed Next configuration boundary; no optional compiler is enabled in Phase 0 |
| `tsconfig.json` | strict TypeScript, App Router plugin, `@/*` path mapping |
| `eslint.config.mjs` | Next core-web-vitals and TypeScript lint rules |
| `postcss.config.mjs` | Tailwind CSS 4 PostCSS plugin |
| `src/app/globals.css` | design tokens, Tailwind import, baseline and reduced-motion rules |

## Pending decisions

- Final verification of personal/contact details, experience dates, and project claims before public release.
- Approved font selection/licensing and any additional visual assets.
- Physical-device touch validation beyond the browser's narrow viewport and pointer emulation.
- Final domain for canonical metadata, the absolute social-card image, and sitemap generation.
- Analytics and privacy requirements, if tracking is added later.
