import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../gsap';
import { Laptop } from '../components/Laptop';
import { DesktopScreen } from '../components/DesktopScreen';
import { NudgeCard } from '../components/NudgeCard';
import { Wave } from '../components/Wave';
import { PATTERNS } from '../content';
import { ArrowDown, CalendarIcon, FileIcon, LockIcon, MailIcon, SparkIcon } from '../components/Icons';

const byId = (id: string) => PATTERNS.find((p) => p.id === id)!;
const STORY_NUDGES = ['inbox', 'switching', 'meeting', 'idle', 'social'].map(byId);
const UNDERSTANDS = ['switching', 'meeting', 'idle', 'social'].map(byId);

/** Camera target for the zoomed-in screen, measured from layout (never from transformed boxes). */
interface Cam {
  s: number;
  x: number;
  y: number;
  origin: string;
}

export function Story() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const cam = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const st = stage.current!;
    const camera = cam.current!;
    const z: Cam = { s: 1, x: 0, y: 0, origin: '50% 50%' };

    /** Places the laptop for the hero and works out where the screen lands after the zoom. */
    const measure = () => {
      const vw = st.clientWidth;
      const vh = st.clientHeight;
      const wide = vw >= 1024;
      const lw = wide ? Math.min(vw * 0.52, 860, vh * 1.0) : Math.min(vw * 0.86, 640);
      // The laptop sits just below the hero copy (its lower part runs off-screen, like a camera shot)
      const copy = st.querySelector<HTMLElement>('.hero-copy')!;
      const copyBottom = copy.offsetTop + copy.offsetHeight;
      const top = Math.max(copyBottom + (wide ? 36 : 28), vh * (wide ? 0.5 : 0.45));
      camera.style.width = `${lw}px`;
      camera.style.left = `${(vw - lw) / 2}px`;
      camera.style.top = `${top}px`;

      const lid = camera.querySelector<HTMLElement>('[data-lid]')!;
      const screen = camera.querySelector<HTMLElement>('[data-screen]')!;
      const sx = lid.offsetLeft + screen.offsetLeft;
      const sy = lid.offsetTop + screen.offsetTop;
      const sw = screen.offsetWidth;
      const sh = screen.offsetHeight;

      let tw: number;
      let cx: number;
      let cy: number;
      if (wide) {
        tw = Math.min(vw * 0.64, vh * 0.8 * 1.6);
        cx = vw * 0.97 - tw / 2;
        cy = vh * 0.53;
      } else {
        tw = Math.min(vw * 0.94, vh * 0.42 * 1.6);
        cx = vw / 2;
        cy = vh * (vw < 640 ? 0.5 : 0.55);
      }
      const th = tw / 1.6;
      z.s = tw / sw;
      z.origin = `${sx + sw / 2}px ${sy + sh / 2}px`;
      z.x = cx - ((vw - lw) / 2 + sx + sw / 2);
      z.y = cy - (top + sy + sh / 2);
      st.style.setProperty('--tl', `${cx - tw / 2}px`);
      st.style.setProperty('--tt', `${cy - th / 2}px`);
      st.style.setProperty('--tw', `${tw}px`);
      st.style.setProperty('--th', `${th}px`);
      gsap.set(camera, { transformOrigin: z.origin });
    };
    measure();
    ScrollTrigger.addEventListener('refreshInit', measure);

    const mm = gsap.matchMedia();
    mm.add({ reduce: '(prefers-reduced-motion: reduce)', full: '(prefers-reduced-motion: no-preference)' }, (ctx) => {
      const reduce = Boolean(ctx.conditions?.reduce);
      const q = gsap.utils.selector(st);
      // Reduced motion: every change becomes a cut instead of movement
      const m = <T extends gsap.TweenVars>(v: T): T => (reduce ? { ...v, ease: 'steps(1)' } : v);

      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut', duration: 0.3 },
        scrollTrigger: {
          trigger: st,
          start: 'top top',
          end: '+=950%',
          pin: true,
          scrub: reduce ? true : 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      const showCap = (sel: string, at: number) => tl.fromTo(q(sel), { autoAlpha: 0, y: 24 }, m({ autoAlpha: 1, y: 0, duration: 0.3 }), at);
      const hideCap = (sel: string, at: number) => tl.to(q(sel), m({ autoAlpha: 0, y: -20, duration: 0.25 }), at);
      const showNudge = (sel: string, at: number) =>
        tl.fromTo(q(sel), { autoAlpha: 0, y: 40, scale: 0.96 }, m({ autoAlpha: 1, y: 0, scale: 1, duration: 0.3, ease: 'back.out(1.4)' }), at);
      const hideNudge = (sel: string, at: number) => tl.to(q(sel), m({ autoAlpha: 0, y: 20, duration: 0.2 }), at);
      const setTime = (i: number, at: number) => {
        tl.to(q('.scr-time'), m({ autoAlpha: 0, duration: 0.1 }), at);
        tl.to(q(`.scr-time[data-i="${i}"]`), m({ autoAlpha: 1, duration: 0.1 }), at + 0.1);
      };
      let zTop = 10;
      const front = (win: string, dock: string, at: number) => {
        zTop += 1;
        tl.set(q(win), { zIndex: zTop }, at);
        tl.fromTo(q(win), { scale: 0.975, y: 10 }, m({ scale: 1, y: 0, duration: 0.12, ease: 'power2.out', immediateRender: false }), at);
        tl.to(q('.dock-dot'), m({ opacity: 0, duration: 0.05 }), at);
        tl.to(q(`.dock-${dock}`), m({ opacity: 1, duration: 0.05 }), at);
      };
      const chip = (i: number, at: number) => {
        tl.to(q('.u-chip'), m({ backgroundColor: 'rgba(255,255,255,0.6)', color: '#64748b', duration: 0.15 }), at);
        tl.to(q(`.u-chip[data-i="${i}"]`), m({ backgroundColor: '#5B2BB8', color: '#ffffff', duration: 0.15 }), at);
      };

      // ── Scene 1: hero → zoom into the laptop ─────────────────────────────
      tl.to(q('.hero-copy'), m({ autoAlpha: 0, y: -120, duration: 0.5, ease: 'power1.in' }), 0.1);
      tl.to(q('.scroll-cue'), m({ autoAlpha: 0, duration: 0.2 }), 0.05);
      q('.float-card').forEach((el, i) => {
        const dir = Number(el.dataset.dx ?? 1);
        tl.to(el, m({ x: dir * (260 + i * 40), y: -180 - i * 30, autoAlpha: 0, duration: 0.7, ease: 'power1.in' }), 0.12 + i * 0.03);
      });
      tl.fromTo(
        camera,
        { x: 0, y: 0, scale: 1, rotationX: reduce ? 0 : 16, transformPerspective: 1800 },
        m({ x: () => z.x, y: () => z.y, scale: () => z.s, rotationX: 0, duration: 1.05 }),
        0.15,
      );
      tl.to(q('.laptop-base'), m({ autoAlpha: 0, duration: 0.3 }), 0.8);
      tl.to(q('.bg-wave'), m({ yPercent: 30, autoAlpha: 0.35, duration: 1.1 }), 0.1);

      // ── Scene 2: a busy morning, 9:00 AM (Inbox Freeze) ───────────────────
      showCap('.cap-inbox', 1.05);
      tl.fromTo(q('.scr-cursor'), { x: 0, y: 0 }, m({ x: -260, y: -40, duration: 0.35, ease: 'power1.inOut' }), 1.15);
      tl.fromTo(q('.freeze-bar'), { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: 'none' }, 1.3);
      showNudge('.ndg-inbox', 2.15);
      hideNudge('.ndg-inbox', 2.85);
      hideCap('.cap-inbox', 2.85);

      // ── Scene 3: ZeenA understands ────────────────────────────────────────
      showCap('.cap-understand', 3.0);
      chip(0, 3.0);
      showCap('.sub-0', 3.05);
      setTime(1, 3.0);
      const order: Array<[string, string]> = [
        ['.w-sheet', 'sheet'],
        ['.w-chat', 'chat'],
        ['.w-doc', 'doc'],
        ['.w-mail', 'mail'],
        ['.w-sheet', 'sheet'],
        ['.w-chat', 'chat'],
        ['.w-doc', 'doc'],
        ['.w-mail', 'mail'],
        ['.w-sheet', 'sheet'],
      ];
      order.forEach(([w, d], i) => front(w, d, 3.1 + i * 0.1));
      tl.to(q('.scr-cursor'), m({ x: 120, y: 60, duration: 0.9, ease: 'sine.inOut' }), 3.1);
      const counter = { n: 0 };
      tl.to(
        counter,
        {
          n: 13,
          duration: 0.95,
          ease: 'none',
          onUpdate: () => {
            const el = st.querySelector('.switch-count');
            if (el) el.textContent = String(Math.round(counter.n));
          },
        },
        3.1,
      );
      showNudge('.ndg-switching', 4.15);
      hideNudge('.ndg-switching', 4.75);
      hideCap('.sub-0', 4.75);

      // Meeting preparation
      chip(1, 4.85);
      showCap('.sub-1', 4.9);
      setTime(2, 4.85);
      tl.set(q('.w-notes'), { zIndex: zTop + 1 }, 4.9);
      front('.w-cal', 'cal', 4.95);
      tl.fromTo(q('.w-cal'), { autoAlpha: 0 }, m({ autoAlpha: 1, duration: 0.15, immediateRender: false }), 4.95);
      tl.fromTo(q('.cal-event'), { boxShadow: '0 0 0 0px rgba(124,58,237,0)' }, m({ boxShadow: '0 0 0 6px rgba(124,58,237,0.18)', duration: 0.25, immediateRender: false }), 5.15);
      showNudge('.ndg-meeting', 5.35);
      tl.set(q('.w-notes'), { zIndex: zTop + 3 }, 5.85);
      tl.fromTo(q('.w-notes'), { scale: 0.97 }, m({ scale: 1, duration: 0.12, immediateRender: false }), 5.85);
      hideNudge('.ndg-meeting', 5.95);
      hideCap('.sub-1', 5.95);

      // Sustained idle
      chip(2, 6.05);
      showCap('.sub-2', 6.1);
      setTime(3, 6.05);
      tl.to(q('.w-cal'), m({ autoAlpha: 0, duration: 0.15 }), 6.05);
      tl.to(q('.w-notes'), m({ autoAlpha: 0, duration: 0.15 }), 6.05);
      front('.w-doc', 'doc', 6.15);
      tl.set(q('.w-doc'), { zIndex: zTop + 5 }, 6.15);
      tl.to(q('.scr-cursor'), m({ x: -40, y: 80, duration: 0.2 }), 6.15);
      tl.to(q('.scr-dim'), m({ opacity: 0.22, duration: 0.45, ease: 'none' }), 6.3);
      tl.fromTo(q('.idle-bar'), { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: 'none' }, 6.2);
      showNudge('.ndg-idle', 6.75);
      hideNudge('.ndg-idle', 7.35);
      tl.to(q('.scr-dim'), m({ opacity: 0, duration: 0.2 }), 7.35);
      hideCap('.sub-2', 7.35);

      // Social media distraction
      chip(3, 7.45);
      showCap('.sub-3', 7.5);
      setTime(4, 7.45);
      tl.set(q('.w-feed'), { zIndex: zTop + 10 }, 7.5);
      tl.fromTo(q('.w-feed'), { autoAlpha: 0, y: 30 }, m({ autoAlpha: 1, y: 0, duration: 0.2, immediateRender: false }), 7.5);
      tl.to(q('.dock-dot'), m({ opacity: 0, duration: 0.05 }), 7.5);
      tl.to(q('.dock-feed'), m({ opacity: 1, duration: 0.05 }), 7.5);
      tl.to(q('.feed-list'), m({ y: -620, duration: 0.8, ease: 'none' }), 7.6);
      showNudge('.ndg-social', 8.1);
      hideNudge('.ndg-social', 8.7);
      hideCap('.sub-3', 8.7);
      hideCap('.cap-understand', 8.7);

      // Outro: the desktop settles before the interactive nudge section
      tl.to(q('.w-feed'), m({ autoAlpha: 0, y: 20, duration: 0.2 }), 8.75);
      showCap('.cap-outro', 8.85);
      tl.to({}, { duration: 0.25 }, 9.0);
    });

    return () => {
      ScrollTrigger.removeEventListener('refreshInit', measure);
      mm.revert();
    };
  }, []);

  return (
    <section ref={root} id="story" aria-label="A day with ZeenA">
      <div ref={stage} className="story-stage relative h-[100svh] overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0" style={{ background: 'radial-gradient(1200px 600px at 75% -10%, #e9dcff 0%, transparent 60%), radial-gradient(900px 500px at 0% 30%, #efe7ff 0%, transparent 60%), linear-gradient(180deg,#fbfaff 0%,#f3eefe 100%)' }} />
        <div className="bg-wave absolute inset-x-0 top-[38%] h-[46%]">
          <Wave id="hero" className="anim-drift h-full w-[110%] -translate-x-[5%]" />
        </div>

        {/* Hero copy */}
        <div className="hero-copy absolute inset-x-0 top-[max(84px,11svh)] z-20 mx-auto max-w-5xl px-6 text-center">
          <p className="kicker mb-4 justify-center">
            <SparkIcon size={14} /> A day with ZeenA
          </p>
          <h1 className="mx-auto max-w-[16ch] text-balance text-[clamp(2.1rem,min(5vw,7.4svh),4.3rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-z-navy sm:max-w-none">
            Some days, getting started <br className="hidden sm:block" />
            is <span className="text-gradient">the hardest part.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-[clamp(0.95rem,1.4vw,1.12rem)] leading-relaxed text-slate-600">
            A private, on-device companion that notices when work starts to feel stuck and offers one small, gentle nudge.
          </p>
          <div className="mt-6 hidden items-center justify-center gap-3 sm:flex">
            <a href="#early-access" className="btn-primary">
              Join the early access list
            </a>
            <a href="#how" className="btn-ghost">
              How it works
            </a>
          </div>
        </div>

        {/* Floating context cards around the laptop (hero only) */}
        <div className="pointer-events-none absolute inset-0 z-30 hidden lg:block">
          <div className="float-card absolute left-[6%] top-[58%]" data-dx="-1">
            <div className="float-glass anim-float flex items-center gap-3 rounded-2xl px-4 py-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5F3FF] text-[#7C3AED]">
                <MailIcon size={18} />
              </span>
              <div>
                <p className="text-[13px] font-semibold text-slate-800">38 unread</p>
                <p className="text-[12px] text-slate-500">Inbox · 9:00 AM</p>
              </div>
            </div>
          </div>
          <div className="float-card absolute left-[9%] top-[78%]" data-dx="-1">
            <div className="float-glass anim-float-slow flex items-center gap-3 rounded-2xl px-4 py-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5F3FF] text-[#7C3AED]">
                <FileIcon size={18} />
              </span>
              <div>
                <p className="text-[13px] font-semibold text-slate-800">Q4 project update</p>
                <p className="text-[12px] text-slate-500">Draft · not started</p>
              </div>
            </div>
          </div>
          <div className="float-card absolute right-[6%] top-[56%]" data-dx="1">
            <div className="float-glass anim-float-slow flex items-center gap-3 rounded-2xl px-4 py-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5F3FF] text-[#7C3AED]">
                <CalendarIcon size={18} />
              </span>
              <div>
                <p className="text-[13px] font-semibold text-slate-800">Client check-in</p>
                <p className="text-[12px] text-slate-500">Today · 10:30</p>
              </div>
            </div>
          </div>
          <div className="float-card absolute right-[9%] top-[77%]" data-dx="1">
            <div className="float-glass anim-float flex items-center gap-2.5 rounded-full px-4 py-2.5 text-[13px] font-medium text-[#5B2BB8]">
              <LockIcon size={16} /> Stays on this device
            </div>
          </div>
        </div>

        {/* Phones and tablets: two small context chips fill the space under the laptop */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[8svh] z-30 flex justify-center gap-2 px-4 lg:hidden">
          <div className="float-card" data-dx="-1">
            <div className="float-glass flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[11.5px] font-medium text-slate-700">
              <MailIcon size={15} className="text-[#7C3AED]" /> 38 unread · 9:00 AM
            </div>
          </div>
          <div className="float-card" data-dx="1">
            <div className="float-glass flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[11.5px] font-medium text-[#5B2BB8]">
              <LockIcon size={15} /> Stays on this device
            </div>
          </div>
        </div>

        {/* Camera + laptop */}
        <div ref={cam} className="absolute z-10 will-change-transform" style={{ width: 800, left: 0, top: '50%' }}>
          <Laptop>
            <DesktopScreen />
          </Laptop>
        </div>

        <a href="#nudges" className="scroll-cue absolute bottom-2 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-slate-500 sm:bottom-5">
          <ArrowDown size={14} /> Scroll to begin the day
        </a>

        {/* Captions */}
        <div className="story-cap cap-inbox invisible">
          <p className="kicker">9:00 AM · A busy morning</p>
          <h2 className="cap-title">Thirty-eight emails, and no obvious place to start.</h2>
          <p className="cap-text">
            The inbox is open, but nothing is moving. ZeenA notices the pause, not the content of your messages.
          </p>
          <div className="mt-5 hidden sm:block">
            <p className="mb-2 flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Inbox open · no progress yet</span>
              <span className="text-[#5B2BB8]">Inbox Freeze</span>
            </p>
            <div className="h-1.5 overflow-hidden rounded-full bg-[#e9e3fb]">
              <div className="freeze-bar h-full origin-left rounded-full bg-gradient-to-r from-[#7C3AED] to-[#5B2BB8]" />
            </div>
          </div>
        </div>

        <div className="story-cap cap-understand invisible">
          <p className="kicker">ZeenA understands</p>
          <h2 className="cap-title">Patterns, not people.</h2>
          <p className="cap-text cap-wide-only">ZeenA looks for a few familiar work patterns and stays quiet the rest of the time.</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {UNDERSTANDS.map((p, i) => (
              <span key={p.id} className="u-chip rounded-full border border-white/80 bg-white/60 px-2.5 py-1 text-[11px] font-semibold text-slate-500" data-i={i}>
                {p.name.replace('Upcoming ', '')}
              </span>
            ))}
          </div>
          <div className="relative mt-4 min-h-[78px] sm:min-h-[96px]">
            <div className="sub-0 invisible absolute inset-0">
              <p className="cap-sub">Many apps, quick changes, nothing settling.</p>
              <p className="mt-2 text-sm text-slate-500">
                App changes in the last few minutes: <span className="switch-count font-semibold text-[#5B2BB8]">0</span>
              </p>
            </div>
            <div className="sub-1 invisible absolute inset-0">
              <p className="cap-sub">A meeting at 10:30, and last time’s notes are still in the background.</p>
              <p className="mt-2 text-sm text-slate-500">ZeenA can bring an already-open document forward. It never opens new files.</p>
            </div>
            <div className="sub-2 invisible absolute inset-0">
              <p className="cap-sub">The draft is open, but things have gone quiet.</p>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#e9e3fb]">
                <div className="idle-bar h-full origin-left rounded-full bg-gradient-to-r from-[#7C3AED] to-[#5B2BB8]" />
              </div>
              <p className="mt-2 text-xs text-slate-500">ZeenA notices inactivity time only. It never reads what you type.</p>
            </div>
            <div className="sub-3 invisible absolute inset-0">
              <p className="cap-sub">A quick scroll that quietly became a long one.</p>
              <p className="mt-2 text-sm text-slate-500">No judgement. Just an easy way back.</p>
            </div>
          </div>
        </div>

        <div className="story-cap cap-outro invisible">
          <p className="kicker">Small nudges</p>
          <h2 className="cap-title">One gentle question at the right moment. Then ZeenA steps back.</h2>
          <p className="cap-text">Every nudge is short, kind and easy to dismiss.</p>
        </div>

        {/* Nudges (outside the scaled screen so they stay readable at any size) */}
        {STORY_NUDGES.map((p) => (
          <div key={p.id} className={`story-nudge ndg-${p.id} invisible`}>
            <NudgeCard icon={p.icon} lines={p.nudge} label={p.name} />
          </div>
        ))}
      </div>
    </section>
  );
}
