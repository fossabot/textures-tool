<script lang="ts" setup>
import { onMounted, onUnmounted, ref } from "vue";

import { resizeCanvas } from "../../scripts/canvas/resizeCanvas";

const props = withDefaults(
  defineProps<{
    draw: (canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) => void;
    zoom?: number;
  }>(),
  {
    zoom: 1,
  },
);

const container = ref<HTMLElement>();
const canvas = ref<HTMLCanvasElement>();

let ctx: CanvasRenderingContext2D | null = null;
let observer: ResizeObserver;

const render = () => {
  if (!container.value || !canvas.value || !ctx) {
    return;
  }

  // Resize camvas to container size
  resizeCanvas(container.value, canvas.value, ctx);

  // Reset transform
  ctx.setTransform(1, 0, 0, 1, 0, 0);

  // Clear canvas
  ctx.clearRect(0, 0, canvas.value.width, canvas.value.height);

  // Apply zoom
  ctx.scale(props.zoom, props.zoom);

  // Draw everything
  props.draw(canvas.value, ctx);
};

onMounted(() => {
  if (!canvas.value) {
    return;
  }

  ctx = canvas.value.getContext("2d");

  if (!ctx) {
    return;
  }

  observer = new ResizeObserver(render);
  observer.observe(container.value!);

  render();
});

onUnmounted(() => observer?.disconnect());

defineExpose({ render });
</script>

<template>
  <div ref="container" class="canvas">
    <canvas ref="canvas"></canvas>
  </div>
</template>

<style lang="scss" scoped>
.canvas {
  height: 100%;
  width: 100%;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  position: relative;

  canvas {
    display: block;
    width: 100%;
    height: 100%;
    max-width: 100%;
    image-rendering: crisp-edges;
    image-rendering: -moz-crisp-edges;
  }
}
</style>
