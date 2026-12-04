import { useState, type KeyboardEvent, type ReactNode } from 'react';
import { PATTERNS } from '../content';
import { NudgeCard } from '../components/NudgeCard';
import { ZeenaWordmark } from '../components/Logo';
import { ArrowRight, CheckIcon, ClockIcon, CloseIcon, FileIcon, GridIcon, MailIcon, ChatIcon } from '../components/Icons';
import { Wave } from '../components/Wave';

type Stage = 'nudge' | 'do' | 'later' | 'notnow' | 'done';

const WINDOWS = [
  { name: 'Mail', title: 'Inbox', icon: MailIcon },
  { name: 'Docs', title: 'Q4 project update (draft)', icon: FileIcon },
  { name: 'Sheets', title: 'Budget planning', icon: GridIcon },
  { name: 'Chat', title: 'Team chat', icon: ChatIcon },
];
const REVIEW = ['Q4 project update (draft)', 'Budget planning', 'Slides for Monday'];

const DONE_TEXT: Record<string, string> = {
  inbox: 'One email at a time. ZeenA steps back so you can begin.',
  idle: 'A small step is still a step. ZeenA steps back.',
  social: 'Back to the work in front of you. The feed will keep.',
  meeting: 'Your notes from last time are now in front. Nothing new was opened.',
};

