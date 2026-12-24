# Project memory

## Product intent & audience

- OpenPath: educational accessibility platform for students (especially those facing barriers to learning), offering resource discovery, opportunities, skill paths, community, and a personal dashboard.
- All content is demonstration-only: sample data, demo authentication (client-side validation, no backend), clearly labelled to users. No external services connected.
- Demo auth accepts any plausible email + 6+ char password; nothing is sent anywhere.

## Brand personality & voice

- Warm, welcoming, encouraging; plain honest language (e.g., sample stats explicitly labelled as demonstration data).
- Hero tagline: "Learning Without Limits."
- Accessible-by-default tone; no jargon-heavy copy.

## Visual design & UX direction

- Palette: warm cream background, deep ink text, sage and sand accents.
- Typography: Playfair Display headings, DM Sans body.
- Text-size accessibility control (normal / large / extra large).
- Shared shell: header nav with full mobile menu, footer with "Reset demo data" action (also in mobile menu).
- Pages: Home (hero, CTAs, featured resources, stats, features, About, footer), Explore Resources (12 items; search, subject/level/type filters, bookmarked-only toggle, detail views), Opportunities (12 listings; search, category/level filters, save), Skill Paths (5 paths × 3 stages; click-to-complete updates progress everywhere), Community (feed with posting, likes, replies), Dashboard (personalised welcome, saved resources, path progress, undoable completed topics, goal add/remove/check, recent resources, saved opportunities; inviting signed-out empty state), Login/Registration (validated forms, demo-labelled).
- Resource detail pages: full unique lesson content per resource (worked examples in soft cream callout boxes, key-rule lists), a sage-toned "Key takeaways" panel, "Mark as completed" button that turns into a green "Completed" pill, back-to-resources links top and bottom. Paragraph line-height ~1.7. Completion state reflected on Dashboard (completed-resources panel + "Resources done" count in welcome banner). Fallback to original topic list if a resource lacks lesson content.
- Interactions persist (bookmarks, progress, completions, goals, posts, demo account); no dead links across all seven pages.
- Watch for: component-scoped variable reuse after refactors (Explore `bookmarks` bug); unused imports/vars breaking typecheck.

## Decisions, constraints & rationale

- Framework: vite-react, JSX, Tailwind, lucide-react icons; `@/` path alias — per `.bolt/prompt`.
- Hash routing used in App.tsx (no router package added).
- Persistence via browser LocalStorage, abstracted in a data-layer store with seeded demo content; resource completions stored alongside bookmarks.
- No backend/database; everything client-side by design.
- Demo community replies: handled with a corrected assembly step after an initial stray-key flaw.
- Known remaining items: two harmless dev-tooling warnings; production build and typecheck otherwise pass.
- Auth: demo only, stored locally in the browser (no credentials of any kind kept in code or memory).

## Open questions & assumptions

- Assumed single-user, single-browser usage (LocalStorage); no sync across devices.
- Community reply/like behavior is simplified for demo; real moderation/auth would be needed for production.
- Whether real data sources, real auth, or persistence beyond the browser will replace the demo layer is undecided.
- Sample content (12 resources with individual lesson material, 12 opportunities, 5 paths) may need real content if the project advances.