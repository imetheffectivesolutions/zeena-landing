import type { ComponentType, SVGProps } from 'react';
import { ZeenaWordmark } from './Logo';
import { ArrowRight, CloseIcon } from './Icons';

type Icon = ComponentType<SVGProps<SVGSVGElement> & { size?: number }>;

export interface NudgeCardProps {
  icon: Icon;
  lines: string[];
  label?: string;
  onDo?: () => void;
  onLater?: () => void;
  onNotNow?: () => void;
  className?: string;
  /** Static cards (inside the scroll story) are presentation only */
  interactive?: boolean;
}

/**
 * A visual recreation of ZeenA's nudge panel: wordmark, a soft icon tile, a short supportive message and the three
 * responses (Do it / Later / Not now). It is never connected to ZeenA's detection engine.
 */
export function NudgeCard({ icon: Icon, lines, label, onDo, onLater, onNotNow, className = '', interactive = false }: NudgeCardProps) {
  const Btn = interactive ? 'button' : 'span';
  return (
    <div
      className={`rounded-2xl border border-purple-100 bg-white p-4 shadow-[0_24px_60px_-20px_rgba(46,16,101,0.45)] ${className}`}
      role={interactive ? 'dialog' : undefined}
      aria-label={interactive ? `ZeenA nudge${label ? `: ${label}` : ''}` : undefined}
      aria-hidden={interactive ? undefined : true}
    >
      <div className="flex items-center justify-between">
        <div className="flex min-w-0 items-center gap-2">
          <ZeenaWordmark className="h-[18px] w-auto" />
          {label && <span className="truncate text-[11px] font-medium text-slate-500">{label}</span>}
        </div>
        <Btn
          {...(interactive ? { type: 'button', onClick: onNotNow, 'aria-label': 'Close (Not now)' } : {})}
          className="rounded-full p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
        >
          <CloseIcon size={14} />
        </Btn>
      </div>
      <div className="my-3 flex items-start gap-3.5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-purple-100 bg-[#F5F3FF] text-[#7C3AED]">
          <Icon size={22} />
        </div>
        <div className="flex-1 text-[14px] leading-snug">
          {lines.map((l, i) => (
            <p key={i} className={i === 0 ? 'font-medium text-slate-900' : 'mt-1 text-slate-600'}>
              {l}
            </p>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between gap-2">
        <Btn
          {...(interactive ? { type: 'button', onClick: onDo, 'aria-keyshortcuts': 'D' } : {})}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#7C3AED] px-3.5 py-1.5 text-[13px] font-medium text-white shadow-sm transition-colors hover:bg-[#6D28D9]"
        >
          Do it <ArrowRight size={14} />
        </Btn>
        <div className="flex items-center gap-1.5">
          <Btn
            {...(interactive ? { type: 'button', onClick: onLater, 'aria-keyshortcuts': 'L' } : {})}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-[13px] font-medium text-slate-700 transition-colors hover:bg-slate-100"
          >
            Later
          </Btn>
          <Btn
            {...(interactive ? { type: 'button', onClick: onNotNow, 'aria-keyshortcuts': 'N' } : {})}
            className="rounded-xl px-2.5 py-1.5 text-[13px] font-medium text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-700"
          >
            Not now
          </Btn>
        </div>
      </div>
    </div>
  );
}