/** Scene 4: a simulated nudge. It runs entirely in this page and is not connected to ZeenA. */
export function NudgeDemo() {
  const [active, setActive] = useState(0);
  const [stage, setStage] = useState<Stage>('nudge');
  const [picked, setPicked] = useState<string | null>(null);
  const [marks, setMarks] = useState<Record<string, 'done' | 'tomorrow' | undefined>>({});
  const p = PATTERNS[active];

  const choose = (i: number) => {
    setActive(i);
    reset();
  };
  const reset = () => {
    setStage('nudge');
    setPicked(null);
    setMarks({});
  };
  const doIt = () => {
    if (p.id === 'switching' || p.id === 'eod') setStage('do');
    else setStage('done');
  };
  const onKey = (e: KeyboardEvent) => {
    if (stage !== 'nudge' || e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k === 'd') doIt();
    else if (k === 'l') setStage('later');
    else if (k === 'n' || k === 'escape') setStage('notnow');
    else return;
    e.preventDefault();
  };

  return (
    <section id="nudges" className="relative overflow-hidden py-24 sm:py-32" aria-labelledby="nudges-title">
      <div className="absolute inset-0 -z-10" style={{ background: 'linear-gradient(180deg,#f3eefe 0%,#fbfaff 100%)' }} />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="reveal">
          <p className="kicker">Small nudges, meaningful support</p>
          <h2 id="nudges-title" className="mt-4 text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-z-navy">
            Try a nudge. <span className="text-gradient">You’re always in charge.</span>
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-600">
            Every nudge offers three simple choices. Pick a moment below and see how each response feels.
          </p>
          <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Choose a moment">
            {PATTERNS.map((pt, i) => (
              <button
                key={pt.id}
                type="button"
                role="tab"
                aria-selected={i === active}
                onClick={() => choose(i)}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors ${
                  i === active ? 'border-[#5B2BB8] bg-[#5B2BB8] text-white shadow-[0_8px_20px_-8px_rgba(91,43,184,0.7)]' : 'border-[#e4dcfb] bg-white text-slate-600 hover:border-[#c9b8f7]'
                }`}
              >
                <pt.icon size={16} /> {pt.name}
              </button>
            ))}
          </div>
          <dl className="mt-8 grid gap-3 text-sm text-slate-600 sm:grid-cols-3">
            <div className="card rounded-2xl p-4">
              <dt className="font-semibold text-slate-800">Do it</dt>
              <dd className="mt-1">Take the small step, with help where it makes sense.</dd>
            </div>
            <div className="card rounded-2xl p-4">
              <dt className="font-semibold text-slate-800">Later</dt>
              <dd className="mt-1">ZeenA checks back after a while.</dd>
            </div>
            <div className="card rounded-2xl p-4">
              <dt className="font-semibold text-slate-800">Not now</dt>
              <dd className="mt-1">The nudge rests. No pressure, no streaks.</dd>
            </div>
          </dl>
        </div>

        <div className="reveal relative" onKeyDown={onKey}>
          <div className="relative aspect-[4/3.2] overflow-hidden rounded-[28px] border border-white bg-gradient-to-br from-[#f6f2ff] via-[#efe7ff] to-[#faf7ff] shadow-[0_50px_100px_-50px_rgba(46,16,101,0.55)] sm:aspect-[4/3]">
            <Wave id="demo" className="absolute bottom-0 left-0 h-1/2 w-full opacity-70" />
            {/* Simulated work window in the background */}
            <div className="absolute left-[6%] top-[8%] w-[70%] rounded-2xl bg-white/90 shadow-[0_20px_50px_-25px_rgba(30,30,92,0.4)]">
              <div className="flex items-center gap-1.5 border-b border-slate-100 px-4 py-2.5">
                <span className="dot !h-2.5 !w-2.5" />
                <span className="dot !h-2.5 !w-2.5" />
                <span className="dot !h-2.5 !w-2.5" />
                <span className="ml-2 text-xs text-slate-500">{p.id === 'inbox' ? 'Mail' : p.id === 'social' ? 'Feed' : p.id === 'meeting' ? 'Calendar' : 'Q4 project update'}</span>
              </div>
              <div className="space-y-2.5 p-5">
                {[90, 75, 82, 60, 70].map((w, i) => (
                  <div key={i} className="h-2.5 rounded bg-slate-100" style={{ width: `${w}%` }} />
                ))}
              </div>
            </div>
            <span className="absolute left-4 top-4 z-10 rounded-full bg-white/80 px-3 py-1 text-[11px] font-semibold text-[#5B2BB8] ring-1 ring-[#e4dcfb]">
              Simulation · not connected to ZeenA
            </span>

            <div className="absolute bottom-[6%] right-[4%] w-[min(380px,92%)]" aria-live="polite">
              {stage === 'nudge' && (
                <NudgeCard
                  key={p.id}
                  interactive
                  icon={p.icon}
                  label={p.name}
                  lines={p.nudge}
                  onDo={doIt}
                  onLater={() => setStage('later')}
                  onNotNow={() => setStage('notnow')}
                />
              )}

              {stage === 'do' && p.id === 'switching' && (
                <Panel title="Select window to focus" onClose={() => setStage('notnow')}>
                  <div className="space-y-1.5">
                    {WINDOWS.map((w) => (
                      <button
                        key={w.title}
                        type="button"
                        onClick={() => {
                          setPicked(w.title);
                          setStage('done');
                        }}
                        className="group flex w-full items-center gap-2.5 rounded-xl border border-slate-100 p-2 text-left transition-colors hover:border-purple-200 hover:bg-purple-50"
                      >
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-100 text-[#7C3AED] group-hover:bg-[#7C3AED] group-hover:text-white">
                          <w.icon size={15} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-xs font-medium text-slate-800">{w.name}</span>
                          <span className="block truncate text-[11px] text-slate-500">{w.title}</span>
                        </span>
                        <ArrowRight size={14} className="text-slate-300 group-hover:text-[#7C3AED]" />
                      </button>
                    ))}
                  </div>
                  <p className="mt-2 text-center text-[11px] text-slate-500">ZeenA focuses the window without closing other applications.</p>
                </Panel>
              )}

              {stage === 'do' && p.id === 'eod' && (
                <Panel title="End-of-day review" onClose={() => setStage('notnow')}>
                  <p className="mb-2 text-[12px] text-slate-500">What’s still open? Mark what’s done and what to leave for tomorrow.</p>
                  <div className="space-y-1.5">
                    {REVIEW.map((r) => (
                      <div key={r} className="flex items-center gap-2 rounded-xl border border-slate-100 p-2">
                        <FileIcon size={15} className="shrink-0 text-[#7C3AED]" />
                        <span className="min-w-0 flex-1 truncate text-xs text-slate-700">{r}</span>
                        {(['done', 'tomorrow'] as const).map((k) => (
                          <button
                            key={k}
                            type="button"
                            aria-pressed={marks[r] === k}
                            onClick={() => setMarks((m) => ({ ...m, [r]: m[r] === k ? undefined : k }))}
                            className={`rounded-lg px-2 py-1 text-[11px] font-medium transition-colors ${
                              marks[r] === k ? 'bg-[#7C3AED] text-white' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                            }`}
                          >
                            {k === 'done' ? 'Done' : 'For tomorrow'}
                          </button>
                        ))}
                      </div>
                    ))}
                  </div>
                  <button type="button" onClick={() => setStage('done')} className="mt-3 w-full rounded-xl bg-[#7C3AED] py-2 text-xs font-semibold text-white hover:bg-[#6D28D9]">
                    Save review
                  </button>
                </Panel>
              )}

              {(stage === 'done' || stage === 'later' || stage === 'notnow') && (
                <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-[0_24px_60px_-20px_rgba(46,16,101,0.45)]">
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5F3FF] text-[#7C3AED]">
                      {stage === 'later' ? <ClockIcon size={20} /> : <CheckIcon size={20} />}
                    </span>
                    <div className="text-sm">
                      <p className="font-semibold text-slate-900">
                        {stage === 'later' ? 'Okay, later it is.' : stage === 'notnow' ? 'No problem.' : 'Done.'}
                      </p>
                      <p className="mt-1 text-slate-600">
                        {stage === 'later'
                          ? 'ZeenA will check back after a while.'
                          : stage === 'notnow'
                            ? 'This nudge will rest for a while. Nothing else changes.'
                            : p.id === 'switching'
                              ? `“${picked}” is now in front. Nothing else was closed.`
                              : p.id === 'eod'
                                ? `Review saved${Object.values(marks).some(Boolean) ? '' : ' (nothing marked)'}. In ZeenA it stays on your computer. See you tomorrow.`
                                : DONE_TEXT[p.id]}
                      </p>
                    </div>
                  </div>
                  <button type="button" onClick={reset} className="mt-4 text-xs font-semibold text-[#5B2BB8] hover:underline">
                    Show the nudge again
                  </button>
                </div>
              )}
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-slate-500">
            Keyboard: <kbd className="rounded bg-white px-1.5 py-0.5 ring-1 ring-slate-200">D</kbd> Do it ·{' '}
            <kbd className="rounded bg-white px-1.5 py-0.5 ring-1 ring-slate-200">L</kbd> Later ·{' '}
            <kbd className="rounded bg-white px-1.5 py-0.5 ring-1 ring-slate-200">N</kbd> Not now. Example wording; final nudge wording is under clinical review.
          </p>
        </div>
      </div>
    </section>
  );
}

function Panel({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-purple-100 bg-white p-3.5 shadow-[0_24px_60px_-20px_rgba(46,16,101,0.45)]" role="dialog" aria-label={title}>
      <div className="mb-2 flex items-center justify-between border-b border-slate-100 pb-2">
        <ZeenaWordmark className="h-4 w-auto" />
        <span className="text-xs font-semibold text-slate-800">{title}</span>
        <button type="button" onClick={onClose} aria-label="Not now" className="rounded-full p-1 text-slate-400 hover:bg-slate-100">
          <CloseIcon size={13} />
        </button>
      </div>
      {children}
    </div>
  );
}
