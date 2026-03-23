import { state, tickGenerator, VIRTUAL_W } from './game';
import { setupInput } from './input';

const FIRST_PIXEL = { x: 3, y: 3 };
const COLOR_WHITE = '#FFFAF0';
const BLINK_MS = 500;

const canvas = document.getElementById('game') as HTMLCanvasElement;
const ctx = canvas.getContext('2d')!;

let blinkOn = true;
let lastBlinkTime = 0;

function resize(): void {
  const size = Math.min(window.innerWidth, window.innerHeight);
  canvas.width = size;
  canvas.height = size;
}

function render(timestamp: number): void {
  tickGenerator(timestamp);

  if (timestamp - lastBlinkTime > BLINK_MS) {
    blinkOn = !blinkOn;
    lastBlinkTime = timestamp;
  }

  const displaySize = canvas.width;
  const pixelSize = displaySize / state.viewportSize;

  // Clear
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, displaySize, displaySize);

  // Draw placed pixels
  for (let vy = 0; vy < state.viewportSize; vy++) {
    for (let vx = 0; vx < state.viewportSize; vx++) {
      const color = state.buffer[vy * VIRTUAL_W + vx];
      if (color) {
        ctx.fillStyle = color;
        ctx.fillRect(vx * pixelSize, vy * pixelSize, pixelSize, pixelSize);
      }
    }
  }

  // Draw blinking first pixel (only before first click)
  if (!state.firstPixelDone && blinkOn) {
    ctx.fillStyle = COLOR_WHITE;
    ctx.fillRect(
      FIRST_PIXEL.x * pixelSize,
      FIRST_PIXEL.y * pixelSize,
      pixelSize,
      pixelSize
    );
  }

  // Draw counter overlay (centered on the hollow box at y=10, x=11.5)
  if (state.counterActive && state.viewportSize >= 16) {
    ctx.fillStyle = '#A5D6A7';
    ctx.font = `bold ${Math.round(pixelSize)}px monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(state.totalPlaced), 11.5 * pixelSize, 10 * pixelSize);
  }

  requestAnimationFrame(render);
}

window.addEventListener('resize', resize);
resize();
setupInput(canvas);
requestAnimationFrame(render);
