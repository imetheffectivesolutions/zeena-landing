/** Brand images live in public/brand; BASE_URL keeps them working when the site is served from a sub-path. */

/** ZeenA wordmark (navy strokes, violet dot inside the "A"), as used in the desktop app. */
export function ZeenaWordmark({ className = '', light = false }: { className?: string; light?: boolean }) {
  return (
    <svg viewBox="36 28 932 234" className={className} role="img" aria-label="ZeenA" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="zeena-dot" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9F86F9" />
          <stop offset="1" stopColor="#6A45E3" />
        </linearGradient>
      </defs>
      <g fill="none" stroke={light ? '#FFFFFF' : '#1E1E5C'} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round">
        <path d="M50 40H238L48 250H240" />
        <path d="M257 185H387A65 63 0 1 0 372 225.5" />
        <path d="M413 185H543A65 63 0 1 0 528 225.5" />
        <path d="M576 124V250M576 185A62 62 0 0 1 700 185V250" />
        <path d="M728 250L845 42L960 250" />
      </g>
      <circle cx="850" cy="196" r="29" fill="url(#zeena-dot)" />
    </svg>
  );
}

/** The ZeenA app icon (the same artwork as the desktop app's icon), trimmed of its transparent margin. */
export function ZeenaMark({ size = 36 }: { size?: number }) {
  return (
    <span
      className="relative inline-block shrink-0 overflow-hidden rounded-[24%] bg-white shadow-[0_6px_18px_-6px_rgba(91,43,184,0.45)] ring-1 ring-[#ece7fb]"
      style={{ width: size, height: size }}
    >
      <img
        src={`${import.meta.env.BASE_URL}brand/zeena-icon-192.png`}
        alt=""
        width={size}
        height={size}
        className="absolute inset-0 h-full w-full max-w-none scale-[1.24] object-cover"
        decoding="async"
      />
    </span>
  );
}

/** KEPRAA Labs company logo (from the KEPRAA logo pack). */
export function KepraaLogo({ className = '' }: { className?: string }) {
  return <img src={`${import.meta.env.BASE_URL}brand/kepraa-labs.svg`} alt="KEPRAA Labs" className={className} decoding="async" />;
}
