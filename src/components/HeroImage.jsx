// src/components/HeroImage.jsx

export default function HeroImage({ theme }) {
  const { from, via, to, accent } = theme;

  return (
    <svg
      viewBox="0 0 900 240"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      style={{ width: "100%", height: "100%", display: "block" }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hg-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor={from} />
          <stop offset="55%"  stopColor={via}  />
          <stop offset="100%" stopColor={to}   />
        </linearGradient>
        <linearGradient id="hg-mtn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="rgba(255,255,255,0.18)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.45)" />
        </linearGradient>
        <linearGradient id="hg-tri" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"   stopColor={via}  stopOpacity="0.95" />
          <stop offset="100%" stopColor={from} stopOpacity="0.98" />
        </linearGradient>
      </defs>

      {/* Sky */}
      <rect width="900" height="240" fill="url(#hg-sky)" />

      {/* Stars */}
      {[55,115,195,270,365,475,545,645,745,820,870].map((x, i) => (
        <circle key={i} cx={x} cy={12 + (i % 4) * 11}
          r={1 + (i % 2) * 0.8} fill="white" opacity={0.3 + (i % 5) * 0.08} />
      ))}

      {/* Moon glow */}
      <circle cx="810" cy="42" r="24" fill={accent} opacity="0.13" />
      <circle cx="810" cy="42" r="14" fill={accent} opacity="0.22" />

      {/* Far mountains */}
      <polygon
        points="0,240 0,140 110,60 240,95 390,28 555,88 700,48 900,105 900,240"
        fill="url(#hg-mtn)" opacity="0.55"
      />
      {/* Mid mountains */}
      <polygon
        points="0,240 0,165 140,120 290,80 440,135 590,82 750,125 900,98 900,240"
        fill="rgba(0,0,0,0.22)"
      />
      {/* Foreground ridge */}
      <polygon
        points="0,240 0,195 160,165 310,148 460,172 620,150 800,168 900,158 900,240"
        fill="rgba(0,0,0,0.42)"
      />

      {/* Snow peaks */}
      <polygon points="388,28 414,72 362,72" fill="white" opacity="0.72" />
      <polygon points="700,48 720,84 680,84" fill="white" opacity="0.55" />
      <polygon points="110,60 128,90  92,90" fill="white" opacity="0.45" />

      {/* Signature geometric triangle overlay */}
      <polygon points="0,240 680,240 680,145 380,72" fill="url(#hg-tri)" opacity="0.88" />
      <polygon points="0,240 0,152 310,80 490,118"   fill="url(#hg-tri)" opacity="0.82" />

      {/* Spiral binding holes */}
      {Array.from({ length: 20 }, (_, i) => (
        <ellipse key={i} cx={40 + i * 42} cy={6} rx={7} ry={5}
          fill="rgba(160,160,160,0.45)" stroke="rgba(200,200,200,0.55)" strokeWidth="0.8" />
      ))}
    </svg>
  );
}
