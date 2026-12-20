/** Paint motifs — splatters, squiggles and brush strokes (Dizme-inspired).
 *  Every motif carries continuous gentle motion (CSS, see design-system.css):
 *  splatters float/breathe, squiggles & spirals redraw in a loop, brush
 *  strokes drift. `dur`/`delay` vary per placement so nothing moves in sync. */

type Motion = { dur?: number; delay?: number };
const motionVars = ({ dur, delay }: Motion) =>
  ({
    ...(dur ? { "--dur": `${dur}s` } : {}),
    ...(delay ? { "--delay": `${delay}s` } : {}),
  }) as React.CSSProperties;

export function Splatter({
  color = "#7C5CFF",
  size = 260,
  style,
  className = "",
  dur,
  delay,
}: {
  color?: string;
  size?: number;
  style?: React.CSSProperties;
  className?: string;
} & Motion) {
  return (
    <svg
      className={`splatter ${className}`}
      style={{ ...motionVars({ dur, delay }), ...style }}
      width={size}
      height={size}
      viewBox="0 0 200 200"
      aria-hidden="true"
    >
      <path
        fill={color}
        d="M100 18c9 22 30 12 42 26 13 15 30 8 34 24 4 17-14 24-10 40 4 17 20 26 12 40-8 15-28 8-40 20-12 13-8 30-24 32-17 2-22-16-38-18-17-2-30 10-42-2C22 168 34 150 28 134 22 117 4 110 10 94c6-17 26-14 34-28C52 51 44 34 58 26c15-9 26 8 42-8z"
        opacity="0.9"
      />
      <circle className="drop" cx="178" cy="52" r="7" fill={color} />
      <circle className="drop" cx="24" cy="150" r="9" fill={color} />
      <circle className="drop" cx="160" cy="176" r="5" fill={color} />
      <circle className="drop" cx="42" cy="34" r="5" fill={color} />
      <circle className="drop" cx="188" cy="118" r="4" fill={color} />
    </svg>
  );
}

export function Squiggle({
  color = "#FFC24B",
  width = 150,
  style,
  dur,
  delay,
}: {
  color?: string;
  width?: number;
  style?: React.CSSProperties;
} & Motion) {
  return (
    <svg
      className="squiggle"
      style={{ ...motionVars({ dur, delay }), ...style }}
      width={width}
      viewBox="0 0 160 40"
      fill="none"
      aria-hidden="true"
    >
      <path
        className="draw-path"
        pathLength={100}
        d="M4 26 C 26 4, 44 38, 66 18 S 108 4, 128 22 S 150 34, 156 16"
        stroke={color}
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Spiral({
  color = "#22C55E",
  size = 130,
  style,
  dur,
  delay,
}: {
  color?: string;
  size?: number;
  style?: React.CSSProperties;
} & Motion) {
  return (
    <svg
      className="squiggle spiral"
      style={{ ...motionVars({ dur, delay }), ...style }}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
    >
      <path
        className="draw-path"
        pathLength={100}
        d="M60 60 m-6 0 a6 6 0 1 1 12 0 a14 14 0 1 1 -28 0 a24 24 0 1 1 48 0 a36 36 0 1 1 -72 0 a50 50 0 1 1 100 0"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Wide dry-brush stroke that bleeds off a section edge. */
export function BrushStroke({
  color = "#7C5CFF",
  width = 420,
  style,
  flip = false,
  dur,
  delay,
}: {
  color?: string;
  width?: number;
  style?: React.CSSProperties;
  flip?: boolean;
} & Motion) {
  return (
    <svg
      className="brush-edge"
      style={
        {
          ...motionVars({ dur, delay }),
          "--flip": flip ? -1 : 1,
          ...style,
        } as React.CSSProperties
      }
      width={width}
      viewBox="0 0 420 120"
      aria-hidden="true"
    >
      <path
        fill={color}
        opacity="0.85"
        d="M6 62 C90 30 210 18 330 34 L414 44 L398 58 L340 54 L402 74 L310 84 C200 96 84 92 14 78 L44 68 L8 70 Z"
      />
      <path fill={color} opacity="0.45" d="M30 92 C140 76 280 78 380 92 L340 102 C220 108 110 104 44 100 Z" />
    </svg>
  );
}

export function SectionHead({
  num,
  eyebrow,
  title,
  accent,
  text,
  center = false,
}: {
  num: string;
  eyebrow: string;
  title: string;
  accent?: string;
  text?: string;
  center?: boolean;
}) {
  return (
    <div className={`section-head ${center ? "center" : ""}`} data-reveal>
      <span className="section-num">{num}</span>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="section-title">
        {title} {accent ? <span className="accent">{accent}</span> : null}
      </h2>
      {text ? <p>{text}</p> : null}
    </div>
  );
}
