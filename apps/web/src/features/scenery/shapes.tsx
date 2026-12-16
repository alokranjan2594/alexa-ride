/** Drawing helpers for the scenes. One tile is 1600 wide and 600 tall, with the ground at the bottom. */
export const TILE = 1600;
export const HEIGHT = 600;

type Wave = [height: number, cycles: number, shift: number];

/** A hill line made of whole waves, so the right edge of a tile always meets the next left edge. */
export function hills(base: number, waves: Wave[]) {
  const points: string[] = [];
  for (let x = 0; x <= TILE; x += 20) {
    const y = waves.reduce(
      (sum, [height, cycles, shift]) =>
        sum + height * Math.sin((x / TILE) * cycles * 2 * Math.PI + shift),
      base,
    );
    points.push(`${x} ${y.toFixed(1)}`);
  }
  // Runs slightly past both edges, or a hairline shows where two tiles meet.
  return `M-1 ${HEIGHT}L-1 ${points[0].split(' ')[1]}L${points.join('L')}L${TILE + 1} ${points[0].split(' ')[1]}L${TILE + 1} ${HEIGHT}Z`;
}

interface At {
  x: number;
  y: number;
  size?: number;
}

const place = ({ x, y, size = 1 }: At) => `translate(${x} ${y}) scale(${size})`;

export function Peak({ x, y, size = 1, rock, shade }: At & { rock: string; shade: string }) {
  return (
    <g transform={place({ x, y, size })}>
      <path d="M0 0 L-150 170 L-240 250 L-330 420 H330 L230 240 L130 140Z" fill={rock} />
      <path d="M0 0 L130 140 L230 240 L330 420 H60 L20 260 L50 150Z" fill={shade} />
      <path d="M0 0 L-106 120 L-70 108 L-44 142 L-12 112 L20 150 L52 112 L84 134 L116 125Z" fill="#fff" />
      <path d="M0 0 L116 125 L84 134 L52 112 L30 136 L14 70Z" fill="#dcebf5" />
    </g>
  );
}

export function Pine({ fill, ...at }: At & { fill: string }) {
  return (
    <path
      transform={place(at)}
      d="M-4 0V-14H-30L-12 -42H-23L-7 -68H-15L0 -98L15 -68H7L23 -42H12L30 -14H4V0Z"
      fill={fill}
    />
  );
}

export function RoundTree({ fill, trunk, ...at }: At & { fill: string; trunk: string }) {
  return (
    <g transform={place(at)}>
      <path d="M-4 0L-3 -50H3L4 0Z" fill={trunk} />
      <path d="M0 -104C22 -108 38 -92 36 -76C50 -66 44 -42 24 -42H-24C-44 -42 -50 -66 -36 -76C-38 -92 -22 -108 0 -104Z" fill={fill} />
    </g>
  );
}

/** A north Indian temple spire. */
export function Temple({ fill, trim, ...at }: At & { fill: string; trim: string }) {
  return (
    <g transform={place(at)}>
      <path d="M-34 0V-54C-34 -104 -14 -138 0 -156C14 -138 34 -104 34 -54V0Z" fill={fill} />
      <path d="M34 0V-40C34 -66 46 -84 56 -94C66 -84 78 -66 78 -40V0Z" fill={fill} />
      <path d="M-38 -56H38V-48H-38ZM32 -40H82V-34H32ZM-25 -92H25V-87H-25ZM-9 -156H9V-150H-9Z" fill={trim} />
      <path d="M-11 0V-24A11 11 0 0 1 11 -24V0Z" fill={trim} />
      <path d="M0 -156V-188" stroke={trim} strokeWidth="3" />
      <path d="M0 -188L26 -180L0 -171Z" fill="#f4602f" />
    </g>
  );
}

/** A suspension footbridge between two towers, like those across the Ganga. */
export function Bridge({ stroke, ...at }: At & { stroke: string }) {
  const hangers = Array.from({ length: 19 }, (_, i) => {
    const x = -270 + i * 30;
    const y = -22 - 108 * (x / 300) ** 2;
    return `M${x} ${y.toFixed(1)}V0`;
  }).join('');
  return (
    <g transform={place(at)} fill="none" stroke={stroke}>
      <path d="M-420 0L-300 -130Q0 86 300 -130L420 0" strokeWidth="5" />
      <path d={hangers} strokeWidth="2" />
      <path d="M-440 3H440" strokeWidth="9" />
      <path d="M-308 60V-136M-292 60V-136M292 60V-136M308 60V-136M-314 -136H-286M286 -136H314M-308 -70H-292M292 -70H308" strokeWidth="7" />
    </g>
  );
}

