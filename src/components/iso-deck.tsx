import { baysFor, type BlockId, type Floor } from "@/lib/parking";

type P = [number, number];

function pts(q: readonly P[]) {
  return q.map((p) => p.join(",")).join(" ");
}

function mix(a: P, b: P, t: number): P {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}

function shift(p: P, dy: number): P {
  return [p[0], p[1] + dy];
}

function shrink(q: readonly [P, P, P, P], t: number): [P, P, P, P] {
  const c: P = [
    (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4,
    (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4,
  ];
  return q.map((p) => [c[0] + (p[0] - c[0]) * t, c[1] + (p[1] - c[1]) * t] as P) as [P, P, P, P];
}

function Car({ bay, suv }: { bay: [P, P, P, P]; suv?: boolean }) {
  const body = shrink(bay, 0.78);
  const lift = suv ? 28 : 20;
  const top = body.map((p) => shift(p, -lift)) as [P, P, P, P];
  const cab = shrink(top, 0.58).map((p) => shift(p, suv ? -16 : -12)) as [P, P, P, P];
  const wheels = [body[0], body[1], body[2], body[3]];
  return (
    <g>
      {wheels.map((p, i) => (
        <ellipse key={i} cx={p[0]} cy={p[1] + 4} rx="9" ry="5.5" fill="#121a33" />
      ))}
      <polygon points={pts([body[0], body[3], top[3], top[0]])} fill="var(--color-car-deep)" />
      <polygon points={pts([body[3], body[2], top[2], top[3]])} fill="#8ebfe4" />
      <polygon points={pts(top)} fill="var(--color-car)" />
      <polygon points={pts([top[1], cab[1], cab[2], top[2]])} fill="#d7ebf8" />
      <polygon points={pts(cab)} fill="var(--color-car-glass)" />
    </g>
  );
}

const b1: [P, P, P, P] = [
  [48, 168],
  [292, 78],
  [328, 176],
  [84, 266],
];
const step: P = [36, 98];
const bays: [P, P, P, P][] = [0, 1, 2, 3].map((i) =>
  b1.map((p) => [p[0] + step[0] * i, p[1] + step[1] * i] as P) as [P, P, P, P],
);

export function IsoDeck({
  block,
  floor,
  selected,
  onSelect,
}: {
  block: BlockId;
  floor: Floor;
  selected: string | null;
  onSelect: (id: string) => void;
}) {
  const taken = Object.fromEntries(baysFor(floor).map((b) => [b.n, b.taken]));

  return (
    <svg viewBox="0 0 390 640" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect width="390" height="640" fill="var(--color-deck)" />
      <polygon points="0,108 390,8 390,58 0,158" fill="var(--color-deck-deep)" />
      <polygon points="0,58 390,-42 390,8 0,108" fill="var(--color-deck-wall)" />

      {[150, 250, 350, 450].map((y) => (
        <polygon key={y} points={`28,${y} 8,${y + 28} 22,${y + 36} 46,${y + 10}`} fill="#e7f4ff" opacity="0.75" />
      ))}

      <text
        x="18"
        y="124"
        fill="#e7f4ff"
        fontSize="30"
        fontWeight="800"
        fontFamily="Manrope, sans-serif"
        letterSpacing="2"
        transform="rotate(-11 18 124)"
      >
        BLOQUE {block}
      </text>
      <text x="248" y="64" fill="#e7f4ff" fontSize="13" fontWeight="800" fontFamily="Manrope, sans-serif" letterSpacing="1.2">
        ENTRADA
      </text>
      <polygon points="228,50 250,58 228,66" fill="#e7f4ff" />
      <polygon points="372,28 350,36 372,44" fill="#e7f4ff" />

      <polygon points="18,188 34,198 26,214" fill="var(--color-cone)" />
      <polygon points="300,96 316,106 308,122" fill="var(--color-cone)" />
      <polygon points="24,430 40,440 32,456" fill="var(--color-cone)" />

      {bays.map((bay, i) => {
        const n = String(i + 1);
        const id = `${block}${n}`;
        const busy = taken[n];
        const on = selected === id;
        const pin = mix(bay[0], bay[3], 0.35);
        pin[0] -= 26;
        return (
          <g key={id}>
            <polygon
              points={pts(bay)}
              fill={on ? "var(--color-lime)" : busy ? "var(--color-deck-lite)" : "var(--color-bay)"}
              stroke="#ffffff"
              strokeWidth="2.5"
              className={busy ? undefined : "cursor-pointer"}
              onClick={() => {
                if (!busy) onSelect(id);
              }}
            />
            {busy ? <Car bay={bay} suv={n === "3"} /> : null}
            <g className="pointer-events-none">
              <circle cx={pin[0]} cy={pin[1]} r="15" fill={on ? "var(--color-lime)" : "#f4f7fb"} stroke="var(--color-ink)" strokeWidth="1.6" />
              <text x={pin[0]} y={pin[1] + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--color-ink)" fontFamily="Manrope, sans-serif">
                {id}
              </text>
              {!busy ? (
                <text
                  x={pin[0]}
                  y={pin[1] + 30}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="800"
                  fill="#f7fbff"
                  fontFamily="Manrope, sans-serif"
                >
                  {on ? "Elegida" : "Libre"}
                </text>
              ) : null}
            </g>
          </g>
        );
      })}
    </svg>
  );
}
