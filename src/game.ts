export const VIRTUAL_W = 128;
export const VIRTUAL_H = 128;

interface Coord { x: number; y: number }

interface GameElement {
  id: string;
  color: string;
  zone: Coord[];
  remaining: Set<number>;
  active: boolean;
}

export interface GameState {
  buffer: string[];
  viewportSize: number;
  totalPlaced: number;
  queueIndex: number;
  genRate: number;
  lastTickTime: number;
  genAccumulator: number;
  firstPixelDone: boolean;
  counterActive: boolean;
}

function buildZone(rows: [number, number, number][]): Coord[] {
  const coords: Coord[] = [];
  for (const [y, xMin, xMax] of rows) {
    for (let x = xMin; x <= xMax; x++) coords.push({ x, y });
  }
  return coords;
}

function makeElement(id: string, color: string, coords: Coord[]): GameElement {
  const remaining = new Set(coords.map(c => c.y * VIRTUAL_W + c.x));
  return { id, color, zone: coords, remaining, active: false };
}

const ELEMENTS: GameElement[] = [
  makeElement('generator', '#4FC3F7', buildZone([
    [0, 2, 5],
    [1, 1, 6],
    [2, 0, 7],
    [3, 0, 7],
    [4, 0, 7],
    [5, 1, 6],
    [6, 1, 6],
    [7, 2, 5],
  ])),
  makeElement('counter', '#A5D6A7', buildZone([
    [8,  10, 13],
    [9,  9,  14],
    [11, 9,  14],
    [12, 10, 13],
  ])),
  makeElement('upgrade_gen', '#FFCC80', buildZone([
    [16, 17, 30],
    [17, 16, 31],
    [18, 16, 31],
    [19, 16, 31],
    [20, 16, 31],
    [21, 17, 30],
    [22, 20, 27],
  ])),
];

export const state: GameState = {
  buffer: new Array(VIRTUAL_W * VIRTUAL_H).fill(''),
  viewportSize: 8,
  totalPlaced: 0,
  queueIndex: 0,
  genRate: 0,
  lastTickTime: 0,
  genAccumulator: 0,
  firstPixelDone: false,
  counterActive: false,
};

function updateViewport(): void {
  const thresholds: [number, number][] = [
    [1000, 128],
    [500, 64],
    [200, 32],
    [50, 16],
  ];
  for (const [threshold, size] of thresholds) {
    if (state.totalPlaced >= threshold) {
      state.viewportSize = size;
      return;
    }
  }
  state.viewportSize = 8;
}

function activateElement(el: GameElement): void {
  el.active = true;
  switch (el.id) {
    case 'generator':   state.genRate = 1; break;
    case 'counter':     state.counterActive = true; break;
    case 'upgrade_gen': state.genRate = 2; break;
  }
  state.queueIndex++;
}

export function placeNextPixel(): boolean {
  if (state.queueIndex >= ELEMENTS.length) return false;
  const el = ELEMENTS[state.queueIndex];
  if (el.remaining.size === 0) return false;

  const remainingArr = Array.from(el.remaining);
  const pick = remainingArr[Math.floor(Math.random() * remainingArr.length)];

  state.buffer[pick] = el.color;
  el.remaining.delete(pick);
  state.totalPlaced++;

  if (el.remaining.size === 0) activateElement(el);

  updateViewport();
  return true;
}

export function tickGenerator(now: number): void {
  if (state.lastTickTime === 0) {
    state.lastTickTime = now;
    return;
  }
  if (state.genRate === 0) {
    state.lastTickTime = now;
    return;
  }

  const elapsed = (now - state.lastTickTime) / 1000;
  state.genAccumulator += elapsed * state.genRate;

  while (state.genAccumulator >= 1) {
    placeNextPixel();
    state.genAccumulator -= 1;
  }

  state.lastTickTime = now;
}
