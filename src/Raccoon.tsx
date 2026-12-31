import { useId } from 'react';

/** Pixel, the portfolio's orange raccoon buddy. Colours come from CSS variables so it follows the theme. */
export default function Raccoon({ className = '', item = 'laptop', sleeping = false }: { className?: string; item?: 'laptop' | 'letter' | 'none'; sleeping?: boolean }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg className={`raccoon ${className}`} viewBox="0 0 220 240" role="img" aria-label="Pixel the raccoon">
      <defs>
        <clipPath id={`tail-${id}`}>
          <path d="M146 204 C 200 200 222 156 206 112 C 197 88 174 92 177 114 C 182 150 168 176 136 184 Z" />
        </clipPath>
      </defs>

      {/* night extras, shown only in dark mode */}
      <g className="rc-night">
        <path d="M28 40 a16 16 0 1 0 18 22 a12 12 0 1 1 -18 -22 Z" fill="var(--rc-moon)" />
        <path d="M192 28 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 Z" fill="var(--rc-moon)" />
        <path d="M18 118 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z" fill="var(--rc-moon)" opacity=".8" />
      </g>

      {/* fluffy ringed tail */}
      <g className="rc-tail">
        <path d="M146 204 C 200 200 222 156 206 112 C 197 88 174 92 177 114 C 182 150 168 176 136 184 Z" fill="var(--rc-fur)" />
        <g clipPath={`url(#tail-${id})`} fill="var(--rc-dark)">
          <rect x="158" y="176" width="70" height="13" transform="rotate(-28 190 182)" />
          <rect x="166" y="144" width="70" height="13" transform="rotate(-50 200 150)" />
          <rect x="168" y="104" width="50" height="13" transform="rotate(-82 192 110)" />
        </g>
        <path d="M200 100 q8 6 6 16" fill="none" stroke="var(--rc-cream)" strokeWidth="5" strokeLinecap="round" opacity=".9" />
      </g>

      {/* body */}
      <ellipse cx="110" cy="192" rx="50" ry="44" fill="var(--rc-fur)" />
      <ellipse cx="110" cy="202" rx="32" ry="30" fill="var(--rc-cream)" />

      {/* waving arm */}
      <g className="rc-wave">
        <ellipse cx="166" cy="150" rx="13" ry="24" fill="var(--rc-fur)" transform="rotate(30 166 150)" />
        <circle cx="176" cy="132" r="11" fill="var(--rc-dark)" />
        <circle cx="173" cy="129" r="2.4" fill="var(--rc-pink)" />
        <circle cx="179" cy="128" r="2.4" fill="var(--rc-pink)" />
      </g>

      {/* ears */}
      <path d="M44 72 Q38 26 70 30 Q84 40 86 58 Z" fill="var(--rc-fur)" />
      <path d="M52 66 Q50 40 68 40 Q76 46 78 58 Z" fill="var(--rc-pink)" />
      <path d="M176 72 Q182 26 150 30 Q136 40 134 58 Z" fill="var(--rc-fur)" />
      <path d="M168 66 Q170 40 152 40 Q144 46 142 58 Z" fill="var(--rc-pink)" />
      <path d="M44 72 Q38 26 70 30 L62 36 Q48 40 50 70 Z" fill="var(--rc-dark)" opacity=".5" />
      <path d="M176 72 Q182 26 150 30 L158 36 Q172 40 170 70 Z" fill="var(--rc-dark)" opacity=".5" />

      {/* head */}
      <ellipse cx="110" cy="108" rx="68" ry="56" fill="var(--rc-fur)" />
      {/* fluffy fringe */}
      <path d="M86 58 Q94 72 100 60 Q106 76 112 60 Q118 74 124 58 Q118 50 104 50 Q92 50 86 58 Z" fill="var(--rc-fur-light)" />
      {/* cheek fluff */}
      <path d="M44 116 l-10 6 9 3 -6 8 11 -2" fill="var(--rc-fur)" />
      <path d="M176 116 l10 6 -9 3 6 8 -11 -2" fill="var(--rc-fur)" />
      {/* cream face */}
      <ellipse cx="84" cy="126" rx="32" ry="25" fill="var(--rc-cream)" />
      <ellipse cx="136" cy="126" rx="32" ry="25" fill="var(--rc-cream)" />

      {/* bandit mask */}
      <ellipse cx="82" cy="106" rx="24" ry="16" fill="var(--rc-dark)" transform="rotate(-10 82 106)" />
      <ellipse cx="138" cy="106" rx="24" ry="16" fill="var(--rc-dark)" transform="rotate(10 138 106)" />

      {/* soft round eyes, or closed when asleep */}
      {sleeping ? (
        <g fill="none" stroke="var(--rc-eye)" strokeWidth="3" strokeLinecap="round">
          <path d="M76 107 Q84 113 92 107" />
          <path d="M128 107 Q136 113 144 107" />
        </g>
      ) : (
      <g className="rc-eyes">
        <circle cx="84" cy="106" r="8.5" fill="var(--rc-eye)" />
        <circle cx="136" cy="106" r="8.5" fill="var(--rc-eye)" />
        <circle cx="87" cy="103" r="3.2" fill="#fff" />
        <circle cx="139" cy="103" r="3.2" fill="#fff" />
        <circle cx="81.5" cy="109" r="1.3" fill="#fff" opacity=".8" />
        <circle cx="133.5" cy="109" r="1.3" fill="#fff" opacity=".8" />
      </g>
      )}

      {/* blush, nose, smile */}
      <ellipse cx="64" cy="132" rx="10" ry="6" fill="var(--rc-blush)" />
      <ellipse cx="156" cy="132" rx="10" ry="6" fill="var(--rc-blush)" />
      <path d="M103 124 Q110 120 117 124 Q114 131 110 131 Q106 131 103 124 Z" fill="var(--rc-eye)" />
      <path d="M101 135 Q105.5 141 110 135 Q114.5 141 119 135" fill="none" stroke="var(--rc-eye)" strokeWidth="2.6" strokeLinecap="round" />

      {/* ribbon bow at the neck */}
      <g className="rc-bow" transform="translate(110 160)">
        <path d="M-4 4 L-14 24 L-8 22 L-5 28 Z" fill="var(--rc-bow-dark)" />
        <path d="M4 4 L14 24 L8 22 L5 28 Z" fill="var(--rc-bow-dark)" />
        <path d="M0 0 C -10 -14 -30 -12 -28 0 C -30 12 -10 14 0 0 Z" fill="var(--rc-bow)" />
        <path d="M0 0 C 10 -14 30 -12 28 0 C 30 12 10 14 0 0 Z" fill="var(--rc-bow)" />
        <path d="M-6 -4 C -14 -8 -22 -6 -22 -1" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".55" />
        <rect x="-6" y="-7" width="12" height="14" rx="5" fill="var(--rc-bow-dark)" />
      </g>

      {item === 'letter' && (
        <g className="rc-letter">
          <rect x="70" y="186" width="80" height="54" rx="7" fill="var(--rc-letter)" />
          <path d="M72 190 L110 216 L148 190" fill="none" stroke="var(--rc-letter-line)" strokeWidth="3" strokeLinejoin="round" />
          <path d="M110 214 c-3.2 -4 -9.6 -1.4 -6.8 3.2 l6.8 6.2 6.8 -6.2 c2.8 -4.6 -3.6 -7.2 -6.8 -3.2 Z" fill="var(--rc-bow-dark)" />
          <circle cx="62" cy="206" r="11" fill="var(--rc-dark)" />
          <circle cx="158" cy="206" r="11" fill="var(--rc-dark)" />
        </g>
      )}

      {item === 'laptop' && (
        <g className="rc-laptop">
          <rect x="66" y="190" width="88" height="50" rx="9" fill="var(--rc-laptop)" />
          <text x="110" y="222" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontWeight="600" fontSize="18" fill="var(--rc-code)">
            {'</>'}
          </text>
          <path d="M138 198 c-2.4 -3 -7 -1 -5 2.4 l5 4.6 5 -4.6 c2 -3.4 -2.6 -5.4 -5 -2.4 Z" fill="var(--rc-bow)" />
          <circle cx="56" cy="204" r="11" fill="var(--rc-dark)" />
        </g>
      )}
    </svg>
  );
}
