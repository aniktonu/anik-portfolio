import type { CSSProperties, ReactNode } from "react";

/**
 * A drawn cover for each project. Every drawing shows one idea from the project, with flat shapes on a soft color.
 * All of them use an 800 x 500 board and keep the subject in the middle, so they can be cropped to any shape.
 */

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const step = (i: number) => ({ "--i": i }) as CSSProperties;

/** Team Developers: a building, floor by floor. By night its windows light up. */
function Building() {
  const floors = 8;
  return (
    <g className="art-home">
      <rect width="800" height="500" className="sky" />
      <circle cx="585" cy="118" r="46" className="sun" />
      <g className="far">
        <rect x="60" y="300" width="90" height="150" />
        <rect x="158" y="340" width="70" height="110" />
        <rect x="600" y="320" width="80" height="130" />
        <rect x="688" y="280" width="70" height="170" />
      </g>
      <rect x="286" y="96" width="228" height="354" className="wall" />
      {range(floors).map((f) => {
        const y = 104 + f * 43;
        const wide = f % 2 ? 0 : 26;
        return (
          <g key={f} className="floor" style={step(floors - f)}>
            {[300, 340, 446, 486].map((x, i) => (
              <rect key={x} x={x - 4} y={y + 6} width="30" height="25" rx="2" className={(f * 3 + i * 5) % 4 === 1 ? "window off" : "window"} style={step(f + i)} />
            ))}
            <rect x={276 - (f % 2 ? 26 : 0)} y={y + 34} width={248 + 26} height="9" rx="4.5" className="slab" />
            {f % 2 === 0 ? <circle cx={532 - wide / 4} cy={y + 28} r="9" className="plant" /> : <circle cx="266" cy={y + 28} r="9" className="plant" />}
          </g>
        );
      })}
      <rect x="380" y="62" width="50" height="388" rx="6" className="core" />
      <rect y="448" width="800" height="52" className="ground" />
      <circle cx="224" cy="424" r="34" className="plant" />
      <circle cx="584" cy="418" r="40" className="plant" />
    </g>
  );
}

/** Team Pharmaceuticals: a capsule in the middle of a molecule. */
function Capsule() {
  const nodes: [number, number, number, string][] = [
    [230, 130, 26, "#f0957c"], [330, 70, 16, "#0f6b66"], [590, 120, 20, "#0f6b66"], [640, 260, 30, "#f7faf6"],
    [560, 410, 24, "#f0957c"], [400, 446, 16, "#0f6b66"], [220, 380, 30, "#f7faf6"], [150, 250, 18, "#0f6b66"],
    [70, 120, 20, "#f7faf6"], [735, 110, 16, "#f0957c"], [740, 400, 22, "#0f6b66"], [60, 420, 16, "#f0957c"],
  ];
  const links = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0], [7, 8], [2, 9], [4, 10], [6, 11]];
  return (
    <>
      <rect width="800" height="500" fill="#c5dfd8" />
      <g stroke="#0f6b66" strokeWidth="4">{links.map(([a, b]) => <path key={`${a}-${b}`} d={`M${nodes[a][0]} ${nodes[a][1]}L${nodes[b][0]} ${nodes[b][1]}`} />)}</g>
      {nodes.map(([x, y, r, c], i) => <circle key={i} cx={x} cy={y} r={r} fill={c} />)}
      <g transform="rotate(-36 400 256)">
        <g className="part-left">
          <path d="M400 186H290a70 70 0 0 0 0 140h110z" fill="#0f6b66" />
          <path d="M290 208h78" stroke="#c5dfd8" strokeWidth="9" strokeLinecap="round" opacity="0.65" />
        </g>
        <g className="part-right"><path d="M400 186h110a70 70 0 0 1 0 140H400z" fill="#f7faf6" /></g>
      </g>
    </>
  );
}

/** Nidle: cloth and a data table are the same thing here, rows and columns, with a needle still at work. */
function Cloth() {
  const colors = ["#3f62c9", "#e58b6b", "#3f62c9", "#efbf57", "#3f62c9", "#e58b6b"];
  return (
    <>
      <rect width="800" height="500" fill="#d5dbee" />
      <g fill="#f8f8fc">{range(17).map((i) => <rect key={i} x={i * 48 + 4} width="30" height="500" />)}</g>
      {colors.map((c, r) => {
        const last = r === colors.length - 1;
        return (
          <g key={r} fill={c}>
            {range(last ? 4 : 9).map((i) => (
              <rect key={i} x={i * 96 - 14 + (r % 2 ? 48 : 0)} y={44 + r * 70} width="66" height="30" rx="4" />
            ))}
          </g>
        );
      })}
      <g transform="translate(-96 0)"><g className="needle">
        <path d="M430 409H482C520 409 522 372 556 366" fill="none" stroke="#e58b6b" strokeWidth="7" strokeLinecap="round" />
        <g transform="rotate(-24 560 364)">
          <path d="M548 352h28c70 2 130 8 176 12-46 4-106 10-176 12h-28a12 12 0 0 1 0-24z" fill="#1f2a48" />
          <rect x="552" y="359" width="30" height="10" rx="5" fill="#d5dbee" />
        </g>
      </g></g>
    </>
  );
}

