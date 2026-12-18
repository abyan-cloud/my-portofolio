# Animation Map

## Motion contract

Motion should create affordance, character, and spatial continuity—not compete with reading. `motion/react` is reserved for gesture-driven and stateful interaction; CSS animation is preferred for decorative, continuous, and low-cost loops. Phases 1–6 cover Hero, its transition, About, Skills, Selected Projects, Experience & Journey, Interactive Playground, and Contact.

## Motion map

The map records implemented patterns and clearly labels ideas that remain pending validation.

| Pattern | Candidate element | Trigger | Response | Interaction purpose | Status |
| --- | --- | --- | --- | --- | --- |
| Ambient float | two decorative discs and scroll cue | autonomous, idle | distinct float/breathe loops | make the hero feel alive without hiding content | implemented |
| Ambient rotation | decorative dotted orbit | autonomous, idle | slow 18-second rotation | add quiet editorial rhythm | implemented |
| Marquee | `PLAY · BUILD · WONDER · REPEAT` | autonomous; pause on hover/focus | continuous horizontal loop | bridge Hero into About | implemented |
| Animated type | `RoleTicker` helper (not currently used in the page) | none | typed characters with cursor if integrated | keep future role animation accessible without making it part of current portfolio behavior | not active |
| Scroll reveal | About intro and body | enters viewport | opacity/position reveal | establish reading progression | implemented |
| Hover reaction | profile stage and CTA | fine mouse pointer | 3D tilt and magnetic offset | confirm affordance without blocking touch | implemented |
| Click / tap | orbit object and About note | press/release | message cycle, spring press, expandable note | reward deliberate exploration | implemented |
| Drag | `DRAG ME` sticker | pointer/touch drag; arrow keys | elastic drag then snap-to-origin | make a hero object genuinely playable | implemented |
| Spring | draggable sticker, CTA, and About note | interaction state changes | Motion spring settle | give direct manipulation a natural response | implemented |
| Parallax | nonessential decoration | scroll/pointer position | limited relative offset | add depth without hiding content | pending visual validation |
| Magnetic | secondary playful target | nearby fine pointer | small attraction, keyboard-neutral fallback | signal playful discoverability | pending, use sparingly |
| Unique experience | approved object with a useful outcome | explicit visitor action | reveal, rearrange, annotate, or transform actual content | create a memorable but meaningful moment | pending concept |
| Skills float | technology objects on the workbench | autonomous | three distinct slow float loops | make the constellation feel alive | implemented |
| Staggered reveal | Skills heading, objects, and detail surface | enters viewport | IntersectionObserver-triggered entrance; object delay is staggered | establish a clear reading sequence | implemented |
| Skill selection | constellation objects | hover, click, tap, or focus | update the detail surface and selected state | expose concrete usage context | implemented |
| Skill rearrangement | technology objects | pointer/touch drag or arrow keys | constrained drag with elastic release; keyboard nudges | let visitors play with the map without changing content | implemented |
| Project reveal | project cards | enters viewport | staggered entrance | introduce the two case studies without a uniform card grid | implemented |
| Project preview | project artwork and labels | hover, press, or fine-pointer movement | restrained scale, tilt, and depth response | signal that each visual opens a story | implemented |
| Case-study transition | full-screen dialog and project navigation | open, close, previous/next | spring entrance/exit; project content crossfades through `AnimatePresence` | keep the case study connected to its editorial card | implemented |
| Visual gallery | supplied project screenshots | buttons, tap, or arrow keys | animated frame change with localized titles and captions | let visitors explore project screens without confusing them with the abstract card artwork | implemented |
| Journey route draw | SVG path behind the experience milestones | route enters viewport | sage route traces once; a low-contrast route remains as a static fallback | connect the milestones as one journey | implemented |
| Journey milestone reveal | milestone notes | enters viewport | IntersectionObserver-triggered, staggered entrance | introduce the route without hiding server-rendered content | implemented |
| Journey marker motion | milestone markers and map ornaments | autonomous | distinct, low-amplitude CSS loops | add character without competing with milestone copy | implemented |
| Journey selection | milestone nodes and navigation | click, tap, or keyboard | active state, spring detail transition, and progress update | let visitors explore the journey in sequence or out of order | implemented |
| Kinetic token | horizontal draggable object | pointer/touch drag or arrow keys | velocity-aware coast, track bounds, and spring reset | make a small object feel tangible without a physics engine | implemented |
| Pointer companion | organic character and eyes | mouse movement; click/tap or keyboard activation | spring-following gaze and three distinct expressions | add a responsive character without blocking page scroll | implemented |
| Interactive typography | oversized PLAY / BUILD / WONDER / AGAIN words | pointer movement and click/tap | restrained tilt and three stagger-free, readable arrangements | make typography itself a playable object | implemented |
| Hidden note | star sticker | repeated click/tap or keyboard activation | inline note appears after three activations | reward curiosity without a modal or navigation interruption | implemented |
| Ambient pause | orbit, dot, and spark decorations | explicit pause/resume control | pauses only nonessential looping CSS motion | give visitors control over continuous movement | implemented |
| Contact CTA | email or pending contact action | click, pointer hover, or tap | reduced-motion-aware spring feedback and announced status | keep the closing action clear without inventing a contact channel | implemented |
| Contact decoration | orbit, dot, and spark on the closing panel | autonomous | one slow drift and one subtle rotation; disabled for reduced motion | make the final section feel like a deliberate closing frame | implemented |
| Footer navigation | section anchors and back-to-top | click, tap, or keyboard | restrained hover shift and native smooth-scroll anchor behavior | offer a clear route back through the whole portfolio | implemented |

