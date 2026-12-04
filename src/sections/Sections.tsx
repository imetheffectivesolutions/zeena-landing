import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { FAQ, MORNING, PATTERNS } from '../content';
import { KepraaLogo, ZeenaMark, ZeenaWordmark } from '../components/Logo';
import { NudgeCard } from '../components/NudgeCard';
import { Wave } from '../components/Wave';
import {
  ArrowRight,
  BuildingIcon,
  CheckIcon,
  ChipIcon,
  CloudOffIcon,
  EyeIcon,
  KeyboardOffIcon,
  LaptopIcon,
  LockIcon,
  PauseIcon,
  PlusIcon,
  ShieldIcon,
  SlidersIcon,
  SparkIcon,
  UserIcon,
  UsersIcon,
  WindowsIcon,
  ClockIcon,
  HeartIcon,
} from '../components/Icons';

function Head({ kicker, title, text, center = false, id }: { kicker: string; title: ReactNode; text?: string; center?: boolean; id: string }) {
  return (
    <div className={`sec-head max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      <p className={`kicker ${center ? 'justify-center' : ''}`}>{kicker}</p>
      <h2 id={id} className="mt-4 text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-z-navy">
        {title}
      </h2>
      {text && <p className={`mt-5 text-lg leading-relaxed text-slate-600 ${center ? 'mx-auto max-w-2xl' : 'max-w-2xl'}`}>{text}</p>}
    </div>
  );
}

/* ─────────────────────────── Navigation ─────────────────────────── */
export function Nav() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-[100] transition-[background,box-shadow] duration-300 ${solid ? 'bg-white/92 shadow-[0_1px_0_rgba(30,30,92,0.06)]' : ''}`}>
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-6" aria-label="Main">
        <a href="#top" className="flex items-center gap-2.5" aria-label="ZeenA home">
          <ZeenaWordmark className="h-[26px] w-auto" />
        </a>
        <div className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
          <a href="#how" className="hover:text-z-purple">How it works</a>
          <a href="#patterns" className="hover:text-z-purple">Patterns</a>
          <a href="#privacy" className="hover:text-z-purple">Privacy</a>
          <a href="#faq" className="hover:text-z-purple">FAQ</a>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden text-[11px] font-semibold tracking-[0.16em] text-slate-500 lg:inline">YOUR WORK. YOUR PACE.</span>
          <a href="#early-access" className="btn-primary !px-4 !py-2 !text-sm">Early access</a>
        </div>
      </nav>
    </header>
  );
}

/* ─────────────────────────── How ZeenA works ─────────────────────────── */
const STEPS = [
  { icon: EyeIcon, title: 'Notices the context', text: 'Which app is in front, how long it has been there, and whether things have gone quiet. Never what you type.' },
  { icon: ShieldIcon, title: 'Recognises a pattern', text: 'It looks for six familiar work patterns, carefully, and stays silent when it is not sure.' },
  { icon: SparkIcon, title: 'Offers one small nudge', text: 'A short, kind question in the corner of your screen. It closes by itself if you are busy.' },
  { icon: SlidersIcon, title: 'Follows your lead', text: 'Do it, Later or Not now. Each pattern rests for a while after a nudge, so it doesn’t keep coming back.' },
];

