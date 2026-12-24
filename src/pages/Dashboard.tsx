import { useState } from 'react';
import { ArrowRight, BookMarked, CheckCircle2, Clock, Flame, GraduationCap, Plus, Target, Trash2, TrendingUp } from 'lucide-react';
import { useStore } from '@/data/store';
import { DemoNotice, EmptyState } from '@/components/ui';
import { BookmarkButton } from '@/components/common';

export default function Dashboard() {
  const {
    user, resources, opportunities, skillPaths, bookmarks, savedOpportunities,
    completedTopics, completedResources, goals, toggleGoal, addGoal, removeGoal, recentlyAccessed, toggleTopic,
  } = useStore();
  const [newGoal, setNewGoal] = useState('');

  if (!user) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-20 lg:px-8">
        <div className="card flex flex-col items-center gap-5 p-12 text-center">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-sage-light">
            <GraduationCap size={28} aria-hidden />
          </span>
          <h1 className="font-display text-3xl font-semibold">Your dashboard is waiting</h1>
          <p className="max-w-md text-sm leading-relaxed text-ink/65">
            Sign in with the demonstration account to see saved resources, learning progress,
            completed topics and personal goals in one place.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="/#/login" className="btn-primary">Log in</a>
            <a href="/#/register" className="btn-secondary">Create account</a>
          </div>
          <DemoNotice>Demo authentication — no real account or server is involved.</DemoNotice>
        </div>
      </section>
    );
  }

  const allTopics = skillPaths.flatMap((p) => p.stages.flatMap((s) => s.topics));
  const totalTopics = allTopics.length;
  const pct = Math.round((completedTopics.length / totalTopics) * 100);
  const savedResources = resources.filter((r) => bookmarks.includes(r.id));
  const completedRes = resources.filter((r) => completedResources.includes(r.id));
  const savedOpps = opportunities.filter((o) => savedOpportunities.includes(o.id));
  const recent = recentlyAccessed
    .map((id) => resources.find((r) => r.id === id))
    .filter((r): r is NonNullable<typeof r> => Boolean(r))
    .slice(0, 4);
  const inProgressTopics = allTopics.filter((t) => !completedTopics.includes(t)).slice(0, 4);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  const submitGoal = () => {
    const t = newGoal.trim();
    if (!t) return;
    addGoal(t);
    setNewGoal('');
  };

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      {/* Welcome */}
      <div className="rounded-3xl bg-ink px-8 py-10 text-cream md:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/55">{greeting}</p>
            <h1 className="mt-2 font-display text-4xl font-semibold">{user.name}</h1>
            <p className="mt-2 text-sm text-cream/70">
              You've completed {completedTopics.length} of {totalTopics} topics across all skill paths — keep going.
            </p>
          </div>
          <div className="flex gap-6">
            <div className="text-center">
              <span className="block font-display text-3xl font-semibold text-sage">{bookmarks.length}</span>
              <span className="text-xs text-cream/60">Bookmarks</span>
            </div>
            <div className="text-center">
              <span className="block font-display text-3xl font-semibold text-sand">{completedTopics.length}</span>
              <span className="text-xs text-cream/60">Topics done</span>
            </div>
            <div className="text-center">
              <span className="block font-display text-3xl font-semibold text-sand">{completedResources.length}</span>
              <span className="text-xs text-cream/60">Resources done</span>
            </div>
            <div className="text-center">
              <span className="block font-display text-3xl font-semibold text-sage">{pct}%</span>
              <span className="text-xs text-cream/60">Overall</span>
            </div>
          </div>
        </div>
        <div className="mt-8 h-2 overflow-hidden rounded-full bg-cream/15">
          <div className="h-full rounded-full bg-sage transition-all duration-700" style={{ width: `${pct}%` }} />
        </div>
      </div>
      <div className="mt-4"><DemoNotice>Demonstration dashboard — data is stored in this browser only.</DemoNotice></div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {/* Saved resources */}
        <div className="card p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="inline-flex items-center gap-2 font-display text-2xl font-semibold">
              <BookMarked size={20} aria-hidden /> Saved resources
            </h2>
            <a href="/#/explore" className="inline-flex items-center gap-1 text-sm font-medium text-sand-dark hover:underline">
              Browse more <ArrowRight size={14} aria-hidden />
            </a>
          </div>
          {savedResources.length === 0 ? (
            <div className="mt-4">
              <EmptyState title="No bookmarks yet" hint="Tap the bookmark icon on any resource in Explore and it will appear here." />
            </div>
          ) : (
            <ul className="mt-5 space-y-3">
              {savedResources.map((r) => (
                <li key={r.id} className="flex items-center gap-4 rounded-2xl bg-cream px-5 py-4">
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-base font-semibold">{r.title}</p>
                    <p className="mt-0.5 text-xs text-ink/55">{r.subject} · {r.type} · {r.readMinutes} min</p>
                  </div>
                  <BookmarkButton id={r.id} label={false} />
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Goals */}
        <div className="card p-6">
          <h2 className="inline-flex items-center gap-2 font-display text-2xl font-semibold">
            <Target size={20} aria-hidden /> Personal goals
          </h2>
          <ul className="mt-5 space-y-2">
            {goals.map((g) => (
              <li key={g.id} className="group flex items-center gap-3 rounded-xl bg-cream px-4 py-3">
                <button
                  type="button"
                  onClick={() => toggleGoal(g.id)}
                  aria-pressed={g.done}
                  aria-label={g.done ? 'Mark goal incomplete' : 'Mark goal complete'}
                >
                  <CheckCircle2 size={18} className={g.done ? 'text-sage-dark' : 'text-ink/25'} aria-hidden />
                </button>
                <span className={`flex-1 text-sm ${g.done ? 'text-ink/40 line-through' : ''}`}>{g.text}</span>
                <button
                  type="button"
                  onClick={() => removeGoal(g.id)}
                  aria-label={`Delete goal: ${g.text}`}
                  className="text-ink/25 opacity-0 transition group-hover:opacity-100 hover:text-red-700 focus:opacity-100"
                >
                  <Trash2 size={15} aria-hidden />
                </button>
              </li>
            ))}
          </ul>
          <form
            className="mt-4 flex gap-2"
            onSubmit={(e) => { e.preventDefault(); submitGoal(); }}
          >
            <input
              value={newGoal}
              onChange={(e) => setNewGoal(e.target.value)}
              placeholder="Add a goal…"
              className="input py-2.5 text-sm"
              aria-label="New goal"
            />
            <button type="submit" className="btn-primary shrink-0 px-3.5 py-2.5" aria-label="Add goal">
              <Plus size={16} aria-hidden />
            </button>
          </form>
        </div>

        {/* Learning progress */}
        <div className="card p-6">
          <h2 className="inline-flex items-center gap-2 font-display text-2xl font-semibold">
            <TrendingUp size={20} aria-hidden /> Learning progress
          </h2>
          <div className="mt-5 space-y-4">
            {skillPaths.map((p) => {
              const topics = p.stages.flatMap((s) => s.topics);
              const done = topics.filter((t) => completedTopics.includes(t)).length;
              const pctPath = Math.round((done / topics.length) * 100);
              return (
                <div key={p.id}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{p.title}</span>
                    <span className="tabular-nums text-ink/55">{pctPath}%</span>
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-ink/10">
                    <div className="h-full rounded-full bg-sand transition-all duration-700" style={{ width: `${pctPath}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
          <a href="/#/skill-paths" className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-sand-dark hover:underline">
            Continue a path <ArrowRight size={14} aria-hidden />
          </a>
        </div>

        {/* Completed topics */}
        <div className="card p-6">
          <h2 className="inline-flex items-center gap-2 font-display text-2xl font-semibold">
            <CheckCircle2 size={20} aria-hidden /> Completed resources
          </h2>
          {completedRes.length === 0 ? (
            <p className="mt-4 text-sm text-ink/60">
              No resources marked complete yet — finish one and tap "Mark as completed" on its page.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {completedRes.map((r) => (
                <li key={r.id} className="flex items-start gap-2.5 rounded-xl bg-sage-light px-4 py-3">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-sage-dark" aria-hidden />
                  <span>
                    <span className="block text-sm font-medium">{r.title}</span>
                    <span className="text-xs text-ink/55">{r.subject} · {r.type}</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-4 text-xs text-ink/50">Marked via the button on each resource's page.</p>
        </div>

        {/* Completed topics */}
        <div className="card p-6">
          <h2 className="inline-flex items-center gap-2 font-display text-2xl font-semibold">
            <CheckCircle2 size={20} aria-hidden /> Completed topics
          </h2>
          {completedTopics.length === 0 ? (
            <p className="mt-4 text-sm text-ink/60">Nothing ticked off yet — visit a skill path to complete your first topic.</p>
          ) : (
            <div className="mt-4 flex flex-wrap gap-2">
              {completedTopics.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => toggleTopic(t)}
                  className="chip bg-sage-light hover:bg-sand-light"
                  title="Click to mark incomplete"
                >
                  {t}
                </button>
              ))}
            </div>
          )}
          <p className="mt-4 text-xs text-ink/50">Tap a topic to un-complete it.</p>
          {inProgressTopics.length > 0 && (
            <div className="mt-5 rounded-2xl bg-cream p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink/50">Up next</p>
              <ul className="mt-2 space-y-1.5">
                {inProgressTopics.map((t) => (
                  <li key={t} className="flex items-center gap-2 text-sm text-ink/70">
                    <Clock size={13} className="text-sand-dark" aria-hidden /> {t}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Saved opportunities + recent */}
        <div className="card p-6">
          <h2 className="inline-flex items-center gap-2 font-display text-2xl font-semibold">
            <Flame size={20} aria-hidden /> Recently accessed
          </h2>
          {recent.length === 0 ? (
            <p className="mt-4 text-sm text-ink/60">Open a resource in Explore and it will show up here.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {recent.map((r) => (
                <li key={r.id} className="rounded-xl bg-cream px-4 py-3">
                  <p className="truncate text-sm font-semibold">{r.title}</p>
                  <p className="text-xs text-ink/55">{r.subject}</p>
                </li>
              ))}
            </ul>
          )}
          {savedOpps.length > 0 && (
            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink/50">Saved opportunities</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {savedOpps.map((o) => (
                  <a key={o.id} href="/#/opportunities" className="chip bg-sand-light hover:bg-sand/50">
                    {o.title}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
