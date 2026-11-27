/**
 * Brand-guided vector illustrations:
 * Chocolate (#2A1511) outlines, soft shapes, roses, gold details, glossy finishes.
 */

export function HeroCenterpiece({ activeKey = 'cakes', className = '' }) {
  if (activeKey === 'pastries') {
    return (
      <svg
        viewBox="0 0 320 340"
        fill="none"
        className={`artwork-refined w-full h-auto ${className}`}
        role="img"
        aria-label="DreammakersVilla golden pastry tower"
      >
        {/* Warm pedestal */}
        <path
          d="M52 292 H268 L280 340 H40 Z"
          fill="#FF6A3D"
          stroke="#2A1511"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <ellipse cx="160" cy="292" rx="112" ry="18" fill="#FFF9F6" stroke="#2A1511" strokeWidth="3.2" />

        {/* Back meat pie */}
        <path
          d="M66 266 C66 198 188 198 188 266 C188 282 160 288 127 288 C94 288 66 282 66 266 Z"
          fill="#F4B752"
          stroke="#2A1511"
          strokeWidth="3.2"
        />
        <path d="M74 266 C94 277 160 277 180 266" stroke="#2A1511" strokeWidth="2.6" strokeDasharray="6 6" strokeLinecap="round" />

        {/* Stacked glazed doughnuts */}
        <g transform="translate(185, 224)">
          <circle cx="0" cy="0" r="54" fill="#F4B752" stroke="#2A1511" strokeWidth="3.2" />
          <circle cx="0" cy="-6" r="51" fill="#F6B9C6" stroke="#2A1511" strokeWidth="3" />
          <circle cx="0" cy="-6" r="16" fill="#FFF9F6" stroke="#2A1511" strokeWidth="3" />
          <line x1="-26" y1="-28" x2="-15" y2="-35" stroke="#FFE24A" strokeWidth="5" strokeLinecap="round" />
          <line x1="22" y1="-28" x2="32" y2="-20" stroke="#5A2A8C" strokeWidth="5" strokeLinecap="round" />
        </g>

        {/* Top cinnamon swirl */}
        <g transform="translate(142, 134)">
          <circle cx="0" cy="0" r="48" fill="#E8A24A" stroke="#2A1511" strokeWidth="3.2" />
          <path
            d="M0 0 C6 -10 22 -8 24 6 C26 22 4 32 -14 24 C-32 16 -34 -14 -14 -28 C8 -42 36 -28 40 -2"
            stroke="#2A1511"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path d="M-24 -20 C-10 -34 16 -34 26 -16" stroke="#FFF9F6" strokeWidth="6" strokeLinecap="round" opacity="0.85" />
        </g>

        {/* Gold sparkle */}
        <path d="M62 128 L68 112 L74 128 L90 134 L74 140 L68 156 L62 140 L46 134 Z" fill="#FFE24A" stroke="#2A1511" strokeWidth="2.5" />
      </svg>
    );
  }

  if (activeKey === 'foods') {
    return (
      <svg
        viewBox="0 0 320 340"
        fill="none"
        className={`artwork-refined w-full h-auto ${className}`}
        role="img"
        aria-label="DreammakersVilla hearty smoky jollof and soup bowl"
      >
        {/* Steam */}
        <path d="M116 94 C106 72 126 56 116 34" stroke="#2A1511" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M160 84 C150 62 170 46 160 24" stroke="#2A1511" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M204 94 C194 72 214 56 204 34" stroke="#2A1511" strokeWidth="3.2" strokeLinecap="round" />

        {/* Jollof & plantain mound */}
        <path d="M62 198 C82 122 238 122 258 198 Z" fill="#FF6A3D" stroke="#2A1511" strokeWidth="3.2" />
        {/* Grilled chicken & garnishes */}
        <ellipse cx="192" cy="162" rx="28" ry="18" transform="rotate(-14 192 162)" fill="#8B3E2F" stroke="#2A1511" strokeWidth="3" />
        <ellipse cx="122" cy="172" rx="18" ry="11" transform="rotate(18 122 172)" fill="#FFE24A" stroke="#2A1511" strokeWidth="2.6" />
        <circle cx="152" cy="156" r="10" fill="#2E6B45" stroke="#2A1511" strokeWidth="2.5" />

        {/* Bold bowl */}
        <path
          d="M46 198 H274 C274 268 223 306 160 306 C97 306 46 268 46 198 Z"
          fill="#FFF9F6"
          stroke="#2A1511"
          strokeWidth="3.2"
        />
        <path d="M66 226 H254" stroke="#A9D6DF" strokeWidth="10" strokeLinecap="round" />
        <path d="M66 226 H254" stroke="#2A1511" strokeWidth="2.6" />
        <path d="M98 306 H222 L236 340 H84 Z" fill="#2E6B45" stroke="#2A1511" strokeWidth="3.2" strokeLinejoin="round" />
      </svg>
    );
  }

  if (activeKey === 'events') {
    return (
      <svg
        viewBox="0 0 320 340"
        fill="none"
        className={`artwork-refined w-full h-auto ${className}`}
        role="img"
        aria-label="DreammakersVilla celebration tiered wedding and event cake"
      >
        {/* Stand */}
        <path d="M134 294 H186 L204 340 H116 Z" fill="#D4AF37" stroke="#2A1511" strokeWidth="3.2" strokeLinejoin="round" />
        <ellipse cx="160" cy="292" rx="110" ry="16" fill="#FFF9F6" stroke="#2A1511" strokeWidth="3.2" />

        {/* Bottom tier */}
        <path d="M68 202 H252 V282 C252 291 211 296 160 296 C109 296 68 291 68 282 Z" fill="#FFF9F6" stroke="#2A1511" strokeWidth="3.2" />
        <ellipse cx="160" cy="202" rx="92" ry="15" fill="#FBEFE9" stroke="#2A1511" strokeWidth="3.2" />
        <path d="M68 262 C110 272 210 272 252 262" stroke="#D4AF37" strokeWidth="7" />

        {/* Middle tier */}
        <path d="M92 126 H228 V196 C228 203 198 208 160 208 C122 208 92 203 92 196 Z" fill="#F6B9C6" stroke="#2A1511" strokeWidth="3.2" />
        <ellipse cx="160" cy="126" rx="68" ry="13" fill="#FCE0E6" stroke="#2A1511" strokeWidth="3.2" />

        {/* Top tier */}
        <path d="M116 68 H204 V120 C204 126 184 130 160 130 C136 130 116 126 116 120 Z" fill="#FFE24A" stroke="#2A1511" strokeWidth="3.2" />
        <ellipse cx="160" cy="68" rx="44" ry="10" fill="#FFF5AE" stroke="#2A1511" strokeWidth="3.2" />

        {/* Floral topper */}
        <circle cx="136" cy="54" r="14" fill="#EA4E77" stroke="#2A1511" strokeWidth="2.8" />
        <circle cx="162" cy="46" r="17" fill="#FF6A3D" stroke="#2A1511" strokeWidth="2.8" />
        <circle cx="188" cy="55" r="13" fill="#FFF9F6" stroke="#2A1511" strokeWidth="2.8" />
      </svg>
    );
  }

  // Default: tall signature DreammakersVilla celebration hero cake
  return (
    <svg
      viewBox="0 0 320 340"
      fill="none"
      className={`artwork-refined w-full h-auto ${className}`}
      role="img"
      aria-label="DreammakersVilla signature two-tone celebration cake with gold and rose toppers"
    >
      {/* Pedestal Cup / Stand */}
      <path
        d="M84 268 H236 L252 340 H68 Z"
        fill="#5A2A8C"
        stroke="#2A1511"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <text
        x="160"
        y="314"
        textAnchor="middle"
        fill="#FFE24A"
        fontSize="16"
        fontWeight="900"
        letterSpacing="2"
        fontFamily="Archivo Black, sans-serif"
      >
        DREAMMAKERS
      </text>

      {/* Cake plate */}
      <ellipse cx="160" cy="264" rx="120" ry="19" fill="#FFF9F6" stroke="#2A1511" strokeWidth="3.2" />
      <ellipse cx="160" cy="259" rx="94" ry="12" fill="#FBEFE9" opacity="0.7" />

      {/* Bottom Cake Tier (Rich Berry Pink) */}
      <path
        d="M72 178 H248 V252 C248 261 209 268 160 268 C111 268 72 261 72 252 Z"
        fill="#EA4E77"
        stroke="#2A1511"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />

      {/* Upper Cake Tier (Blush Pink) */}
      <path
        d="M72 114 H248 V180 H72 Z"
        fill="#F6B9C6"
        stroke="#2A1511"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />

      {/* Glossy Chocolate/Cream Drip */}
      <path
        d="M72 114 H248 V136 C244 148 230 148 226 134 C222 156 204 158 200 136 C194 148 178 148 174 134 C168 160 148 162 144 134 C138 148 122 148 118 134 C112 154 94 154 90 134 C84 144 74 142 72 134 Z"
        fill="#FFF9F6"
        stroke="#2A1511"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />

      {/* Cake Top */}
      <ellipse cx="160" cy="114" rx="88" ry="19" fill="#FCE0E6" stroke="#2A1511" strokeWidth="3.2" />

      {/* Glossy highlights */}
      <path d="M90 156 V240" stroke="#FFF9F6" strokeWidth="5" strokeLinecap="round" opacity="0.55" />

      {/* Left Gold Swirl */}
      <g transform="translate(94, 96)">
        <circle cx="0" cy="0" r="15" fill="#FFE24A" stroke="#2A1511" strokeWidth="2.8" />
        <circle cx="0" cy="0" r="9" fill="none" stroke="#2A1511" strokeWidth="2" />
        <circle cx="0" cy="0" r="3.5" fill="#D4AF37" stroke="#2A1511" strokeWidth="1.8" />
      </g>

      {/* Center-left Peach Rose */}
      <g transform="translate(136, 82)">
        <circle cx="0" cy="0" r="27" fill="#FFCA9F" stroke="#2A1511" strokeWidth="3" />
        <circle cx="0" cy="0" r="17" fill="none" stroke="#2A1511" strokeWidth="2.2" />
        <circle cx="0" cy="0" r="8" fill="none" stroke="#2A1511" strokeWidth="2.2" />
      </g>

      {/* Center-right Berry Rose */}
      <g transform="translate(196, 77)">
        <circle cx="0" cy="0" r="30" fill="#EA4E77" stroke="#2A1511" strokeWidth="3" />
        <circle cx="0" cy="0" r="19" fill="none" stroke="#2A1511" strokeWidth="2.2" />
        <circle cx="0" cy="0" r="8" fill="#FF6A3D" stroke="#2A1511" strokeWidth="2" />
      </g>

      {/* Right Gold Swirl */}
      <g transform="translate(232, 97)">
        <circle cx="0" cy="0" r="13" fill="#FFE24A" stroke="#2A1511" strokeWidth="2.8" />
        <circle cx="0" cy="0" r="6" fill="none" stroke="#2A1511" strokeWidth="2" />
      </g>

      {/* Festive Candle / Gold Sparkle */}
      <path d="M164 40 L169 24 L174 40 L190 45 L174 50 L169 66 L164 50 L148 45 Z" fill="#FFE24A" stroke="#2A1511" strokeWidth="2.4" />
    </svg>
  );
}

