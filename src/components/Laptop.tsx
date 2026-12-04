import { forwardRef, useEffect, useRef, type ReactNode } from 'react';

/**
 * CSS-built laptop. The screen hosts a 1280 x 800 "desktop canvas" that is scaled to fit, so everything inside stays
 * crisp at any size and the camera can zoom without re-layout.
 */
export const Laptop = forwardRef<HTMLDivElement, { children: ReactNode; className?: string; screenClassName?: string }>(
  function Laptop({ children, className = '', screenClassName = '' }, ref) {
    const screenRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
      const el = screenRef.current;
      if (!el) return;
      const apply = () => el.style.setProperty('--s', String(el.offsetWidth / 1280));
      apply();
      const ro = new ResizeObserver(apply);
      ro.observe(el);
      return () => ro.disconnect();
    }, []);
    return (
      <div ref={ref} className={className}>
        <div className="laptop-lid" data-lid>
          <div ref={screenRef} className={`laptop-screen ${screenClassName}`} data-screen>
            <div className="canvas" aria-hidden="true">{children}</div>
          </div>
        </div>
        <div className="laptop-base" />
      </div>
    );
  },
);
