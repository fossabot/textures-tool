import { createCanvas } from "./createCanvas";

export const drawGridPattern = (ctx: CanvasRenderingContext2D): void => {
  const cellSize = 64;

  const { canvas, ctx: internalCtx } = createCanvas();

  canvas.width = cellSize * 2;
  canvas.height = cellSize * 2;

  internalCtx.fillStyle = "#ffffff";
  internalCtx.fillRect(0, 0, cellSize * 2, cellSize * 2);

  internalCtx.fillStyle = "#dfdfdf";
  internalCtx.fillRect(0, 0, cellSize, cellSize);
  internalCtx.fillRect(cellSize, cellSize, cellSize, cellSize);

  const pattern = ctx.createPattern(canvas, "repeat");

  if (!pattern) {
    throw new Error("Cannot create canvas pattern.");
  }

  ctx.fillStyle = pattern;
  ctx.fillRect(
    0,
    0,
    ctx.canvas.width / ctx.getTransform().a,
    ctx.canvas.height / ctx.getTransform().d,
  );
};
