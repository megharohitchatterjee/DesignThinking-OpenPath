import { ArrowRight, Atom, BookOpen, Award, Code2, Compass, FlaskConical, GraduationCap, Heart, Landmark, Layers, Leaf, Megaphone, Search, Sigma, Sparkles, Trophy, Users } from 'lucide-react';
import { useStore } from '@/data/store';
import { Badge, DemoNotice, SectionHeading } from '@/components/ui';
import { BookmarkButton } from '@/components/common';
import HeroArt from '@/components/HeroArt';

const SUBJECT_ICONS: Record<string, typeof Atom> = {
  Mathematics: Sigma,
  'Computer Science': Code2,
  Biology: Leaf,
  English: BookOpen,
  History: Landmark,
  Chemistry: FlaskConical,
  Physics: Atom,
  Communication: Megaphone,
};

const STATS = [
  { icon: BookOpen, value: '12', label: 'Curated resources in the demo library' },
  { icon: Compass, value: '12', label: 'Sample opportunities across 4 categories' },
  { icon: Layers, value: '5', label: 'Skill paths with staged learning' },
  { icon: Users, value: '1,400+', label: 'Demonstration community members' },
];

const FEATURES = [
  {
    icon: Search,
    title: 'Find anything fast',
    text: 'Search across every resource, then narrow down by subject, level and format with instant filters.',
    to: '/explore',
    cta: 'Explore resources',
  },
  {
    icon: Trophy,
    title: 'Opportunities, surfaced',
    text: 'Scholarships, free courses, competitions and programmes collected in one place instead of scattered across the internet.',
    to: '/opportunities',
    cta: 'See opportunities',
  },
  {
    icon: Layers,
    title: 'Structured skill paths',
    text: 'Follow staged learning routes in programming, mathematics, communication, design and science — and tick topics off as you go.',
    to: '/skill-paths',
    cta: 'View skill paths',
  },
  {
    icon: Heart,
    title: 'A community that helps',
    text: 'Ask questions, share what worked for you, and swap resources with other students in the open discussion feed.',
    to: '/community',
    cta: 'Join the conversation',
  },
];

