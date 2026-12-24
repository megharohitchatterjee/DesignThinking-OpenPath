import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, BookOpen, CheckCircle2, ChevronDown, Clock, Lightbulb, ListChecks, Search } from 'lucide-react';
import { LEVELS, LESSONS, RESOURCE_TYPES, SUBJECTS } from '@/data/demoData';
import { useStore } from '@/data/store';import { Badge, DemoNotice, EmptyState, SectionHeading } from '@/components/ui';
import { BookmarkButton } from '@/components/common';

function Filters({
  values,
  onChange,
  options,
}: {
  values: { subject: string; level: string; type: string };
  onChange: (v: { subject: string; level: string; type: string }) => void;
  options: { subjects: string[]; levels: string[]; types: string[] };
}) {
  const set = (key: keyof typeof values) => (e: React.ChangeEvent<HTMLSelectElement>) =>
    onChange({ ...values, [key]: e.target.value });

  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {(
        [
          { key: 'subject', label: 'Subject', opts: options.subjects },
          { key: 'level', label: 'Education level', opts: options.levels },
          { key: 'type', label: 'Resource type', opts: options.types },
        ] as const
      ).map((f) => (
        <label key={f.key} className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink/50">
            {f.label}
          </span>
          <span className="relative block">
            <select value={values[f.key]} onChange={set(f.key)} className="select">
              <option value="">All {f.label.toLowerCase()}s</option>
              {f.opts.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
            <ChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink/40" aria-hidden />
          </span>
        </label>
      ))}
    </div>
  );
}