export function HeroCakeIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 280 230"
      fill="none"
      className={`artwork-refined w-full h-auto ${className}`}
      role="img"
      aria-label="Two-tone pink celebration cake with rose swirls on a white plate"
    >
      {/* Plate shadow */}
      <ellipse cx="140" cy="197" rx="108" ry="18" fill="#FFF9F6" stroke="#2A1511" strokeWidth="3" />
      <ellipse cx="140" cy="192" rx="84" ry="11" fill="#FBEFE9" opacity="0.65" />

      {/* Cake base (rich berry pink) */}
      <path
        d="M66 132 H214 V186 C214 194 181 200 140 200 C99 200 66 194 66 186 Z"
        fill="#EA4E77"
        stroke="#2A1511"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* Cake upper layer (blush pink) */}
      <path
        d="M66 84 H214 V134 H66 Z"
        fill="#F6B9C6"
        stroke="#2A1511"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* Cake top */}
      <ellipse cx="140" cy="84" rx="74" ry="16" fill="#FCE0E6" stroke="#2A1511" strokeWidth="3" />

      {/* Glossy highlight */}
      <path
        d="M82 97 V170"
        stroke="#FFF9F6"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.6"
      />

      {/* Left mini gold swirl */}
      <g transform="translate(82, 74)">
        <circle cx="0" cy="0" r="11" fill="#FFE24A" stroke="#2A1511" strokeWidth="2.5" />
        <circle cx="0" cy="0" r="7" fill="none" stroke="#2A1511" strokeWidth="1.8" />
        <circle cx="0" cy="0" r="3" fill="#D4AF37" stroke="#2A1511" strokeWidth="1.5" />
      </g>

      {/* Center-left peach rose */}
      <g transform="translate(119, 64)">
        <circle cx="0" cy="0" r="22" fill="#FFCA9F" stroke="#2A1511" strokeWidth="2.8" />
        <circle cx="0" cy="0" r="14" fill="none" stroke="#2A1511" strokeWidth="2" />
        <circle cx="0" cy="0" r="7" fill="none" stroke="#2A1511" strokeWidth="2" />
      </g>

      {/* Center-right berry rose */}
      <g transform="translate(173, 60)">
        <circle cx="0" cy="0" r="24" fill="#EA4E77" stroke="#2A1511" strokeWidth="2.8" />
        <circle cx="0" cy="0" r="15" fill="none" stroke="#2A1511" strokeWidth="2" />
        <circle cx="0" cy="0" r="7" fill="#FF6A3D" stroke="#2A1511" strokeWidth="1.8" />
      </g>

      {/* Right gold pearl swirl */}
      <g transform="translate(206, 75)">
        <circle cx="0" cy="0" r="10" fill="#FFE24A" stroke="#2A1511" strokeWidth="2.5" />
        <circle cx="0" cy="0" r="5" fill="none" stroke="#2A1511" strokeWidth="1.8" />
      </g>
    </svg>
  );
}

