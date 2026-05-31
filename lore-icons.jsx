// EVRYWHR — hand-drawn lore icons (illustrated, textured, flat-fill).
// One unique icon per fragment id. Rendered inside the floating lore nodes
// and the opened fragment panel. Style: wobbly dark outline (roughen filter),
// flat brand-colour fills, stipple texture, occasional coral pop.

(function () {
  const INK = "#2c3528";
  const GRN = "#9FB83C";   // lime moss, deepened for legibility on cream
  const GRN2 = "#6E8C3A";  // deeper green
  const BLU = "#1E8FB0";   // teal-blue
  const CRM = "#F4F1E6";   // cream highlight
  const COR = "#E07A52";   // coral pop (like the cactus flowers)

  // shared stroke props
  const S = { stroke: INK, strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round" };
  const dot = (x, y, r = 0.8, fill = INK) => <circle cx={x} cy={y} r={r} fill={fill} />;

  // per-icon shape builders (viewBox 0 0 48 48)
  const SHAPES = {
    // ☉ Origin — a little sun / dawn
    origin: (
      <g>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => {
          const r1 = 14, r2 = 19, rad = (a * Math.PI) / 180;
          return <line key={i} x1={24 + r1 * Math.cos(rad)} y1={24 + r1 * Math.sin(rad)}
            x2={24 + r2 * Math.cos(rad)} y2={24 + r2 * Math.sin(rad)} {...S} />;
        })}
        <circle cx="24" cy="24" r="10" fill={GRN} {...S} />
        {dot(20, 22)}{dot(27, 21)}{dot(24, 26)}{dot(21, 27)}
        <circle cx="30" cy="18" r="1.7" fill={COR} {...S} strokeWidth="1.4" />
      </g>
    ),
    // ⚐ The Crew — two little travellers
    crew: (
      <g>
        <path d="M9 41 v-7 a7 7 0 0 1 14 0 v7 z" fill={BLU} {...S} />
        <circle cx="16" cy="16" r="5.5" fill={BLU} {...S} />
        <path d="M25 42 v-6 a6.5 6.5 0 0 1 13 0 v6 z" fill={GRN} {...S} />
        <circle cx="31.5" cy="20" r="5" fill={GRN} {...S} />
        {dot(14, 34)}{dot(19, 37)}{dot(31, 36)}{dot(35, 33)}
        <path d="M27 17 q4 -3 8 0" fill="none" {...S} strokeWidth="1.6" stroke={COR} />
      </g>
    ),
    // ♪ Frequencies — a cassette tape
    frequencies: (
      <g>
        <rect x="7" y="14" width="34" height="21" rx="3.5" fill={BLU} {...S} />
        <rect x="12" y="17.5" width="24" height="7" rx="1.5" fill={CRM} {...S} strokeWidth="1.6" />
        <circle cx="18" cy="29" r="3.4" fill={CRM} {...S} strokeWidth="1.6" />
        <circle cx="30" cy="29" r="3.4" fill={CRM} {...S} strokeWidth="1.6" />
        {dot(18, 29, 0.9)}{dot(30, 29, 0.9)}
        <line x1="21.5" y1="29" x2="26.5" y2="29" {...S} strokeWidth="1.4" />
        {dot(15, 21, 0.7, COR)}
      </g>
    ),
    // ✦ Manifesto — a pennant flag staked in the ground
    manifesto: (
      <g>
        <line x1="15" y1="9" x2="15" y2="42" {...S} />
        <path d="M15 10 q12 1 21 5 q-10 4 -21 6 z" fill={GRN} {...S} />
        <path d="M9 42 q6 -2 12 0" fill="none" {...S} strokeWidth="1.6" />
        {dot(22, 15)}{dot(28, 16)}{dot(24, 19)}
        <circle cx="31" cy="15" r="1.8" fill={COR} {...S} strokeWidth="1.3" />
      </g>
    ),
    // ✎ Field Notes — a little notebook
    fieldnotes: (
      <g>
        <rect x="13" y="9" width="23" height="30" rx="2.5" fill={CRM} {...S} />
        <line x1="20" y1="9" x2="20" y2="39" {...S} strokeWidth="1.6" />
        {[14, 20, 26, 32].map((y, i) => <line key={i} x1="24" y1={y + 1} x2="32" y2={y + 1} {...S} strokeWidth="1.3" />)}
        {[13, 19, 25, 31].map((y, i) => <path key={i} d={`M11 ${y + 1} h5`} {...S} strokeWidth="1.4" />)}
        <path d="M30 9 v8 l3 -2.5 l3 2.5 v-8" fill={COR} {...S} strokeWidth="1.5" />
      </g>
    ),
    // ⊕ The Map — a folded map with a route + pin
    map: (
      <g>
        <path d="M8 14 l11 -3 l10 3 l11 -3 v23 l-11 3 l-10 -3 l-11 3 z" fill={CRM} {...S} />
        <path d="M19 11 v23" {...S} strokeWidth="1.4" />
        <path d="M29 14 v23" {...S} strokeWidth="1.4" />
        <path d="M12 30 q4 -6 9 -4 q5 2 8 -5" fill="none" stroke={BLU} strokeWidth="1.7"
          strokeLinecap="round" strokeDasharray="0.5 3" />
        <path d="M31 18 a3.2 3.2 0 1 1 -0.01 0 m0.01 6 v3" fill={COR} {...S} strokeWidth="1.4" />
      </g>
    ),
    // ❍ Rituals — a steaming mug (the road coffee)
    rituals: (
      <g>
        <path d="M27 8 q-3 3 0 6 M32 8 q-3 3 0 6" fill="none" {...S} strokeWidth="1.6" />
        <path d="M13 20 h22 v9 a6 6 0 0 1 -6 6 h-10 a6 6 0 0 1 -6 -6 z" fill={BLU} {...S} />
        <path d="M35 22 a5 5 0 0 1 0 9" fill="none" {...S} />
        {dot(20, 27, 0.9, CRM)}{dot(26, 30, 0.9, CRM)}{dot(23, 24, 0.9, CRM)}
      </g>
    ),
    // ▷ The Reel — a film reel with a strip tail
    reel: (
      <g>
        <circle cx="22" cy="22" r="13" fill={BLU} {...S} />
        <circle cx="22" cy="22" r="3.2" fill={CRM} {...S} strokeWidth="1.6" />
        {[[22, 13], [31, 22], [22, 31], [13, 22]].map(([x, y], i) =>
          <circle key={i} cx={x} cy={y} r="2.6" fill={CRM} {...S} strokeWidth="1.5" />)}
        <path d="M33 30 q6 2 6 8 h-9" fill={GRN} {...S} />
        {dot(35, 35, 0.8, INK)}
      </g>
    )
  };

  function LoreIcon({ id, size = 44 }) {
    const fid = `rough-${id}`;
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none"
        style={{ display: "block", overflow: "visible" }}>
        <defs>
          <filter id={fid} x="-25%" y="-25%" width="150%" height="150%">
            <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="7" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="1.6" />
          </filter>
        </defs>
        <g filter={`url(#${fid})`}>{SHAPES[id] || SHAPES.origin}</g>
      </svg>
    );
  }

  window.LoreIcon = LoreIcon;
})();
