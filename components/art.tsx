import type { CSSProperties, ReactNode } from "react";

/**
 * A light line drawing for each project: thin lines and small dots on a soft tint.
 * All of them use an 800 x 500 board and keep the subject in the middle, so they can be cropped to any shape.
 * The tint comes from one hue per project. globals.css turns it into day and night colors.
 */

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const r1 = (n: number) => Math.round(n * 10) / 10;
const line = (points: [number, number][]) => "M" + points.map(([x, y]) => `${r1(x)} ${r1(y)}`).join("L");

/** Team Developers: a tower seen from its corner, drawn floor by floor. */
function Tower() {
  // Two-point perspective: heights shrink as the wall moves away from the corner at x = 400.
  const eye = 392;
  const y = (top: number, x: number) => eye + (top - eye) * (1 - Math.abs(x - 400) / 900);
  const floors = range(12).map((i) => 52 + i * 31);
  const left = 262, right = 566;
  const lit: [number, number, number][] = [[1, 0, 1], [3, 1, 2], [4, 0, 3], [6, 1, 0], [7, 0, 2], [9, 1, 3], [10, 0, 0]];
  const cell = (side: number, c: number) => (side ? 412 + c * 38 : 384 - c * 32);
  return (
    <>
      {lit.map(([f, side, c]) => {
        const a = cell(side, c), b = side ? a + 26 : a - 21, t = floors[f] + 8, d = floors[f] + 25;
        return <path key={`${f}${side}${c}`} className="mark" d={`${line([[a, y(t, a)], [b, y(t, b)], [b, y(d, b)], [a, y(d, a)]])}Z`} />;
      })}
      {floors.map((t) => <path key={t} d={line([[left - 14, y(t, left - 14)], [400, t], [right + 14, y(t, right + 14)]])} />)}
      {floors.map((t) => <path key={`s${t}`} d={line([[left - 14, y(t + 5, left - 14)], [400, t + 5], [right + 14, y(t + 5, right + 14)]])} />)}
      {[left, 294, 326, 358, 400, 448, 486, 526, right].map((x) => <path key={x} d={line([[x, y(52, x)], [x, y(424, x)]])} />)}
      <path d="M0 424H800M0 438H800M0 458H800" className="faint" />
      {range(9).map((i) => <path key={i} className="faint" d={`M${100 + i * 12} 424V${340 + ((i * 37) % 50)}M${640 + i * 12} 424V${330 + ((i * 53) % 60)}`} />)}
    </>
  );
}

/** Team Pharmaceuticals: a capsule that appears out of a field of dots. */
function DotCapsule() {
  const angle = (-36 * Math.PI) / 180;
  const dots: ReactNode[] = [];
  for (let gy = 0; gy < 32; gy++)
    for (let gx = 0; gx < 51; gx++) {
      const x = gx * 16, y = gy * 16;
      const dx = x - 400, dy = y - 250;
      const u = dx * Math.cos(-angle) - dy * Math.sin(-angle);
      const v = dx * Math.sin(-angle) + dy * Math.cos(-angle);
      const far = Math.hypot(Math.max(Math.abs(u) - 106, 0), v);
      const inside = far < 82;
      const size = inside ? (u < 0 ? 4.9 : 1.6 + 2.6 * (1 - far / 82)) : 0.9;
      dots.push(<circle key={`${gx}-${gy}`} cx={x} cy={y} r={r1(size)} className={inside && u < 0 ? "dot strong" : "dot"} />);
    }
  return <>{dots}</>;
}

/** Nidle: loose threads pass through the eye of a needle and come out as clean rows of data. */
function Threads() {
  const n = 25;
  return (
    <>
      {range(n).map((i) => {
        const k = i - (n - 1) / 2;
        const start = 250 + k * 24 + Math.sin(i * 2.1) * 34;
        const wave = Math.sin(i * 1.3) * 90;
        const end = 250 + k * 19;
        return <path key={i} className={i % 6 === 3 ? "accent" : undefined} d={`M-10 ${r1(start)}C90 ${r1(start + wave)} 170 ${r1(start - wave)} 250 ${r1(250 + k * 7)}S372 ${r1(250 + k * 1.1)} 400 ${r1(250 + k * 1.1)}S500 ${r1(end)} 560 ${r1(end)}H810`} />;
      })}
      {[600, 660, 720, 780].map((x) => <path key={x} className="faint" d="M0 12V488" transform={`translate(${x} 0)`} />)}
      <path d="M400 92c17 0 23 72 23 158s-6 158-23 158-23-72-23-158 6-158 23-158z" className="heavy" />
      <path d="M400 196c9 0 12 24 12 54s-3 54-12 54-12-24-12-54 3-54 12-54z" className="heavy" />
    </>
  );
}

/** Government website: a public building made only of fine rules, like lines on a form. */
function Rules() {
  return (
    <>
      {range(11).map((i) => <path key={i} d={`M${400 - 14 - i * 19} ${84 + i * 8.6}H${400 + 14 + i * 19}`} />)}
      <path d="M176 186H624M176 194H624M176 206H624" />
      {range(6).map((c) => (
        <g key={c} transform={`translate(${196 + c * 72.8} 216)`}>
          {range(7).map((i) => <path key={i} d={`M${i * 7.4} 0V178`} className={c === 4 && i > 0 && i < 6 ? "accent" : undefined} />)}
        </g>
      ))}
      {range(6).map((i) => <path key={i} d={`M${176 - i * 13} ${404 + i * 9}H${624 + i * 13}`} />)}
      <path d="M0 449H800" className="faint" />
      {range(7).map((i) => <path key={`s${i}`} className="faint" d={`M0 ${60 + i * 52}H${120 - i * 9}M${680 + i * 9} ${60 + i * 52}H800`} />)}
    </>
  );
}

