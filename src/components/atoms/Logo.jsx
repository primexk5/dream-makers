import { useId } from 'react';

export function Logo({
  variant = 'badge',
  size = 'md',
  className = '',
}) {
  const uid = useId().replace(/:/g, '');

  if (variant === 'mono-cream') {
    const dim = size === 'sm' ? 40 : size === 'lg' ? 68 : 52;
    return (
      <svg
        width={dim}
        height={dim}
        viewBox="0 0 120 120"
        fill="none"
        className={className}
        role="img"
        aria-label="DreammakersVilla cream badge"
      >
        <circle cx="60" cy="60" r="56" stroke="#FBEFE9" strokeWidth="3.5" />
        <circle cx="60" cy="60" r="41" stroke="#FBEFE9" strokeWidth="1.5" strokeDasharray="3 3" />
        <defs>
            <path id={`dm-top-cream-${uid}`} d="M 16,60 A 44,44 0 1,1 104,60" />
        </defs>
        <text
          fill="#FBEFE9"
          fontSize="9"
          fontWeight="800"
          letterSpacing="1.6"
          fontFamily="Archivo Black, sans-serif"
        >
          <textPath href={`#dm-top-cream-${uid}`} startOffset="50%" textAnchor="middle">
            DREAMMAKERS VILLA
          </textPath>
        </text>
        {/* Chef hat */}
        <path
          d="M40 65 C33 65 30 55 37 50 C36 41 47 36 55 41 C61 34 73 36 77 44 C85 45 87 57 79 62 L77 73 L43 73 Z"
          stroke="#FBEFE9"
          strokeWidth="2.8"
          strokeLinejoin="round"
          fill="none"
        />
        <line x1="43" y1="68" x2="77" y2="68" stroke="#FBEFE9" strokeWidth="2.2" />
        <text
          x="60"
          y="96"
          textAnchor="middle"
          fill="#FBEFE9"
          fontSize="7.2"
          fontWeight="800"
          letterSpacing="1.3"
          fontFamily="Archivo Black, sans-serif"
        >
          CAKES &amp; EVENTS
        </text>
      </svg>
    );
  }

  if (variant === 'full') {
    return (
      <div
        className={`inline-flex flex-col items-center justify-center p-5 sm:p-6 ${className}`}
        role="img"
        aria-label="DreammakersVilla Cakes and Events"
      >
        <svg viewBox="0 0 320 195" className="w-full max-w-[290px] h-auto" fill="none">
          <defs>
            <linearGradient id={`dm-gold-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F5D77F" />
              <stop offset="50%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#9C7A1C" />
            </linearGradient>
            <path id={`dm-top-arc-${uid}`} d="M 114,72 A 46,46 0 1,1 206,72" />
          </defs>

          {/* Left flourish */}
          <path
            d="M36 122 C60 122, 74 114, 86 102 C92 96, 84 86, 76 92 C70 97, 77 106, 84 103 M62 122 C74 110, 88 112, 98 122"
            stroke={`url(#dm-gold-${uid})`}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M84 116 C92 108, 102 108, 106 116"
            stroke="#5A2A8C"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Right flourish */}
          <path
            d="M284 122 C260 122, 246 114, 234 102 C228 96, 236 86, 244 92 C250 97, 243 106, 236 103 M258 122 C246 110, 232 112, 222 122"
            stroke={`url(#dm-gold-${uid})`}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M236 116 C228 108, 218 108, 214 116"
            stroke="#5A2A8C"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Main Circular Badge */}
          <circle cx="160" cy="68" r="58" fill="#1F120F" stroke={`url(#dm-gold-${uid})`} strokeWidth="4" />
          <circle cx="160" cy="68" r="39" stroke={`url(#dm-gold-${uid})`} strokeWidth="1.6" />

          {/* Arched Badge Text */}
          <text
            fill="#FBEFE9"
            fontSize="9.2"
            fontWeight="800"
            letterSpacing="1.7"
            fontFamily="Archivo Black, sans-serif"
          >
            <textPath href={`#dm-top-arc-${uid}`} startOffset="50%" textAnchor="middle">
              DREAMMAKERS VILLA
            </textPath>
          </text>

          {/* Gold Chef Hat */}
          <path
            d="M140 72 C133 72 130 62 137 57 C136 48 147 43 155 48 C161 41 173 43 177 51 C185 52 187 64 179 69 L177 80 L143 80 Z"
            stroke={`url(#dm-gold-${uid})`}
            strokeWidth="2.8"
            strokeLinejoin="round"
            fill="#2A1511"
          />
          <line x1="143" y1="74" x2="177" y2="74" stroke={`url(#dm-gold-${uid})`} strokeWidth="2.2" />

          <text
            x="160"
            y="102"
            textAnchor="middle"
            fill={`url(#dm-gold-${uid})`}
            fontSize="6.8"
            fontWeight="800"
            letterSpacing="1.3"
            fontFamily="Archivo Black, sans-serif"
          >
            CAKES &amp; EVENTS
          </text>

          {/* Wordmark */}
          <text
            x="160"
            y="160"
            textAnchor="middle"
            fill="#3B1D4A"
            fontSize="29"
            fontWeight="700"
            fontFamily="Archivo Black, sans-serif"
          >
            DreammakersVilla
          </text>

          {/* Subtitle rule */}
          <line x1="36" y1="178" x2="94" y2="178" stroke={`url(#dm-gold-${uid})`} strokeWidth="1.8" />
          <text
            x="160"
            y="182"
            textAnchor="middle"
            fill="#8D6E26"
            fontSize="11.5"
            fontWeight="800"
            letterSpacing="2.8"
            fontFamily="Archivo Black, sans-serif"
          >
            CAKES AND EVENTS
          </text>
          <line x1="226" y1="178" x2="284" y2="178" stroke={`url(#dm-gold-${uid})`} strokeWidth="1.8" />
        </svg>
      </div>
    );
  }

  const dim = size === 'sm' ? 38 : size === 'lg' ? 60 : 46;
  return (
    <svg
      width={dim}
      height={dim}
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      role="img"
      aria-label="DreammakersVilla gold chef-hat badge"
    >
      <defs>
        <linearGradient id={`dm-gold-mini-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5D77F" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9C7A1C" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="56" fill="#2A1511" stroke={`url(#dm-gold-mini-${uid})`} strokeWidth="5" />
      <circle cx="60" cy="60" r="44" stroke={`url(#dm-gold-mini-${uid})`} strokeWidth="1.6" opacity="0.7" />
      <path
        d="M38 67 C30 67 27 56 35 50 C34 40 46 34 55 40 C62 32 75 34 79 43 C88 44 90 58 81 63 L79 77 L41 77 Z"
        stroke={`url(#dm-gold-mini-${uid})`}
        strokeWidth="3.5"
        strokeLinejoin="round"
        fill="#2A1511"
      />
      <line x1="41" y1="70" x2="79" y2="70" stroke={`url(#dm-gold-mini-${uid})`} strokeWidth="2.8" />
    </svg>
  );
}

