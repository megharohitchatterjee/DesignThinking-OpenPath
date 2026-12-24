import { useMemo, useState } from 'react';
import { CheckCircle2, ChevronDown, Circle, Code, FlaskConical, MessageSquare, Palette, Sigma } from 'lucide-react';
import { useStore } from '@/data/store';
import { DemoNotice, SectionHeading } from '@/components/ui';

const ICONS = {
  code: Code,
  sigma: Sigma,
  message: MessageSquare,
  palette: Palette,
  flask: FlaskConical,
} as const;

const STAGE_NOTES = ['Stage 1 · Foundations', 'Stage 2 · Core skills', 'Stage 3 · Advanced'];

export default function SkillPaths() {
  const { skillPaths, completedTopics, toggleTopic } = useStore();
  const [openPath, setOpenPath] = useState(skillPaths[0]?.id ?? '');

  const pathProgress = useMemo(() => {
    const map: Record<string, { done: number; total: number }> = {};
    for (const p of skillPaths) {
      const all = p.stages.flatMap((s) => s.topics);
      map[p.id] = { done: all.filter((t) => completedTopics.includes(t)).length, total: all.length };
    }
    return map;
  }, [skillPaths, completedTopics]);

  const active = skillPaths.find((p) => p.id === openPath) ?? skillPaths[0];
  const activeProgress = pathProgress[active.id];

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <SectionHeading
        eyebrow="Skill Paths"
        title="Structured routes, one topic at a time"
        intro="Each path moves from foundations to advanced work. Tick topics off as you master them — your progress is saved in this browser."
      />
      <div className="mt-4"><DemoNotice>Topic completion is a demonstration interaction.</DemoNotice></div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[320px_1fr]">
        {/* Path list */}
        <nav aria-label="Skill paths" className="flex flex-col gap-3">
          {skillPaths.map((p) => {
            const Icon = ICONS[p.icon];
            const prog = pathProgress[p.id];
            const pct = Math.round((prog.done / prog.total) * 100);
            const selected = p.id === active.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setOpenPath(p.id)}
                aria-current={selected ? 'true' : undefined}
                className={`card flex items-center gap-4 p-4 text-left transition-all duration-200 ${
                  selected ? 'ring-2 ring-sage-dark' : 'hover:-translate-y-0.5 hover:shadow-card-hover'
                }`}
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-sage-light text-ink">
                  <Icon size={20} aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-lg font-semibold">{p.title}</span>
                  <span className="mt-1.5 flex items-center gap-2">
                    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/10">
                      <span className="block h-full rounded-full bg-sage-dark transition-all duration-500" style={{ width: `${pct}%` }} />
                    </span>
                    <span className="text-xs tabular-nums text-ink/55">{pct}%</span>
                  </span>
                </span>
              </button>
            );
          })}
        </nav>

        {/* Active path detail */}
        <div className="card p-7 md:p-9">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-3xl font-semibold">{active.title}</h3>
              <p className="mt-2 text-sm text-ink/65">{active.blurb}</p>
            </div>
            <span className="chip bg-sage-light">
              {activeProgress.done} of {activeProgress.total} topics completed
            </span>
          </div>

          <div className="mt-8 space-y-4">
            {active.stages.map((stage, i) => {
              const stageDone = stage.topics.filter((t) => completedTopics.includes(t)).length;
              return (
                <details key={stage.name} open={i === 0} className="group rounded-2xl border border-ink/10 bg-cream/60 open:bg-white">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 [&::-webkit-details-marker]:hidden">
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-ink/45">{STAGE_NOTES[i]}</span>
                      <span className="mt-0.5 block font-display text-xl font-semibold">{stage.name}</span>
                    </span>
                    <span className="flex items-center gap-3">
                      <span className="text-xs tabular-nums text-ink/55">{stageDone}/{stage.topics.length}</span>
                      <ChevronDown size={17} className="text-ink/50 transition-transform duration-200 group-open:rotate-180" aria-hidden />
                    </span>
                  </summary>
                  <ul className="grid gap-2 px-5 pb-5 sm:grid-cols-2">
                    {stage.topics.map((topic) => {
                      const done = completedTopics.includes(topic);
                      return (
                        <li key={topic}>
                          <button
                            type="button"
                            onClick={() => toggleTopic(topic)}
                            aria-pressed={done}
                            className={`flex w-full items-center gap-2.5 rounded-xl border px-4 py-3 text-left text-sm transition-all duration-150 ${
                              done
                                ? 'border-transparent bg-sage-light font-medium text-ink'
                                : 'border-ink/10 bg-white hover:border-sage-dark'
                            }`}
                          >
                            {done ? (
                              <CheckCircle2 size={17} className="shrink-0 text-sage-dark" aria-hidden />
                            ) : (
                              <Circle size={17} className="shrink-0 text-ink/30" aria-hidden />
                            )}
                            {topic}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </details>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
