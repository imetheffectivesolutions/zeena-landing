import { useEffect, useRef } from 'react';
import { gsap } from '../gsap';
import { Laptop } from '../components/Laptop';
import { NudgeCard } from '../components/NudgeCard';
import { ZeenaWordmark } from '../components/Logo';
import { Wave } from '../components/Wave';
import { PATTERNS } from '../content';
import { CheckIcon, FileIcon, GridIcon, MailIcon, MoonIcon } from '../components/Icons';

const eod = PATTERNS.find((p) => p.id === 'eod')!;
const ITEMS = [
  { icon: FileIcon, name: 'Q4 project update (draft)', mark: 'For tomorrow' },
  { icon: MailIcon, name: 'Reply to Priya', mark: 'Done' },
  { icon: GridIcon, name: 'Budget planning', mark: 'Done' },
  { icon: FileIcon, name: 'Slides for Monday', mark: 'For tomorrow' },
];

function EveningScreen() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'linear-gradient(165deg,#efe6ff 0%,#dccbff 50%,#f3ecff 100%)' }} />
      <div className="ev-dusk absolute inset-0 opacity-0" style={{ background: 'linear-gradient(170deg,#2a1d6e 0%,#4c2a9e 55%,#7a4fd6 100%)' }} />
      <Wave id="eve" className="absolute bottom-0 left-0 h-[360px] w-full opacity-80" />
      <div className="absolute left-0 right-0 top-0 z-[60] flex h-8 items-center justify-between bg-white/50 px-5 text-[13px] font-medium text-slate-700">
        <span>● File Edit View</span>
        <span>5:00 PM</span>
      </div>

      {/* The day's windows */}
      <div className="ev-win win" style={{ left: 120, top: 70, width: 760, height: 520 }}>
        <div className="win-bar"><span className="dot" /><span className="dot" /><span className="dot" /><span className="ml-3">Q4 project update (draft)</span></div>
        <div className="space-y-3 p-8">{[92, 80, 86, 60, 75, 68].map((w, i) => <div key={i} className="h-3 rounded bg-slate-100" style={{ width: `${w}%` }} />)}</div>
      </div>
      <div className="ev-win win" style={{ left: 420, top: 140, width: 720, height: 500 }}>
        <div className="win-bar"><span className="dot" /><span className="dot" /><span className="dot" /><span className="ml-3">Budget planning</span></div>
        <div className="grid grid-cols-5">{Array.from({ length: 40 }, (_, i) => <div key={i} className="h-10 border-b border-r border-slate-100" />)}</div>
      </div>
      <div className="ev-win win" style={{ left: 260, top: 210, width: 640, height: 470 }}>
        <div className="win-bar"><span className="dot" /><span className="dot" /><span className="dot" /><span className="ml-3">Mail</span></div>
        <div className="space-y-0">{Array.from({ length: 8 }, (_, i) => <div key={i} className="flex h-12 items-center gap-4 border-b border-slate-100 px-5"><div className="h-2.5 w-28 rounded bg-slate-200" /><div className="h-2.5 flex-1 rounded bg-slate-100" /></div>)}</div>
      </div>

      {/* Review list (what "Do it" opens) */}
      <div className="ev-review absolute left-[360px] top-[92px] z-[50] w-[560px] rounded-3xl border border-purple-100 bg-white p-7 opacity-0 shadow-[0_40px_80px_-30px_rgba(30,30,92,0.5)]">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <ZeenaWordmark className="h-6 w-auto" />
          <span className="text-[16px] font-semibold text-slate-800">End-of-day review</span>
        </div>
        <div className="mt-4 space-y-3">
          {ITEMS.map((it, i) => (
            <div key={it.name} className="flex items-center gap-3 rounded-2xl border border-slate-100 p-3.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5F3FF] text-[#7C3AED]"><it.icon size={20} /></span>
              <span className="flex-1 text-[16px] text-slate-700">{it.name}</span>
              <span className={`ev-mark ev-mark-${i} inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[14px] font-semibold opacity-0 ${it.mark === 'Done' ? 'bg-[#7C3AED] text-white' : 'bg-[#F5F3FF] text-[#5B2BB8]'}`}>
                {it.mark === 'Done' && <CheckIcon size={15} />} {it.mark}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Calm screen */}
      <div className="ev-calm absolute inset-0 z-[55] flex flex-col items-center justify-center text-center opacity-0">
        <ZeenaWordmark light className="h-16 w-auto" />
        <p className="mt-6 text-[26px] font-medium text-white/90">Two things saved for tomorrow.</p>
        <p className="mt-2 text-[18px] text-white/70">See you in the morning.</p>
      </div>
    </div>
  );
}

