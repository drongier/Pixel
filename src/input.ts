import { state, placeNextPixel } from './game';

export function setupInput(canvas: HTMLCanvasElement): void {
  canvas.addEventListener('click', (e: MouseEvent) => {
    const rect = canvas.getBoundingClientRect();
    if (
      e.clientX < rect.left || e.clientX > rect.right ||
      e.clientY < rect.top  || e.clientY > rect.bottom
    ) return;

    if (!state.firstPixelDone) state.firstPixelDone = true;
    placeNextPixel();
  });
}