export function ResourceDetail({ id, onBack }: { id: string; onBack: () => void }) {
  const { resources, markAccessed, completedResources, toggleResourceCompleted } = useStore();
  const resource = resources.find((r) => r.id === id);
  const lesson = LESSONS[id];
  const completed = completedResources.includes(id);

  useEffect(() => {
    if (resource) markAccessed(resource.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (!resource) return <EmptyState title="Resource not found" hint="It may have been removed from the demo library." />;

  return (
    <article className="mx-auto max-w-3xl px-5 py-12 lg:px-8">
      <button type="button" onClick={onBack} className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-ink/60 transition hover:text-ink">
        <ArrowLeft size={16} aria-hidden />
        Back to all resources
      </button>
      <div className="card p-8 md:p-12">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>{resource.subject}</Badge>
          <Badge tone="sand">{resource.level}</Badge>
          <Badge tone="ink">{resource.type}</Badge>
        </div>
        <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.15]">{resource.title}</h1>
        <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-ink/55">
          <Clock size={14} aria-hidden /> About {resource.readMinutes} minutes · demonstration content
        </p>
        <p className="mt-6 text-base leading-relaxed text-ink/75">{lesson?.intro ?? resource.description}</p>

        {lesson && (
          <>
            <h2 className="mt-12 font-display text-2xl font-semibold">The lesson</h2>
            <div className="mt-6 space-y-10">
              {lesson.sections.map((section) => (
                <section key={section.heading}>
                  <h3 className="font-display text-xl font-semibold leading-snug">{section.heading}</h3>
                  <div className="mt-3 space-y-4">
                    {section.paragraphs.map((p, i) => (
                      <p key={i} className="text-[0.95rem] leading-[1.7] text-ink/75">{p}</p>
                    ))}
                  </div>
                  {section.example && (
                    <div className="mt-4 rounded-2xl bg-cream p-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-sand-dark">{section.example.label}</p>
                      <p className="mt-2 whitespace-pre-line text-sm leading-[1.7] text-ink/80">{section.example.text}</p>
                    </div>
                  )}
                  {section.list && (
                    <ul className="mt-4 space-y-2">
                      {section.list.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/75">
                          <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-sage-dark" aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            <div className="mt-12 rounded-2xl bg-sage-light p-6 md:p-8">
              <h2 className="flex items-center gap-2.5 font-display text-2xl font-semibold">
                <Lightbulb size={22} className="text-sand-dark" aria-hidden />
                Key takeaways
              </h2>
              <ul className="mt-4 space-y-3">
                {lesson.takeaways.map((t) => (
                  <li key={t} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/80">
                    <ListChecks size={16} className="mt-0.5 shrink-0 text-sage-dark" aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}

        {!lesson && (
          <>
            <h2 className="mt-10 font-display text-2xl font-semibold">What you'll cover</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {resource.topics.map((t) => (
                <li key={t} className="flex items-center gap-3 rounded-xl bg-cream px-4 py-3 text-sm">
                  <BookOpen size={15} className="shrink-0 text-sand-dark" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </>
        )}

        <div className="mt-12 flex flex-col gap-4 rounded-2xl bg-ink p-6 text-cream sm:flex-row sm:items-center">
          <div className="flex-1">
            <p className="font-display text-lg font-semibold">
              {completed ? 'Completed — nicely done' : 'Finished this resource?'}
            </p>
            <p className="mt-1 text-sm text-cream/70">
              {completed
                ? 'It shows under completed topics on your dashboard.'
                : 'Marking it done updates your progress on the dashboard.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => toggleResourceCompleted(resource.id)}
            aria-pressed={completed}
            className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-200 active:scale-[0.98] ${
              completed
                ? 'bg-sage text-ink'
                : 'bg-cream text-ink hover:bg-white'
            }`}
          >
            <CheckCircle2 size={17} aria-hidden />
            {completed ? 'Completed' : 'Mark as completed'}
          </button>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <button type="button" onClick={onBack} className="inline-flex items-center gap-2 text-sm font-medium text-ink/60 transition hover:text-ink">
            <ArrowLeft size={16} aria-hidden />
            Back to all resources
          </button>
          <BookmarkButton id={resource.id} />
        </div>
      </div>
    </article>
  );
}

export default function Explore() {
  const { resources, bookmarks } = useStore();
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState({ subject: '', level: '', type: '' });
  const [openId, setOpenId] = useState<string | null>(null);
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return resources.filter((r) => {
      if (onlyBookmarked && !bookmarks.includes(r.id)) return false;
      if (filters.subject && r.subject !== filters.subject) return false;
      if (filters.level && r.level !== filters.level) return false;
      if (filters.type && r.type !== filters.type) return false;
      if (q) {
        const haystack = `${r.title} ${r.description} ${r.subject} ${r.topics.join(' ')}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [resources, query, filters, onlyBookmarked, bookmarks]);

  if (openId) return <ResourceDetail id={openId} onBack={() => setOpenId(null)} />;

  const activeFilterCount = Object.values(filters).filter(Boolean).length + (onlyBookmarked ? 1 : 0);

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <SectionHeading
        eyebrow="Explore Resources"
        title="The demo study library"
        intro="Search, filter, and open any resource. Bookmarks persist in this browser."
      />
      <div className="mt-4"><DemoNotice>All resources are sample content for demonstration.</DemoNotice></div>

      <div className="card mt-8 p-5">
        <label className="relative block">
          <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/40" aria-hidden />
          <span className="sr-only">Search resources</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, topic or subject…"
            className="input pl-11"
          />
        </label>
        <div className="mt-4">
          <Filters
            values={filters}
            onChange={setFilters}
            options={{ subjects: SUBJECTS, levels: LEVELS, types: RESOURCE_TYPES }}
          />
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-ink/70">
            <input
              type="checkbox"
              checked={onlyBookmarked}
              onChange={(e) => setOnlyBookmarked(e.target.checked)}
              className="h-4 w-4 accent-[#172C35]"
            />
            Show bookmarked only ({bookmarks.length})
          </label>
          {(activeFilterCount > 0 || query) && (
            <button
              type="button"
              onClick={() => { setFilters({ subject: '', level: '', type: '' }); setQuery(''); setOnlyBookmarked(false); }}
              className="text-sm font-medium text-sand-dark underline-offset-4 hover:underline"
            >
              Clear all filters
            </button>
          )}
        </div>
      </div>

      <p className="mt-6 text-sm text-ink/60" role="status">
        {results.length} of {resources.length} resources
      </p>

      {results.length === 0 ? (
        <div className="mt-4">
          <EmptyState title="No resources match" hint="Try a different search term, or clear a filter or two." />
        </div>
      ) : (
        <div className="mt-4 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {results.map((r) => (
            <div
              key={r.id}
              role="button"
              tabIndex={0}
              onClick={() => setOpenId(r.id)}
              onKeyDown={(e) => e.key === 'Enter' && setOpenId(r.id)}
              className="card group flex cursor-pointer flex-col p-6 hover:-translate-y-1 hover:shadow-card-hover"
            >
              <div className="flex items-start justify-between gap-3">
                <Badge tone={r.level === 'College' ? 'sand' : 'sage'}>{r.subject}</Badge>
                <BookmarkButton id={r.id} label={false} />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold leading-snug">{r.title}</h3>
              <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-ink/65">{r.description}</p>
              <div className="mt-5 flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-wider text-ink/45">
                  {r.type} · {r.level}
                </span>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-ink transition group-hover:gap-2">
                  Open <ChevronDown size={14} className="-rotate-90" aria-hidden />
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

