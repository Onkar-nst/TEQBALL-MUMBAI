// Back view of a club jersey with the athlete's surname across the shoulders.
// Used on athlete profiles in place of a photo. Pure SVG, no data beyond the name.
export default function Jersey({ surname, uid }: { surname: string; uid: string }) {
  const name = surname.toUpperCase();
  // Shrink long surnames so they always fit across the back (~220 units wide).
  const fontSize = Math.min(50, Math.round(230 / (Math.max(name.length, 1) * 0.5)));
  const clip = `jersey-body-${uid}`;
  const shade = `jersey-shade-${uid}`;
  const body = "M122 42 Q200 72 278 42 L350 70 L396 166 L336 192 L331 410 Q200 428 69 410 L64 192 L4 166 L50 70 Z";
  return (
    <svg className="jersey" viewBox="0 0 400 440" role="img" aria-label={`${surname} team jersey`}>
      <defs>
        <clipPath id={clip}><path d={body} /></clipPath>
        <linearGradient id={shade} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.09" />
          <stop offset="0.55" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.35" />
        </linearGradient>
      </defs>

      <path d={body} className="j-body" />
      <g clipPath={`url(#${clip})`}>
        {/* red shoulder panels and side panels */}
        <path d="M50 70 L122 42 L132 52 L66 82 L20 160 L4 166 Z" className="j-red" />
        <path d="M350 70 L278 42 L268 52 L334 82 L380 160 L396 166 Z" className="j-red" />
        <path d="M64 192 L84 196 L82 420 L60 420 Z" className="j-red" />
        <path d="M336 192 L316 196 L318 420 L340 420 Z" className="j-red" />
        {/* sleeve cuffs */}
        <path d="M4 166 L64 192 L60 204 L0 178 Z" className="j-red-dark" />
        <path d="M396 166 L336 192 L340 204 L400 178 Z" className="j-red-dark" />
        {/* hem band */}
        <path d="M60 396 Q200 414 340 396 L340 430 L60 430 Z" className="j-red-dark" />
        {/* fabric shading */}
        <rect x="0" y="0" width="400" height="440" fill={`url(#${shade})`} />
      </g>
      {/* collar */}
      <path d="M122 42 Q200 72 278 42 Q200 86 122 42 Z" className="j-collar" />

      <text x="200" y="148" textAnchor="middle" className="j-name" style={{ fontSize }}>{name}</text>
      <rect x="170" y="166" width="60" height="4" className="j-rule" />
      <text x="200" y="372" textAnchor="middle" className="j-club">TEQBALL MUMBAI</text>
    </svg>
  );
}