/** Government website: a public building whose columns are lines of text. */
function Columns() {
  const lines = [54, 44, 54, 36, 54, 48, 30];
  return (
    <>
      <rect width="800" height="500" fill="#e2d8c5" />
      <circle cx="400" cy="250" r="236" fill="#ebe3d3" />
      <path d="M400 62 610 158H190z" fill="#3e5c4b" />
      <circle cx="400" cy="124" r="15" fill="#e2d8c5" />
      <rect x="196" y="166" width="408" height="22" fill="#f8f5ee" />
      {range(5).map((c) => (
        <g key={c} transform={`translate(${212 + c * 80} 198)`}>
          <rect width="56" height="194" fill="#f8f5ee" />
          {lines.map((w, i) => (
            <rect key={i} x="8" y={16 + i * 25} width={Math.max(18, ((w + c * 13) % 40) + 4)} height="9" rx="4.5" fill={i === (c * 2) % 7 ? "#c9793f" : "#3e5c4b"} className="line" style={step(c + i)} />
          ))}
        </g>
      ))}
      <rect x="182" y="402" width="436" height="20" fill="#f8f5ee" />
      <rect x="158" y="422" width="484" height="22" fill="#3e5c4b" />
      <rect x="0" y="444" width="800" height="56" fill="#c9b999" />
    </>
  );
}

/** Medicine Reminder: a clock whose hours are capsules. */
function PillClock() {
  return (
    <>
      <rect width="800" height="500" fill="#ecd3ca" />
      <circle cx="400" cy="250" r="204" fill="#fbf3ee" />
      {range(12).map((h) => (
        <g key={h} transform={`rotate(${h * 30} 400 250)`}>
          <g>
            <path d="M388 100v-20a12 12 0 0 1 24 0v20z" fill={h % 3 ? "#e2a493" : "#d8624a"} />
            <path d="M388 100v20a12 12 0 0 0 24 0v-20z" fill={h % 3 ? "#f3d9cf" : "#40598a"} />
          </g>
        </g>
      ))}
      <g className="hand-hour"><path d="M400 250 330 208" stroke="#2c3a5c" strokeWidth="14" strokeLinecap="round" /></g>
      <g className="hand-minute"><path d="M400 250 474 160" stroke="#d8624a" strokeWidth="9" strokeLinecap="round" /></g>
      <circle cx="400" cy="250" r="14" fill="#2c3a5c" />
    </>
  );
}

/** East West University: the sun crosses from east to west above an open book. */
function Book() {
  return (
    <>
      <rect width="800" height="500" fill="#d3dcc2" />
      <g className="rise-sun">
        <circle cx="400" cy="300" r="190" fill="#e7dfb4" />
        <circle cx="400" cy="300" r="140" fill="#eebd6a" />
        <circle cx="400" cy="300" r="90" fill="#d9693f" />
      </g>
      <rect y="352" width="800" height="148" fill="#4e6b4a" />
      <path d="M400 300C340 262 250 262 176 286v130c74-24 164-24 224 14z" fill="#fbf8ee" />
      <path d="M400 300c60-38 150-38 224-14v130c-74-24-164-24-224 14z" fill="#efe9d6" />
      <g stroke="#4e6b4a" strokeWidth="7" strokeLinecap="round" fill="none">
        {range(4).map((i) => <path key={i} d={`M208 ${308 + i * 24}c54-12 108-10 158 ${i === 3 ? 4 : 12}`} className="line" style={step(i)} />)}
        {range(4).map((i) => <path key={i} d={`M592 ${308 + i * 24}c-54-12-108-10-158 ${i === 3 ? 4 : 12}`} className="line" style={step(i + 2)} />)}
      </g>
    </>
  );
}

/** Team Security: one shield, layer inside layer, around a keyhole. */
function Shield() {
  const layers = ["#aab0bd", "#7d8596", "#4a5164", "#262b39"];
  return (
    <>
      <rect width="800" height="500" fill="#d3d6dd" />
      {layers.map((c, i) => {
        const k = 1.28 - i * 0.25;
        return (
          <g key={c} transform={`translate(400 ${246 + i * 2}) scale(${k})`}>
            <path className="layer" style={step(i)} d="M0-178C54-142 104-130 158-128v104c0 98-68 160-158 204C-90 140-158 78-158-24v-104c54-2 104-14 158-50z" fill={c} />
          </g>
        );
      })}
      <circle cx="400" cy="226" r="27" fill="#d9483f" />
      <path d="M390 236h20l13 64h-46z" fill="#d9483f" />
    </>
  );
}

/** Campaign Management: eight modules around one center. */
function Orbit() {
  const colors = ["#5b4b8a", "#d9693f", "#2f7f79", "#f7efd9"];
  return (
    <>
      <rect width="800" height="500" fill="#efdcae" />
      <g fill="none" stroke="#5b4b8a" strokeWidth="3" opacity="0.4">{[104, 178, 262, 356].map((r) => <circle key={r} cx="400" cy="250" r={r} />)}</g>
      <g className="orbit">
        {range(8).map((i) => {
          const c = colors[i % 4];
          return (
            <g key={i} transform={`rotate(${i * 45} 400 250)`}>
              <path d="M400 250V92" stroke="#5b4b8a" strokeWidth="4" />
              {i % 2 ? <rect x="374" y="46" width="52" height="52" rx="10" fill={c} /> : <circle cx="400" cy="72" r="29" fill={c} />}
            </g>
          );
        })}
      </g>
      <circle cx="400" cy="250" r="62" fill="#5b4b8a" />
      <path d="M382 222v56l46-28z" fill="#efdcae" />
    </>
  );
}

const drawings: Record<string, () => ReactNode> = {
  "team-developers": Building,
  "team-pharmaceuticals": Capsule,
  nidle: Cloth,
  "government-website": Columns,
  "medicine-reminder": PillClock,
  "east-west-university": Book,
  "team-security": Shield,
  "campaign-management": Orbit,
};

export function Art({ slug }: { slug: string }) {
  const Drawing = drawings[slug];
  if (!Drawing) return null;
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className="art" aria-hidden>
      <Drawing />
    </svg>
  );
}
