import type { ReactNode } from 'react';
import type { BikeType } from '@/data/bikes';
import { cx } from '@/lib/cx';
import styles from './BikeArt.module.css';

interface BikeArtProps {
  type: BikeType;
  rider?: boolean;
  moving?: boolean;
  className?: string;
}

type Point = [x: number, y: number];

interface Design {
  wheels: { rear: Point; front: Point; radius: number; tyre: number };
  behind?: ReactNode;
  body: ReactNode;
  hip: Point;
  knee: Point;
  foot: Point;
  hand: Point;
}

const INK = '#17231f';
const STEEL = '#9fb0b0';

/** Each bike faces right on a 340 by 250 canvas with the ground at y = 238. */
const designs: Record<BikeType, Design> = {
  scooter: {
    wheels: { rear: [88, 206], front: [262, 206], radius: 31, tyre: 12 },
    behind: <path d="M262 206L238 112" stroke={STEEL} strokeWidth="9" strokeLinecap="round" />,
    body: (
      <>
        <path d="M44 178C40 144 58 126 92 124H160C170 124 172 134 172 146L176 184H214L228 112C230 102 246 102 249 112C256 140 254 168 246 188C242 198 234 202 224 202H134C130 178 112 166 88 166C70 166 56 170 44 178Z" fill="#ff6b4a" />
        <path d="M44 178C42 164 46 150 54 142H168L172 158H90C70 158 54 166 44 178Z" fill="#e2502f" />
        <path d="M66 124C64 112 72 108 84 108H150C164 108 170 114 168 124Z" fill={INK} />
        <path d="M236 176C234 168 248 162 264 164C282 166 292 176 294 186L276 180Z" fill="#ff6b4a" />
        <path d="M236 106L224 84M214 84L232 80" stroke={INK} strokeWidth="8" strokeLinecap="round" />
        <circle cx="246" cy="104" r="10" fill="#fff3c4" />
        <path d="M40 148H50V160H40Z" fill="#c81e1e" />
      </>
    ),
    hip: [122, 100],
    knee: [186, 118],
    foot: [194, 180],
    hand: [218, 84],
  },
  commuter: {
    wheels: { rear: [80, 198], front: [270, 198], radius: 40, tyre: 10 },
    behind: (
      <>
        <path d="M80 198L150 190M80 198L118 138" stroke={STEEL} strokeWidth="8" strokeLinecap="round" />
        <path d="M270 198L236 104" stroke={STEEL} strokeWidth="9" strokeLinecap="round" />
      </>
    ),
    body: (
      <>
        <path d="M134 148H206L212 196C200 206 148 206 140 196Z" fill="#56686a" />
        <path d="M150 162H198M150 174H200M152 186H200" stroke={STEEL} strokeWidth="4" />
        <path d="M196 196C170 214 110 210 48 206" fill="none" stroke="#c9d5d5" strokeWidth="9" strokeLinecap="round" />
        <path d="M126 140C136 108 170 96 206 100C226 102 238 112 236 126C226 142 206 150 180 150Z" fill="#1f7fd1" />
        <path d="M140 140C158 126 196 120 234 122C228 140 206 150 180 150Z" fill="#1762a6" />
        <path d="M52 122C72 112 112 114 134 126L130 142C104 136 72 136 50 134Z" fill={INK} />
        <path d="M56 136H128L112 152H70Z" fill="#1f7fd1" />
        <path d="M38 128H50V140H38Z" fill="#c81e1e" />
        <path d="M236 108L222 82M212 82L232 78" stroke={INK} strokeWidth="8" strokeLinecap="round" />
        <circle cx="250" cy="112" r="13" fill="#fff3c4" stroke={INK} strokeWidth="4" />
        <path d="M228 168C240 146 290 146 312 176" fill="none" stroke="#1f7fd1" strokeWidth="9" strokeLinecap="round" />
      </>
    ),
    hip: [104, 108],
    knee: [172, 132],
    foot: [152, 194],
    hand: [218, 82],
  },
  cruiser: {
    wheels: { rear: [82, 194], front: [278, 196], radius: 42, tyre: 13 },
    behind: (
      <>
        <path d="M82 194L160 192" stroke={STEEL} strokeWidth="9" strokeLinecap="round" />
        <path d="M278 196L232 100" stroke={STEEL} strokeWidth="11" strokeLinecap="round" />
      </>
    ),
    body: (
      <>
        <path d="M136 152H208L216 198C204 210 146 210 138 198Z" fill="#4c5a5b" />
        <path d="M160 190L178 142M196 190L180 142" stroke={STEEL} strokeWidth="18" />
        <path d="M152 160H206M152 170H208M152 180H208" stroke="#4c5a5b" strokeWidth="3" />
        <path d="M200 198C172 220 100 214 30 206" fill="none" stroke="#dbe4e4" strokeWidth="12" strokeLinecap="round" />
        <path d="M136 142C140 112 168 100 204 104C226 106 238 116 234 130C222 146 198 152 170 150C154 150 140 150 136 142Z" fill="#0f6b50" />
        <path d="M150 130C172 114 204 114 226 124" fill="none" stroke="#ffc21a" strokeWidth="5" strokeLinecap="round" />
        <path d="M52 134C66 122 92 128 104 134C116 140 130 138 138 132L142 146C120 158 84 152 54 148Z" fill={INK} />
        <path d="M34 176C40 138 98 128 128 166" fill="none" stroke="#0f6b50" strokeWidth="13" strokeLinecap="round" />
        <path d="M24 148H36V162H24Z" fill="#c81e1e" />
        <path d="M232 104C226 88 220 76 204 72" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
        <circle cx="250" cy="108" r="16" fill="#fff3c4" stroke="#dbe4e4" strokeWidth="5" />
        <path d="M234 164C248 140 304 142 322 178" fill="none" stroke="#0f6b50" strokeWidth="12" strokeLinecap="round" />
      </>
    ),
    hip: [100, 118],
    knee: [172, 130],
    foot: [206, 196],
    hand: [204, 72],
  },
  adventure: {
    wheels: { rear: [82, 194], front: [276, 192], radius: 44, tyre: 12 },
    behind: (
      <>
        <path d="M82 194L160 176M96 180L132 124" stroke={STEEL} strokeWidth="9" strokeLinecap="round" />
        <path d="M276 192L238 84" stroke={STEEL} strokeWidth="11" strokeLinecap="round" />
      </>
    ),
    body: (
      <>
        <path d="M138 136H208L214 182C202 194 148 194 142 182Z" fill="#4c5a5b" />
        <path d="M144 194H210" stroke={INK} strokeWidth="8" strokeLinecap="round" />
        <path d="M152 152H204M152 164H206" stroke={STEEL} strokeWidth="4" />
        <path d="M130 124C142 88 176 78 214 82L258 100L244 126C222 142 190 142 168 138Z" fill="#ffc21a" />
        <path d="M170 138L196 108L246 122C226 142 192 142 170 138Z" fill="#17231f" />
        <path d="M56 108C80 100 116 106 138 118L130 130C104 124 80 122 56 120Z" fill={INK} />
        <path d="M24 102H82V152H30Z" fill="#8b9a9b" />
        <path d="M24 102H82V112H24Z" fill="#6c7c7d" />
        <path d="M246 72L266 106L236 100Z" fill="#cfe9ee" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <path d="M232 88L218 66M206 66L228 62" stroke={INK} strokeWidth="8" strokeLinecap="round" />
        <path d="M250 122C270 116 296 124 310 138L258 136Z" fill="#ffc21a" />
        <circle cx="258" cy="108" r="11" fill="#fff3c4" stroke={INK} strokeWidth="4" />
      </>
    ),
    hip: [112, 96],
    knee: [178, 116],
    foot: [164, 186],
    hand: [214, 66],
  },
};