## Implementation boundaries

- Reusable motion values and transitions live in `src/lib/motion.ts`.
- Stateful Motion components live in `src/components/motion/` and opt into `"use client"` individually.
- CSS owns ambient keyframes and simple visual micro-interactions once designed.
- Content sections remain server components unless they need interaction.
- `usePointerModality` is available for progressive enhancement; it must not gate core content or actions.

## Phase 1 interaction details

- `DraggableSticker` accepts mouse drag and touch drag through Motion. `touch-action: none` is scoped to the sticker only, so normal page scrolling remains available elsewhere. Arrow keys nudge the sticker for keyboard users; its live status describes the outcome.
- `TiltSurface` runs only for a mouse pointer and returns to neutral when the pointer leaves. Touch users receive the same visual stage without a hover-only dependency.
- `MagneticAnchor` retains normal anchor navigation. Its offset is a fine-pointer enhancement and is disabled for reduced motion.
- `AboutReveal` uses a semantic button with `aria-expanded`, so its content is available through click, tap, and keyboard activation.
- `RoleTicker` hides its per-character visual updates from assistive technology and announces the complete role only when it changes. Ambient CSS loops and the ticker are static when the operating system requests reduced motion.

## Phase 2 interaction details

- `SkillObject` buttons select a technology and update `SkillDetail`. Mouse hover previews detail; click, tap, and keyboard focus select it.
- Each object can be dragged within the workbench on pointer or touch. Arrow keys move a focused object in bounded nudges; the keyboard method also selects that object. The object settles from its lifted drag state with a spring response.
- Independent CSS float loops pause while a node is hovered or focused. These loops are disabled for reduced motion.
- `ViewportEntrance` observes visibility and staggers the entrance. Server-rendered content stays visible without JavaScript, if IntersectionObserver is unavailable, or when reduced motion is requested.
- The list in `src/data/skills.ts` is explicitly verified technology usage in MY-PORTFOLIO, not self-rated expertise.

## Phase 3 interaction details

