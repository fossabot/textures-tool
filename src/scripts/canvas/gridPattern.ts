import { createCanvas } from "./createCanvas";

export const gridPattern = (
  ctx: CanvasRenderingContext2D,
  zoom: number = 1,
): CanvasPattern => {
  const cellSize = 64 * zoom;

  const { canvas, ctx: internalCtx } = createCanvas();

  canvas.width = cellSize * 2;
  canvas.height = cellSize * 2;

  // White background
  internalCtx.fillStyle = "#ffffff";
  internalCtx.fillRect(0, 0, cellSize * 2, cellSize * 2);

  // Gray squares
  internalCtx.fillStyle = "#dfdfdf";
  internalCtx.fillRect(0, 0, cellSize, cellSize);
  internalCtx.fillRect(cellSize, cellSize, cellSize, cellSize);

  const pattern = ctx.createPattern(canvas, "repeat");

  if (pattern === null) {
    throw new Error("Cannot create canvas pattern.");
  }

  return pattern;
};