function Wheel({ at: [x, y], radius, tyre, moving }: { at: Point; radius: number; tyre: number; moving?: boolean }) {
  const rim = radius - tyre / 2;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={rim} fill="#dbe4e4" fillOpacity="0.5" stroke={INK} strokeWidth={tyre} />
      <g className={cx(moving && styles.spinning)}>
        <path
          d={[0, 45, 90, 135]
            .map((deg) => {
              const a = (deg * Math.PI) / 180;
              const [dx, dy] = [Math.cos(a) * (rim - 4), Math.sin(a) * (rim - 4)].map((n) => n.toFixed(1));
              return `M${dx} ${dy}L${-Number(dx)} ${-Number(dy)}`;
            })
            .join('')}
          stroke="#7d9090"
          strokeWidth="3"
        />
      </g>
      <circle r="7" fill={STEEL} />
    </g>
  );
}

function Rider({ hip, knee, foot, hand }: Pick<Design, 'hip' | 'knee' | 'foot' | 'hand'>) {
  const shoulder: Point = [hip[0] + 26, hip[1] - 62];
  const elbow: Point = [(shoulder[0] + hand[0]) / 2 - 4, (shoulder[1] + hand[1]) / 2 + 18];
  const limb = (...points: Point[]) => `M${points.map((p) => p.join(' ')).join('L')}`;
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={limb([hip[0] - 22, hip[1] - 16], [shoulder[0] - 26, shoulder[1] + 4])} stroke="#b5402e" strokeWidth="30" />
      <path d={limb([hip[0] + 4, hip[1] - 2], shoulder)} stroke="#f3f7f6" strokeWidth="38" />
      <path d={limb([hip[0] + 4, hip[1]], knee, foot)} stroke="#2f5d8a" strokeWidth="23" />
      <path d={limb([foot[0] - 2, foot[1] + 4], [foot[0] + 18, foot[1] + 6])} stroke={INK} strokeWidth="15" />
      <path d={limb(shoulder, elbow, hand)} stroke="#d5e3e0" strokeWidth="17" />
      <circle cx={hand[0]} cy={hand[1]} r="8" fill="#9a5b38" />
      <g transform={`translate(${shoulder[0] + 10} ${shoulder[1] - 38})`}>
        <circle r="26" fill="#ffc21a" />
        <path d="M2 -8H25A26 26 0 0 1 22 13H6C0 13 -4 -8 2 -8Z" fill={INK} />
        <path d="M-24 -8C-14 -16 -2 -22 12 -23" stroke="#fff" strokeWidth="5" />
      </g>
    </g>
  );
}

export function BikeArt({ type, rider = false, moving = false, className }: BikeArtProps) {
  const { wheels, behind, body, ...pose } = designs[type];
  return (
    <svg viewBox={rider ? '0 -44 340 288' : '0 44 340 200'} className={cx(styles.bike, className)} data-moving={moving || undefined} aria-hidden="true">
      <ellipse cx="174" cy="237" rx="140" ry="5" fill="#000" opacity="0.22" />
      <Wheel at={wheels.rear} radius={wheels.radius} tyre={wheels.tyre} moving={moving} />
      <g className={cx(moving && styles.bouncing)}>{behind}</g>
      <Wheel at={wheels.front} radius={wheels.radius} tyre={wheels.tyre} moving={moving} />
      <g className={cx(moving && styles.bouncing)}>
        {body}
        {rider && <Rider {...pose} />}
      </g>
    </svg>
  );
}