export function HowItWorks() {
  return (
    <section id="how" className="relative py-24 sm:py-32" aria-labelledby="how-title">
      <div className="mx-auto max-w-7xl px-6">
        <Head id="how-title" kicker="How ZeenA works" title={<>Quiet in the background. <span className="text-gradient">Helpful in the moment.</span></>} text="ZeenA runs on your computer while you work. It doesn’t manage your tasks or judge your day. It notices a few moments that often feel hard and offers a small way forward." />
        <ol className="relative mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <li aria-hidden="true" className="pointer-events-none absolute left-[12%] right-[12%] top-[52px] hidden h-[2px] lg:block">
            <span className="how-line block h-full origin-left rounded-full bg-gradient-to-r from-[#c4b5fd] via-[#7C3AED] to-[#c4b5fd]" />
          </li>
          {STEPS.map((s, i) => (
            <li key={s.title} className="how-step card relative overflow-hidden rounded-3xl p-6">
              <span className="how-num absolute right-5 top-4 text-5xl font-semibold text-[#f1ecfd]">{i + 1}</span>
              <span className="how-icon relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#5B2BB8] text-white shadow-[0_12px_24px_-10px_rgba(91,43,184,0.8)]">
                <s.icon size={22} />
              </span>
              <h3 className="relative mt-5 text-lg font-semibold text-z-navy">{s.title}</h3>
              <p className="relative mt-2 text-[15px] leading-relaxed text-slate-600">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ─────────────────────────── The six patterns ─────────────────────────── */
export function Patterns() {
  return (
    <section id="patterns" className="relative overflow-hidden py-24 sm:py-32" aria-labelledby="patterns-title">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#f5f1ff] to-[#fbfaff]" />
      <Wave id="pat" className="pat-wave absolute -top-10 left-0 -z-10 h-72 w-full opacity-40" />
      <div className="mx-auto max-w-7xl px-6">
        <Head id="patterns-title" kicker="The six behavioural patterns" title="Six familiar moments in a working day." text="Each pattern has its own careful rules and its own quiet period after a nudge. You can turn any of them off." center />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PATTERNS.map((p) => (
            <article key={p.id} className="pat-card group card flex flex-col rounded-3xl p-6 transition-shadow duration-300 hover:shadow-[0_30px_60px_-30px_rgba(91,43,184,0.45)]">
              <div className="flex items-center gap-3">
                <span className="pat-icon flex h-11 w-11 items-center justify-center rounded-xl border border-purple-100 bg-[#F5F3FF] text-[#7C3AED]">
                  <p.icon size={22} />
                </span>
                <h3 className="text-lg font-semibold text-z-navy">{p.name}</h3>
              </div>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
                <span className="font-medium text-slate-800">When: </span>
                {p.notices}
              </p>
              <div className="mt-4 rounded-2xl bg-[#faf8ff] p-4 text-[14px] text-slate-700 ring-1 ring-[#efe9fd]">
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-[#7C3AED]">Example nudge</p>
                {p.nudge.join(' ')}
              </div>
              <p className="mt-4 flex items-start gap-2 text-[14px] text-slate-600">
                <ArrowRight size={16} className="mt-0.5 shrink-0 text-[#7C3AED]" />
                <span><span className="font-medium text-slate-800">Do it: </span>{p.doIt}</span>
              </p>
            </article>
          ))}
        </div>
        <div className="pat-morning mx-auto mt-6 flex max-w-3xl items-center gap-4 rounded-2xl border border-dashed border-[#d9cdfa] bg-white/70 p-5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff7e6] text-[#b45309]">
            <MORNING.icon size={20} />
          </span>
          <p className="text-[15px] text-slate-600">
            <span className="font-semibold text-slate-800">Plus {MORNING.name}. </span>
            {MORNING.text}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Personalised nudges ─────────────────────────── */
const TONES = [
  { name: 'Gentle', text: 'Soft and encouraging.' },
  { name: 'Direct', text: 'Short and to the point.' },
  { name: 'Playful', text: 'A lighter touch.' },
];

export function Personalised() {
  const [tone, setTone] = useState(0);
  // Scrolling through this section cycles the tone preview (see sectionMotion.ts); clicking still works
  useEffect(() => {
    const on = (e: Event) => setTone((e as CustomEvent<number>).detail);
    window.addEventListener('zeena:tone', on);
    return () => window.removeEventListener('zeena:tone', on);
  }, []);
  return (
    <section id="personalised" className="py-24 sm:py-32" aria-labelledby="pers-title">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
        <div>
          <Head id="pers-title" kicker="Personalised nudges" title={<>Support that fits <span className="text-gradient">the way you work.</span></>} text="ZeenA adapts to your day, not the other way round. The meaning of a nudge stays the same; how and when it reaches you is up to you." />
          <ul className="pers-list mt-8 space-y-4 text-[15px] text-slate-600">
            {[
              ['Choose a tone', 'Gentle, Direct or Playful wording.'],
              ['Set your working hours', 'ZeenA keeps to your working days and times.'],
              ['Choose where nudges appear', 'Pick the corner of the screen that suits you.'],
              ['Turn patterns on or off', 'Keep only the support you find useful.'],
              ['Optional local AI', 'Can personalise small details, like the name of your next meeting, within approved wording. On your device only.'],
            ].map(([t, d]) => (
              <li key={t} className="pers-item flex gap-3">
                <span className="pers-check mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#ede9fe] text-[#5B2BB8]">
                  <CheckIcon size={14} />
                </span>
                <span>
                  <span className="font-semibold text-slate-800">{t}. </span>
                  {d}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="pers-panel relative">
          <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#efe7ff] via-[#f6f2ff] to-[#e8defe] p-6 shadow-[0_50px_100px_-50px_rgba(46,16,101,0.5)] sm:p-10">
            <Wave id="pers" className="pers-wave absolute bottom-0 left-0 h-2/3 w-full opacity-60" />
            <div className="pers-tone relative glass-soft rounded-2xl p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Tone of nudges</p>
              <div className="mt-3 grid grid-cols-3 gap-2" role="radiogroup" aria-label="Tone of nudges (preview)">
                {TONES.map((t, i) => (
                  <button
                    key={t.name}
                    type="button"
                    role="radio"
                    aria-checked={tone === i}
                    onClick={() => setTone(i)}
                    className={`rounded-xl border px-3 py-2 text-left text-sm transition-colors ${tone === i ? 'border-[#7C3AED] bg-white text-[#5B2BB8] shadow-sm' : 'border-transparent bg-white/50 text-slate-600 hover:bg-white/80'}`}
                  >
                    <span className="block font-semibold">{t.name}</span>
                    <span className="hidden text-[12px] text-slate-500 sm:block">{t.text}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="relative mt-5 grid grid-cols-2 gap-3 text-sm">
              <div className="pers-mini glass-soft rounded-2xl p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Working hours</p>
                <p className="mt-2 font-semibold text-slate-800">09:00 to 17:30</p>
                <p className="text-[12px] text-slate-500">Mon to Fri</p>
              </div>
              <div className="pers-mini glass-soft rounded-2xl p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Nudges appear</p>
                <p className="mt-2 font-semibold text-slate-800">Bottom right</p>
                <p className="text-[12px] text-slate-500">Your choice</p>
              </div>
            </div>
            <div className="pers-nudge relative mt-5">
              <NudgeCard icon={PATTERNS[0].icon} lines={PATTERNS[0].nudge} label="Inbox Freeze" />
            </div>
            <p className="relative mt-3 text-center text-[11px] text-slate-500">Illustrative settings. Example wording; final wording is under clinical review.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Privacy & on-device AI ─────────────────────────── */
const NOTICES = ['Which supported app or window is in front', 'How long a window has been in front', 'Keyboard and mouse idle time (never which keys)', 'Upcoming meeting times, if you choose to allow it'];
const NEVER = ['What you type', 'Screen recordings or saved screenshots', 'Saved email or chat content', 'Anything sent to a server, cloud or third party'];

export function PrivacySection() {
  return (
    <section id="privacy" className="py-24 sm:py-32" aria-labelledby="privacy-title">
      <div className="mx-auto max-w-7xl px-6">
        <Head id="privacy-title" kicker="Privacy and on-device AI" title={<>Private by design, <span className="text-gradient">not by promise.</span></>} text="ZeenA is built so that your activity never needs to leave your computer. There is no account sync, no telemetry and no cloud AI." center />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          <div className="pv2-card card rounded-3xl p-7">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5F3FF] text-[#7C3AED]"><EyeIcon size={22} /></span>
            <h3 className="mt-5 text-lg font-semibold text-z-navy">What ZeenA notices</h3>
            <ul className="mt-4 space-y-2.5 text-[15px] text-slate-600">
              {NOTICES.map((n) => (
                <li key={n} className="pv2-li flex gap-2.5"><CheckIcon size={18} className="mt-0.5 shrink-0 text-[#7C3AED]" />{n}</li>
              ))}
            </ul>
          </div>
          <div className="pv2-card card rounded-3xl p-7">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fff1f2] text-[#e11d48]"><KeyboardOffIcon size={22} /></span>
            <h3 className="mt-5 text-lg font-semibold text-z-navy">What it never captures</h3>
            <ul className="mt-4 space-y-2.5 text-[15px] text-slate-600">
              {NEVER.map((n) => (
                <li key={n} className="pv2-li flex gap-2.5"><span className="mt-[9px] h-1.5 w-3 shrink-0 rounded-full bg-[#fda4af]" />{n}</li>
              ))}
            </ul>
          </div>
          <div className="pv2-card pv2-ai relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1E1E5C] to-[#3b1f86] p-7 text-white shadow-[0_40px_80px_-40px_rgba(30,30,92,0.8)]">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#c4b5fd]"><ChipIcon size={22} /></span>
            <h3 className="mt-5 text-lg font-semibold">On-device AI, kept on a short leash</h3>
            <ul className="mt-4 space-y-2.5 text-[15px] text-white/75">
              <li className="flex gap-2.5"><CheckIcon size={18} className="mt-0.5 shrink-0 text-[#c4b5fd]" />Optional, and runs locally</li>
              <li className="flex gap-2.5"><CheckIcon size={18} className="mt-0.5 shrink-0 text-[#c4b5fd]" />Only fills small gaps in approved wording</li>
              <li className="flex gap-2.5"><CheckIcon size={18} className="mt-0.5 shrink-0 text-[#c4b5fd]" />Never decides when or why to nudge</li>
              <li className="flex gap-2.5"><CheckIcon size={18} className="mt-0.5 shrink-0 text-[#c4b5fd]" />Every result is checked; if in doubt, the standard wording is used</li>
            </ul>
          </div>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: CloudOffIcon, t: 'No network calls at runtime' },
            { icon: ClockIcon, t: 'Raw observations fade after about a minute' },
            { icon: LockIcon, t: 'Stored data is scrambled, not readable' },
            { icon: PauseIcon, t: 'Pause or stop observing at any time' },
          ].map((x) => (
            <div key={x.t} className="pv2-pill glass-soft flex items-center gap-3 rounded-2xl p-4 text-[14px] font-medium text-slate-700">
              <x.icon size={20} className="shrink-0 text-[#7C3AED]" /> {x.t}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Who it's for ─────────────────────────── */
export function WhoFor() {
  const who = [
    { icon: UserIcon, title: 'People who find starting hard', text: 'For the mornings when the first step feels bigger than it should, and the afternoons when focus drifts.' },
    { icon: UsersIcon, title: 'Busy desk-based professionals', text: 'Full inboxes, back-to-back meetings and a dozen open windows. ZeenA helps you find the next small step.' },
    { icon: BuildingIcon, title: 'Organisations that care about work wellbeing', text: 'A private, on-device tool that supports people without monitoring them or reporting on them.' },
  ];
  return (
    <section id="who" className="relative overflow-hidden py-24 sm:py-32" aria-labelledby="who-title">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#fbfaff] to-[#f3eefe]" />
      <div className="mx-auto max-w-7xl px-6">
        <Head id="who-title" kicker="Who it’s for" title="For anyone whose working day sometimes gets in the way of their work." center />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {who.map((w) => (
            <div key={w.title} className="who-card card rounded-3xl p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5F3FF] text-[#7C3AED]"><w.icon size={24} /></span>
              <h3 className="mt-5 text-lg font-semibold text-z-navy">{w.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{w.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm text-slate-600">
          <span className="who-pill glass-soft inline-flex items-center gap-2 rounded-full px-4 py-2"><WindowsIcon size={16} className="text-[#5B2BB8]" /> Windows</span>
          <span className="who-pill glass-soft inline-flex items-center gap-2 rounded-full px-4 py-2"><LaptopIcon size={16} className="text-[#5B2BB8]" /> macOS</span>
          <span className="who-pill glass-soft inline-flex items-center gap-2 rounded-full px-4 py-2"><HeartIcon size={16} className="text-[#5B2BB8]" /> Supportive, not a medical product</span>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── FAQ ─────────────────────────── */
export function Faq() {
  return (
    <section id="faq" className="py-24 sm:py-32" aria-labelledby="faq-title">
      <div className="mx-auto max-w-3xl px-6">
        <Head id="faq-title" kicker="FAQ" title="Questions, answered plainly." center />
        <div className="mt-12 space-y-3">
          {FAQ.map((f) => (
            <details key={f.q} className="faq-item card group rounded-2xl px-6 py-5">
              <summary className="flex items-center justify-between gap-4 text-left text-[16px] font-semibold text-z-navy">
                {f.q}
                <span className="faq-plus flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F5F3FF] text-[#5B2BB8] transition-transform duration-300">
                  <PlusIcon size={16} />
                </span>
              </summary>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Final CTA ─────────────────────────── */
export function EarlyAccess() {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Preview only: nothing is sent or stored. The form is cleared so the address is not kept on the page.
    e.currentTarget.reset();
    setSent(true);
  };
  return (
    <section id="early-access" className="px-4 py-20 sm:px-6 sm:py-28" aria-labelledby="cta-title">
      <div className="cta-card relative mx-auto max-w-6xl overflow-hidden rounded-[36px] bg-[#1E1E5C] px-6 py-16 text-center text-white shadow-[0_60px_120px_-60px_rgba(30,30,92,0.9)] sm:px-12 sm:py-20">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(700px 400px at 20% 0%, rgba(124,58,237,0.55), transparent 60%), radial-gradient(600px 400px at 90% 100%, rgba(168,85,247,0.45), transparent 60%)' }} />
        <Wave id="cta" className="cta-wave absolute bottom-0 left-0 h-1/2 w-full opacity-50" />
        <div className="relative">
          <span className="cta-icon inline-flex"><ZeenaMark size={84} /></span>
          <h2 id="cta-title" className="mx-auto mt-6 max-w-3xl text-[clamp(2rem,4.4vw,3.6rem)] font-semibold leading-[1.06] tracking-[-0.03em]">
            Your work. Your pace. <span className="text-[#c4b5fd]">A little support along the way.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/75">ZeenA is in early access. Register your interest and we’ll be in touch about the pilot.</p>
          {sent ? (
            <p className="mx-auto mt-8 max-w-md rounded-2xl bg-white/10 px-5 py-4 text-sm text-white/90" role="status">
              Thank you. This preview page doesn’t send or store anything yet, so please also reach out to the KEPRAA Labs team directly.
            </p>
          ) : (
            <form onSubmit={submit} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row" aria-label="Join the early access list">
              <label htmlFor="ea-email" className="sr-only">Work email</label>
              <input id="ea-email" type="email" required autoComplete="off" placeholder="Your work email" className="min-w-0 flex-1 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-white placeholder:text-white/50 focus:border-white/50 focus:outline-none" />
              <button type="submit" className="btn-primary justify-center !bg-white !bg-none !text-[#5B2BB8]">Join the early access list</button>
            </form>
          )}
          <p className="mt-4 text-xs text-white/50">Preview form: nothing is sent or stored.</p>
          <p className="mt-6 text-sm text-white/70">
            Prefer to talk first? <span className="font-semibold text-[#c4b5fd]">Talk to us</span> about a pilot for your team.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Footer ─────────────────────────── */
export function Footer() {
  return (
    <footer className="site-footer border-t border-[#eee9fb] bg-white/60 py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <div className="flex items-center gap-2.5">
            <ZeenaMark size={64} />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-500">A private, on-device companion for the moments work feels heavy.</p>
          <p className="mt-5 flex items-center gap-2 text-xs font-medium text-slate-400">
            Made by <KepraaLogo className="h-7 w-auto" />
          </p>
        </div>
        <div className="grid grid-cols-2 gap-10 text-sm sm:grid-cols-3">
          <div>
            <p className="font-semibold text-slate-800">Product</p>
            <ul className="mt-3 space-y-2 text-slate-500">
              <li><a href="#how" className="hover:text-z-purple">How it works</a></li>
              <li><a href="#patterns" className="hover:text-z-purple">Patterns</a></li>
              <li><a href="#personalised" className="hover:text-z-purple">Personalisation</a></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-slate-800">Trust</p>
            <ul className="mt-3 space-y-2 text-slate-500">
              <li><a href="#privacy" className="hover:text-z-purple">Privacy</a></li>
              <li><a href="#faq" className="hover:text-z-purple">FAQ</a></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-slate-800">Early access</p>
            <ul className="mt-3 space-y-2 text-slate-500">
              <li><a href="#early-access" className="hover:text-z-purple">Join the list</a></li>
              <li><a href="#early-access" className="hover:text-z-purple">Talk to us</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-[#f0ecfb] px-6 pt-6 text-xs leading-relaxed text-slate-400">
        <p>© {new Date().getFullYear()} KEPRAA Labs. ZeenA is a supportive work tool, not a medical device, and does not diagnose or treat any condition.</p>
        <p className="mt-1">Screens, names and messages shown on this page are illustrative. Example nudge wording is not final and is under clinical review.</p>
      </div>
    </footer>
  );
}