export default function Home() {
  const { resources, bookmarks, user } = useStore();
  const featured = resources.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-sage/25 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -bottom-40 left-0 h-96 w-96 rounded-full bg-sand/20 blur-3xl" aria-hidden />
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-14 md:pt-20 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
            <div className="max-w-3xl">
              <DemoNotice>Demonstration prototype — all data is illustrative and saved in your browser.</DemoNotice>
              <h1 className="mt-6 animate-fade-up font-display text-5xl font-semibold leading-[1.1] tracking-tight md:text-6xl xl:text-7xl">
                Learning Without Limits.
              </h1>
              <p className="mt-6 max-w-xl animate-fade-up text-lg leading-relaxed text-ink/70 [animation-delay:80ms]">
                OpenPath is an educational accessibility platform for school and college students.
                We bring study resources, learning opportunities and skill-development paths
                together — so the only thing standing between you and your next step is curiosity.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4 animate-fade-up [animation-delay:160ms]">
                <a href="/#/explore" className="btn-primary">
                  Explore Resources
                  <ArrowRight size={16} aria-hidden />
                </a>
                <a href="/#/opportunities" className="btn-secondary">
                  Discover Opportunities
                </a>
              </div>
            </div>
            <div className="animate-fade-up [animation-delay:200ms] lg:pl-6">
              <HeroArt />
            </div>
          </div>
        </div>
      </section>

      {/* Featured resources */}
      <section className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Featured"
            title="Start with these"
            intro="A hand-picked sample from the demo library."
          />
          <a href="/#/explore" className="text-sm font-medium text-ink/70 underline-offset-4 transition hover:text-ink hover:underline">
            View all resources
          </a>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {featured.map((r) => {
            const SubjectIcon = SUBJECT_ICONS[r.subject] ?? BookOpen;
            return (
              <a key={r.id} href="/#/explore" className="card group flex flex-col p-6 hover:-translate-y-1.5 hover:shadow-card-hover">
                <div className="flex items-start justify-between gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sage-light text-ink transition-colors duration-300 group-hover:bg-sand-light">
                    <SubjectIcon size={22} aria-hidden />
                  </span>
                  <BookmarkButton id={r.id} label={false} />
                </div>
                <div className="mt-5 flex items-center gap-2">
                  <Badge tone={r.level === 'College' ? 'sand' : 'sage'}>{r.level}</Badge>
                  <span className="text-xs font-medium uppercase tracking-wider text-ink/45">{r.type}</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold leading-snug">{r.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/65">{r.description}</p>
                <div className="mt-5 flex items-center justify-between border-t border-ink/10 pt-4">
                  <span className="text-xs font-medium uppercase tracking-wider text-ink/45">
                    {r.subject} · {r.readMinutes} min
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-ink transition-all duration-200 group-hover:gap-2 group-hover:text-sand-dark">
                    Open <ArrowRight size={14} aria-hidden />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
        <p className="mt-4 text-xs text-ink/50">{bookmarks.length} resource{bookmarks.length === 1 ? '' : 's'} bookmarked so far in this browser.</p>
      </section>

      {/* Statistics */}
      <section className="mx-auto mt-24 max-w-7xl px-5 lg:px-8">
        <div className="rounded-3xl bg-ink px-8 py-12 text-cream md:px-14">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-3xl font-semibold">OpenPath at a glance</h2>
            <span className="chip bg-cream/10 text-cream/80">Demonstration figures</span>
          </div>
          <dl className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label}>
                <dt className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-cream/55">
                  <s.icon size={15} aria-hidden />
                  <span className="sr-only">{s.label}</span>
                  Demo stat
                </dt>
                <dd>
                  <span className="mt-2 block font-display text-4xl font-semibold text-sage">{s.value}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-cream/70">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Feature overview */}
      <section className="mx-auto mt-24 max-w-7xl px-5 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="What OpenPath does"
          title="Everything you need, in one calm place"
          intro="Four connected areas work together to keep your learning moving forward."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {FEATURES.map((f) => (
            <a key={f.title} href={`/#${f.to}`} className="card group flex gap-5 p-7 hover:-translate-y-1 hover:shadow-card-hover">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sage-light text-ink">
                <f.icon size={22} aria-hidden />
              </span>
              <span>
                <span className="flex items-center gap-2 font-display text-xl font-semibold">
                  {f.title}
                  <ArrowRight size={16} className="text-ink/40 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-ink/65">{f.text}</span>
                <span className="mt-3 block text-xs font-semibold uppercase tracking-wider text-sand-dark">{f.cta}</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="mx-auto mt-24 max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-10 rounded-3xl bg-sage-light px-8 py-12 md:px-14 lg:grid-cols-2">
          <div>
            <p className="eyebrow">About OpenPath</p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.2] md:text-4xl">
              Great learning shouldn't depend on where you start.
            </h2>
          </div>
          <div className="space-y-4 text-sm leading-relaxed text-ink/75 md:text-base">
            <p>
              Millions of students miss out on excellent learning material simply because it is hard
              to find, hard to afford, or written for someone else. OpenPath exists to remove those
              barriers: free and low-cost resources, scholarships and competitions, and structured
              skill paths — all in one accessible place.
            </p>
            <p>
              This site is a working prototype. Every listing, statistic and account is sample data
              stored only in your browser, built to demonstrate what the full platform could do.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <span className="chip bg-white/70"><Sparkles size={13} aria-hidden /> Free to use</span>
              <span className="chip bg-white/70"><GraduationCap size={13} aria-hidden /> School & college</span>
              <span className="chip bg-white/70"><Award size={13} aria-hidden /> Accessibility first</span>
            </div>
          </div>
        </div>
      </section>

      {/* Closing call to action */}
      <section className="mx-auto mt-24 max-w-7xl px-5 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-ink px-8 py-16 text-center text-cream md:px-14 md:py-20">
          <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-sage/20 blur-3xl" aria-hidden />
          <div className="pointer-events-none absolute -bottom-20 -right-16 h-64 w-64 rounded-full bg-sand/20 blur-3xl" aria-hidden />
          <div className="relative mx-auto max-w-2xl">
            <p className="eyebrow text-cream/60">OpenPath</p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.2] md:text-5xl">
              Your next learning opportunity is waiting.
            </h2>
            <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-cream/70 md:text-base">
              Browse the demo library, follow a skill path, or see what the community is
              talking about today.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a href="/#/explore" className="btn-accent">
                Explore Resources
                <ArrowRight size={16} aria-hidden />
              </a>
              <a
                href={user ? '/#/dashboard' : '/#/register'}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/30 px-6 py-3 text-sm font-medium text-cream transition-all duration-200 hover:border-cream/60 hover:bg-cream/10 active:scale-[0.98]"
              >
                Get Started
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
