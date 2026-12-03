/** A one-weight line drawing of a road bike. Strokes draw in with the scroll (data-draw). */
export default function BikeDrawing() {
  const spokes = (cx: number, cy: number, r: number, n: number, rot: number) =>
    Array.from({ length: n }, (_, i) => {
      const a = rot + (i / n) * Math.PI * 2;
      return (
        <line
          key={`${cx}-${i}`}
          x1={cx + Math.cos(a) * 8}
          y1={cy + Math.sin(a) * 8}
          x2={(cx + Math.cos(a) * r).toFixed(1)}
          y2={(cy + Math.sin(a) * r).toFixed(1)}
          strokeWidth="1"
        />
      );
    });

  return (
    <svg viewBox="0 0 600 400" role="img" aria-label="Line drawing of a road bike" data-draw="" data-draw-start="top 80%" data-draw-end="center 40%">
      <circle cx="402" cy="118" r="74" fill="#ffbe38" stroke="none" />
      <g fill="none" stroke="#15130f" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {/* ground + speed lines */}
        <path d="M30 372 H570" strokeWidth="1.4" />
        <path d="M18 214 H70 M34 236 H92 M10 258 H54" strokeWidth="1.6" />
        {/* wheels */}
        <circle cx="140" cy="266" r="104" />
        <circle cx="140" cy="266" r="91" strokeWidth="1.2" />
        <circle cx="468" cy="266" r="104" />
        <circle cx="468" cy="266" r="91" strokeWidth="1.2" />
        {spokes(140, 266, 90, 12, 0.2)}
        {spokes(468, 266, 90, 12, 0.5)}
        <circle cx="140" cy="266" r="7" />
        <circle cx="468" cy="266" r="7" />
        {/* frame */}
        <path d="M140 266 L292 272" />
        <path d="M140 266 L252 128" />
        <path d="M292 272 L250 112" strokeWidth="3" />
        <path d="M252 130 L418 132" strokeWidth="3" />
        <path d="M292 272 L428 162" strokeWidth="3.4" />
        <path d="M416 124 L430 166" strokeWidth="4" />
        <path d="M430 166 Q 452 214 468 266" />
        {/* seat + bars */}
        <path d="M250 112 L246 90" />
        <path d="M212 86 Q 240 76 282 84 Q 262 92 222 92 Z" />
        <path d="M416 124 L446 112" />
        <path d="M446 112 L478 114 Q 504 118 498 148 Q 492 168 470 166" />
        {/* drivetrain */}
        <circle cx="292" cy="272" r="27" />
        <circle cx="292" cy="272" r="18" strokeWidth="1.2" />
        <path d="M292 272 L318 306" strokeWidth="3" />
        <path d="M306 308 H334" strokeWidth="4" />
        <path d="M140 258 L292 245 M140 274 L292 299" strokeWidth="1" />
      </g>
    </svg>
  );
}