- `ProjectCard` combines viewport reveal, mouse tilt, hover scale, and press feedback. Both the text CTA and artwork open the same case study.
- `ProjectModal` is a full-screen, portal-rendered dialog. It supports Escape, focus containment, focus restoration, body-scroll locking, close-button/backdrop dismissal, and previous/next project navigation.
- `ProjectGallery` changes among three supplied screenshots per project by button, touch tap, or left/right arrow keys. Project-card artwork remains illustrative and is not used as gallery evidence.
- Project facts are limited to the supplied briefs; unsupported process, contribution, feature, stack, and link details remain explicitly pending.

## Phase 4 interaction details

- `ExperienceJourney` keeps the active milestone local, updates an accessible progress indicator, and supports previous/next navigation. Selecting an active milestone closes its note; Escape and the close button also dismiss details and restore focus.
- `JourneyPath` draws the responsive SVG route once its map enters the viewport. Milestone reveals use `ViewportEntrance` so the information remains visible in server output and when reduced motion is requested.
- Education, PKL, and project-learning content is limited to supplied context. Unknown periods, PKL duties, and contributions remain pending; the display order is labeled conceptual rather than chronological.

## Phase 5 interaction details

- `KineticToken` captures pointer movement, then projects release velocity and drag distance into a bounded spring coast. `touch-action: pan-y` preserves vertical page scrolling; arrow keys and Reset remain available.
- `PointerPet` follows a fine mouse pointer with spring motion. Tap/click or keyboard activation cycles expressions; touch movement is not intercepted.
- `InteractiveType` keeps the same phrase in the accessibility name while pointer tilt and an explicit button action change its visual arrangement.
- `SurpriseSticker` reveals its note inline after three activations. It does not open a modal or interrupt scrolling.
- `PlaygroundExperiments` pauses ambient CSS loops on request. The system reduced-motion stylesheet remains authoritative; no additional animation package is used.

## Phase 6 interaction details

- `ContactActions` uses a verified profile email for `mailto:` and clipboard actions. When no valid email is supplied, it presents a non-sending placeholder action and explains how to activate it.
- `SocialLinks` only renders profile links with non-empty labels and HTTPS URLs. The contact section and footer share this component; absent links are not replaced with dummy accounts.
- Contact CTA feedback and decorative motion respect the existing reduced-motion preference.
- `SiteFooter` provides anchor links for all seven sections and a back-to-top link. The navigation wraps into a two-column touch-friendly layout on narrow screens.

## Desktop and mobile behavior

| Concern | Desktop / fine pointer | Mobile / touch | Keyboard |
| --- | --- | --- | --- |
| Hover-only detail | may enhance only | show information without hover | available in normal reading flow |
| Drag | pointer drag with visible affordance | touch drag with adequate target size | provide buttons or a non-drag equivalent |
| Magnetic / cursor response | optional, restrained | disabled | no dependency |
| Parallax | subtle and optional | reduced or disabled after testing | no dependency |
| Marquee | pause on hover/focus | pause control or static fallback if reading is affected | pause on focus |

## Accessibility requirements

- Respect `prefers-reduced-motion`; the global stylesheet suppresses nonessential CSS motion and Motion components use `useStableReducedMotion` to avoid SSR/client markup mismatches while honoring the preference after hydration.
- Do not use auto-motion to convey information required for understanding or completing a task.
- Preserve visible focus, semantic controls, sufficient color contrast, and tap targets appropriate for touch.
- Ensure draggable experiences expose an equivalent keyboard method and announced state where needed.
- Avoid scroll-jacking, unbounded pointer effects, flashing, and dense simultaneous loops.
- Test with mouse, touch, keyboard, reduced motion, and screen reader workflows before a motion pattern is accepted.

## Decisions pending

- Verify final public-release copy and project claims; the supplied project screenshots are already integrated in the case-study galleries.
- Validate touch behavior on physical devices; the integrated browser can test narrow layouts and pointer-driven taps but does not emulate a native touchscreen.
- Revisit motion timing and density after the final project assets and content are supplied.
