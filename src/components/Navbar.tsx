import { useState } from 'react';
import { LayoutDashboard, LogOut, Menu, X } from 'lucide-react';
import { useStore } from '@/data/store';
import { Logo, TextSizeControl, ResetDemoButton } from './common';
import { DemoNotice } from './ui';

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore Resources' },
  { to: '/opportunities', label: 'Opportunities' },
  { to: '/skill-paths', label: 'Skill Paths' },
  { to: '/community', label: 'Community' },
  { to: '/dashboard', label: 'Dashboard' },
] as const;

export default function Navbar({ route }: { route: string }) {
  const { user, signOut } = useStore();
  const [open, setOpen] = useState(false);

  const isActive = (to: string) => (to === '/' ? route === '/' : route.startsWith(to));

  const linkClass = (to: string) =>
    `rounded-full px-3.5 py-2 text-sm transition-colors duration-200 ${
      isActive(to) ? 'bg-ink text-cream' : 'text-ink/75 hover:bg-ink/5 hover:text-ink'
    }`;

  const authArea = user ? (
    <div className="flex items-center gap-2">
      <a
        href="/#/dashboard"
        className="hidden items-center gap-2 rounded-full border border-ink/15 py-1.5 pl-1.5 pr-4 text-sm font-medium text-ink transition hover:border-ink/40 sm:inline-flex"
      >
        <span className="grid h-7 w-7 place-items-center rounded-full bg-sage font-display text-sm font-bold">
          {user.name.charAt(0).toUpperCase()}
        </span>
        {user.name.split(' ')[0]}
      </a>
      <button
        type="button"
        onClick={signOut}
        className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm text-ink/70 transition hover:bg-ink/5 hover:text-ink"
      >
        <LogOut size={15} aria-hidden />
        Sign out
      </button>
    </div>
  ) : (
    <div className="flex items-center gap-2">
      <a href="/#/login" className="rounded-full px-3.5 py-2 text-sm text-ink/75 transition hover:bg-ink/5 hover:text-ink">
        Log in
      </a>
      <a href="/#/register" className="btn-primary px-5 py-2 text-sm">
        Get started
      </a>
    </div>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 lg:px-8">
        <a href="/#/" aria-label="OpenPath home">
          <Logo />
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <a key={l.to} href={`/#${l.to}`} className={linkClass(l.to)}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <TextSizeControl />
          {authArea}
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
        </button>
      </div>

      {open && (
        <div className="border-t border-ink/10 bg-cream px-5 pb-5 pt-2 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {NAV_LINKS.map((l) => (
              <a
                key={l.to}
                href={`/#${l.to}`}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-4 py-3 text-sm font-medium ${linkClass(l.to)}`}
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-3 border-t border-ink/10 pt-4">
            {user ? (
              <>
                <a
                  href="/#/dashboard"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-2 text-sm font-medium"
                >
                  <LayoutDashboard size={15} aria-hidden />
                  {user.name}'s dashboard
                </a>
                <button type="button" onClick={() => { signOut(); setOpen(false); }} className="btn-secondary">
                  Sign out
                </button>
              </>
            ) : (
              <>
                <a href="/#/login" onClick={() => setOpen(false)} className="btn-secondary">
                  Log in
                </a>
                <a href="/#/register" onClick={() => setOpen(false)} className="btn-primary">
                  Get started
                </a>
              </>
            )}
            <div className="flex flex-wrap items-center gap-3">
              <TextSizeControl />
              <ResetDemoButton />
            </div>
            <DemoNotice>Demo prototype: everything is saved in your browser only.</DemoNotice>
          </div>
        </div>
      )}
    </header>
  );
}
