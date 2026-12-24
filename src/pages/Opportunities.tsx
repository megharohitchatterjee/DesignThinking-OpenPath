import { useMemo, useState } from 'react';
import { Bookmark, CalendarDays, Check, MapPin, Search } from 'lucide-react';
import { OPPORTUNITY_CATEGORIES } from '@/data/demoData';
import { useStore } from '@/data/store';
import { Badge, DemoNotice, EmptyState, SectionHeading } from '@/components/ui';

const CATEGORY_TONES: Record<string, 'sage' | 'sand' | 'ink'> = {
  Scholarship: 'sand',
  'Free course': 'sage',
  Competition: 'ink',
  Programme: 'sage',
};

export default function Opportunities() {
  const { opportunities, savedOpportunities, toggleSavedOpportunity, user } = useStore();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [level, setLevel] = useState('');
  const [savedOnly, setSavedOnly] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return opportunities.filter((o) => {
      if (savedOnly && !savedOpportunities.includes(o.id)) return false;
      if (category && o.category !== category) return false;
      if (level && o.level !== level) return false;
      if (q && !`${o.title} ${o.organization} ${o.description}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [opportunities, query, category, level, savedOnly, savedOpportunities]);

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <SectionHeading
        eyebrow="Opportunities"
        title="Your next step might be listed here"
        intro="Scholarships, free courses, competitions and programmes — browsable, filterable and savable."
      />
      <div className="mt-4">
        <DemoNotice>Demonstration data: these listings are samples and not real applications.</DemoNotice>
      </div>

      <div className="card mt-8 p-5">
        <div className="grid gap-3 md:grid-cols-[2fr_1fr_1fr]">
          <label className="relative block">
            <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/40" aria-hidden />
            <span className="sr-only">Search opportunities</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search listings…"
              className="input pl-11"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink/50">Category</span>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="select">
              <option value="">All categories</option>
              {OPPORTUNITY_CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink/50">Level</span>
            <select value={level} onChange={(e) => setLevel(e.target.value)} className="select">
              <option value="">All levels</option>
              <option value="School">School</option>
              <option value="College">College</option>
              <option value="All levels">All levels</option>
            </select>
          </label>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-ink/70">
            <input
              type="checkbox"
              checked={savedOnly}
              onChange={(e) => setSavedOnly(e.target.checked)}
              className="h-4 w-4 accent-[#172C35]"
            />
            Show saved only ({savedOpportunities.length})
          </label>
          {(category || level || query) && (
            <button
              type="button"
              onClick={() => { setQuery(''); setCategory(''); setLevel(''); }}
              className="text-sm font-medium text-sand-dark underline-offset-4 hover:underline"
            >
              Clear all filters
            </button>
          )}
        </div>
      </div>

      <p className="mt-6 text-sm text-ink/60" role="status">
        {results.length} of {opportunities.length} listings
        {!user && ' — log in to keep your saved list alongside your name'}
      </p>

      {results.length === 0 ? (
        <div className="mt-4">
          <EmptyState title="Nothing matches those filters" hint="Broaden your search or clear a filter." />
        </div>
      ) : (
        <div className="mt-4 grid gap-5 md:grid-cols-2">
          {results.map((o) => {
            const saved = savedOpportunities.includes(o.id);
            return (
              <article key={o.id} className="card flex flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
                <div className="flex items-start justify-between gap-3">
                  <Badge tone={CATEGORY_TONES[o.category]}>{o.category}</Badge>
                  <button
                    type="button"
                    onClick={() => toggleSavedOpportunity(o.id)}
                    aria-pressed={saved}
                    aria-label={saved ? 'Remove from saved opportunities' : 'Save opportunity'}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                      saved ? 'border-transparent bg-ink text-cream' : 'border-ink/20 text-ink hover:border-ink/40'
                    }`}
                  >
                    {saved ? <Check size={13} aria-hidden /> : <Bookmark size={13} aria-hidden />}
                    {saved ? 'Saved' : 'Save'}
                  </button>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold leading-snug">{o.title}</h3>
                <p className="mt-1 text-sm font-medium text-sand-dark">{o.organization}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/65">{o.description}</p>
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-ink/55">
                  <span className="inline-flex items-center gap-1.5"><CalendarDays size={13} aria-hidden /> {o.deadline}</span>
                  <span className="inline-flex items-center gap-1.5"><MapPin size={13} aria-hidden /> {o.location}</span>
                  <span>{o.level}</span>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
