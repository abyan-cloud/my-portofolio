# Portfolio Blueprint

## Project overview

MY-PORTFOLIO is a personal developer portfolio designed as an interactive editorial experience: playful, professional, expressive, and alive. Phases 1–4 establish Hero, About, Skills & Expertise, Selected Projects, and Experience & Journey while preserving explicit placeholders for all unverified personal claims.

## Goals

- Present the owner's work and point of view clearly once approved content is supplied.
- Give visitors a memorable, explorable interaction model without sacrificing clarity or access.
- Create a maintainable Next.js codebase where content, visual composition, and interaction logic remain separate.

## Audience

The primary audience and priority action are **pending owner confirmation**. Likely visitor groups (such as collaborators, recruiters, or prospective clients) must be prioritised in the next phase rather than assumed as the final strategy.

## Design identity

**Sage Editorial × Gen Z Creative × Playful Professional**

The intended personality is modern, expressive, and composed—not corporate, not a generic portfolio template. Sage green is a signature accent rather than a page-wide fill. Peach is intentionally excluded.

## Color palette

| Token | Value | Intended role |
| --- | --- | --- |
| `--latar` | `#F7F3EC` | warm page background |
| `--teks` | `#2F3A33` | primary text and high-contrast anchors |
| `--aksen` | `#8FAE93` | signature sage accent and focus expression |
| `--sage-soft` | `#DCE7D9` | calm supporting surface |
| `--surface` | `#FFFFFF` | cards and raised content |

`--border-subtle` and `--shadow-soft` are derived implementation tokens. They should be reviewed alongside the eventual art direction.

## Typography direction

- Editorial serif display face for large narrative moments.
- Clear sans-serif for reading, controls, labels, and dense content.
- Font family selection and licensing are **pending**. The current system font stacks deliberately avoid a network-dependent placeholder font.

## Visual direction

- Dynamic, asymmetric composition with intentional whitespace.
- Layered cards, stickers, annotations, and ornamental shapes used only when they reinforce a story or interaction.
- High legibility and strong focus states before visual novelty.
- The supplied profile portrait and RW KITA/StagePass screenshots are integrated. Additional icon or illustration assets remain subject to owner approval.

## Phase 1 implementation

The homepage now opens with an intentionally asymmetrical two-part composition: oversized editorial type and a playable profile stage featuring the supplied portrait. It contains a draggable sticker, a tap-reactive message object, subtle floating discs, and a mouse-only tilt enhancement.

The transition uses a full-width looping word strip followed by editorial typography rather than a conventional divider. About switches to a sparse three-column composition at desktop and a linear mobile reading order. Its expandable note proves a deliberate tap/click interaction without manufacturing personal information.

## Phase 2 implementation

Skills follows About as a sage workbench and constellation. It contains only Next.js, React, TypeScript, Motion, Tailwind CSS, and CSS, all verified in the current portfolio implementation/configuration. Each object opens project-specific usage context, responds to hover/tap, and can be rearranged by drag or arrow keys. This is a record of technologies used in MY-PORTFOLIO, not a proficiency ranking or a claim about unrelated work. Hover and focus pause the decorative float so objects remain easy to target.

## Planned website structure

| Area | Purpose | Current status |
| --- | --- | --- |
| Intro / orientation | Establish personal point of view and invite exploration | Phase 1 implemented with placeholders |
| Profile | Present approved personal information | supplied portrait integrated in the interactive profile stage |
| Skills / expertise | Show verified technology usage in context | Phase 2 interactive constellation implemented |
| Selected projects | Tell the RW KITA and StagePass stories | Phase 3 case studies with supplied screenshot galleries, verified context, and pending implementation details |
| Journey | Let visitors explore education, internship, and project-learning milestones | Phase 4 interactive journey map implemented; dates and unverified details remain pending |
| Playground | Invite visitors to explore distinct, small interactions | Phase 5 responsive playground with four experiments and a pause control |
| Contact / next step | Offer an owner-approved action | configured email, WhatsApp, and social links; verify destinations before public release |

## Responsive principles

- Start with a single-column, touch-first reading order; enhance composition at wider breakpoints.
- Preserve semantic order when decorative elements reposition.
- Ensure every interaction has touch and keyboard access or a meaningful non-interactive fallback.
- Never require hover, precise pointer, motion, or large screen width to access content.
- Use fluid spacing and type, then set explicit breakpoints only where the composition needs one.

## Development roadmap

1. **Phase 0 — complete:** technical foundation, tokens, data contracts, motion primitives, and documentation.
2. **Phase 1 — complete:** Hero, transition, and About composition plus interactive motion primitives are implemented. The supplied profile portrait is integrated; remaining personal claims should be checked before release.
3. **Phase 2 — complete:** Skills & Expertise is implemented for verified portfolio technologies.
4. **Phase 3 — complete:** Selected Projects presents RW KITA and StagePass as interactive case studies with supplied screenshots and bilingual gallery copy. Only supplied project context is claimed; unverified implementation details remain pending.
5. **Phase 4 — implemented:** Experience & Journey follows Selected Projects with four conceptual milestones, selectable detail notes, progress navigation, and a responsive animated route. Verified periods, PKL duties, and personal contributions remain pending; content QA, physical-device validation, and deployment decisions are still outstanding.
6. **Phase 5 — implemented:** Interactive Playground follows Experience & Journey with a momentum token, pointer-responsive companion, interactive typography, and a tap-to-reveal easter egg. Ambient motion has a pause control and uses existing Motion/CSS primitives; no new dependency was added.
7. **Phase 6 — implemented:** Contact closes the homepage with a responsive editorial panel, configured email/social actions, and full-section footer navigation. Confirm all contact destinations before public release.
