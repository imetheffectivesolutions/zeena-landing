import { useEffect, useRef } from 'react';
import { gsap } from '../gsap';
import { ChipIcon, CloudOffIcon, EyeIcon, LockIcon, PauseIcon, SlidersIcon, SparkIcon, ClockIcon, FileIcon, ShieldIcon } from '../components/Icons';

const NODES = [
  { icon: EyeIcon, title: 'Observe', text: 'Which app is in front, for how long, and idle time.' },
  { icon: ShieldIcon, title: 'Recognise', text: 'Six work patterns, checked on this computer.' },
  { icon: ChipIcon, title: 'Local AI', text: 'Optional. Fills small details in approved wording.', optional: true },
  { icon: SparkIcon, title: 'Nudge', text: 'One gentle message. You choose what happens next.' },
];

const CONTROLS = [
  { icon: PauseIcon, text: 'Pause observing at any time' },
  { icon: SlidersIcon, text: 'Choose which patterns are on' },
  { icon: SparkIcon, text: 'Pick a tone: Gentle, Direct or Playful' },
  { icon: ClockIcon, text: 'Set your working hours' },
  { icon: FileIcon, text: 'Reports only when you ask for one' },
];

/** Scene 5: everything happens inside the laptop. Nothing crosses to the cloud. */
export function PrivacyStory() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const st = stage.current!;
    const mm = gsap.matchMedia();
    mm.add({ any: '(min-width: 0px)', reduce: '(prefers-reduced-motion: reduce)', roomy: '(min-width: 1024px) and (min-height: 680px)' }, (ctx) => {
      const reduce = Boolean(ctx.conditions?.reduce);
      // Pinned on roomy screens; on phones and tablets the scene plays as it scrolls through instead
      const roomy = Boolean(ctx.conditions?.roomy);
      const q = gsap.utils.selector(st);
      const m = <T extends gsap.TweenVars>(v: T): T => (reduce ? { ...v, ease: 'steps(1)' } : v);
      const tl = gsap.timeline({
        defaults: { duration: 0.3, ease: 'power2.out' },
        scrollTrigger: roomy
          ? { trigger: st, start: 'top top', end: '+=280%', pin: true, scrub: reduce ? true : 0.8, anticipatePin: 1, invalidateOnRefresh: true }
          : { trigger: st, start: 'top 85%', end: 'center 55%', scrub: reduce ? true : 0.8 },
      });
      tl.fromTo(q('.pv-shell'), { scale: 0.97 }, m({ scale: 1, duration: 0.4 }), 0);
      q('.pv-node').forEach((el, i) => {
        tl.fromTo(el, { autoAlpha: 0.3, y: 14 }, m({ autoAlpha: 1, y: 0 }), i * 0.45);
        if (i > 0) tl.fromTo(q(`.pv-link[data-i="${i}"]`), { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: 'none' }, 0.15 + i * 0.45);
      });
      tl.fromTo(q('.pv-packet'), { left: '0%', autoAlpha: 0 }, { left: '100%', autoAlpha: 1, duration: 1.6, ease: 'none' }, 0.4);
      tl.to(q('.pv-packet'), { autoAlpha: 0, duration: 0.1 }, 2.0);
      tl.fromTo(q('.pv-ring'), { strokeDashoffset: 0 }, { strokeDashoffset: 176, duration: 1.4, ease: 'none' }, 1.0);
      tl.fromTo(q('.pv-side'), { autoAlpha: 0.3, x: 12 }, m({ autoAlpha: 1, x: 0, stagger: 0.25 }), 1.0);
      tl.fromTo(q('.pv-cloud'), { autoAlpha: 0.3, y: -6 }, m({ autoAlpha: 1, y: 0 }), 2.0);
      tl.fromTo(q('.pv-block'), { scale: 0 }, m({ scale: 1, ease: 'back.out(2)' }), 2.3);
      tl.fromTo(q('.pv-ctrl'), { autoAlpha: 0.3, y: 10 }, m({ autoAlpha: 1, y: 0, stagger: 0.1 }), 2.5);
      tl.to({}, { duration: 0.25 }, 3.2);
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="privacy-story" aria-labelledby="pv-title">
      <div className="h-28 bg-gradient-to-b from-[#fbfaff] to-[#13123f] sm:h-40" aria-hidden="true" />
      <div ref={stage} className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[#13123f] py-10 text-white">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(900px 500px at 80% 0%, rgba(124,58,237,0.45), transparent 60%), radial-gradient(700px 500px at 0% 100%, rgba(91,43,184,0.5), transparent 60%)' }} />
        <div className="relative mx-auto w-full max-w-7xl px-6">
          <div className="max-w-3xl">
            <p className="kicker !text-[#c4b5fd]">Your work stays yours</p>
            <h2 id="pv-title" className="mt-3 text-[clamp(1.7rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em]">
              Observation, understanding and nudges, all inside your laptop.
            </h2>
          </div>

          <div className="mt-7 grid gap-5 lg:mt-10 lg:grid-cols-[1fr_280px]">
            {/* The laptop boundary */}
            <div className="pv-shell relative rounded-[26px] border border-white/15 bg-white/[0.04] p-4 sm:p-6">
              <span className="absolute -top-3 left-6 inline-flex items-center gap-1.5 rounded-full bg-[#7C3AED] px-3 py-1 text-[11px] font-semibold">
                <LockIcon size={13} /> Your computer
              </span>
              <div className="relative grid grid-cols-2 gap-3 pt-2 md:grid-cols-4 md:gap-5">
                <div className="pointer-events-none absolute left-[12%] right-[12%] top-[46px] hidden h-[2px] md:block">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="pv-link absolute h-full origin-left bg-gradient-to-r from-[#a78bfa] to-[#7C3AED]" data-i={i} style={{ left: `${(i - 1) * 33.33}%`, width: '33.33%' }} />
                  ))}
                  <div className="pv-packet absolute -top-[5px] h-3 w-3 -translate-x-1/2 rounded-full bg-white shadow-[0_0_16px_4px_rgba(196,181,253,0.8)]" />
                </div>
                {NODES.map((n) => (
                  <div key={n.title} className="pv-node relative rounded-2xl border border-white/10 bg-[#1d1b55] p-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#5B2BB8] shadow-[0_10px_30px_-10px_rgba(124,58,237,0.9)]">
                      <n.icon size={22} />
                    </span>
                    <p className="mt-3 flex items-center gap-2 font-semibold">
                      {n.title}
                      {n.optional && <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium text-[#c4b5fd]">optional</span>}
                    </p>
                    <p className="mt-1 text-[13px] leading-snug text-white/65">{n.text}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="pv-side flex items-center gap-3 rounded-2xl bg-white/[0.06] p-3">
                  <svg width="56" height="56" viewBox="0 0 64 64" className="shrink-0 -rotate-90" aria-hidden="true">
                    <circle cx="32" cy="32" r="28" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="6" />
                    <circle className="pv-ring" cx="32" cy="32" r="28" fill="none" stroke="#a78bfa" strokeWidth="6" strokeLinecap="round" strokeDasharray="176" />
                  </svg>
                  <div>
                    <p className="text-sm font-semibold">About a minute in memory</p>
                    <p className="text-[13px] text-white/65">Moment-to-moment observations fade, then they are gone.</p>
                  </div>
                </div>
                <div className="pv-side flex items-center gap-3 rounded-2xl bg-white/[0.06] p-3">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 font-mono text-[11px] text-[#c4b5fd]">a9f3…</span>
                  <div>
                    <p className="text-sm font-semibold">Scrambled, not readable</p>
                    <p className="text-[13px] text-white/65">What is kept is stored as one-way scrambled identifiers, not titles or names.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Outside the laptop */}
            <div className="flex flex-col gap-3">
              <div className="pv-cloud relative flex items-center gap-3 rounded-2xl border border-dashed border-white/25 p-4 lg:flex-col lg:items-start">
                <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-white/50">
                  <CloudOffIcon size={26} />
                  <span className="pv-block absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#f43f5e] text-[11px] font-bold">✕</span>
                </span>
                <div>
                  <p className="font-semibold">No cloud. No telemetry.</p>
                  <p className="text-[13px] text-white/65">ZeenA makes no network calls while it runs. Nothing is uploaded.</p>
                </div>
              </div>
              <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
                {CONTROLS.map((c) => (
                  <li key={c.text} className="pv-ctrl flex items-center gap-2.5 rounded-xl bg-white/[0.06] px-3 py-2 text-[13px] text-white/85">
                    <c.icon size={16} className="shrink-0 text-[#c4b5fd]" /> {c.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="h-28 bg-gradient-to-b from-[#13123f] to-[#fbfaff] sm:h-40" aria-hidden="true" />
    </section>
  );
}
