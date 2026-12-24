import type { ReactNode } from 'react';

export function Badge({ children, tone = 'sage' }: { children: ReactNode; tone?: 'sage' | 'sand' | 'ink' }) {
  const tones = {
    sage: 'bg-sage-light text-ink',
    sand: 'bg-sand-light text-ink',
    ink: 'bg-ink text-cream',
  };
  return <span className={`chip ${tones[tone]}`}>{children}</span>;
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: 'left' | 'center';
}) {
  return (
    <div className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.2] md:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-base leading-relaxed text-ink/70">{intro}</p>}
    </div>
  );
}

export function EmptyState({ title, hint }: { title: string; hint: string }) {
  return (
    <div className="card flex flex-col items-center gap-2 px-6 py-14 text-center">
      <p className="font-display text-xl font-semibold">{title}</p>
      <p className="max-w-md text-sm text-ink/60">{hint}</p>
    </div>
  );
}

export function DemoNotice({ children }: { children: ReactNode }) {
  return (
    <p className="chip bg-sand-light text-ink/80" role="note">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v.01M12 12v4" />
      </svg>
      {children}
    </p>
  );
}