/** Medicine Reminder: a day as a dial, with a mark at each time for a dose. */
function Dial() {
  const at = (deg: number, r: number): [number, number] => [400 + r * Math.sin((deg * Math.PI) / 180), 250 - r * Math.cos((deg * Math.PI) / 180)];
  const doses = [60, 180, 300];
  return (
    <>
      {[204, 150, 96, 42].map((r) => <circle key={r} cx="400" cy="250" r={r} className={r === 204 ? undefined : "faint"} />)}
      {range(120).map((i) => <path key={i} d={line([at(i * 3, i % 10 ? 186 : 166), at(i * 3, 204)])} />)}
      {doses.map((d) => (
        <g key={d} transform={`rotate(${d} 400 250)`}>
          <rect x="386" y="72" width="28" height="64" rx="14" className="mark" />
          <rect x="386" y="72" width="28" height="64" rx="14" />
          <path d="M386 104H414" />
        </g>
      ))}
      <path d={line([[400, 250], at(60, 104)])} className="heavy" />
      <path d={line([[400, 250], at(318, 72)])} className="heavy" />
      <circle cx="400" cy="250" r="6" className="dot strong" />
    </>
  );
}

/** East West University: the sun's path from east to west, over the pages of an open book. */
function Pages() {
  return (
    <>
      {range(13).map((i) => <path key={i} d={`M${400 - 66 - i * 13} 262a${66 + i * 13} ${66 + i * 13} 0 0 1 ${2 * (66 + i * 13)} 0`} className={i % 4 ? "faint" : undefined} />)}
      <circle cx="400" cy="238" r="34" className="mark" />
      <circle cx="400" cy="238" r="34" />
      {range(12).map((i) => (
        <g key={i}>
          <path d={`M400 ${298 + i * 4.6}C${352 - i * 3} ${262 + i * 7} ${262 - i * 5} ${262 + i * 9} ${168 - i * 4} ${286 + i * 10}`} />
          <path d={`M400 ${298 + i * 4.6}C${448 + i * 3} ${262 + i * 7} ${538 + i * 5} ${262 + i * 9} ${632 + i * 4} ${286 + i * 10}`} />
        </g>
      ))}
      <path d="M400 298V349" className="heavy" />
    </>
  );
}

/** Team Security: one shield inside another, like a signal spreading out. */
function Layers() {
  return (
    <>
      {range(15).map((i) => (
        <g key={i} transform={`translate(400 ${246 - i * 0.6})`}>
          {(() => {
            const k = 0.22 + i * 0.092;
            const p = (n: number) => r1(n * k);
            return <path className={i === 0 ? "mark" : i > 9 ? "faint" : undefined} d={`M0 ${p(-172)}C${p(52)} ${p(-138)} ${p(102)} ${p(-126)} ${p(152)} ${p(-124)}V${p(-22)}C${p(152)} ${p(74)} ${p(88)} ${p(134)} 0 ${p(176)}C${p(-88)} ${p(134)} ${p(-152)} ${p(74)} ${p(-152)} ${p(-22)}V${p(-124)}C${p(-102)} ${p(-126)} ${p(-52)} ${p(-138)} 0 ${p(-172)}Z`} />;
          })()}
        </g>
      ))}
    </>
  );
}

/** Campaign Management: eight modules, each one connected to all the others. */
function Network() {
  const at = (i: number): [number, number] => [400 + 186 * Math.sin((i * Math.PI) / 4), 250 - 186 * Math.cos((i * Math.PI) / 4)];
  return (
    <>
      <circle cx="400" cy="250" r="186" className="faint" />
      <circle cx="400" cy="250" r="222" className="faint" />
      {range(8).flatMap((a) => range(8).filter((b) => b > a).map((b) => <path key={`${a}${b}`} d={line([at(a), at(b)])} />))}
      {range(8).map((i) => {
        const [x, y] = at(i);
        return <g key={i}><circle cx={r1(x)} cy={r1(y)} r="15" className="node" /><circle cx={r1(x)} cy={r1(y)} r="5" className={i % 3 ? "dot" : "dot strong"} /></g>;
      })}
    </>
  );
}

const drawings: Record<string, { hue: number; Drawing: () => ReactNode }> = {
  "team-developers": { hue: 68, Drawing: Tower },
  "team-pharmaceuticals": { hue: 182, Drawing: DotCapsule },
  nidle: { hue: 262, Drawing: Threads },
  "government-website": { hue: 150, Drawing: Rules },
  "medicine-reminder": { hue: 28, Drawing: Dial },
  "east-west-university": { hue: 110, Drawing: Pages },
  "team-security": { hue: 225, Drawing: Layers },
  "campaign-management": { hue: 305, Drawing: Network },
};

/** The soft colored board that every project cover sits on. */
export function Stage({ slug, children }: { slug: string; children: ReactNode }) {
  return <div className="art" style={{ "--hue": drawings[slug]?.hue ?? 250 } as CSSProperties}>{children}</div>;
}

export function Art({ slug }: { slug: string }) {
  const found = drawings[slug];
  if (!found) return null;
  return (
    <Stage slug={slug}>
      <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden><found.Drawing /></svg>
    </Stage>
  );
}
