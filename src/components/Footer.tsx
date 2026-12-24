import { Logo, TextSizeControl, ResetDemoButton } from './common';

const COLUMNS: { heading: string; links: { label: string; to: string }[] }[] = [
  {
    heading: 'Learn',
    links: [
      { label: 'Explore Resources', to: '/explore' },
      { label: 'Skill Paths', to: '/skill-paths' },
      { label: 'Dashboard', to: '/dashboard' },
    ],
  },
  {
    heading: 'Discover',
    links: [
      { label: 'Opportunities', to: '/opportunities' },
      { label: 'Community', to: '/community' },
    ],
  },
  {
    heading: 'Account',
    links: [
      { label: 'Log in', to: '/login' },
      { label: 'Create account', to: '/register' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-24 bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/70">
              Learning Without Limits. An educational accessibility platform helping school and
              college students discover resources and opportunities.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <TextSizeControl />
              <ResetDemoButton className="border-cream/25 text-cream hover:border-cream/50" />
            </div>
          </div>
          {COLUMNS.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cream/50">{col.heading}</p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={`/#${l.to}`} className="text-sm text-cream/80 transition hover:text-sage">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-cream/15 pt-6 text-xs text-cream/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} OpenPath. A demonstration prototype.</p>
          <p>All listings and statistics are sample data. No real accounts or databases.</p>
        </div>
      </div>
    </footer>
  );
}
