/** Soft layered purple ribbon (original artwork). Purely decorative. */
export function Wave({ className = '', id = 'w' }: { className?: string; id?: string }) {
  const strands = Array.from({ length: 9 }, (_, i) => i);
  return (
    <svg className={className} viewBox="0 0 1440 420" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-a`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#c4a5ff" stopOpacity="0.05" />
          <stop offset="0.35" stopColor="#8b5cf6" stopOpacity="0.55" />
          <stop offset="0.7" stopColor="#a855f7" stopOpacity="0.45" />
          <stop offset="1" stopColor="#e9d5ff" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id={`${id}-b`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#ede9fe" stopOpacity="0.1" />
          <stop offset="0.5" stopColor="#c084fc" stopOpacity="0.28" />
          <stop offset="1" stopColor="#f5d0fe" stopOpacity="0.08" />
        </linearGradient>
      </defs>
      <path d="M0 140C240 330 420 360 660 280S1080 90 1440 170V300C1120 230 920 380 650 360S220 250 0 260Z" fill={`url(#${id}-b)`} />
      {strands.map((i) => (
        <path
          key={i}
          d={`M0 ${120 + i * 9}C ${260 + i * 6} ${340 - i * 10} ${470 - i * 4} ${330 + i * 6} ${700 + i * 3} ${250 - i * 4}S ${1110 - i * 8} ${90 + i * 9} 1440 ${150 + i * 5}`}
          fill="none"
          stroke={`url(#${id}-a)`}
          strokeWidth={i % 3 === 0 ? 1.6 : 0.9}
          opacity={0.35 + (i % 4) * 0.12}
        />
      ))}
    </svg>
  );
}
