import { gsap } from '../gsap';

/**
 * Scroll-linked motion for the sections after the story (How it works to the footer).
 * Every entrance is scrubbed by the element's own position, so nothing ever sits half-hidden in the middle of the
 * screen: an element starts arriving as it enters at the bottom and has fully landed by the time it reaches about
 * two-thirds of the way up. Only transform and opacity are animated. Reduced motion: none of this runs.
 */
export function initSectionMotion(): () => void {
  const mm = gsap.matchMedia();

  mm.add(
    {
      motion: '(prefers-reduced-motion: no-preference)',
      wide: '(min-width: 1024px)',
      roomy: '(min-width: 1024px) and (min-height: 700px)',
    },
    (ctx) => {
      if (!ctx.conditions?.motion) return;
      const wide = Boolean(ctx.conditions.wide);
      const roomy = Boolean(ctx.conditions.roomy);
      const all = <T extends Element = HTMLElement>(sel: string) => gsap.utils.toArray<T>(sel);

      /** Scrubbed entrance tied to the element's own scroll position. */
      const enter = (el: Element, from: gsap.TweenVars, start = 'top 96%', end = 'top 62%', scrub: number | boolean = 0.6) =>
        gsap.fromTo(el, { autoAlpha: 0, ...from }, {
          autoAlpha: 1, x: 0, y: 0, scale: 1, rotation: 0, rotationX: 0, rotationY: 0,
          ease: 'power1.out',
          scrollTrigger: { trigger: el, start, end, scrub },
        });
      /** Slow drift across a whole section. */
      const drift = (el: Element, section: Element, from: gsap.TweenVars, to: gsap.TweenVars) =>
        gsap.fromTo(el, from, { ...to, ease: 'none', scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true } });

      // Section headings: kicker, title and intro arrive one after another
      all('.sec-head').forEach((head) => {
        Array.from(head.children).forEach((child, i) => enter(child, { y: 36 + i * 10 }, `top ${97 - i * 2}%`, `top ${64 - i * 4}%`));
      });

      // ── How ZeenA works: steps rise with a slight tilt, icons spin in, the connector draws itself ──
      all('.how-step').forEach((el, i) => {
        enter(el, { y: 90, rotationX: -18, transformPerspective: 900, transformOrigin: '50% 100%' }, wide ? `top ${100 - i * 3}%` : 'top 98%', wide ? `top ${62 - i * 4}%` : 'top 66%');
      });
      all('.how-icon').forEach((el) => enter(el, { scale: 0.4, rotation: -30 }, 'top 92%', 'top 60%'));
      all('.how-num').forEach((el) => enter(el, { y: 30, scale: 0.7 }, 'top 92%', 'top 58%'));
      const howLine = document.querySelector('.how-line');
      if (howLine) gsap.fromTo(howLine, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '#how ol', start: 'top 85%', end: 'top 35%', scrub: 0.6 } });

      // ── Patterns: cards come in from depth, outer columns from the sides; the wave drifts behind ──
      all('.pat-card').forEach((el, i) => {
        const col = wide ? i % 3 : 1;
        enter(el, { y: 110, x: (col - 1) * 60, scale: 0.9, rotationX: 14, transformPerspective: 1000 });
      });
      all('.pat-icon').forEach((el) => enter(el, { scale: 0.5, rotation: 20 }, 'top 92%', 'top 64%'));
      all('.pat-morning').forEach((el) => enter(el, { y: 50, scale: 0.96 }));
      const patWave = document.querySelector('.pat-wave');
      if (patWave) drift(patWave, document.getElementById('patterns')!, { yPercent: -40 }, { yPercent: 60 });

      // ── Personalised: a short pinned beat on large screens; the checklist ticks and the tone cycles ──
      const pers = document.getElementById('personalised');
      if (pers) {
        const items = all('.pers-item');
        const checks = all('.pers-check');
        const setTone = (p: number) => window.dispatchEvent(new CustomEvent('zeena:tone', { detail: Math.min(2, Math.floor(p * 3.2)) }));
        enter(pers.querySelector('.pers-panel')!, { y: 80, scale: 0.94, rotationY: wide ? -10 : 0, transformPerspective: 1200 }, 'top 98%', 'top 55%');
        // Settings cards only fade up into place (no free parallax, which made them overlap the tone card)
        all('.pers-mini').forEach((el, i) => enter(el, { y: 24 }, `top ${98 - i * 2}%`, `top ${75 - i * 3}%`));
        const persWave = pers.querySelector('.pers-wave');
        if (persWave) drift(persWave, pers, { yPercent: 25 }, { yPercent: -25 });

        if (roomy) {
          // The inner grid is pinned (it fits the screen; the section with its padding may not)
          const grid = pers.firstElementChild as HTMLElement;
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: grid,
              start: 'center center',
              end: '+=110%',
              pin: true,
              scrub: 0.6,
              anticipatePin: 1,
              onUpdate: (self) => setTone(self.progress),
            },
          });
          items.forEach((el, i) => tl.fromTo(el, { autoAlpha: 0.35, x: -14 }, { autoAlpha: 1, x: 0, duration: 0.3 }, i * 0.25));
          checks.forEach((el, i) => tl.fromTo(el, { scale: 0.3 }, { scale: 1, ease: 'back.out(2.5)', duration: 0.25 }, i * 0.25 + 0.05));
          tl.fromTo(pers.querySelector('.pers-nudge'), { y: 40, autoAlpha: 0.2 }, { y: 0, autoAlpha: 1, duration: 0.4 }, 0.6);
          tl.to({}, { duration: 0.2 });
        } else {
          items.forEach((el) => enter(el, { x: -24 }, 'top 95%', 'top 70%'));
          checks.forEach((el) => enter(el, { scale: 0.3 }, 'top 92%', 'top 70%'));
          enter(pers.querySelector('.pers-nudge')!, { y: 50 }, 'top 98%', 'top 70%');
          gsap.timeline({ scrollTrigger: { trigger: '.pers-tone', start: 'top 80%', end: 'bottom 20%', scrub: true, onUpdate: (self) => setTone(self.progress) } });
        }
      }

      // ── Privacy: the three cards converge from the sides; lines and pills follow ──
      all('.pv2-card').forEach((el, i) => {
        const side = wide ? i - 1 : 0;
        enter(el, { x: side * 90, y: wide ? 40 : 80, rotationY: side * -12, transformPerspective: 1200 }, 'top 98%', 'top 58%');
      });
      all('.pv2-li').forEach((el) => enter(el, { x: -18 }, 'top 94%', 'top 70%'));
      all('.pv2-pill').forEach((el, i) => enter(el, { y: 40, scale: 0.92 }, `top ${99 - (wide ? i * 2 : 0)}%`, `top ${74 - (wide ? i * 3 : 0)}%`));

      // ── Who it's for: cards rise, then keep a gentle staggered parallax ──
      const who = document.getElementById('who');
      all('.who-card').forEach((el, i) => {
        enter(el, { y: 100, scale: 0.95 }, wide ? `top ${100 - i * 3}%` : 'top 98%', wide ? `top ${62 - i * 4}%` : 'top 66%');
        if (wide && who) drift(el, who, { yPercent: (i - 1) * -8 }, { yPercent: (i - 1) * 8 });
      });
      all('.who-pill').forEach((el, i) => enter(el, { y: 24, scale: 0.9 }, `top ${99 - i * 2}%`, `top ${82 - i * 3}%`));

      // ── FAQ: questions slide in from alternating sides ──
      all('.faq-item').forEach((el, i) => enter(el, { x: (i % 2 ? 1 : -1) * (wide ? 50 : 14), y: 20 }, 'top 98%', 'top 76%'));

      // ── Closing CTA: the card opens up, the mark turns in, the wave drifts ──
      const cta = document.querySelector('.cta-card');
      if (cta) {
        gsap.fromTo(cta, { scale: 0.88, y: 80, borderRadius: 80 }, { scale: 1, y: 0, borderRadius: 36, ease: 'power1.out', scrollTrigger: { trigger: cta, start: 'top 98%', end: 'top 35%', scrub: 0.6 } });
        const icon = cta.querySelector('.cta-icon');
        if (icon) enter(icon, { scale: 0.5, rotation: -25, y: 30 }, 'top 85%', 'top 45%');
        const wave = cta.querySelector('.cta-wave');
        if (wave) drift(wave, cta, { yPercent: 40 }, { yPercent: -15 });
      }

      // Footer: must finish before the end of the page, so it starts as soon as it peeks in
      const footer = document.querySelector('.site-footer');
      if (footer) enter(footer, { y: 40 }, 'top bottom', 'top 88%');
    },
  );

  return () => mm.revert();
}