/** Scene 6: 5:00 PM. The review, a calmer desktop and the closing line. */
export function EveningStory() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const st = stage.current!;
    const mm = gsap.matchMedia();
    mm.add({ reduce: '(prefers-reduced-motion: reduce)', full: '(prefers-reduced-motion: no-preference)' }, (ctx) => {
      const reduce = Boolean(ctx.conditions?.reduce);
      const q = gsap.utils.selector(st);
      const m = <T extends gsap.TweenVars>(v: T): T => (reduce ? { ...v, ease: 'steps(1)' } : v);
      const tl = gsap.timeline({
        defaults: { duration: 0.3, ease: 'power2.inOut' },
        scrollTrigger: { trigger: st, start: 'top top', end: '+=380%', pin: true, scrub: reduce ? true : 0.8, anticipatePin: 1, invalidateOnRefresh: true },
      });
      tl.fromTo(q('.ev-nudge'), { autoAlpha: 0, y: 30 }, m({ autoAlpha: 1, y: 0, ease: 'back.out(1.4)' }), 0.2);
      tl.to(q('.ev-nudge'), m({ autoAlpha: 0, y: 20, duration: 0.2 }), 1.1);
      tl.fromTo(q('.ev-review'), { autoAlpha: 0, y: 30 }, m({ autoAlpha: 1, y: 0 }), 1.15);
      q('.ev-mark').forEach((el, i) => tl.fromTo(el, { autoAlpha: 0, scale: 0.8 }, m({ autoAlpha: 1, scale: 1, duration: 0.15 }), 1.45 + i * 0.15));
      tl.to(q('.ev-win'), m({ autoAlpha: 0, scale: 0.92, y: 30, stagger: 0.08, duration: 0.3 }), 2.0);
      tl.to(q('.ev-review'), m({ autoAlpha: 0, y: -20, duration: 0.25 }), 2.3);
      tl.to(q('.ev-dusk'), m({ autoAlpha: 1, duration: 0.5, ease: 'none' }), 2.2);
      tl.fromTo(q('.ev-calm'), { autoAlpha: 0 }, m({ autoAlpha: 1, duration: 0.3 }), 2.55);
      // Cinematic ending: the room darkens, the laptop settles back and the closing line arrives
      tl.to(q('.ev-cap'), m({ autoAlpha: 0, y: -30, duration: 0.25 }), 2.9);
      tl.to(q('.ev-sky'), m({ autoAlpha: 1, duration: 0.6, ease: 'none' }), 2.9);
      // Phones and tablets: the laptop settles lower, below the closing line and its buttons
      tl.to(q('.ev-cam'), m({ scale: 0.62, yPercent: () => (st.clientWidth < 1024 ? 85 : 32), duration: 0.8 }), 3.0);
      tl.fromTo(q('.ev-final'), { autoAlpha: 0, y: 40 }, m({ autoAlpha: 1, y: 0, duration: 0.45 }), 3.35);
      tl.to({}, { duration: 0.25 }, 3.8);
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="evening" aria-labelledby="ev-title">
      <div ref={stage} className="relative h-[100svh] overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(1000px 600px at 80% 10%, #ead9ff 0%, transparent 60%), linear-gradient(180deg,#fbfaff 0%,#efe6ff 100%)' }} />
        <div className="ev-sky invisible absolute inset-0" style={{ background: 'radial-gradient(900px 500px at 50% 110%, rgba(167,139,250,0.55), transparent 60%), linear-gradient(180deg,#0f0e33 0%,#1E1E5C 55%,#3b1f86 100%)' }}>
          <Wave id="sky" className="absolute bottom-0 left-0 h-[45%] w-full opacity-60" />
        </div>

        <div className="relative mx-auto grid h-full max-w-7xl grid-rows-[auto_1fr] items-center gap-4 px-6 pb-6 pt-20 lg:grid-cols-[0.75fr_1.25fr] lg:grid-rows-1 lg:gap-12 lg:pt-0">
          <div className="ev-cap">
            <p className="kicker">5:00 PM · A calmer end to the day</p>
            <h2 id="ev-title" className="cap-title">Leave the day in a better place than you found it.</h2>
            <p className="cap-text">
              A short review of what is still open. Mark what is done, choose what to leave for tomorrow, and close the laptop knowing where you’ll start.
            </p>
          </div>
          <div className="ev-cam relative self-start lg:self-center">
            <Laptop>
              <EveningScreen />
            </Laptop>
            <div className="ev-nudge invisible mx-auto mt-4 w-[min(380px,100%)] lg:absolute lg:-bottom-8 lg:-right-6 lg:mt-0">
              <NudgeCard icon={MoonIcon} lines={eod.nudge} label={eod.name} />
            </div>
          </div>
        </div>

        <div className="ev-final invisible absolute inset-x-0 top-[16svh] z-20 px-6 text-center text-white">
          <p className="kicker justify-center !text-[#c4b5fd]">ZeenA</p>
          <p className="mx-auto mt-4 max-w-4xl text-[clamp(2rem,5vw,4.2rem)] font-semibold leading-[1.05] tracking-[-0.035em]">
            Your work. Your pace. <br />
            <span className="bg-gradient-to-r from-[#e9d5ff] via-[#c4b5fd] to-[#a78bfa] bg-clip-text text-transparent">A little support along the way.</span>
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href="#early-access" className="btn-primary">Join the early access list</a>
            <a href="#early-access" className="btn-ghost !border-white/30 !bg-white/10 !text-white hover:!bg-white/20">Talk to us</a>
          </div>
        </div>
      </div>
      <div className="h-32 bg-gradient-to-b from-[#3b1f86] to-[#fbfaff] sm:h-48" aria-hidden="true" />
    </section>
  );
}