const dome = (x: number, y: number, r: number) =>
  `M${x - r} ${y}C${x - r * 1.25} ${y - r * 0.8} ${x - r * 0.5} ${y - r * 1.2} ${x} ${y - r * 1.7}C${x + r * 0.5} ${y - r * 1.2} ${x + r * 1.25} ${y - r * 0.8} ${x + r} ${y}Z`;

/** A lakeside palace with domed pavilions and arched windows. */
export function Palace({ fill, shade, trim, ...at }: At & { fill: string; shade: string; trim: string }) {
  const arch = (x: number, y: number, w: number, h: number) =>
    `M${x - w} ${y}V${y - h}Q${x - w} ${y - h - w} ${x} ${y - h - w * 1.5}Q${x + w} ${y - h - w} ${x + w} ${y - h}V${y}Z`;
  const row = (from: number, count: number, gap: number, y: number, w: number, h: number) =>
    Array.from({ length: count }, (_, i) => arch(from + i * gap, y, w, h)).join('');
  return (
    <g transform={place(at)}>
      <path d="M-300 0V-84H-190V-128H-84V-176H84V-128H190V-84H300V0Z" fill={fill} />
      <path d="M84 0V-176H84V-128H190V-84H300V0Z" fill={shade} opacity="0.5" />
      <path d={[dome(0, -206, 38), dome(-137, -154, 22), dome(137, -154, 22), dome(-272, -108, 18), dome(272, -108, 18), dome(-66, -196, 12), dome(66, -196, 12)].join('')} fill={trim} />
      <path d="M-34 -206H34V-176H-34ZM-157 -154H-117V-128H-157ZM117 -154H157V-128H117ZM-288 -108H-256V-84H-288ZM256 -108H288V-84H256ZM-76 -196H-56V-176H-76ZM56 -196H76V-176H56Z" fill={fill} />
      <path d="M-306 -88H-186V-80H-306ZM-194 -132H-80V-124H-194ZM-90 -180H90V-172H-90ZM80 -132H194V-124H80ZM186 -88H306V-80H186Z" fill={trim} />
      <path d={[row(-280, 5, 22, -18, 6, 22), row(-168, 4, 22, -74, 6, 20), row(-168, 4, 22, -18, 6, 22), row(-60, 5, 30, -116, 8, 24), row(-60, 2, 30, -58, 8, 22), row(30, 2, 30, -58, 8, 22), row(102, 4, 22, -74, 6, 20), row(102, 4, 22, -18, 6, 22), row(192, 5, 22, -18, 6, 22), arch(0, 0, 18, 46)].join('')} fill={trim} opacity="0.75" />
      <path d="M0 -270V-292M-137 -190V-204M137 -190V-204" stroke={trim} strokeWidth="3" />
    </g>
  );
}

/** The fair's big wheel. */
export function BigWheel({ stroke, colours, ...at }: At & { stroke: string; colours: string[] }) {
  const spokes = Array.from({ length: 12 }, (_, i) => (i * Math.PI) / 6);
  const r = 112;
  const point = (angle: number, radius: number) =>
    [(Math.cos(angle) * radius).toFixed(1), (Math.sin(angle) * radius - 136).toFixed(1)] as const;
  return (
    <g transform={place(at)}>
      <path d="M-58 0L0 -136L58 0" fill="none" stroke={stroke} strokeWidth="8" strokeLinejoin="round" />
      <circle cy="-136" r={r} fill="none" stroke={stroke} strokeWidth="6" />
      <circle cy="-136" r={r - 16} fill="none" stroke={stroke} strokeWidth="2.5" />
      <path d={spokes.map((a) => `M0 -136L${point(a, r).join(' ')}`).join('')} stroke={stroke} strokeWidth="2.5" />
      {spokes.map((a, i) => {
        const [x, y] = point(a, r);
        return <path key={a} transform={`translate(${x} ${y})`} d="M-11 4H11L8 19H-8ZM-12 4A12 11 0 0 1 12 4Z" fill={colours[i % colours.length]} />;
      })}
      <circle cy="-136" r="11" fill={colours[0]} />
    </g>
  );
}

export function Tent({ fill, stripe, ...at }: At & { fill: string; stripe: string }) {
  return (
    <g transform={place(at)}>
      <path d="M0 -78L58 -34V0H-58V-34Z" fill={fill} />
      <path d="M0 -78L20 -34V0H-20V-34ZM0 -78L58 -34H42L0 -78L-42 -34H-58Z" fill={stripe} />
      <path d="M0 -78V-98" stroke={stripe} strokeWidth="3" />
      <path d="M0 -98L20 -92L0 -86Z" fill={stripe} />
    </g>
  );
}