export function ProductArtwork({ variant = 'hero-cake', className = '' }) {
  if (variant === 'hero-cake') {
    return <HeroCakeIllustration className={className} />;
  }

  switch (variant) {
    case 'velvet-cake':
    case 'choco-cake': {
      const baseColor = variant === 'choco-cake' ? '#4A251D' : '#C93650';
      const topColor = variant === 'choco-cake' ? '#2A1511' : '#FFF9F6';
      return (
        <svg viewBox="0 0 220 180" fill="none" className={`artwork-refined w-full h-auto ${className}`}>
          <ellipse cx="110" cy="152" rx="80" ry="13" fill="#FFF9F6" stroke="#2A1511" strokeWidth="3" />
          <path
            d="M54 68 H166 V142 C166 149 141 153 110 153 C79 153 54 149 54 142 Z"
            fill={baseColor}
            stroke="#2A1511"
            strokeWidth="3"
          />
          {/* Drip */}
          <path
            d="M54 68 H166 V84 C166 92 154 92 152 84 C150 98 136 102 134 86 C130 96 116 96 114 82 C110 100 94 102 92 84 C88 94 74 92 72 82 C68 92 54 90 54 82 Z"
            fill={topColor}
            stroke="#2A1511"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <ellipse cx="110" cy="68" rx="56" ry="12" fill={topColor} stroke="#2A1511" strokeWidth="3" />
          {/* Gold details */}
          <circle cx="88" cy="57" r="9" fill="#FFE24A" stroke="#2A1511" strokeWidth="2.5" />
          <circle cx="112" cy="52" r="11" fill="#D4AF37" stroke="#2A1511" strokeWidth="2.5" />
          <circle cx="136" cy="57" r="9" fill="#FFE24A" stroke="#2A1511" strokeWidth="2.5" />
        </svg>
      );
    }

    case 'tiered-cake':
      return (
        <svg viewBox="0 0 220 180" fill="none" className={`artwork-refined w-full h-auto ${className}`}>
          <ellipse cx="110" cy="156" rx="84" ry="12" fill="#FFF9F6" stroke="#2A1511" strokeWidth="3" />
          {/* Bottom tier */}
          <path d="M52 104 H168 V148 C168 154 142 158 110 158 C78 158 52 154 52 148 Z" fill="#FFF9F6" stroke="#2A1511" strokeWidth="3" />
          <ellipse cx="110" cy="104" rx="58" ry="10" fill="#FBEFE9" stroke="#2A1511" strokeWidth="3" />
          {/* Gold ribbon */}
          <path d="M52 136 C82 142 138 142 168 136" stroke="#D4AF37" strokeWidth="5" />
          {/* Top tier */}
          <path d="M72 60 H148 V98 C148 103 131 106 110 106 C89 106 72 103 72 98 Z" fill="#F6B9C6" stroke="#2A1511" strokeWidth="3" />
          <ellipse cx="110" cy="60" rx="38" ry="9" fill="#FCE0E6" stroke="#2A1511" strokeWidth="3" />
          {/* Roses */}
          <circle cx="94" cy="49" r="9" fill="#EA4E77" stroke="#2A1511" strokeWidth="2.4" />
          <circle cx="112" cy="46" r="11" fill="#FFE24A" stroke="#2A1511" strokeWidth="2.4" />
          <circle cx="128" cy="50" r="8" fill="#FF6A3D" stroke="#2A1511" strokeWidth="2.4" />
        </svg>
      );

    case 'bento-cake':
    case 'cupcakes':
      return (
        <svg viewBox="0 0 220 180" fill="none" className={`artwork-refined w-full h-auto ${className}`}>
          {/* Bento / Box */}
          <rect x="44" y="96" width="132" height="54" rx="18" fill="#FFF9F6" stroke="#2A1511" strokeWidth="3" />
          <path d="M62 72 H158 V104 C158 112 136 116 110 116 C84 116 62 112 62 104 Z" fill="#FFE24A" stroke="#2A1511" strokeWidth="3" />
          <ellipse cx="110" cy="72" rx="48" ry="12" fill="#FFF5AE" stroke="#2A1511" strokeWidth="3" />
          <path d="M96 72 C100 62 108 62 110 68 C112 62 120 62 124 72 C120 80 110 85 110 85 C110 85 100 80 96 72 Z" fill="#EA4E77" stroke="#2A1511" strokeWidth="2.4" />
          <circle cx="78" cy="72" r="5" fill="#FF6A3D" stroke="#2A1511" strokeWidth="2" />
          <circle cx="142" cy="72" r="5" fill="#2E6B45" stroke="#2A1511" strokeWidth="2" />
        </svg>
      );

    case 'meat-pie':
    case 'sausage-roll':
    case 'cinnamon-bun':
      return (
        <svg viewBox="0 0 220 180" fill="none" className={`artwork-refined w-full h-auto ${className}`}>
          <ellipse cx="110" cy="142" rx="82" ry="14" fill="#FFF9F6" stroke="#2A1511" strokeWidth="3" />
          {/* Golden meat pie crescent */}
          <path
            d="M48 122 C48 76 172 76 172 122 C172 136 144 142 110 142 C76 142 48 136 48 122 Z"
            fill="#F4B752"
            stroke="#2A1511"
            strokeWidth="3"
          />
          <path
            d="M54 122 C74 132 146 132 166 122"
            stroke="#2A1511"
            strokeWidth="2.5"
            strokeDasharray="6 6"
            strokeLinecap="round"
          />
          <path d="M94 94 L102 106 M114 92 L120 105 M132 96 L136 107" stroke="#2A1511" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'doughnuts':
    case 'small-chops':
      return (
        <svg viewBox="0 0 220 180" fill="none" className={`artwork-refined w-full h-auto ${className}`}>
          {/* Back doughnut */}
          <circle cx="136" cy="84" r="38" fill="#F4B752" stroke="#2A1511" strokeWidth="3" />
          <circle cx="136" cy="80" r="36" fill="#FF6A3D" stroke="#2A1511" strokeWidth="2.8" />
          <circle cx="136" cy="80" r="12" fill="#FFF9F6" stroke="#2A1511" strokeWidth="2.8" />
          {/* Front doughnut */}
          <circle cx="88" cy="108" r="42" fill="#F4B752" stroke="#2A1511" strokeWidth="3" />
          <circle cx="88" cy="103" r="40" fill="#F6B9C6" stroke="#2A1511" strokeWidth="2.8" />
          <circle cx="88" cy="103" r="13" fill="#FFF9F6" stroke="#2A1511" strokeWidth="2.8" />
          {/* Sprinkles */}
          <line x1="66" y1="88" x2="74" y2="83" stroke="#FFE24A" strokeWidth="4" strokeLinecap="round" />
          <line x1="104" y1="84" x2="112" y2="90" stroke="#5A2A8C" strokeWidth="4" strokeLinecap="round" />
          <line x1="72" y1="126" x2="82" y2="128" stroke="#2E6B45" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'jollof-bowl':
    case 'soup-pot':
    case 'lunch-box':
      return (
        <svg viewBox="0 0 220 180" fill="none" className={`artwork-refined w-full h-auto ${className}`}>
          {/* Steam */}
          <path d="M84 44 C78 34 90 26 84 16" stroke="#2A1511" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M112 40 C106 30 118 22 112 12" stroke="#2A1511" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M140 44 C134 34 146 26 140 16" stroke="#2A1511" strokeWidth="2.8" strokeLinecap="round" />
          {/* Food mound */}
          <path d="M52 94 C66 56 154 56 168 94 Z" fill="#FF6A3D" stroke="#2A1511" strokeWidth="3" />
          <circle cx="94" cy="76" r="8" fill="#2E6B45" stroke="#2A1511" strokeWidth="2.2" />
          <circle cx="128" cy="78" r="9" fill="#FFE24A" stroke="#2A1511" strokeWidth="2.2" />
          {/* Bowl */}
          <path
            d="M42 94 H178 C178 134 148 156 110 156 C72 156 42 134 42 94 Z"
            fill="#FFF9F6"
            stroke="#2A1511"
            strokeWidth="3"
          />
          <path d="M62 156 H158" stroke="#2A1511" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'pizza':
      return (
        <svg viewBox="0 0 220 180" fill="none" className={`artwork-refined w-full h-auto ${className}`}>
          <circle cx="110" cy="95" r="62" fill="#F4B752" stroke="#2A1511" strokeWidth="3" />
          <circle cx="110" cy="95" r="50" fill="#FFE24A" stroke="#2A1511" strokeWidth="2.5" />
          <line x1="110" y1="33" x2="110" y2="157" stroke="#2A1511" strokeWidth="2" />
          <line x1="48" y1="95" x2="172" y2="95" stroke="#2A1511" strokeWidth="2" />
          <circle cx="88" cy="74" r="9" fill="#FF6A3D" stroke="#2A1511" strokeWidth="2.2" />
          <circle cx="132" cy="76" r="9" fill="#FF6A3D" stroke="#2A1511" strokeWidth="2.2" />
          <circle cx="90" cy="116" r="9" fill="#FF6A3D" stroke="#2A1511" strokeWidth="2.2" />
          <circle cx="132" cy="116" r="9" fill="#2E6B45" stroke="#2A1511" strokeWidth="2.2" />
        </svg>
      );

    case 'shawarma':
      return (
        <svg viewBox="0 0 220 180" fill="none" className={`artwork-refined w-full h-auto ${className}`}>
          <g transform="rotate(-18 110 95)">
            <rect x="46" y="68" width="128" height="54" rx="26" fill="#F4C78D" stroke="#2A1511" strokeWidth="3" />
            <path d="M98 68 L138 122 L174 114 L174 74 Z" fill="#FFF9F6" stroke="#2A1511" strokeWidth="2.8" strokeLinejoin="round" />
            <circle cx="72" cy="92" r="9" fill="#2E6B45" stroke="#2A1511" strokeWidth="2.2" />
            <circle cx="88" cy="84" r="8" fill="#FF6A3D" stroke="#2A1511" strokeWidth="2.2" />
            <circle cx="86" cy="102" r="7" fill="#FFE24A" stroke="#2A1511" strokeWidth="2.2" />
          </g>
        </svg>
      );

    case 'beverage':
      return (
        <svg viewBox="0 0 220 180" fill="none" className={`artwork-refined w-full h-auto ${className}`}>
          <path d="M132 28 L120 64" stroke="#FF6A3D" strokeWidth="7" strokeLinecap="round" />
          <path d="M132 28 L120 64" stroke="#2A1511" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M74 64 H146 L136 154 H84 Z" fill="#5A2A8C" stroke="#2A1511" strokeWidth="3" strokeLinejoin="round" />
          <ellipse cx="110" cy="64" rx="36" ry="9" fill="#F6B9C6" stroke="#2A1511" strokeWidth="3" />
          <circle cx="144" cy="62" r="14" fill="#FFE24A" stroke="#2A1511" strokeWidth="2.5" />
          <circle cx="100" cy="108" r="8" fill="#FFF9F6" opacity="0.6" />
          <circle cx="120" cy="126" r="6" fill="#FFF9F6" opacity="0.6" />
        </svg>
      );

    case 'ice-cream':
      return (
        <svg viewBox="0 0 220 180" fill="none" className={`artwork-refined w-full h-auto ${className}`}>
          <polygon points="84,96 136,96 110,162" fill="#F4B752" stroke="#2A1511" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="94" cy="84" r="24" fill="#F6B9C6" stroke="#2A1511" strokeWidth="3" />
          <circle cx="126" cy="84" r="24" fill="#FFF9F6" stroke="#2A1511" strokeWidth="3" />
          <circle cx="110" cy="58" r="24" fill="#FFE24A" stroke="#2A1511" strokeWidth="3" />
          <circle cx="110" cy="34" r="7" fill="#EA4E77" stroke="#2A1511" strokeWidth="2.4" />
        </svg>
      );

    case 'training':
      return (
        <svg viewBox="0 0 220 180" fill="none" className={`artwork-refined w-full h-auto ${className}`}>
          {/* Chef hat */}
          <path
            d="M72 86 C60 86 56 68 68 60 C66 44 86 34 100 44 C112 30 134 34 140 48 C154 50 158 70 144 78 L142 100 H78 Z"
            fill="#FFF9F6"
            stroke="#2A1511"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <line x1="78" y1="90" x2="142" y2="90" stroke="#2A1511" strokeWidth="2.5" />
          {/* Whisk & Piping badge */}
          <rect x="64" y="114" width="92" height="34" rx="12" fill="#FFE24A" stroke="#2A1511" strokeWidth="3" />
          <text x="110" y="136" textAnchor="middle" fill="#2A1511" fontSize="12" fontWeight="900" fontFamily="Inter, sans-serif">
            ACADEMY
          </text>
        </svg>
      );

    case 'events-party':
    default:
      return (
        <svg viewBox="0 0 220 180" fill="none" className={`artwork-refined w-full h-auto ${className}`}>
          {/* Bunting flags */}
          <path d="M24 38 Q110 62 196 38" stroke="#2A1511" strokeWidth="2.8" />
          <polygon points="44,44 64,48 52,66" fill="#FF6A3D" stroke="#2A1511" strokeWidth="2.4" />
          <polygon points="96,51 118,52 107,72" fill="#5A2A8C" stroke="#2A1511" strokeWidth="2.4" />
          <polygon points="150,48 172,44 162,66" fill="#2E6B45" stroke="#2A1511" strokeWidth="2.4" />
          {/* Cake stand & celebration cake */}
          <ellipse cx="110" cy="148" rx="64" ry="11" fill="#FFF9F6" stroke="#2A1511" strokeWidth="3" />
          <path d="M68 92 H152 V140 C152 146 133 149 110 149 C87 149 68 146 68 140 Z" fill="#F6B9C6" stroke="#2A1511" strokeWidth="3" />
          <ellipse cx="110" cy="92" rx="42" ry="9" fill="#FFF9F6" stroke="#2A1511" strokeWidth="3" />
          <rect x="106" y="66" width="8" height="22" rx="4" fill="#FFE24A" stroke="#2A1511" strokeWidth="2.4" />
          <path d="M110 52 C115 58 115 65 110 65 C105 65 105 58 110 52 Z" fill="#FF6A3D" stroke="#2A1511" strokeWidth="2" />
        </svg>
      );
  }
}

