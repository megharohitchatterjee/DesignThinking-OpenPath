# OpenPath — Learning Without Limits

OpenPath is an educational accessibility and resource-discovery platform for school and
college students. It brings study resources, learning opportunities (scholarships, free
courses, competitions, programmes), structured skill paths and a student community into
one calm, accessible interface.

**This is a demonstration prototype.** All content is sample data, authentication is
simulated in the browser, and nothing is sent to or stored on any server.

## Purpose

Great learning material is often hard to find, hard to afford, or written for someone
else. OpenPath demonstrates what a single accessible place for those resources could look
like — with an emphasis on clear language, large readable type and simple navigation.

## Main features (implemented)

- **Home** — hero, mission, featured resources, demonstration statistics, feature overview,
  about section, closing call to action.
- **Explore Resources** — 12 sample resources with search, subject/level/type filters,
  bookmarked-only toggle, and full lesson-style detail pages with worked examples, key
  takeaways and a "Mark as completed" action.
- **Opportunities** — 12 sample listings across scholarships, free courses, competitions
  and programmes, with search, category/level filters and save.
- **Skill Paths** — 5 paths × 3 stages; click-to-complete topics update progress bars
  everywhere.
- **Community** — post, like and reply in a local demonstration feed; sample posts are
  labelled.
- **Dashboard** — personalised welcome, saved resources, per-path progress, completed
  topics and resources, personal goals (add/check/delete), recently accessed resources.
- **Auth** — registration and login with validation; names persist across sessions.
- Text-size control (normal / large / extra large), full mobile menu, reset-demo-data
  action in the footer and mobile menu.

## Technology stack

- React 18 + TypeScript (Vite)
- Tailwind CSS 3
- lucide-react icons
- No router package — hash-based routing in `src/App.tsx`
- No backend — persistence via browser LocalStorage

## Project structure

```
src/
  App.tsx              # hash router, page titles, layout shell
  index.css            # Tailwind layers, theme utilities, focus/reduced-motion rules
  components/
    Navbar.tsx         # sticky nav, mobile menu, auth area
    Footer.tsx         # footer with reset-demo-data
    HeroArt.tsx        # editorial hero illustration (inline SVG)
    common.tsx         # BookmarkButton, TextSizeControl, ResetDemoButton, Logo
    ui.tsx             # Badge, SectionHeading, EmptyState, DemoNotice
  data/
    demoData.ts        # sample resources, opportunities, paths, posts, lessons
    store.tsx          # LocalStorage-backed store, demo auth (hashed passwords)
  pages/
    Home.tsx  Explore.tsx  Opportunities.tsx  SkillPaths.tsx
    Community.tsx  Dashboard.tsx  Auth.tsx
public/
  favicon.svg
```

## Installation

```bash
npm install
```

## Local development

```bash
npm run dev
```

Then open the printed local URL. The dev server runs automatically in the Bolt preview.

## Production build

```bash
npm run build     # outputs to dist/
npm run preview   # serve the production build locally
```

Type checking and linting:

```bash
npm run typecheck
npm run lint
```

## Deployment

The app builds to static files in `dist/` and can be hosted on any static host
(Netlify, Vercel, GitHub Pages, Cloudflare Pages). Routing is hash-based (`/#/explore`),
so **no server-side rewrite rules are required** — refreshing a nested route works out of
the box. Just deploy the contents of `dist/`.

## Required environment variables

**None.** The demo runs entirely in the browser and needs no keys or configuration.
If you later connect a real backend (see below), never place secret keys in frontend
code — server-side environment variables only.

## Data storage and authentication architecture

- All state (bookmarks, progress, goals, posts, accounts) is persisted in LocalStorage
  under the key `openpath-demo-v1`, loaded once at startup and saved on every change.
- Demo accounts are stored **locally** with a per-account random salt and a SHA-256 hash
  of the password (Web Crypto; a demo-grade fallback digest is used where the SubtleCrypto
  API is unavailable, e.g. non-HTTPS contexts). Legacy plaintext accounts created before
  this change are hashed automatically on first load.
- This is **not secure production authentication**: the "server" is the user's own
  browser, passwords are verified client-side, and anyone can read or edit their own
  LocalStorage. It exists to demonstrate the flows honestly.

## Current limitations

- Single-user, single-browser: no sync across devices, no multi-user isolation.
- Community posts are visible only in your own browser; there is no moderation or
  reporting because there is no public feed.
- All statistics, listings and lessons are illustrative sample content.
- Password hashing is client-side and therefore cosmetic from a security standpoint.

## Future improvements (not implemented)

These would require a real backend and are deliberately **not** present in the demo:

- Real authentication (e.g. email/password with server-side sessions) and per-user data
  isolation with row-level security.
- A database-backed community with public posting, moderation, and reporting tools.
- Real resource listings and opportunity feeds.
- Accessibility: further audit with screen readers; the current build covers keyboard
  focus states, labelled controls, reduced-motion support and a text-size control.
