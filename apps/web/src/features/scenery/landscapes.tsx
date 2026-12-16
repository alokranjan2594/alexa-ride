import type { ReactNode } from 'react';
import type { CitySlug } from '@/data/destinations';
import { BigWheel, Bridge, HEIGHT, hills, Palace, Peak, Pine, RoundTree, Temple, Tent, TILE } from './shapes';

export interface Landscape {
  sky: string;
  sun: string;
  far: ReactNode;
  middle: ReactNode;
  near: ReactNode;
}

const band = (y: number, height: number, fill: string) => (
  <path d={`M-1 ${y}H${TILE + 1}V${y + height}H-1Z`} fill={fill} />
);

export const landscapes: Record<CitySlug, Landscape> = {
  manali: {
    sky: 'linear-gradient(#8fcdf0, #e6f5fb 72%)',
    sun: '#fff6cf',
    far: (
      <>
        <Peak x={330} y={215} size={0.95} rock="#86a9c9" shade="#6d93b8" />
        <Peak x={1290} y={225} size={0.92} rock="#86a9c9" shade="#6d93b8" />
        <Peak x={800} y={120} size={1.25} rock="#7ba0c3" shade="#608ab1" />
        <Peak x={1570} y={290} size={0.75} rock="#94b4d0" shade="#7a9fc1" />
        <Peak x={30} y={300} size={0.75} rock="#94b4d0" shade="#7a9fc1" />
      </>
    ),
    middle: (
      <>
        <path d={hills(420, [[34, 2, 0.4], [16, 5, 1.2]])} fill="#4c8f86" />
        {[90, 180, 250, 420, 500, 610, 900, 980, 1060, 1230, 1310, 1480].map((x, i) => (
          <Pine key={x} x={x} y={452 + (i % 3) * 14} size={0.55 + (i % 4) * 0.1} fill="#3a786f" />
        ))}
      </>
    ),
    near: (
      <>
        <path d={hills(500, [[14, 3, 2], [8, 7, 0]])} fill="#1f6149" />
        {[40, 120, 330, 560, 640, 720, 1010, 1120, 1380, 1450, 1530].map((x, i) => (
          <Pine key={x} x={x} y={524 + (i % 2) * 10} size={1 + (i % 3) * 0.28} fill={i % 2 ? '#164a38' : '#1a5541'} />
        ))}
      </>
    ),
  },
  rishikesh: {
    sky: 'linear-gradient(#9fe0d6, #eef9ea 72%)',
    sun: '#fff3b8',
    far: (
      <>
        <path d={hills(300, [[46, 2, 1], [22, 3, 0.2]])} fill="#a3d3b8" />
        <path d={hills(350, [[40, 3, 2.4], [16, 5, 1]])} fill="#7fbf9f" />
      </>
    ),
    middle: (
      <>
        <path d={hills(425, [[20, 2, 4.2], [10, 5, 0]])} fill="#4fa07c" />
        <Temple x={290} y={462} size={0.8} fill="#fff4e2" trim="#e58a3c" />
        <Temple x={1330} y={462} size={1} fill="#ffe9cf" trim="#d9663b" />
        {[60, 130, 420, 1180, 1480, 1540].map((x, i) => (
          <RoundTree key={x} x={x} y={466} size={0.6 + (i % 3) * 0.14} fill="#3b8565" trunk="#2c6650" />
        ))}
        {band(460, HEIGHT - 460, '#3cb3bd')}
        <path d="M60 484H220M330 498H420M560 480H700M780 500H960M1060 484H1180M1290 500H1380M1450 482H1560" stroke="#9fe3e2" strokeWidth="5" strokeLinecap="round" />
        <Bridge x={800} y={424} stroke="#b5402e" />
      </>
    ),
    near: (
      <>
        <path d={hills(528, [[9, 4, 0.5], [5, 9, 2]])} fill="#2a7453" />
        {[70, 170, 480, 1120, 1240, 1500].map((x, i) => (
          <RoundTree key={x} x={x} y={544} size={0.95 + (i % 3) * 0.25} fill={i % 2 ? '#1f5f43' : '#23694b'} trunk="#174a35" />
        ))}
      </>
    ),
  },
  udaipur: {
    sky: 'linear-gradient(#ffb083, #ffe9c4 72%)',
    sun: '#fff0b0',
    far: (
      <>
        <path d={hills(350, [[34, 2, 0], [16, 5, 2]])} fill="#e39b8f" />
        <path d={hills(390, [[24, 3, 1.4], [12, 4, 3]])} fill="#cf7f82" />
      </>
    ),
    middle: (
      <>
        <path d={hills(432, [[8, 3, 0], [5, 7, 1]])} fill="#a95f74" />
        {band(456, HEIGHT - 456, '#f3a48a')}
        <Palace x={800} y={470} size={1.02} fill="#fff6e6" shade="#f3cfae" trim="#c9653f" />
        <Palace x={110} y={462} size={0.42} fill="#ffeeda" shade="#f3cfae" trim="#b9583f" />
        <Palace x={1430} y={462} size={0.5} fill="#ffeeda" shade="#f3cfae" trim="#b9583f" />
        <path d="M490 486H1110M560 502H1040M640 518H960" stroke="#ffe0bf" strokeWidth="7" strokeLinecap="round" opacity="0.8" />
        <path d="M230 490H360M1180 496H1290M60 506H170M1440 510H1540" stroke="#ffd0b0" strokeWidth="5" strokeLinecap="round" />
      </>
    ),
    near: (
      <>
        <path d={hills(532, [[7, 3, 1], [4, 8, 0]])} fill="#74425f" />
        {[60, 190, 420, 1190, 1330, 1540].map((x, i) => (
          <RoundTree key={x} x={x} y={546} size={0.9 + (i % 3) * 0.26} fill={i % 2 ? '#5b3350' : '#653a58'} trunk="#43253c" />
        ))}
      </>
    ),
  },
  pushkar: {
    sky: 'linear-gradient(#ffd06b, #fff3cf 72%)',
    sun: '#fffbe0',
    far: (
      <>
        <path d={hills(370, [[30, 1, 0.8], [22, 3, 2]])} fill="#f6c580" />
        <path d={hills(405, [[26, 2, 3.4], [10, 5, 1]])} fill="#eeae62" />
      </>
    ),
    middle: (
      <>
        <BigWheel x={800} y={462} size={1.25} stroke="#a43a30" colours={['#d8453a', '#1f7d78', '#fff4d9']} />
        <Temple x={1190} y={462} size={1} fill="#fff4e2" trim="#d9582f" />
        <Temple x={250} y={462} size={0.75} fill="#fff4e2" trim="#d9582f" />
        <path d={hills(452, [[8, 2, 1], [5, 5, 2]])} fill="#e2954a" />
        {[460, 590, 1000, 1400, 1510, 60].map((x, i) => (
          <Tent key={x} x={x} y={482} size={0.8 + (i % 3) * 0.16} fill="#fff4d9" stripe={['#d8453a', '#1f7d78', '#b5452f'][i % 3]} />
        ))}
      </>
    ),
    near: (
      <>
        <path d={hills(526, [[12, 2, 0], [6, 5, 1]])} fill="#c4713a" />
        {[130, 360, 690, 960, 1290, 1480].map((x, i) => (
          <path key={x} transform={`translate(${x} ${548 + (i % 2) * 6}) scale(${0.8 + (i % 3) * 0.2})`} d="M0 0C-10 -20 -26 -26 -34 -24C-24 -18 -14 -8 -8 0ZM2 0C2 -26 -4 -42 -10 -50C2 -44 12 -22 10 0ZM8 0C14 -18 28 -28 40 -26C28 -18 20 -8 16 0Z" fill="#7d6a2c" />
        ))}
      </>
    ),
  },
};
